import {
    Dialog,
    DialogContent,
    DialogFooter,
    DialogHeader,
    DialogTitle,
    DialogTrigger,
} from "@/components/ui/dialog";
import { Card, CardContent, CardFooter, CardHeader } from "@/components/ui/card";
import { updateStatusOrder } from "@/lib/firebase/firestore";
import { DocumentData } from "firebase/firestore";
import { Badge } from "./ui/badge";
import { formatTime } from "@/utils/formater-date";
import { formaterCurrency } from "@/utils/formater-currency";
import { Separator } from "@/components/ui/separator";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { CircleCheckBig, CookingPot } from "lucide-react";

interface ModalViewOrderProps {
    order: DocumentData;
}

export function ModalViewOrder({ order }: ModalViewOrderProps) {
    console.log(order);
    async function handleUpdateStatusOrder(order: DocumentData, status: string) {
        try {
            await updateStatusOrder(order.id, status);
        } catch (error) {
            console.error("Erro ao atualizar o status do pedido:", error);
        }
    }
    return (
        <Dialog>
            <DialogTrigger asChild>
                <Card key={order.id} className={cn("px-4 border-l-4", order.status === "onHold" && "border-l-secondary", order.status === 'inPreparation' && "border-l-yellow-500", order.status === 'ready' && "border-l-sky-500")}>
                    <CardHeader className="px-0 py-2 flex-row justify-between items-center border-b border-muted">
                        <h2 className="mt-1 text-sm font-semibold text-secondary-foreground ">
                            Pedido Nº {order.numberOrder}
                        </h2>
                        <Badge variant={order.status === 'ready' && 'success' || order.status === 'inPreparation' && 'sent' || 'secondary'}>
                            {formatTime(order.createdAt)}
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
                    {order.items.map((item: DocumentData, i: number) => (
                        <div key={i}>
                            <div className="grid grid-cols-5">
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
                            <div>
                                {item.product.excludedIngredients.length > 0 && (
                                    <div className="text-xs text-muted-foreground flex gap-2 items-center">
                                        <span>Excluír:</span>
                                        {item.product.excludedIngredients.map((ingredient: string, i: number) => (
                                            <span key={i} className="text-muted-foreground line-through">
                                                {ingredient}{i < item.product.excludedIngredients.length - 1 ? ', ' : ''}
                                            </span>
                                        ))}
                                    </div>
                                )}
                            </div>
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
                    {order.status !== 'ready' && (
                        <Button className={cn('', order.status === 'onHold' && "bg-yellow-500 hover:bg-yellow-600 border-0", order.status === 'inPreparation' && 'bg-sky-500 hover:bg-sky-600')} onClick={() => handleUpdateStatusOrder(order, order.status === 'onHold' && 'inPreparation' || order.status === 'inPreparation' && 'ready' || 'onHold')}>
                            {order.status === 'onHold' && (
                                <>
                                    <CookingPot size={14} />
                                    Iniciar Preparação
                                </>
                            )}
                            {order.status === 'inPreparation' && (
                                <>
                                    <CircleCheckBig size={14} />
                                    Pedido Pronto
                                </>
                            )}
                        </Button>
                    )}
                </DialogFooter>
            </DialogContent>
        </Dialog>
    )
}