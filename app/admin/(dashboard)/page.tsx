import { ChartSales } from "@/components/chart-sales";
import { RecentSales } from "@/components/recent-sales";
import { Card, CardContent, CardFooter, CardHeader } from "@/components/ui/card";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { DollarSign, ScrollText, TrendingUp, Users } from "lucide-react";

export default async function Page() {
    return (
        <main className="p-5 space-y-4">
            <section className="grid grid-cols-4 max-lg:grid-cols-2 gap-4">
                <Card>
                    <CardHeader className="flex flex-row items-center justify-between max-h-[34px]">
                        <h1 className="font-semibold mt-2">Receita</h1>
                        <DollarSign size={16} />
                    </CardHeader>
                    <CardContent className=" max-h-[32px]">
                        <span className="text-xl font-bold">R$ 1.000,00</span>
                    </CardContent>
                    <CardFooter>
                        <p className="text-xs">+20,1% em relação ao mês passado</p>
                    </CardFooter>
                </Card>
                <Card>
                    <CardHeader className="flex flex-row items-center justify-between max-h-[34px]">
                        <h1 className="font-semibold mt-2">Clientes</h1>
                        <Users size={16} />
                    </CardHeader>
                    <CardContent className=" max-h-[32px]">
                        <span className="text-xl font-bold">+2350</span>
                    </CardContent>
                    <CardFooter>
                        <p className="text-xs">+180,1% em relação ao mês passado</p>
                    </CardFooter>
                </Card>

                <Card>
                    <CardHeader className="flex flex-row items-center justify-between max-h-[34px]">
                        <h1 className="font-semibold mt-2">Pedidos</h1>
                        <ScrollText size={16} />
                    </CardHeader>
                    <CardContent className=" max-h-[32px]">
                        <span className="text-xl font-bold">+12.234</span>
                    </CardContent>
                    <CardFooter>
                        <p className="text-xs">+19% em relação ao mês passado</p>
                    </CardFooter>
                </Card>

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

            <section className="flex max-lg:flex-col gap-4">
                <ChartSales />

                <Card className="p-5 w-full lg:max-w-screen-md">
                    <div className="flex w-full justify-between items-center">
                        <h2 className="font-semibold text-secondary-foreground">Ultimos pedidos</h2>
                        <Select>
                            <SelectTrigger className="w-[120px]">
                                <SelectValue placeholder="Filtrar por" />
                            </SelectTrigger>
                            <SelectContent>
                                <SelectItem value="light">Cliente</SelectItem>
                                <SelectItem value="dark">Mesa</SelectItem>
                            </SelectContent>
                        </Select>

                    </div>
                    <RecentSales />
                </Card>

            </section>
        </main>
    )
}