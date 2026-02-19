import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { ChartContainer, ChartTooltip, ChartTooltipContent } from '@/components/ui/chart';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, ResponsiveContainer } from 'recharts';
import type { AnalyticsResult } from '../analyticsTypes';

interface PriceRangeDemandChartProps {
  analytics: AnalyticsResult;
}

export function PriceRangeDemandChart({ analytics }: PriceRangeDemandChartProps) {
  const data = [
    { range: '₹0-200', count: analytics.priceRangeCounts['0-200'] },
    { range: '₹201-400', count: analytics.priceRangeCounts['201-400'] },
    { range: '₹401-600', count: analytics.priceRangeCounts['401-600'] },
  ];

  const hasData = data.some((d) => d.count > 0);

  if (!hasData) {
    return (
      <Card>
        <CardHeader>
          <CardTitle>Price Range Demand</CardTitle>
          <CardDescription>Orders grouped by price ranges</CardDescription>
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
      color: 'oklch(var(--chart-2))',
    },
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle>Price Range Demand</CardTitle>
        <CardDescription>Orders grouped by price ranges</CardDescription>
      </CardHeader>
      <CardContent>
        <ChartContainer config={chartConfig} className="h-[300px] w-full">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={data}>
              <CartesianGrid strokeDasharray="3 3" className="stroke-muted" />
              <XAxis
                dataKey="range"
                label={{ value: 'Price Range (INR)', position: 'insideBottom', offset: -5 }}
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
