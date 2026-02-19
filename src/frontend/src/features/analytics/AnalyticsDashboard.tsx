import { useState, useEffect } from 'react';
import { useAnalytics } from './useAnalytics';
import { AsyncState } from '@/components/AsyncState';
import { TimeScopeControls } from './TimeScopeControls';
import { DateRangeControls } from './DateRangeControls';
import { TypeFilterControls } from './TypeFilterControls';
import { KpiSummaryCards } from './KpiSummaryCards';
import { PriceVsOrdersChart } from './charts/PriceVsOrdersChart';
import { PriceRangeDemandChart } from './charts/PriceRangeDemandChart';
import { DateVsOrdersChart } from './charts/DateVsOrdersChart';
import { OrdersByTypeChart } from './charts/OrdersByTypeChart';
import { OrdersAccessGate } from '../orders/OrdersAccessGate';
import { guardTimeScope } from './timeScopeGuards';
import type { TimeScope } from './analyticsTypes';
import { OrderType } from '@/backend';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Info, Plus, TrendingUp } from 'lucide-react';

interface AnalyticsDashboardProps {
  onAddOrderClick?: () => void;
}

type TypeFilterValue = 'all' | 'sales' | 'fashion';

export function AnalyticsDashboard({ onAddOrderClick }: AnalyticsDashboardProps) {
  const [scope, setScope] = useState<TimeScope>('week');
  const [customFrom, setCustomFrom] = useState<Date | null>(null);
  const [customTo, setCustomTo] = useState<Date | null>(null);
  const [typeFilterUI, setTypeFilterUI] = useState<TypeFilterValue>('all');

  const hasCustomRange = customFrom !== null || customTo !== null;

  // Guard scope at state boundary to prevent invalid states from propagating
  const guardedScope = guardTimeScope(scope, 'AnalyticsDashboard.state');

  // Coerce state if it became invalid
  useEffect(() => {
    if (scope !== guardedScope) {
      setScope(guardedScope);
    }
  }, [scope, guardedScope]);

  // Map UI filter value to backend OrderType
  const backendTypeFilter: OrderType | null = 
    typeFilterUI === 'all' ? null :
    typeFilterUI === 'sales' ? OrderType.sales :
    OrderType.fashion;

  const { analytics, isLoading, isError, error, refetch, hasOrders } = useAnalytics(
    guardedScope,
    customFrom,
    customTo,
    backendTypeFilter
  );

  const handleRangeChange = (from: Date | null, to: Date | null) => {
    setCustomFrom(from);
    setCustomTo(to);
  };

  const handleScopeChange = (newScope: TimeScope) => {
    // Extra guard: prevent scope changes while custom range is active
    if (hasCustomRange) {
      return;
    }
    const guarded = guardTimeScope(newScope, 'AnalyticsDashboard.onChange');
    setScope(guarded);
  };

  // Only show errors that are genuine failures (not transient state changes)
  // Filter out errors that occur during normal interactions
  const shouldShowError = isError && !isLoading && !!error;

  return (
    <OrdersAccessGate>
      <div className="space-y-6">
        <div className="flex flex-col gap-4">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
            <div>
              <h2 className="text-3xl font-bold tracking-tight">Analytics Dashboard</h2>
              <p className="text-muted-foreground">
                Track your order patterns and identify demand trends
              </p>
            </div>
            {onAddOrderClick && (
              <Button onClick={onAddOrderClick} size="lg" className="w-full sm:w-auto">
                <Plus className="w-4 h-4 mr-2" />
                Add / Upload Data
              </Button>
            )}
          </div>

          <div className="flex flex-col sm:flex-row gap-4">
            <DateRangeControls
              onRangeChange={handleRangeChange}
              hasActiveRange={hasCustomRange}
            />
            <TypeFilterControls value={typeFilterUI} onChange={setTypeFilterUI} />
          </div>

          {hasCustomRange && (
            <Alert>
              <Info className="h-4 w-4" />
              <AlertDescription>
                Custom date range is active. Time period controls below are disabled.
              </AlertDescription>
            </Alert>
          )}

          <TimeScopeControls
            value={guardedScope}
            onChange={handleScopeChange}
            disabled={hasCustomRange}
          />
        </div>

        <AsyncState 
          isLoading={isLoading} 
          isError={shouldShowError} 
          error={error} 
          onRetry={refetch}
        >
          {!hasOrders ? (
            <Card>
              <CardHeader>
                <div className="flex items-center gap-3">
                  <div className="p-3 rounded-full bg-primary/10">
                    <TrendingUp className="w-6 h-6 text-primary" />
                  </div>
                  <div>
                    <CardTitle>No Orders Yet</CardTitle>
                    <CardDescription>
                      {hasCustomRange || backendTypeFilter
                        ? 'No orders found for the selected filters'
                        : 'Start adding orders to see analytics and insights'}
                    </CardDescription>
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                {!hasCustomRange && !backendTypeFilter && onAddOrderClick && (
                  <Button onClick={onAddOrderClick} size="lg" className="w-full sm:w-auto">
                    <Plus className="w-4 h-4 mr-2" />
                    Add Your First Order
                  </Button>
                )}
                {(hasCustomRange || backendTypeFilter) && (
                  <p className="text-sm text-muted-foreground">
                    Try adjusting your filters or add some orders to see data here.
                  </p>
                )}
              </CardContent>
            </Card>
          ) : analytics ? (
            <>
              <KpiSummaryCards analytics={analytics} />
              <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                <OrdersByTypeChart analytics={analytics} activeFilter={backendTypeFilter} />
                <PriceVsOrdersChart analytics={analytics} />
                <PriceRangeDemandChart analytics={analytics} />
                <DateVsOrdersChart analytics={analytics} />
              </div>
            </>
          ) : (
            <div className="text-center py-12 text-muted-foreground">
              <p>No data available for the selected period.</p>
              <p className="text-sm mt-2">Add some orders to see analytics.</p>
            </div>
          )}
        </AsyncState>
      </div>
    </OrdersAccessGate>
  );
}
