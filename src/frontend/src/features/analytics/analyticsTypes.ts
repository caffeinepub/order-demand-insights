export interface AnalyticsResult {
  modeAmount: bigint | null;
  modeCount: number;
  previousModeAmount: bigint | null;
  previousModeCount: number;
  perAmountCounts: Map<bigint, number>;
  priceRangeCounts: PriceRangeCounts;
  peakDay: string | null;
  peakTimeWindow: string | null;
  totalOrders: number;
  previousTotalOrders: number;
  perDateCounts: DateOrderCount[];
  orderTypesCounts: OrderTypesCounts;
}

export interface DateOrderCount {
  date: string;
  count: number;
}

export interface PriceRangeCounts {
  '0-200': number;
  '201-400': number;
  '401-600': number;
}

export interface OrderTypesCounts {
  sales: number;
  fashion: number;
}

export type TimeScope = 'today' | 'week' | 'month';

/**
 * Validates and coerces a value to a valid TimeScope.
 * Falls back to 'week' if the value is invalid.
 * @deprecated Use guardTimeScope from timeScopeGuards.ts for better diagnostics
 */
export function sanitizeTimeScope(value: unknown): TimeScope {
  if (value === 'today' || value === 'week' || value === 'month') {
    return value;
  }
  return 'week'; // Safe default fallback
}
