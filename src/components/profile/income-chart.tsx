"use client"

import { Bar, BarChart, CartesianGrid, XAxis, YAxis } from "recharts"

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
} from "@/components/ui/chart"

const chartData = [
  { month: "Январь", income: 1860 },
  { month: "Февраль", income: 2050 },
  { month: "Март", income: 2370 },
  { month: "Апрель", income: 1990 },
  { month: "Май", income: 2540 },
  { month: "Июнь", income: 2800 },
]

const chartConfig = {
  income: {
    label: "Доход",
    color: "hsl(var(--primary))",
  },
}

export default function IncomeChart() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Статистика доходов</CardTitle>
        <CardDescription>Ваш доход за последние 6 месяцев</CardDescription>
      </CardHeader>
      <CardContent>
        <ChartContainer config={chartConfig} className="min-h-[300px] w-full">
          <BarChart accessibilityLayer data={chartData}>
            <CartesianGrid vertical={false} />
            <XAxis
              dataKey="month"
              tickLine={false}
              tickMargin={10}
              axisLine={false}
              tickFormatter={(value) => value.slice(0, 3)}
            />
            <YAxis 
              tickLine={false}
              axisLine={false}
              tickMargin={10}
              tickFormatter={(value) => `$${value}`}
            />
            <ChartTooltip content={<ChartTooltipContent />} />
            <Bar dataKey="income" fill="var(--color-income)" radius={4} />
          </BarChart>
        </ChartContainer>
      </CardContent>
    </Card>
  )
}
