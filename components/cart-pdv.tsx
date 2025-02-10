'use client';

import { useContext, useEffect, useState } from "react";
import { ModalFormNewOrder } from "./modal-form-new-order";
import { ContextPdv } from "@/providers/context-pdv";
import { Separator } from "./ui/separator";
import { Card } from "./ui/card";
import { formaterCurrency } from "@/utils/formater-currency";
import { Button } from "./ui/button";
import { ChevronLeftIcon, ChevronRightIcon, Trash2 } from "lucide-react";
import { DocumentData } from "firebase-admin/firestore";
import { getTable } from "@/lib/firebase/firestore";
import { table } from "console";

export function CartPDV() {
    const { cart, handleDecrementCartItem, handleAddToCart, deleteCartItemById } = useContext(ContextPdv)
    const [table, setTable] = useState<DocumentData | null>(null);

    useEffect(() => {
        const fetchTable = async () => {
            if (cart?.tableId) {
                const data = await getTable(cart.tableId);
                setTable(data);
            }
        };
        fetchTable();
    }, [cart?.tableId]);


    return (
        <div className="flex flex-col w-1/2 h-full px-5">
            {cart === null ? <ModalFormNewOrder />
                :
                <div className="flex flex-col flex-1">
                    <div className="space-y-2">
                        <div className="font-semibold text-sm text-secondary-foreground">
                            Cliente: <span className="font-normal">{cart.customerName}</span>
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
                        {cart.cartItems.map((item, i) => (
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
            }
        </div >
    );
};
