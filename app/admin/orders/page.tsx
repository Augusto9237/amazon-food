import { OrdersAllList } from "@/components/orders-all-list";
import { Card, CardHeader } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Select } from "@radix-ui/react-select";

export default function Page() {
    return (
        <main className="p-5 space-y-4">
            <Card className="p-5">
                <CardHeader className="flex flex-row items-center justify-between p-0">
                    <Input placeholder="Pesquisar pedidos" className="max-w-screen-md" />
                    <Select>
                        <SelectTrigger className="w-[120px]">
                            <SelectValue placeholder="Filtrar por" />
                        </SelectTrigger>
                        <SelectContent>
                            <SelectItem value="light">Cliente</SelectItem>
                            <SelectItem value="dark">Mesa</SelectItem>
                        </SelectContent>
                    </Select>
                </CardHeader>

                <OrdersAllList />
            </Card>
        </main>
    )
}