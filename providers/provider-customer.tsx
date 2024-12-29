/* eslint-disable @typescript-eslint/no-unused-vars */
"use client";
import { ReactNode, useEffect, useState } from "react";
import { ContextCostumer } from "./context-customers";
import { getOrdersSnapshot } from "@/lib/firebase/firestore";
import { DocumentData } from "firebase/firestore";
import { useUserSession } from "@/hooks/use-session";

export interface ProductType {
    id: string;
    name: string;
    subtitle: string;
    price: number | string;
    image: string;
    excludedIngredients: string[]
}


export interface CartItem {
    quantity: number;
    product: ProductType;
}

interface GlobalsProps {
    children: ReactNode;
}

export interface ToastNotificationsProps {
    title: string;
    description: string;
    variant: "default" | "destructive" | "sent" | "success" | "finished" | null | undefined
}

export const ProviderCostumer = ({ children }: GlobalsProps) => {
    const [cartItems, setCartItems] = useState<CartItem[]>([]);
    const [isLoadingCart, setIsLoadingCart] = useState(true);
    const [toastNotifications, setToastNotifications] = useState<ToastNotificationsProps>({ title: '', description: '', variant: "default" });
     const session = useUserSession(null);

    useEffect(() => {
        const unsubscribe = getOrdersSnapshot((data: DocumentData) => {
            if (data.changes[0]?.type === "modified") {

                setToastNotifications({
                    title: `Pedido Nº ${data.changes[0].doc.numberOrder} teve seu status alterado`,
                    description: `O pedido está ${data.changes[0].doc.status === 'onHold' && 'Em espera' || data.changes[0].doc.status === 'inPreparation' && 'Em preparação' || data.changes[0].doc.status === 'ready' && 'Pronto' || data.changes[0].doc.status === 'paid' && 'Pago' || data.changes[0].doc.status === 'finished' && 'Finalizado'}`,
                    variant: `${data.changes[0].doc.status === 'onHold' && "default" || data.changes[0].doc.status === 'inPreparation' && "sent"|| data.changes[0].doc.status === 'ready' && 'success' || data.changes[0].doc.status === 'paid' && 'finished' || 'default'}`
                })
            }
        }, { email: 'augusto.souza8330@gmail.com' });

        return () => {
            if (unsubscribe) {
                unsubscribe();

            }
        };
    }, []);


    useEffect(() => {
        const cartLocal = localStorage.getItem('cartItems');
        setIsLoadingCart(false)
        if (cartLocal) return () => {
            const cart = JSON.parse(cartLocal);
            setCartItems(cart)
        }
        setIsLoadingCart(false)
    }, [isLoadingCart])

    // useEffect(() => {
    //     // if (status.id !== undefined && status.status !== undefined) {
    //     //     // if (status.status === 'todo') {
    //     //     //     toast.error(`O pedido id: ${status.id}, teve o status alterado para: Em espera`, {
    //     //     //         theme: 'colored',
    //     //     //         icon: ({ theme, type }) => <RiTimeFill size={20} color="#FFF" />
    //     //     //     })
    //     //     // }

    //     //     // if (status.status === 'inProgress') {
    //     //     //     toast.warning(`O pedido id: ${status.id}, teve o status alterado para: Em processo`, {
    //     //     //         theme: 'colored',
    //     //     //         icon: ({ theme, type }) => <MdRoomService size={20} color="#FFF" />
    //     //     //     })
    //     //     // }

    //     //     // if (status.status === 'done') {
    //     //     //     toast.info(`O pedido id: ${status.id}, teve o status alterado para: Pronto`, {
    //     //     //         theme: 'colored',
    //     //     //         icon: ({ theme, type }) => <RiCheckboxCircleFill size={20} color="#FFF" />
    //     //     //     })
    //     //     // }
    //     // }
    // }, [status])

    // function filterPromo(id: string): { promoPrice: number } {
    //     const promo = promotions.length > 0 ? promotions.filter((item) => item.productId === id) : [];
    //     return { promoPrice: promo[0]?.price }
    // }

    async function handleAddToCart(product: ProductType, quantity: number) {
        setCartItems((prevState) => {
            const itemIndex = prevState.findIndex(
                (carItem) => carItem.product.id === product.id
            );

            if (itemIndex < 0) {
                const newItem = {
                    quantity: quantity,
                    product: {
                        id: product.id,
                        name: product.name,
                        subtitle: product.subtitle,
                        price: product.price,
                        image: product.image,
                        excludedIngredients: product.excludedIngredients
                    }
                };
                const newCartItems = [...prevState, newItem];
                localStorage.setItem('cartItems', JSON.stringify(newCartItems));
                return newCartItems;
            }

            const newCartItems = [...prevState];
            const item = newCartItems[itemIndex];

            newCartItems[itemIndex] = {
                ...item,
                quantity: item.quantity + quantity,
                product: {
                    ...item.product,
                    excludedIngredients: product.excludedIngredients
                },
            };

            localStorage.setItem('cartItems', JSON.stringify(newCartItems));
            return newCartItems;
        });
    }


    function handleDecrementCartItem(product: ProductType) {
        setCartItems((prevState) => {
            const itemIndex = prevState.findIndex(
                (carItem) => carItem.product.id === product.id
            );

            const item = prevState[itemIndex];
            const newCartItems = [...prevState];

            if (item.quantity === 1) {
                newCartItems.splice(itemIndex, 1);
                localStorage.setItem('cartItems', JSON.stringify(newCartItems));
                return newCartItems;
            }

            newCartItems[itemIndex] = {
                ...item,
                quantity: item.quantity - 1,
            };
            localStorage.setItem('cartItems', JSON.stringify(newCartItems));
            return newCartItems;
        });
    }

    async function deleteCartItemById(array: CartItem[], productId: string) {
        setCartItems((_prevState) => {
            const deleteItem = array.filter(item => item.product.id !== productId);
            localStorage.setItem('cartItems', JSON.stringify(deleteItem));
            return deleteItem
        })

    }

    // function filterProductItems(id: string): Product {
    //     const product = products.length > 0 ? products.filter((item) => item.id === id) : [];
    //     return {
    //         id: product[0]?.id,
    //         category: product[0]?.category,
    //         name: product[0]?.name,
    //         subtitle: product[0]?.subtitle,
    //         description: product[0]?.description,
    //         image: product[0]?.image,
    //         price: product[0]?.price,
    //         stock: product[0]?.stock
    //     }
    // }

    return (
        <ContextCostumer.Provider value={{
            cartItems,
            setCartItems,
            handleAddToCart,
            handleDecrementCartItem,
            deleteCartItemById,
            isLoadingCart,
            toastNotifications,
            setToastNotifications,
            session,
            // loadingOrders,
            // status,
            // // filterPromo,
            // // filterProductItems,
            // table
        }}>
            {children}
        </ContextCostumer.Provider>
    )
}