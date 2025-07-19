"use client";

import { useEffect, useState } from 'react';
import { Area, AreaChart, CartesianGrid, XAxis, YAxis, Tooltip, ResponsiveContainer } from 'recharts';
import { ChartTooltipContent, ChartContainer, ChartConfig } from '@/components/ui/chart';

const initialData = Array.from({ length: 50 }, (_, i) => ({
  time: i,
  price: 68000 + Math.random() * 500 - 250,
}));

const chartConfig = {
  price: {
    label: "Price",
    color: "hsl(var(--primary))",
  },
} satisfies ChartConfig;

export function LivePriceChart() {
  const [data, setData] = useState(initialData);

  useEffect(() => {
    const interval = setInterval(() => {
      setData(prevData => {
        const lastDataPoint = prevData[prevData.length - 1];
        const newDataPoint = {
          time: lastDataPoint.time + 1,
          price: lastDataPoint.price + Math.random() * 200 - 100,
        };
        const newData = [...prevData.slice(1), newDataPoint];
        return newData;
      });
    }, 2000);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="w-full h-[400px]">
      <ChartContainer config={chartConfig} className="w-full h-full">
        <ResponsiveContainer>
          <AreaChart
            data={data}
            margin={{ top: 5, right: 20, left: 10, bottom: 0 }}
          >
            <defs>
              <linearGradient id="colorPrice" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="var(--color-price)" stopOpacity={0.8}/>
                <stop offset="95%" stopColor="var(--color-price)" stopOpacity={0}/>
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" vertical={false} />
            <XAxis dataKey="time" tickLine={false} axisLine={false} tick={false} />
            <YAxis
              domain={['dataMin - 200', 'dataMax + 200']}
              tickLine={false}
              axisLine={false}
              tickMargin={8}
              tickFormatter={(value) => `$${Number(value).toLocaleString(undefined, {minimumFractionDigits: 0})}`}
            />
            <Tooltip
              cursor={true}
              content={<ChartTooltipContent
                  indicator="dot"
                  formatter={(value) => `$${Number(value).toLocaleString(undefined, {minimumFractionDigits: 2})}`}
              />}
            />
            <Area
              type="monotone"
              dataKey="price"
              stroke="var(--color-price)"
              strokeWidth={2}
              fillOpacity={1}
              fill="url(#colorPrice)"
            />
          </AreaChart>
        </ResponsiveContainer>
      </ChartContainer>
    </div>
  );
}
