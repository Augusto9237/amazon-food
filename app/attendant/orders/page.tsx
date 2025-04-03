import { OrdersAllList } from "@/components/orders-all-list";
import { Spinner } from "@/components/spinner";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";

import { getOrders, getUsers } from "@/lib/firebase/firestore";
import { serializeOrders } from "@/utils/serialize-orders";
import { DocumentData } from "firebase/firestore";
import { Search } from "lucide-react";
import { Suspense } from "react";

export default async function Page() {
  const orders: DocumentData[] = await getOrders({ limit: 12 });
  const attendants: DocumentData[] = await getUsers({ role: "attendant" });

  return (
    <Suspense fallback={
      <div className="w-full h-full flex items-center justify-center"><Spinner /></div>
    }>
      <main className="p-5 w-full max-md:max-w-[100vw] overflow-hidden">
        <Card className="p-5 space-y-4">
          <div className="flex items-center p-0 gap-4">
            <div className="flex w-full lg:max-w-screen-md relative">
              <Input placeholder="Pesquisar pedido" />
              <Button size="icon" className="absolute right-0">
                <Search size={18} />
              </Button>
            </div>

            {/* <SelectFilterOrder tables={tables} attendants={attendants} /> */}
          </div>
          <OrdersAllList initialOrders={serializeOrders(orders)} attendants={attendants} />
        </Card>
      </main>
    </Suspense>
  );
}
