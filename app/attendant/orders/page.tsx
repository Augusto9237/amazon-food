import { auth } from "@/auth";
import { OrdersAllListAttendant } from "@/components/orders-all-list-attendant";
import { Spinner } from "@/components/spinner";
import TotalOrdersAttendants from "@/components/total-orders-attendants";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";

import { getOrders } from "@/lib/firebase/firestore-admin";
import { serializeOrders } from "@/utils/serialize-orders";
import { DocumentData } from "firebase/firestore";
import { Search } from "lucide-react";
import { Suspense } from "react";

export default async function Page() {
  const session = await auth();
  const orders: DocumentData[] = await getOrders({ attendantId: session?.user?.id, limit: 12 });

  return (
    <Suspense fallback={
      <div className="w-full h-full flex items-center justify-center"><Spinner /></div>
    }>
      <main className="p-5 w-full max-md:max-w-[100vw] overflow-hidden">
        <Card className="p-5 space-y-4">
          <div className="flex items-center p-0 justify-between gap-4">
            <div className="flex w-full lg:max-w-screen-md relative">
              <Input placeholder="Pesquisar pedido" />
              <Button size="icon" className="absolute right-0">
                <Search size={18} />
              </Button>
            </div>

            <TotalOrdersAttendants initialOrders={serializeOrders(orders)}/>
          </div>
          <OrdersAllListAttendant initialOrders={serializeOrders(orders)} />
        </Card>
      </main>
    </Suspense>
  );
}
