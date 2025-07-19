"use client"

import { Line, LineChart, CartesianGrid, XAxis, YAxis, Tooltip, ResponsiveContainer } from 'recharts';
import { ChartTooltipContent, ChartContainer, ChartConfig } from '@/components/ui/chart';
import type { EquityData } from '@/lib/types';

const chartData: EquityData[] = [
  { date: "Jan", equity: 10000 },
  { date: "Feb", equity: 10500 },
  { date: "Mar", equity: 11200 },
  { date: "Apr", equity: 11000 },
  { date: "May", equity: 11800 },
  { date: "Jun", equity: 12500 },
  { date: "Jul", equity: 13500 },
  { date: "Aug", equity: 14000 },
  { date: "Sep", equity: 15500 },
  { date: "Oct", equity: 16200 },
  { date: "Nov", equity: 17000 },
  { date: "Dec", equity: 18500 },
];

const chartConfig = {
  equity: {
    label: "Equity",
    color: "hsl(var(--primary))",
  },
} satisfies ChartConfig;

export function EquityChart() {
  return (
    <div className="w-full h-[300px]">
        <ChartContainer config={chartConfig} className="w-full h-full">
            <ResponsiveContainer>
                <LineChart
                    data={chartData}
                    margin={{
                        top: 5,
                        right: 10,
                        left: 10,
                        bottom: 0,
                    }}
                >
                    <CartesianGrid vertical={false} strokeDasharray="3 3" />
                    <XAxis dataKey="date" tickLine={false} axisLine={false} tickMargin={8} />
                    <YAxis
                        tickLine={false}
                        axisLine={false}
                        tickMargin={8}
                        tickFormatter={(value) => `$${value / 1000}k`}
                    />
                    <Tooltip
                        cursor={false}
                        content={<ChartTooltipContent
                            indicator="dot"
                            formatter={(value) => `$${Number(value).toLocaleString()}`}
                        />}
                    />
                    <Line
                        dataKey="equity"
                        type="monotone"
                        stroke="var(--color-equity)"
                        strokeWidth={2}
                        dot={false}
                    />
                </LineChart>
            </ResponsiveContainer>
        </ChartContainer>
    </div>
  );
}
