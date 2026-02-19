import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { TrendingUp, TrendingDown, Minus, IndianRupee, BarChart3, Calendar, Clock } from 'lucide-react';
import type { AnalyticsResult } from './analyticsTypes';
import { formatAmount } from '../orders/ordersFormatters';

interface KpiSummaryCardsProps {
  analytics: AnalyticsResult;
}

export function KpiSummaryCards({ analytics }: KpiSummaryCardsProps) {
  const bestPriceRange = getBestPriceRange(analytics.priceRangeCounts);
  
  const modeChange = analytics.modeCount - analytics.previousModeCount;
  const totalChange = analytics.totalOrders - analytics.previousTotalOrders;

  return (
    <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
      <Card>
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle className="text-sm font-medium">Most Ordered Amount</CardTitle>
          <IndianRupee className="h-4 w-4 text-muted-foreground" />
        </CardHeader>
        <CardContent>
          <div className="text-2xl font-bold">
            {analytics.modeAmount !== null ? formatAmount(analytics.modeAmount) : 'N/A'}
          </div>
          <div className="flex items-center gap-2 mt-2">
            <p className="text-xs text-muted-foreground">
              {analytics.modeCount} orders
            </p>
            {modeChange !== 0 && (
              <Badge variant={modeChange > 0 ? 'default' : 'secondary'} className="text-xs">
                {modeChange > 0 ? (
                  <TrendingUp className="w-3 h-3 mr-1" />
                ) : modeChange < 0 ? (
                  <TrendingDown className="w-3 h-3 mr-1" />
                ) : (
                  <Minus className="w-3 h-3 mr-1" />
                )}
                {Math.abs(modeChange)}
              </Badge>
            )}
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle className="text-sm font-medium">Best Price Range</CardTitle>
          <BarChart3 className="h-4 w-4 text-muted-foreground" />
        </CardHeader>
        <CardContent>
          <div className="text-2xl font-bold">₹{bestPriceRange.range}</div>
          <p className="text-xs text-muted-foreground mt-2">
            {bestPriceRange.count} orders
          </p>
        </CardContent>
      </Card>

      <Card>
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle className="text-sm font-medium">Peak Day</CardTitle>
          <Calendar className="h-4 w-4 text-muted-foreground" />
        </CardHeader>
        <CardContent>
          <div className="text-2xl font-bold">{analytics.peakDay || 'N/A'}</div>
          <p className="text-xs text-muted-foreground mt-2">
            Most orders received
          </p>
        </CardContent>
      </Card>

      <Card>
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle className="text-sm font-medium">Peak Time</CardTitle>
          <Clock className="h-4 w-4 text-muted-foreground" />
        </CardHeader>
        <CardContent>
          <div className="text-2xl font-bold">{analytics.peakTimeWindow || 'N/A'}</div>
          <p className="text-xs text-muted-foreground mt-2">
            Busiest hour window
          </p>
        </CardContent>
      </Card>

      <Card className="md:col-span-2 lg:col-span-4">
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle className="text-sm font-medium">Total Orders</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex items-baseline gap-4">
            <div className="text-3xl font-bold">{analytics.totalOrders}</div>
            {totalChange !== 0 && (
              <Badge variant={totalChange > 0 ? 'default' : 'secondary'}>
                {totalChange > 0 ? (
                  <TrendingUp className="w-3 h-3 mr-1" />
                ) : (
                  <TrendingDown className="w-3 h-3 mr-1" />
                )}
                {totalChange > 0 ? '+' : ''}{totalChange} vs previous period
              </Badge>
            )}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}

function getBestPriceRange(priceRangeCounts: AnalyticsResult['priceRangeCounts']): { range: string; count: number } {
  const ranges = [
    { range: '0-200', count: priceRangeCounts['0-200'] },
    { range: '201-400', count: priceRangeCounts['201-400'] },
    { range: '401-600', count: priceRangeCounts['401-600'] },
  ];

  return ranges.reduce((best, current) => 
    current.count > best.count ? current : best
  );
}
