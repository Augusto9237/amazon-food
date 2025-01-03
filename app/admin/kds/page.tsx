'use client'
import { Badge } from "@/components/ui/badge"
import {
    Dialog,
    DialogContent,
    DialogFooter,
    DialogHeader,
    DialogTitle,
    DialogTrigger,
} from "@/components/ui/dialog";
import { Card, CardContent, CardFooter, CardHeader } from "@/components/ui/card";
import { getOrdersSnapshot, updateStatusOrder } from "@/lib/firebase/firestore";
import { formaterCurrency } from "@/utils/formater-currency";
import { DocumentData, getFirestore } from "firebase/firestore";
import { CircleCheckBig, Clock2, CookingPot } from "lucide-react";
import { useState, useEffect, Key } from "react";
import { Separator } from "@/components/ui/separator";
import { Button } from "@/components/ui/button";



const ModalViewOrder = ({ order }: { order: DocumentData }) => {

    async function handleUpdateStatusOrder(order: DocumentData, status: string) {
        try {
            await updateStatusOrder(order.id, status);
        } catch (error) {

        }
    }
    return (
        <Dialog>
            <DialogTrigger asChild>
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
            </DialogTrigger>

            <DialogContent className="min-h-fit">
                <DialogHeader>
                    <DialogTitle className="text-center">Pedido Nº {order.numberOrder}</DialogTitle>
                    <div className="font-semibold text-sm text-secondary-foreground">
                        Cliente: <span className="font-normal">{order.customerName}</span>
                    </div>
                    <div className="font-semibold text-sm text-secondary-foreground">
                        Mesa: <span className="font-normal">{order.table}</span>
                    </div>
                    <div className="font-semibold text-sm text-secondary-foreground">
                        Atendente: <span className="font-normal">{order.customerName}</span>
                    </div>
                    <Separator />
                </DialogHeader>

                <div className="text-sm text-secondary-foreground">
                    <div className="grid grid-cols-5 text-xs">
                        <span>
                            Qtd
                        </span>
                        <span className="col-span-2">
                            Produto
                        </span>
                        <span>
                            Valor
                        </span>
                        <span className="text-right">
                            Subtotal
                        </span>
                    </div>
                    {order.items.map((item: DocumentData, i: Key) => (
                        <div key={i} className="grid grid-cols-5">
                            <span>
                                x{item.quantity}
                            </span>
                            <span className="col-span-2">
                                {item.product.name}
                            </span>
                            <span>
                                {formaterCurrency(Number(item.product.price))}
                            </span>
                            <span className="text-right">
                                {formaterCurrency(Number(item.quantity) * Number(item.product.price))}
                            </span>
                        </div>
                    ))}
                </div>
                <Separator />
                <div>
                    <div className="text-xs">
                        <div className="flex justify-between border-b border-inherit py-2">
                            Subtotal: <span>{formaterCurrency(Number(order.subtotal))}</span>
                        </div>
                        <div className="flex justify-between border-b border-inherit py-2">
                            Taxa de serviço: <span>{formaterCurrency(Number(order.rate))}</span>
                        </div>
                        <div className="flex justify-between text-sm py-2 text-secondary-foreground">
                            Total: <span className="font-semibold">{formaterCurrency(Number(order.total))}</span>
                        </div>
                    </div>
                </div>
                <DialogFooter className="flex sm:justify-center">
                    <Button className="bg-yellow-500 hover:bg-yellow-600 border-0" onClick={() => handleUpdateStatusOrder(order, order.status === 'onHold' && 'inPreparation' || order.status === 'inPreparation' && 'ready' || 'onHold')}>
                        <CookingPot size={14} />
                        Iniciar Preparação
                    </Button>
                </DialogFooter>
            </DialogContent>
        </Dialog>
    )
}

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

                        <Badge className="rounded-full py-1 bg-white hover:bg-white/70 text-secondary-foreground">
                            {onHoldFilter.length}
                        </Badge>
                    </header>

                    <div>
                        {onHoldFilter.map((order) => (
                            <ModalViewOrder order={order} />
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
