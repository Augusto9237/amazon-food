"use client";
import { Bar, BarChart, CartesianGrid, LabelList, XAxis } from "recharts";

import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  ChartConfig,
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
} from "@/components/ui/chart";
const chartData = [
  { month: "January", desktop: 186 },
  { month: "February", desktop: 305 },
  { month: "March", desktop: 237 },
  { month: "April", desktop: 73 },
  { month: "May", desktop: 209 },
  { month: "June", desktop: 214 },
];

const chartConfig = {
  desktop: {
    label: "Desktop",
    color: "hsl(var(--primary))",
  },
} satisfies ChartConfig;

const months = [
  { id: "1", name: "Janeiro" },
  { id: "2", name: "Fevereiro" },
  { id: "3", name: "Março" },
  { id: "4", name: "Abril" },
  { id: "5", name: "Maio" },
  { id: "6", name: "Junho" },
  { id: "7", name: "Julho" },
  { id: "8", name: "Agosto" },
  { id: "9", name: "Setembro" },
  { id: "10", name: "Outubro" },
  { id: "11", name: "Novembro" },
  { id: "12", name: "Dezembro" },
];

export function ChartSales() {
  return (
    <Card className="w-full h-full">
      <CardHeader className="flex flex-row justify-between items-start p-5">
        <div>
          <CardTitle>Vendas Diárias</CardTitle>
          <CardDescription>Dezembro - 2024</CardDescription>
        </div>
        <Select>
          <SelectTrigger className="w-[180px] -mt-4">
            <SelectValue placeholder="Selecione um mês" />
          </SelectTrigger>
          <SelectContent>
            {months.map((month) => (
              <SelectItem key={month.id} value={month.id}>
                {month.name}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </CardHeader>
      <CardContent>
        <ChartContainer
          config={chartConfig}
          className="max-md:h-[300px] max-lg:h-[400px] h-[600px] w-full"
        >
          <BarChart
            accessibilityLayer
            data={chartData}
            margin={{
              top: 20,
            }}
          >
            <CartesianGrid vertical={false} />
            <XAxis
              dataKey="month"
              tickLine={false}
              tickMargin={10}
              axisLine={false}
              tickFormatter={(value) => value.slice(0, 3)}
            />
            <ChartTooltip
              cursor={false}
              content={<ChartTooltipContent hideLabel />}
            />
            <Bar dataKey="desktop" fill="var(--color-desktop)" radius={8}>
              <LabelList
                position="top"
                offset={12}
                className="fill-foreground"
                fontSize={12}
              />
            </Bar>
          </BarChart>
        </ChartContainer>
      </CardContent>
    </Card>
  );
}
