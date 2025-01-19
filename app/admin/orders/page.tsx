import { OrdersAllList } from "@/components/orders-all-list";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { getOrders } from "@/lib/firebase/firestore";
import { Select } from "@radix-ui/react-select";
import { DocumentData } from "firebase/firestore";
import { Search } from "lucide-react";

export default async function Page() {
    const orders: DocumentData[] = await getOrders();
    function serializeOrders (orders: DocumentData[]){
        return orders.map((order) => ({
            id: order.id,
            table: order.table,
            subtotal: order.subtotal,
            createdAt: order.createdAt,
            total: order.total,
            customerEmail: order.customerEmail,
            status: order.status,
            tableId: order.tableId,
            customerPhoto: order.customerPhoto,
            customerName: order.customerName,
            items: order.items,
            rate: order.rate,
            numberOrder: order.numberOrder
        }));
    }
    return (
        <main className="p-5">
            <Card className="p-5 space-y-4">
                <div className="flex items-center justify-between p-0 gap-4">
                    <div className="flex w-full lg:max-w-screen-md relative">
                        <Input placeholder="Pesquisar pedido" />
                        <Button size="icon" className="absolute right-0">
                            <Search size={18} />
                        </Button>
                    </div>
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
                <OrdersAllList initialOrders={serializeOrders(orders)} />
            </Card>
        </main>
    )
}