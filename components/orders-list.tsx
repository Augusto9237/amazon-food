'use client'
import {
    Accordion,
    AccordionContent,
    AccordionItem,
    AccordionTrigger,
} from "@/components/ui/accordion"
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { getOrdersSnapshot } from "@/lib/firebase/firestore";
import { formaterCurrency } from "@/utils/formater-currency";
import { DocumentData } from "firebase/firestore";
import { useSession } from "next-auth/react";
import { useEffect, useState } from "react";

interface OrderListProps {
    initialOrders: DocumentData[]
}

export function OrderList({ initialOrders }: OrderListProps) {
    const [orders, setOrders] = useState(initialOrders)
    const {data: session} = useSession()

    useEffect(() => {
        const unsubscribe = getOrdersSnapshot((data: DocumentData) => {
            setOrders(data.results)
        }, { email: session?.user?.email });

        return () => {
            if (unsubscribe) {
                unsubscribe();
            }
        };
    }, []);

    return (
        <div className="flex flex-col gap-4">
            {orders.map((order, i) => (
                <Card key={i} className="p-5">
                    <Badge variant={order.status === 'onHold' && 'secondary' || order.status === 'inPreparation' && 'sent' || order.status === 'ready' && 'success' || order.status === 'paid' && 'finished' || 'default'}>
                        {order.status === 'onHold' && 'Em espera' || order.status === 'inPreparation' && 'Em preparação' || order.status === 'ready' && 'Pronto' || order.status === 'paid' && 'Pago' || order.status === 'finished' && 'Finalizado'}
                    </Badge>

                    <h2 className="font-semibold my-3 text-secondary-foreground">Nº Pedido {order.numberOrder}</h2>

                    <Separator />

                    <Accordion type="single" collapsible>
                        <AccordionItem value="item-1">
                            <AccordionTrigger>
                                <span className="text-sm text-foreground decoration-transparent">
                                    {order.items.length} item
                                </span>
                            </AccordionTrigger>
                            <AccordionContent>
                                {order.items.map((item: DocumentData, index: number) => (
                                    <div key={index} className="flex gap-2 items-center w-full">
                                        <span className="bg-foreground text-background rounded-full text-center text-xs  px-2 py-1">
                                            {item.quantity}
                                        </span>

                                        <span className="text-sm text-justify text-foreground w-full">
                                            {item.product.name}
                                        </span>

                                        <span className="text-sm text-end text-foreground ">
                                            {formaterCurrency(Number(item.product.price))}
                                        </span>
                                    </div>
                                ))}
                            </AccordionContent>
                        </AccordionItem>
                    </Accordion>

                    <span className="mt-3 font-semibold text-secondary-foreground">
                        {formaterCurrency(order.total)}
                    </span>

                </Card>
            ))}
        </div>
    )
}