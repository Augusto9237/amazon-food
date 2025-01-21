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
import { DocumentData } from "firebase/firestore";
import { useEffect, useState } from "react";
import { getOrdersSnapshot } from "@/lib/firebase/firestore";
import { formaterCurrency } from "@/utils/formater-currency";

const chartConfig = {
  desktop: {
    label: "R$ ",
    color: "hsl(var(--primary))",
  },
} satisfies ChartConfig;

const months = [
  { id: 1, name: "Janeiro" },
  { id: 2, name: "Fevereiro" },
  { id: 3, name: "Março" },
  { id: 4, name: "Abril" },
  { id: 5, name: "Maio" },
  { id: 6, name: "Junho" },
  { id: 7, name: "Julho" },
  { id: 8, name: "Agosto" },
  { id: 9, name: "Setembro" },
  { id: 10, name: "Outubro" },
  { id: 11, name: "Novembro" },
  { id: 12, name: "Dezembro" },
];

const now = new Date();
const currentYear = now.getFullYear();
const currentMonth = now.getMonth() + 1;


interface GroupedOrders {
  date: string;
  total: number;
  totalLabel: string;
}

export function ChartSales() {
  const [orders, setOrders] = useState<DocumentData[]>([]);
  const [groupedOrders, setGroupedOrders] = useState<GroupedOrders[]>([]);
  const [month, setMonth] = useState(currentMonth);

  useEffect(() => {
    const unsubscribe = getOrdersSnapshot((data: DocumentData) => {
      setOrders(data.results);
    }, { month: month });

    return () => {
      if (unsubscribe) {
        unsubscribe();
      }
    };
  }, [month]);

  useEffect(() => {
    function groupOrdersByDate(orders: DocumentData[]): GroupedOrders[] {
      // Agrupando as ordens por data
      const grouped = orders.reduce(
        (acc: Record<string, DocumentData[]>, order: DocumentData) => {
          const date = new Date(order.createdAt);
          // Extraímos apenas o dia do mês
          const dayOfMonth = date.getDate(); // Pega o dia do mês (1 a 31)

          // Usamos o dia como chave
          const dateKey = dayOfMonth.toString().padStart(2, "0"); // Formata o dia com 2 dígitos (por exemplo, "01" para o primeiro dia)

          if (!acc[dateKey]) {
            acc[dateKey] = [];
          }
          acc[dateKey].push(order);

          return acc;
        },
        {}
      );

      // Convertendo o objeto para um array de objetos no formato desejado com soma total
      return Object.keys(grouped).map((date) => {
        const orders = grouped[date];
        const total = orders.reduce((sum, order) => sum + order.total, 0); // Soma do total de cada ordem do dia

        return {
          date,
          total: total,
          totalLabel: formaterCurrency(total), // Incluindo a soma do total
        };
      });
    }

    const grouped = groupOrdersByDate(orders);
    setGroupedOrders(grouped);
  }, [orders]);

  return (
    <Card className="w-full h-full p-5">
      <CardHeader className="flex flex-row justify-between items-start p-0">
        <div className="space-y-2">
          <CardTitle>Vendas Diárias</CardTitle>
          <CardDescription>{months[month - 1].name} - {currentYear}</CardDescription>
        </div>
        <Select onValueChange={(value) => setMonth(Number(value))}>
          <SelectTrigger className="w-[180px] -mt-4">
            <SelectValue placeholder="Selecione um mês" />
          </SelectTrigger>
          <SelectContent>
            {months.map((month) => (
              <SelectItem key={month.id} value={`${month.id}`}>
                {month.name}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </CardHeader>
      <CardContent className="p-0">
        <ChartContainer
          config={chartConfig}
          className="max-md:h-[300px] max-lg:h-[400px] h-[600px] w-full"
        >
          <BarChart
            accessibilityLayer
            data={groupedOrders}
            margin={{
              top: 18,
            }}
          >
            <CartesianGrid vertical={false} />
            <XAxis
              dataKey="date"
              tickLine={false}
              tickMargin={10}
              axisLine={false}
              tickFormatter={(value) => value.slice(0, 3)}
            />
            <ChartTooltip
              cursor={false}
              content={<ChartTooltipContent hideLabel />}
            />
            <Bar dataKey="total" fill="var(--color-desktop)" radius={8}>
              <LabelList
                position="top"
                offset={12}
                className="fill-foreground"
                fontSize={12}
                dataKey={"totalLabel"}
              />
            </Bar>
          </BarChart>
        </ChartContainer>
      </CardContent>
    </Card>
  );
}
