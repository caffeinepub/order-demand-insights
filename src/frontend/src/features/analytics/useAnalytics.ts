import { useMemo } from 'react';
import { useOrders } from '../orders/useOrders';
import { computeAnalytics } from './computeAnalytics';
import { guardTimeScope } from './timeScopeGuards';
import type { TimeScope } from './analyticsTypes';
import type { OrderType } from '@/backend';

export function useAnalytics(
  scope: TimeScope,
  customFrom: Date | null = null,
  customTo: Date | null = null,
  orderType: OrderType | null = null
) {
  const hasCustomRange = customFrom !== null || customTo !== null;

  const fromTimestamp = customFrom
    ? BigInt(customFrom.getTime()) * BigInt(1_000_000)
    : null;
  const toTimestamp = customTo
    ? BigInt(customTo.getTime()) * BigInt(1_000_000)
    : null;

  const { data: orders, isLoading, isError, error, refetch } = useOrders(
    hasCustomRange ? fromTimestamp : null,
    hasCustomRange ? toTimestamp : null,
    orderType
  );

  const analytics = useMemo(() => {
    if (!orders || orders.length === 0) {
      return null;
    }
    // Guard scope at analytics computation boundary
    const guardedScope = guardTimeScope(scope, 'useAnalytics.computeAnalytics');
    return computeAnalytics(orders, guardedScope, hasCustomRange);
  }, [orders, scope, hasCustomRange]);

  const hasOrders = orders && orders.length > 0;

  return {
    analytics,
    isLoading,
    isError,
    error,
    refetch,
    hasOrders,
  };
}
