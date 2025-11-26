'use client';

import { Line, LineChart as RechartsLineChart, CartesianGrid, XAxis, YAxis, Tooltip } from 'recharts';
import {
  ChartContainer,
  ChartTooltipContent,
  type ChartConfig,
} from '@/components/ui/chart';
import { GrowthRecord } from '@/lib/types';

interface GrowthChartProps {
  data: GrowthRecord[];
}

const chartConfig = {
  weight: {
    label: 'Peso (kg)',
    color: 'hsl(var(--chart-1))',
  },
} satisfies ChartConfig;

export function GrowthChart({ data }: GrowthChartProps) {
  if (data.length === 0) {
    return (
        <div className="flex h-[250px] w-full items-center justify-center rounded-lg border-2 border-dashed bg-card-foreground/5">
            <p className="text-sm text-muted-foreground">No hay suficientes datos para mostrar el gráfico.</p>
        </div>
    )
  }

  const chartData = data.map(record => ({
      ...record,
      label: `${record.ageInMonths}m`
  }));

  return (
    <ChartContainer config={chartConfig} className="min-h-[250px] w-full">
      <RechartsLineChart
        data={chartData}
        margin={{
          top: 5,
          right: 20,
          left: -10,
          bottom: 5,
        }}
      >
        <CartesianGrid strokeDasharray="3 3" vertical={false} />
        <XAxis 
            dataKey="label"
            tickLine={false}
            axisLine={false}
            tickMargin={8}
        />
        <YAxis 
            domain={['dataMin - 1', 'dataMax + 1']}
            tickLine={false}
            axisLine={false}
            tickMargin={8}
            unit="kg"
        />
        <Tooltip cursor={true} content={<ChartTooltipContent />} />
        <Line type="monotone" dataKey="weight" stroke="var(--color-weight)" strokeWidth={2} dot={{r: 4, fill: "var(--color-weight)"}} activeDot={{r: 6}} />
      </RechartsLineChart>
    </ChartContainer>
  );
}
