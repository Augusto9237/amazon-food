import { OrdersAllList } from "@/components/orders-all-list";
import { Card } from "@/components/ui/card";

export default function Page() {
    return (
        <main className="p-5 space-y-4">
            <Card className="p-5">
                <OrdersAllList />
            </Card>
        </main>
    )
}