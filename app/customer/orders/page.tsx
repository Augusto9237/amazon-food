
import { OrderList } from "@/components/orders-list";
import { getOrders } from "@/lib/firebase/firestore";
import { getAuthenticatedAppForUser } from "@/lib/firebase/serverApp";
import { DocumentData, getFirestore } from "firebase/firestore";

export default async function Page() {
    const { firebaseServerApp } = await getAuthenticatedAppForUser();
    const orders: DocumentData[] = await getOrders(getFirestore(firebaseServerApp), { email: 'augusto.souza8330@gmail.com' });

    return (
        <main className=" flex flex-col  gap-4 w-full h-full min-h-screen overflow-hidden pt-20 pb-24 px-5">
            <div className='flex gap-5 max-sm:gap-3 items-center'>
                <h1 className='font-semibold text-lg md:text-xl text-secondary-foreground'>Meus Pedidos</h1>
            </div>
            <OrderList initialOrders={orders} />
           
        </main>
    )
}