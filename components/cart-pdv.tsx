'use client';

import { useContext } from "react";
import { ModalFormNewOrder } from "./modal-form-new-order";
import { ContextPdv } from "@/providers/context-pdv";
import { Separator } from "./ui/separator";

export function CartPDV() {
    const { cart } = useContext(ContextPdv)
    return (
        <div className="flex flex-col w-1/2 h-full px-5">
            {cart === null ? <ModalFormNewOrder />
                :
                <div>
                    <div className="space-y-2">
                        <div className="font-semibold text-sm text-secondary-foreground">
                            Cliente: <span className="font-normal">{cart.customerName}</span>
                        </div>
                        <div className="font-semibold text-sm text-secondary-foreground">
                            Mesa: <span className="font-normal">{cart.tableId}</span>
                        </div>
                        <div className="font-semibold text-sm text-secondary-foreground">
                            Atendente: <span className="font-normal">PDV</span>
                        </div>
                        <Separator />
                    </div>
                    <div className="flex flex-col flex-1 h-full gap-4 overflow-y-auto [&::-webkit-scrollbar]:hidden ">
                        {cart.cartItems?.map((item, i) => (
                            <div key={i} className="flex items-center justify-between">
                                <span className="text-sm">{item.product.name}</span>
                                <span className="text-sm">{item.quantity}</span>
                            </div>
                        ))}
                    </div>
                    <div className="flex justify-between items-center">
                        <span className="text-sm">Total</span>
                        {/* <span className="text-sm">{cart.total}</span> */}
                    </div>
                </div>
            }
        </div>
    );
};
