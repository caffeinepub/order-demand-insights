import type { Order, OrderType } from '@/backend';
import type { AnalyticsResult, PriceRangeCounts, TimeScope, DateOrderCount, OrderTypesCounts } from './analyticsTypes';
import { normalizeOrderType } from '../orders/orderTypeUtils';

export function computeAnalytics(
  orders: Order[],
  scope: TimeScope,
  isCustomRange: boolean = false
): AnalyticsResult {
  if (isCustomRange) {
    const currentAnalytics = computePeriodAnalytics(orders);
    return {
      ...currentAnalytics,
      previousModeAmount: null,
      previousModeCount: 0,
      previousTotalOrders: 0,
    };
  }

  const now = new Date();
  const { currentOrders, previousOrders } = filterOrdersByScope(orders, scope, now);

  const currentAnalytics = computePeriodAnalytics(currentOrders);
  const previousAnalytics = computePeriodAnalytics(previousOrders);

  return {
    ...currentAnalytics,
    previousModeAmount: previousAnalytics.modeAmount,
    previousModeCount: previousAnalytics.modeCount,
    previousTotalOrders: previousAnalytics.totalOrders,
  };
}

function filterOrdersByScope(
  orders: Order[],
  scope: TimeScope,
  now: Date
): { currentOrders: Order[]; previousOrders: Order[] } {
  const currentStart = getScopeStart(now, scope);
  const previousStart = getScopeStart(currentStart, scope);
  const previousEnd = currentStart;

  const currentOrders = orders.filter((order) => {
    const orderDate = new Date(Number(order.timestamp / BigInt(1_000_000)));
    return orderDate >= currentStart && orderDate <= now;
  });

  const previousOrders = orders.filter((order) => {
    const orderDate = new Date(Number(order.timestamp / BigInt(1_000_000)));
    return orderDate >= previousStart && orderDate < previousEnd;
  });

  return { currentOrders, previousOrders };
}

function getScopeStart(date: Date, scope: TimeScope): Date {
  const result = new Date(date);
  
  switch (scope) {
    case 'today':
      result.setHours(0, 0, 0, 0);
      result.setDate(result.getDate() - 1);
      return result;
    case 'week':
      result.setHours(0, 0, 0, 0);
      result.setDate(result.getDate() - 7);
      return result;
    case 'month':
      result.setHours(0, 0, 0, 0);
      result.setMonth(result.getMonth() - 1);
      return result;
  }
}

function computePeriodAnalytics(orders: Order[]): Omit<AnalyticsResult, 'previousModeAmount' | 'previousModeCount' | 'previousTotalOrders'> {
  const perAmountCounts = new Map<bigint, number>();
  const dayOfWeekCounts = new Map<string, number>();
  const hourCounts = new Map<number, number>();
  const perDateCounts = new Map<string, number>();
  const orderTypesCounts: OrderTypesCounts = {
    sales: 0,
    fashion: 0,
  };

  orders.forEach((order) => {
    const count = perAmountCounts.get(order.amount) || 0;
    perAmountCounts.set(order.amount, count + 1);

    const orderDate = new Date(Number(order.timestamp / BigInt(1_000_000)));
    const dayName = orderDate.toLocaleDateString('en-US', { weekday: 'long' });
    dayOfWeekCounts.set(dayName, (dayOfWeekCounts.get(dayName) || 0) + 1);

    const hour = orderDate.getHours();
    hourCounts.set(hour, (hourCounts.get(hour) || 0) + 1);

    // Group by local calendar date (YYYY-MM-DD)
    const dateKey = orderDate.toLocaleDateString('en-CA'); // ISO format YYYY-MM-DD
    perDateCounts.set(dateKey, (perDateCounts.get(dateKey) || 0) + 1);

    // Count by order type (with normalization for legacy orders)
    const normalizedType = normalizeOrderType(order.orderType);
    if (normalizedType === 'sales') {
      orderTypesCounts.sales++;
    } else if (normalizedType === 'fashion') {
      orderTypesCounts.fashion++;
    }
  });

  let modeAmount: bigint | null = null;
  let modeCount = 0;

  perAmountCounts.forEach((count, amount) => {
    if (count > modeCount) {
      modeCount = count;
      modeAmount = amount;
    }
  });

  const priceRangeCounts: PriceRangeCounts = {
    '0-200': 0,
    '201-400': 0,
    '401-600': 0,
  };

  orders.forEach((order) => {
    const amount = Number(order.amount);
    if (amount >= 0 && amount <= 200) {
      priceRangeCounts['0-200']++;
    } else if (amount >= 201 && amount <= 400) {
      priceRangeCounts['201-400']++;
    } else if (amount >= 401 && amount <= 600) {
      priceRangeCounts['401-600']++;
    }
  });

  let peakDay: string | null = null;
  let peakDayCount = 0;
  dayOfWeekCounts.forEach((count, day) => {
    if (count > peakDayCount) {
      peakDayCount = count;
      peakDay = day;
    }
  });

  let peakHour: number | null = null;
  let peakHourCount = 0;
  hourCounts.forEach((count, hour) => {
    if (count > peakHourCount) {
      peakHourCount = count;
      peakHour = hour;
    }
  });

  const peakTimeWindow = peakHour !== null ? formatTimeWindow(peakHour) : null;

  const sortedDates = Array.from(perDateCounts.entries())
    .sort(([dateA], [dateB]) => dateA.localeCompare(dateB))
    .map(([date, count]): DateOrderCount => ({ date, count }));

  return {
    modeAmount,
    modeCount,
    perAmountCounts,
    priceRangeCounts,
    peakDay,
    peakTimeWindow,
    totalOrders: orders.length,
    perDateCounts: sortedDates,
    orderTypesCounts,
  };
}

function formatTimeWindow(hour: number): string {
  const start = hour.toString().padStart(2, '0') + ':00';
  const end = ((hour + 1) % 24).toString().padStart(2, '0') + ':00';
  return `${start}-${end}`;
}
