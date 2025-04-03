'use client';

import { useContext, useEffect, useState } from "react";
import { ModalFormNewOrder } from "./modal-form-new-order";
import { ContextPdv } from "@/providers/context-pdv";
import { Separator } from "./ui/separator";
import { Card } from "./ui/card";
import { formaterCurrency } from "@/utils/formater-currency";
import { Button } from "./ui/button";
import { ChevronLeftIcon, ChevronRightIcon, ShoppingCart, Trash2 } from "lucide-react";
import { DocumentData } from "firebase-admin/firestore";
import { createOrder, getTable } from "@/lib/firebase/firestore";
import toast from "react-hot-toast";
import { useSession } from "next-auth/react";
import {
    Sheet,
    SheetContent,
    SheetTitle,
    SheetTrigger,
} from "@/components/ui/sheet"
import { Spinner } from "./spinner";

export function CartPDV() {
    const { cart, setCart, handleDecrementCartItem, handleAddToCart, deleteCartItemById, handleClearCart } = useContext(ContextPdv)
    const [table, setTable] = useState<DocumentData | null>(null);
    const [total, setTotal] = useState(0);
    const [rate, setRate] = useState(0);
    const { data: session } = useSession()
    const [windowReady, setWindowReady] = useState(false);

    useEffect(() => {
        // Mark that the client-side window is ready
        setWindowReady(true);
    }, []);

    useEffect(() => {
        const fetchTable = async () => {
            if (cart?.tableId) {
                const data = await getTable(cart.tableId);
                setTable(data);
            }
        };
        fetchTable();
    }, [cart?.tableId]);



    useEffect(() => {
        if (cart) {
            const total = cart.cartItems ? cart.cartItems?.reduce((acc, cartItem) => {
                return acc + cartItem.quantity * Number(cartItem.product.price);
            }, 0) : 0;

            function calculatePercentage(number: number, percentage: number): number {
                if (number === null || percentage === null) {
                    throw new Error("Cannot calculate percentage with null values");
                }
                if (isNaN(number) || isNaN(percentage)) {
                    throw new Error("Cannot calculate percentage with non-numeric values");
                }
                return (percentage / 100) * number;
            }
            const percentage = 10;
            const rate = calculatePercentage(total, percentage);
            setRate(rate);
            setTotal(total);

        }
    }, [cart]);


    async function handleOrderSubmit() {
        if (!session?.user?.role) {
            toast.error('Faça o login para continuar!')
            return
        }
        try {
            const data: DocumentData = {
                customerName: cart.customerName,
                customerEmail: cart.customerEmail,
                customerPhoto: '',
                tableId: cart.tableId,
                tableNumber: table?.number,
                attendantId: session?.user?.id,
                attendantName: session?.user?.name,
                items: cart.cartItems,
                rate: rate,
                total: total,
                status: 'onHold'
            }
            const order = await createOrder(data)
            toast.success(`Pedido Nº ${order.numberOrder} enviado com sucesso`)
            setCart(null!);
            localStorage.removeItem('NewOrderPDV');
            localStorage.removeItem('cartItems');
            return order
        } catch (error) {
            console.log(error)
            toast.error('Erro ao enviar pedido, tente novamente!')
        }

    }

    if (!windowReady) {
        return (
            <div className="flex flex-col h-full px-5 justify-center items-center max-[1180px]:hidden max-[1180px]:px-0  w-full max-w-md max-[1180px]:w-0">
                <Spinner />
            </div>

        )
    }

    return (
        <div className="flex flex-col h-full w-full max-w-md max-[1180px]:w-0 px-5 max-[1180px]:px-0  ">
            {cart === null ?
                <ModalFormNewOrder />
                :
                <>
                    <Sheet>
                        <SheetTrigger asChild className="min-[1180px]:hidden absolute bottom-5 right-5">
                            <Button className="rounded-full h-12 flex ">
                                {cart?.cartItems?.length > 0 ? (
                                    <div className="absolute top-0 right-0 bg-background border-[1px] border-primary h-5 w-5 rounded-full text-sm text-primary">
                                        {cart?.cartItems?.length}
                                    </div>
                                ) : null}
                                <ShoppingCart size={20} />
                            </Button>
                        </SheetTrigger>
                        <SheetContent className="min-[821px]:hidden w-full max-w-[400px]">
                            <SheetTitle />

                            <div className="flex flex-col flex-1 h-full">
                                <div className="flex flex-col flex-1">
                                    <div className="space-y-2">
                                        <div className="font-semibold text-sm text-secondary-foreground">
                                            Cliente: <span className="font-normal">{cart.customerName}</span>
                                        </div>
                                        <div className="font-semibold text-sm text-secondary-foreground">
                                            E-mail: <span className="font-normal">{cart.customerEmail}</span>
                                        </div>
                                        <div className="font-semibold text-sm text-secondary-foreground">
                                            Mesa: <span className="font-normal">{table?.number}</span>
                                        </div>
                                        <div className="font-semibold text-sm text-secondary-foreground">
                                            Atendente: <span className="font-normal">PDV</span>
                                        </div>
                                        <Separator />
                                    </div>
                                    <div className="flex flex-col flex-1 h-full gap-4 overflow-y-auto [&::-webkit-scrollbar]:hidden ">
                                        {cart.cartItems?.map((item, i) => (
                                            <Card
                                                key={i}
                                                className="relative w-full bg-background  flex  items-center  p-1 rounded-sm border-none"
                                            >
                                                <img
                                                    className="w-[72px] h-[72px] rounded-lg shadow-sm"
                                                    src={item.product.image}
                                                    alt={item.product.name}
                                                />

                                                <div className="flex flex-col flex-1 ml-3 items-start justify-between">
                                                    <span className="text-secondary-foreground text-sm font-semibold">
                                                        {item.product.name}
                                                    </span>
                                                    <span className="text-xs">{item.product.subtitle}</span>
                                                    <div className="flex w-full justify-between items-center mt-2">
                                                        <h1 className="font-semibold text-secondary-foreground text-sm">
                                                            {formaterCurrency(Number(item.product.price))}
                                                        </h1>
                                                        <div className="flex justify-between items-center gap-2">
                                                            <Button
                                                                onClick={() => handleDecrementCartItem(item.product)}
                                                                className="bg-primary/30 w-7 h-7"
                                                            >
                                                                <ChevronLeftIcon size={16} />
                                                            </Button>
                                                            <span className="text-textColor-50">{item.quantity}</span>
                                                            <Button
                                                                onClick={() => handleAddToCart(item.product, 1)}
                                                                className="w-7 h-7"
                                                            >
                                                                <ChevronRightIcon size={16} />
                                                            </Button>
                                                        </div>
                                                        <Button
                                                            onClick={() => deleteCartItemById(cart.cartItems, item.product.id)}
                                                            className="absolute top-1 right-1 h-7 w-7"
                                                            variant="outline"
                                                        >
                                                            <Trash2 size={16} />
                                                        </Button>
                                                    </div>
                                                </div>
                                            </Card>
                                        ))}
                                    </div>
                                </div>

                                <section className="flex flex-col w-full">
                                    <div className="bg-background flex flex-col flex-1 p-4 pt-3 rounded-xl border border-inherit">
                                        <div className="flex w-full justify-between text-sm text-textColor-50 border-b border-inherit py-2">
                                            <span>Subtotal</span>
                                            <span>{formaterCurrency(Number(total))}</span>
                                        </div>
                                        <div className="flex w-full justify-between text-sm text-textColor-50 border-b border-inherit py-2">
                                            <span>Taxa de serviços</span>
                                            <span>{formaterCurrency(Number(rate))}</span>
                                        </div>

                                        <div className="flex w-full justify-between text-secondary-foreground mt-2 text-lg font-semibold">
                                            <span>Total</span>
                                            <span>{formaterCurrency(Number(total + rate))}</span>
                                        </div>

                                    </div>
                                    <div className="w-full flex gap-5 items-center justify-center">
                                        <Button
                                            onClick={() => handleOrderSubmit()}
                                            disabled={cart?.cartItems?.length > 0 ? false : true}
                                            variant={cart?.cartItems?.length > 0 ? "default" : "secondary"}
                                            className="my-4"
                                        >
                                            Finalizar Pedido
                                        </Button>

                                        <Button variant={"secondary"} onClick={handleClearCart}>
                                            Cancelar
                                        </Button>
                                    </div>
                                </section>
                            </div>
                        </SheetContent>
                    </Sheet>

                    <div className="flex flex-col flex-1 max-[820px]:hidden">
                        <div className="flex flex-col flex-1">
                            <div className="space-y-2">
                                <div className="font-semibold text-sm text-secondary-foreground">
                                    Cliente: <span className="font-normal">{cart.customerName}</span>
                                </div>
                                <div className="font-semibold text-sm text-secondary-foreground">
                                    E-mail: <span className="font-normal">{cart.customerEmail}</span>
                                </div>
                                <div className="font-semibold text-sm text-secondary-foreground">
                                    Mesa: <span className="font-normal">{table?.number}</span>
                                </div>
                                <div className="font-semibold text-sm text-secondary-foreground">
                                    Atendente: <span className="font-normal">PDV</span>
                                </div>
                                <Separator />
                            </div>
                            <div className="flex flex-col flex-1 h-full gap-4 overflow-y-auto [&::-webkit-scrollbar]:hidden ">
                                {cart.cartItems?.map((item, i) => (
                                    <Card
                                        key={i}
                                        className="relative w-full bg-background  flex  items-center  p-1 rounded-sm border-none"
                                    >
                                        <img
                                            className="w-[72px] h-[72px] rounded-lg shadow-sm"
                                            src={item.product.image}
                                            alt={item.product.name}
                                        />

                                        <div className="flex flex-col flex-1 ml-3 items-start justify-between">
                                            <span className="text-secondary-foreground text-sm font-semibold">
                                                {item.product.name}
                                            </span>
                                            <span className="text-xs">{item.product.subtitle}</span>
                                            <div className="flex w-full justify-between items-center mt-2">
                                                <h1 className="font-semibold text-secondary-foreground text-sm">
                                                    {formaterCurrency(Number(item.product.price))}
                                                </h1>
                                                <div className="flex justify-between items-center gap-2">
                                                    <Button
                                                        onClick={() => handleDecrementCartItem(item.product)}
                                                        className="bg-primary/30 w-7 h-7"
                                                    >
                                                        <ChevronLeftIcon size={16} />
                                                    </Button>
                                                    <span className="text-textColor-50">{item.quantity}</span>
                                                    <Button
                                                        onClick={() => handleAddToCart(item.product, 1)}
                                                        className="w-7 h-7"
                                                    >
                                                        <ChevronRightIcon size={16} />
                                                    </Button>
                                                </div>
                                                <Button
                                                    onClick={() => deleteCartItemById(cart.cartItems, item.product.id)}
                                                    className="absolute top-1 right-1 h-7 w-7"
                                                    variant="outline"
                                                >
                                                    <Trash2 size={16} />
                                                </Button>
                                            </div>
                                        </div>
                                    </Card>
                                ))}
                            </div>
                        </div>

                        <section className="flex flex-col w-full">
                            <div className="bg-background flex flex-col flex-1 p-4 pt-3 rounded-xl border border-inherit">
                                <div className="flex w-full justify-between text-sm text-textColor-50 border-b border-inherit py-2">
                                    <span>Subtotal</span>
                                    <span>{formaterCurrency(Number(total))}</span>
                                </div>
                                <div className="flex w-full justify-between text-sm text-textColor-50 border-b border-inherit py-2">
                                    <span>Taxa de serviços</span>
                                    <span>{formaterCurrency(Number(rate))}</span>
                                </div>

                                <div className="flex w-full justify-between text-secondary-foreground mt-2 text-lg font-semibold">
                                    <span>Total</span>
                                    <span>{formaterCurrency(Number(total + rate))}</span>
                                </div>

                            </div>
                            <div className="w-full flex gap-5 items-center justify-center">
                                <Button
                                    onClick={() => handleOrderSubmit()}
                                    disabled={cart?.cartItems?.length > 0 ? false : true}
                                    variant={cart?.cartItems?.length > 0 ? "default" : "secondary"}
                                    className="my-4"
                                >
                                    Finalizar Pedido
                                </Button>

                                <Button variant={"secondary"} onClick={handleClearCart}>
                                    Cancelar
                                </Button>
                            </div>
                        </section>
                    </div>
                </>
            }
        </div >
    );
};
