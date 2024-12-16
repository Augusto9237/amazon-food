'use client'
import { useContext } from "react";
import { Button } from "./ui/button";
import { formaterCurrency } from "@/utils/formater-currency";
import { ContextCostumer } from "@/providers/context-customers";
import { createOrder } from "@/lib/firebase/firestore";
import { toast } from "@/hooks/use-toast";
import { useUser } from "@/hooks/use-User";
import { DocumentData } from "firebase/firestore";

export function CheckoutCart() {
    const { cartItems, setCartItems } = useContext(ContextCostumer);
    const session = useUser()
    const total = cartItems.reduce((acc, cartItem) => {
        return acc + cartItem.quantity * Number(cartItem.product.price);
    }, 0);

    function calculatePercentage(number: number, percentage: number): number {
        return (percentage / 100) * number;
    }
    const percentage = 10;
    const rate = calculatePercentage(total, percentage);

    async function handleOrderSubmit() {
        if (!cartItems) return null;
        if (session === null) return null

        try {
            const data: DocumentData = {
                customerName: session?.displayName,
                customerEmail: session?.email,
                table: 'teste',
                tableId: 'teste',
                items: cartItems,
                rate: rate,
                total: total,
                status: 'onHold'
            }

            const order = await createOrder(data)
            toast({
                title: 'Pedido enviado com sucesso',
                description: `Pedido Nº ${order.numberOrder} enviado com sucesso`,
                variant: "finished"
            })
            setCartItems([])
            localStorage.removeItem('cartItems');
            return order
            
        } catch (error) {
            console.log(error)
            toast({
                title: 'Erro ao enviar pedido',
                description: 'Ocorreu um erro ao enviar o pedido, tente novamente mais tarde',
                variant: 'destructive'
            })            
        }
     
    }

    // const addOrderHandle = useAddDoc()
    // const updateProductHandler = useUpdateDoc();

    // async function handleOrderSubmit() {
    //     if (status === 'unauthenticated') {
    //         toast.error('Faça o login para finalizar o pedido!', { theme: 'colored' });
    //         router.push('/login')
    //     }

    //     if (status === 'authenticated') {
    //         if (!cartItems) return null;

    //         try {
    //             const items = cartItems.map(item => ({ id: item.product.id, quantity: item.quantity, product: item.product.name, price: item.product.price, total: (Number(item.product.price) * item.quantity) }))
    //             const date = new Date()
    //             addOrderHandle('orders', {
    //                 clientName: data?.user?.name ? data?.user?.name : '',
    //                 clientEmail: data?.user?.email,
    //                 table: `tables/${table}`,
    //                 tableId: table,
    //                 items: items,
    //                 rate: rate,
    //                 subtotal: total,
    //                 total: rate + total,
    //                 status: 'todo',
    //                 date: String(date.toLocaleDateString()),
    //                 dateTime: String(date.toLocaleTimeString())
    //             })

    //             items.map(item => {
    //                 // eslint-disable-next-line react-hooks/rules-of-hooks
    //                 const product = useFilterProduct(products, item.id)
    //                 return (
    //                     updateProductHandler('products', item.id, {
    //                         stock: product.stock - item.quantity
    //                     })
    //                 )
    //             })
    //             localStorage.removeItem('cartItem');
    //             setCartItems([])
    //             toast.success('Pedido enviado com sucesso', { theme: 'colored', position: 'top-center' });
    //         } catch (error) {
    //             toast.error('Algo deu errado, tente novamente!', { theme: 'colored' })
    //         }
    //     }
    // }

    return (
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
            <Button
                onClick={() => handleOrderSubmit()}
                // disabled={cartItems.length > 0 ? false : true}
                // variant={cartItems.length > 0 ? "default" : "secondary"}
                className="my-4"
            >
                Finalizar Pedido
            </Button>
        </section>
    )
}