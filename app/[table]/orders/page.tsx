
import { auth } from "@/auth";
import { OrderList } from "@/components/orders-list";
import { getOrders } from "@/lib/firebase/firestore-admin";
import { serializeOrders } from "@/utils/serialize-orders";
import type { DocumentData } from "firebase/firestore";
import { redirect } from 'next/navigation'
export default async function Page({
    params,
}: {
    params: Promise<{ table: string }>
}) {
    const table = await params;
    const session = await auth();
    if (!session) {
        redirect(`/${table.table}`)
    }
    const orders: DocumentData[] = await getOrders({ email: session.user?.email });

    return (
        <main className=" flex flex-col  gap-4 w-full h-full min-h-screen overflow-hidden pt-20 pb-24 px-5">
            <div className='flex gap-5 max-sm:gap-3 items-center'>
                <h1 className='font-semibold text-lg md:text-xl text-secondary-foreground'>Meus Pedidos</h1>
            </div>
            <OrderList initialOrders={serializeOrders(orders)} />
        </main>
    )
}