import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { ChartContainer, ChartTooltip, ChartTooltipContent } from '@/components/ui/chart';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, ResponsiveContainer, Cell } from 'recharts';
import type { AnalyticsResult } from '../analyticsTypes';
import type { OrderType } from '@/backend';
import { formatOrderType } from '../../orders/orderTypeUtils';

interface OrdersByTypeChartProps {
  analytics: AnalyticsResult;
  activeFilter: OrderType | null;
}

export function OrdersByTypeChart({ analytics, activeFilter }: OrdersByTypeChartProps) {
  const data = [
    { type: formatOrderType('sales' as OrderType), count: analytics.orderTypesCounts.sales, key: 'sales' },
    { type: formatOrderType('fashion' as OrderType), count: analytics.orderTypesCounts.fashion, key: 'fashion' },
  ];

  const hasData = data.some((d) => d.count > 0);

  if (!hasData) {
    return (
      <Card>
        <CardHeader>
          <CardTitle>Orders by Type</CardTitle>
          <CardDescription>Comparison of Services vs Fashion Items orders</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="flex items-center justify-center h-[300px] text-muted-foreground">
            No data available. Add orders to see the chart.
          </div>
        </CardContent>
      </Card>
    );
  }

  const chartConfig = {
    count: {
      label: 'Orders',
      color: 'oklch(var(--chart-1))',
    },
  };

  // Determine colors based on active filter
  const getBarColor = (key: string) => {
    if (!activeFilter) {
      return key === 'sales' ? 'oklch(var(--chart-1))' : 'oklch(var(--chart-2))';
    }
    // Highlight the active filter
    return key === activeFilter ? 'oklch(var(--chart-1))' : 'oklch(var(--muted))';
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle>Orders by Type</CardTitle>
        <CardDescription>
          Comparison of Services vs Fashion Items orders
          {activeFilter && ` (${formatOrderType(activeFilter)} highlighted)`}
        </CardDescription>
      </CardHeader>
      <CardContent>
        <ChartContainer config={chartConfig} className="h-[300px] w-full">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={data}>
              <CartesianGrid strokeDasharray="3 3" className="stroke-muted" />
              <XAxis
                dataKey="type"
                label={{ value: 'Order Type', position: 'insideBottom', offset: -5 }}
                className="text-xs"
              />
              <YAxis
                label={{ value: 'Number of Orders', angle: -90, position: 'insideLeft' }}
                className="text-xs"
              />
              <ChartTooltip content={<ChartTooltipContent />} />
              <Bar dataKey="count" radius={[4, 4, 0, 0]}>
                {data.map((entry) => (
                  <Cell key={entry.key} fill={getBarColor(entry.key)} />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </ChartContainer>
      </CardContent>
    </Card>
  );
}
