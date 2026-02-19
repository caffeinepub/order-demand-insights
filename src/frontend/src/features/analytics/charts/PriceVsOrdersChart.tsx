import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { ChartContainer, ChartTooltip, ChartTooltipContent } from '@/components/ui/chart';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, ResponsiveContainer } from 'recharts';
import type { AnalyticsResult } from '../analyticsTypes';

interface PriceVsOrdersChartProps {
  analytics: AnalyticsResult;
}

export function PriceVsOrdersChart({ analytics }: PriceVsOrdersChartProps) {
  const data = Array.from(analytics.perAmountCounts.entries())
    .map(([amount, count]) => ({
      amount: Number(amount),
      count,
    }))
    .sort((a, b) => a.amount - b.amount);

  if (data.length === 0) {
    return (
      <Card>
        <CardHeader>
          <CardTitle>Price vs Number of Orders</CardTitle>
          <CardDescription>Distribution of orders by exact amount</CardDescription>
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

  return (
    <Card>
      <CardHeader>
        <CardTitle>Price vs Number of Orders</CardTitle>
        <CardDescription>Distribution of orders by exact amount</CardDescription>
      </CardHeader>
      <CardContent>
        <ChartContainer config={chartConfig} className="h-[300px] w-full">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={data}>
              <CartesianGrid strokeDasharray="3 3" className="stroke-muted" />
              <XAxis
                dataKey="amount"
                label={{ value: 'Order Amount (INR)', position: 'insideBottom', offset: -5 }}
                className="text-xs"
              />
              <YAxis
                label={{ value: 'Number of Orders', angle: -90, position: 'insideLeft' }}
                className="text-xs"
              />
              <ChartTooltip content={<ChartTooltipContent />} />
              <Bar dataKey="count" fill="var(--color-count)" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </ChartContainer>
      </CardContent>
    </Card>
  );
}
