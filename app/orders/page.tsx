import {
    Accordion,
    AccordionContent,
    AccordionItem,
    AccordionTrigger,
} from "@/components/ui/accordion"
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { getOrders } from "@/lib/firebase/firestore";
import { getAuthenticatedAppForUser } from "@/lib/firebase/serverApp";
import { formaterCurrency } from "@/utils/formater-currency";
import { DocumentData, getFirestore } from "firebase/firestore";
import { Key } from "react";

export default async function Page() {
    const { firebaseServerApp } = await getAuthenticatedAppForUser();
    const orders = await getOrders(getFirestore(firebaseServerApp), { email: 'augusto.souza8330@gmail.com' });

    return (
        <main className=" flex flex-col  gap-4 w-full h-full min-h-screen overflow-hidden justify-center pt-20 pb-12 px-5">
            <div className='flex gap-5 max-sm:gap-3 items-center'>
                <h1 className='font-semibold text-lg md:text-xl text-secondary-foreground'>Meus Pedidos</h1>
            </div>

            <div className="flex flex-col gap-4">
                {orders.map((order) => (
                    <Card key={order.id} className="p-5 ">
                        <Badge variant="sent">
                            {order.status}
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
                                    {order.items.map((item: DocumentData) => (
                                        <div key={item.id} className="flex gap-2 items-center w-full">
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
        </main>
    )
}