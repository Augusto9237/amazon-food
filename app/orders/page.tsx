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
import { formaterCurrency } from "@/utils/formater-currency";

export default async function Page() {
    const order = await getOrders("augusto.souza8330@gmail.com");
    console.log(order)  
    return (
        <main className=" flex flex-col  gap-4 w-full h-full min-h-screen overflow-hidden justify-center pt-20 pb-12 px-5">
            <div className='flex gap-5 max-sm:gap-3 items-center'>
                <h1 className='font-semibold text-lg md:text-xl text-secondary-foreground'>Meus Pedidos</h1>
            </div>

            <div className="flex flex-col gap-4">
                {Array.from({ length: 5 }).map((_, i) => (
                    <Card key={i} className="p-5 ">
                        <Badge>
                            Em preparação
                        </Badge>

                        <h2 className="font-semibold my-3 text-secondary-foreground">Nº Pedido 1235</h2>

                        <Separator />

                        <Accordion type="single" collapsible>
                            <AccordionItem value="item-1">
                                <AccordionTrigger>
                                    <span className="text-sm text-foreground decoration-transparent">
                                        5 itens
                                    </span>
                                </AccordionTrigger>
                                <AccordionContent>
                                    {Array.from({ length: 5 }).map((ingredient, index) => (
                                        <p key={index} className="text-sm text-justify">
                                            item pedido
                                        </p>
                                    ))}
                                </AccordionContent>
                            </AccordionItem>
                        </Accordion>

                        <span className="mt-3 font-semibold text-secondary-foreground">
                            {formaterCurrency(100)}
                        </span>

                    </Card>
                ))}
            </div>
        </main>
    )
}