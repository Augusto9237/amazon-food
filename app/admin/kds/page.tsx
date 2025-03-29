'use client'
import { ModalViewOrder } from "@/components/modal-view-order";
import { Badge } from "@/components/ui/badge"
import { getOrdersSnapshot } from "@/lib/firebase/firestore";
import { DocumentData } from "firebase/firestore";
import { CircleCheckBig, Clock2, CookingPot } from "lucide-react";
import { useState, useEffect } from "react";

export default function Page() {
    const [orders, setOrders] = useState<DocumentData[]>([])

    useEffect(() => {
        const unsubscribe = getOrdersSnapshot((data: DocumentData) => {
            setOrders(data.results)
        });

        return () => {
            if (unsubscribe) {
                unsubscribe();
            }
        };
    }, []);

    const onHoldFilter = orders.filter((order) => order.status === 'onHold');
    const inPreparationFilter = orders.filter((order) => order.status === 'inPreparation');
    const readyFilter = orders.filter((order) => order.status === 'ready');

    return (
        <main className="p-5 space-y-4 h-full flex-1">
            <div className="grid grid-cols-3 max-md:grid-cols-2 gap-5">
                <div className="space-y-4 flex-1 overflow-hidden">
                    <header className="flex justify-between items-center border-b-2 border-secondary bg-secondary/75 p-4">
                        <h2 className="flex gap-2 items-center font-semibold">
                            <Clock2 size={16} />
                            Espera
                        </h2>

                        <Badge className="rounded-full py-1 bg-white hover:bg-white/70 text-secondary-foreground">
                            {onHoldFilter.length}
                        </Badge>
                    </header>

                    <div className="space-y-4 overflow-y-auto h-full max-h-[80vh] [&::-webkit-scrollbar]:hidden">
                        {onHoldFilter.map((order) => (
                            <ModalViewOrder key={order.id} order={order} />
                        ))}
                    </div>
                </div>

                <div className="space-y-4">
                    <header className="flex justify-between items-center border-b-2 border-yellow-500 bg-yellow-100 p-4">
                        <h2 className="flex gap-2 items-center font-semibold text-yellow-500">
                            <CookingPot size={16} />
                            Preparação
                        </h2>

                        <Badge variant="sent" className="rounded-full py-1">
                            {inPreparationFilter.length}
                        </Badge>
                    </header>

                    <div className="space-y-4 overflow-y-auto h-full max-h-[80vh] [&::-webkit-scrollbar]:hidden">
                        {inPreparationFilter.map((order) => (
                            <ModalViewOrder key={order.id} order={order} />
                        ))}
                    </div>
                </div>

                <div className="space-y-4">
                    <header className="flex justify-between items-center border-b-2 border-sky-600 bg-sky-100 p-4">
                        <h2 className="flex gap-2 items-center font-semibold text-sky-600">
                            <CircleCheckBig size={16} />
                            Pronto
                        </h2>

                        <Badge variant="success" className="rounded-full py-1">
                            {readyFilter.length}
                        </Badge>
                    </header>

                    <div className="space-y-4 overflow-y-auto h-full max-h-[80vh] [&::-webkit-scrollbar]:hidden">
                        {readyFilter.map((order) => (
                            <ModalViewOrder key={order.id} order={order} />
                        ))}
                    </div>
                </div>
            </div>
        </main>
    )
}
