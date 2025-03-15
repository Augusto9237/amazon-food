'use client'
import { useContext } from "react";
import { Button } from "./ui/button";
import { formaterCurrency } from "@/utils/formater-currency";
import { ContextCostumer } from "@/providers/context-customers";
import { createOrder, updateTable } from "@/lib/firebase/firestore";
import { toast } from "@/hooks/use-toast";
import { DocumentData } from "firebase/firestore";
import { useSession } from "next-auth/react";

export function CheckoutCart() {
    const { cartItems, setCartItems, tableData } = useContext(ContextCostumer);
    const { data: session } = useSession()
    const total = cartItems.reduce((acc, cartItem) => {
        return acc + cartItem.quantity * Number(cartItem.product.price);
    }, 0);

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

    async function handleOrderSubmit() {
        if (!tableData) return null;
        if (!cartItems) return null;
        if (session === null) return null

        try {
            if (session.user) {
                const data: DocumentData = {
                    customerName: session.user.name,
                    customerEmail: session.user.email,
                    customerPhoto: session.user.image,
                    tableId: tableData.id,
                    tableNumber: tableData.number,
                    attendantId: tableData.attendantId,
                    attendantName: tableData.attendant,
                    items: cartItems,
                    rate: rate,
                    total: total,
                    status: 'onHold'
                }
                await updateTable(tableData.id, { status: true })
                const order = await createOrder(data)
                toast({
                    title: 'Pedido enviado com sucesso',
                    description: `Pedido Nº ${order.numberOrder} enviado com sucesso`,
                    variant: "finished"
                })
                setCartItems([])
                localStorage.removeItem('cartItems');
                return order
            }
        } catch (error) {
            console.log(error)
            toast({
                title: 'Erro ao enviar pedido',
                description: 'Ocorreu um erro ao enviar o pedido, tente novamente mais tarde',
                variant: 'destructive'
            })
        }

    }

    return (
        <section className="flex flex-col w-full lg:pb-10">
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
            <Button
                onClick={() => handleOrderSubmit()}
                disabled={cartItems.length > 0 ? false : true}
                variant={cartItems.length > 0 ? "default" : "secondary"}
                className="my-4"
            >
                Finalizar Pedido
            </Button>
        </section>
    )
}