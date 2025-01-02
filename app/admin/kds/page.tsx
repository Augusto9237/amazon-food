'use client'
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardFooter, CardHeader} from "@/components/ui/card";
import { getOrdersSnapshot } from "@/lib/firebase/firestore";
import { formaterCurrency } from "@/utils/formater-currency";
import { DocumentData, getFirestore } from "firebase/firestore";
import { CircleCheckBig, Clock2, CookingPot } from "lucide-react";
import { useState, useEffect } from "react";

export default function page() {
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
            <div className="grid grid-cols-3 gap-5">
                <div className="space-y-4">
                    <header className="flex justify-between items-center border-b-2 border-secondary bg-secondary/75 p-4">
                        <h2 className="flex gap-2 items-center font-semibold">
                            <Clock2 size={16} />
                            Em Espera
                        </h2>

                        <Badge  className="rounded-full py-1 bg-white hover:bg-white/70 text-secondary-foreground">
                            {onHoldFilter.length}
                        </Badge>
                    </header>

                    <div>
                        {onHoldFilter.map((order) => (
                            <Card key={order.id} className="px-4  border-l-4 border-l-secondary">
                                <CardHeader className="px-0 py-2 flex-row justify-between items-center border-b border-muted">
                                    <h2 className="mt-1 text-sm font-semibold text-secondary-foreground ">
                                        Pedido Nº {order.numberOrder}
                                    </h2>
                                    <Badge variant="secondary">
                                        11:00
                                    </Badge>
                                </CardHeader>
                                <CardContent className="px-0 py-2">
                                    <div>
                                        <div className="font-semibold text-xs text-secondary-foreground">
                                            Cliente: <span className="font-normal">{order.customerName}</span>
                                        </div>
                                        <div className="font-semibold text-xs text-secondary-foreground">
                                            Mesa: <span className="font-normal">{order.table}</span>
                                        </div>
                                        <div className="font-semibold text-xs text-secondary-foreground">
                                            Qtd Itens: <span className="font-normal">{order.items.length}</span>
                                        </div>
                                    </div>
                                </CardContent>
                                <CardFooter className="px-0 py-2 border-t border-muted">
                                    <div className="flex justify-between items-center text-sm text-secondary-foreground w-full">
                                        <span>Total:</span>
                                        <span className="font-semibold">{formaterCurrency(order.total)}</span>
                                    </div>
                                </CardFooter>
                            </Card>
                        ))}
                    </div>
                </div>

                <div className="space-y-4">
                    <header className="flex justify-between items-center border-b-2 border-yellow-500 bg-yellow-100 p-4">
                        <h2 className="flex gap-2 items-center font-semibold text-yellow-500">
                            <CookingPot size={16} />
                            Em Preparação
                        </h2>

                        <Badge variant="sent" className="rounded-full py-1">
                            {inPreparationFilter.length}
                        </Badge>
                    </header>

                    <div>
                        {inPreparationFilter.map((order) => (
                            <Card key={order.id} className="px-4  border-l-4 border-l-yellow-500">
                                <CardHeader className="px-0 py-2 flex-row justify-between items-center border-b border-muted">
                                    <h2 className="mt-1 text-sm font-semibold text-secondary-foreground ">
                                        Pedido Nº {order.numberOrder}
                                    </h2>
                                    <Badge variant="sent">
                                        11:00
                                    </Badge>
                                </CardHeader>
                                <CardContent className="px-0 py-2">
                                    <div>
                                        <div className="font-semibold text-xs text-secondary-foreground">
                                            Cliente: <span className="font-normal">{order.customerName}</span>
                                        </div>
                                        <div className="font-semibold text-xs text-secondary-foreground">
                                            Mesa: <span className="font-normal">{order.table}</span>
                                        </div>
                                        <div className="font-semibold text-xs text-secondary-foreground">
                                            Qtd Itens: <span className="font-normal">{order.items.length}</span>
                                        </div>
                                    </div>
                                </CardContent>
                                <CardFooter className="px-0 py-2 border-t border-muted">
                                    <div className="flex justify-between items-center text-sm text-secondary-foreground w-full">
                                        <span>Total:</span>
                                        <span className="font-semibold">{formaterCurrency(order.total)}</span>
                                    </div>
                                </CardFooter>
                            </Card>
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

                    <div>
                        {readyFilter.map((order) => (
                            <Card key={order.id} className="px-4  border-l-4 border-l-sky-500 ">
                                <CardHeader className="px-0 py-2 flex-row justify-between items-center border-b border-muted">
                                    <h2 className="mt-1 text-sm font-semibold text-secondary-foreground ">
                                        Pedido Nº {order.numberOrder}
                                    </h2>
                                    <Badge variant="success">
                                        11:00
                                    </Badge>
                                </CardHeader>
                                <CardContent className="px-0 py-2">
                                    <div>
                                        <div className="font-semibold text-xs text-secondary-foreground">
                                            Cliente: <span className="font-normal">{order.customerName}</span>
                                        </div>
                                        <div className="font-semibold text-xs text-secondary-foreground">
                                            Mesa: <span className="font-normal">{order.table}</span>
                                        </div>
                                        <div className="font-semibold text-xs text-secondary-foreground">
                                            Qtd Itens: <span className="font-normal">{order.items.length}</span>
                                        </div>
                                    </div>
                                </CardContent>
                                <CardFooter className="px-0 py-2 border-t border-muted">
                                    <div className="flex justify-between items-center text-sm text-secondary-foreground w-full">
                                        <span>Total:</span>
                                        <span className="font-semibold">{formaterCurrency(order.total)}</span>
                                    </div>
                                </CardFooter>
                            </Card>
                        ))}
                    </div>
                </div>
            </div>
        </main>
    )
}
