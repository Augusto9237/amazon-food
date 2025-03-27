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
import { Spinner } from "./spinner";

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
  const [loading, setLoading] = useState(false)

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
    // Função que agrupa as ordens por data
    function groupOrdersByDate(orders: DocumentData[]): Record<string, DocumentData[]> {
      return orders.reduce((acc: Record<string, DocumentData[]>, order: DocumentData) => {
        const dayOfMonth = extractDayFromOrder(order);
        acc[dayOfMonth] = acc[dayOfMonth] || [];
        acc[dayOfMonth].push(order);
        return acc;
      }, {});
    }

    // Função que extrai o dia do mês do campo `createdAt` de um pedido
    function extractDayFromOrder(order: DocumentData): string {
      const date = new Date(order.createdAt);
      return date.getDate().toString().padStart(2, "0"); // Retorna o dia com dois dígitos
    }

    // Função que calcula o total para um grupo de pedidos e retorna o objeto formatado
    function calculateGroupedOrder(date: string, orders: DocumentData[]): GroupedOrders {
      const total = orders.reduce((sum, order) => sum + order.total, 0);
      return {
        date,
        total,
        totalLabel: formaterCurrency(total), // Formata o total
      };
    }

    // Função que ordena o array de objetos por data
    function sortGroupedOrdersByDate(groupedOrders: GroupedOrders[]): GroupedOrders[] {
      return groupedOrders.sort((a, b) => Number(a.date) - Number(b.date));
    }

    // Função principal que coordena o agrupamento, cálculo e ordenação
    function processOrders(orders: DocumentData[]): GroupedOrders[] {
      const groupedByDate = groupOrdersByDate(orders);
      const groupedOrders = Object.keys(groupedByDate).map(date =>
        calculateGroupedOrder(date, groupedByDate[date])
      );
      return sortGroupedOrdersByDate(groupedOrders);
    }

    const fetchAndGroupOrders = async () => {
      setLoading(true); // Inicia o loading quando a função começa
      const grouped = processOrders(orders);
      setGroupedOrders(grouped);
      setLoading(false); // Finaliza o loading após o processamento
    };

    fetchAndGroupOrders();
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
        {loading && (
          <div className="flex justify-center items-center h-full flex-1">
            <Spinner />
          </div>
        )}

        {!loading && (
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
                className="max-sm:text-[8px]"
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
                  className="fill-foreground max-sm:text-[8px]"
                  dataKey={"totalLabel"}
                />
              </Bar>
            </BarChart>
          </ChartContainer>
        )}
      </CardContent>
    </Card>
  );
}
