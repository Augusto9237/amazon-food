import { ChartSales } from "@/components/chart-sales";
import { OrderCountCard } from "@/components/orders-count-card";
import { RecentSales } from "@/components/recent-sales";
import { RecipeCard } from "@/components/recipe-card";
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { getOrders, getTables } from "@/lib/firebase/firestore-admin";
import { getAllUsers } from "@/lib/firebase/users";
import type { DocumentData } from "firebase/firestore";
import { ChevronRight, TrendingUp, Users } from "lucide-react";
import Link from "next/link";

export default async function Page() {
  const orders: DocumentData[] = await getOrders();
  const customers: DocumentData[] = await getAllUsers();
  const tables: DocumentData[] = await getTables()

  return (
    <main className="p-5 space-y-4 max-h-screen">
      <section className="grid grid-cols-4 max-lg:grid-cols-2 gap-4">
        <RecipeCard orders={orders} />
        <Card>
          <CardHeader className="flex flex-row items-center justify-between max-h-[34px]">
            <h1 className="font-semibold mt-2">Clientes</h1>
            <Users size={16} />
          </CardHeader>
          <CardContent className=" max-h-[32px]">
            <span className="text-xl font-bold">{customers.length}</span>
          </CardContent>
          <CardFooter>
            <p className="text-xs">+180,1% em relação ao mês passado</p>
          </CardFooter>
        </Card>

        <OrderCountCard orders={orders} />

        <Card>
          <CardHeader className="flex flex-row items-center justify-between max-h-[34px]">
            <h1 className="font-semibold mt-2">Mesas Ocupadas</h1>
            <TrendingUp size={16} />
          </CardHeader>
          <CardContent className=" max-h-[32px]">
            <span className="text-xl font-bold">{tables.filter(table => table.status === true).length}</span>
          </CardContent>
          <CardFooter>
            <p className="text-xs">{tables.length} mesas totais</p>
          </CardFooter>
        </Card>
      </section>

      <section className="flex max-lg:flex-col gap-4 flex-1 max-h-600px">
        <ChartSales />

        <Card className="p-5 w-full lg:max-w-[660px]">
          <div className="flex w-full justify-between items-center">
            <CardTitle>Pedidos do dia</CardTitle>
            <Link
              href="/admin/orders"
              className="text-sm text-primary flex items-center"
            >
              Ver todos
              <ChevronRight size={18} />
            </Link>
          </div>
          <RecentSales />
        </Card>
      </section>
    </main>
  );
}
