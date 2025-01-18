import { ChartSales } from "@/components/chart-sales";
import { OrderCountCard } from "@/components/orders-count-card";
import { RecentSales } from "@/components/recent-sales";
import { RecipeCard } from "@/components/recipe-card";
import { Card, CardContent, CardFooter, CardHeader } from "@/components/ui/card";
import { getOrders } from "@/lib/firebase/firestore";
import { getAllUsers } from "@/lib/firebase/users";
import { DocumentData } from "firebase/firestore";
import { TrendingUp, Users } from "lucide-react";
import Link from "next/link";

export default async function Page() {
    const orders: DocumentData[] = await getOrders();
    const customers: DocumentData[] = await getAllUsers();

    return (
        <main className="p-5 space-y-4">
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
                        <h1 className="font-semibold mt-2">Ativos</h1>
                        <TrendingUp size={16} />
                    </CardHeader>
                    <CardContent className=" max-h-[32px]">
                        <span className="text-xl font-bold">+12.234</span>
                    </CardContent>
                    <CardFooter>
                        <p className="text-xs">+201 desde a última hora</p>
                    </CardFooter>
                </Card>
            </section>

            <section className="flex max-lg:flex-col gap-4 h-full">
                <ChartSales />

                <Card className="p-5 w-full lg:max-w-screen-md">
                    <div className="flex w-full justify-between items-center">
                        <h2 className="font-semibold text-secondary-foreground">Pedidos do dia</h2>
                        <Link href="/admin/orders" className="text-sm text-primary">Ver todos</Link>
                    </div>
                    <RecentSales />
                </Card>

            </section>
        </main>
    )
}