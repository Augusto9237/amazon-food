/* eslint-disable @typescript-eslint/no-unused-vars */
"use client";
import { ReactNode, useEffect, useState } from "react";
import { ContextCostumer } from "./context-customers";
import { getOrdersSnapshot } from "@/lib/firebase/firestore";
import { DocumentData } from "firebase/firestore";
import { useSession } from "next-auth/react";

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
    table: DocumentData
    children: ReactNode;
}

export interface ToastNotificationsProps {
    title: string;
    description: string;
    variant: "default" | "destructive" | "sent" | "success" | "finished" | null | undefined
}

export const ProviderCostumer = ({ table, children }: GlobalsProps) => {
    const [tableData, setTableData] = useState<DocumentData>(table);
    const [cartItems, setCartItems] = useState<CartItem[]>([]);
    const [isLoadingCart, setIsLoadingCart] = useState(true);
    const [toastNotifications, setToastNotifications] = useState<ToastNotificationsProps>({ title: '', description: '', variant: "default" });
    const { data: session } = useSession()

    useEffect(() => {
        const customerEmail = session?.user?.email;
        if (!customerEmail) return;

        const unsubscribe = getOrdersSnapshot((data: DocumentData) => {
            const modifiedOrder = data.changes.find(
                (change: DocumentData) => change.type === "modified"
            );

            if (!modifiedOrder) return;

            const statusLabels: Record<string, string> = {
                onHold: "Em espera",
                inPreparation: "Em preparação",
                ready: "Pronto",
                paid: "Pago",
                finished: "Finalizado",
            };
            const statusVariants: Record<string, ToastNotificationsProps["variant"]> = {
                onHold: "default",
                inPreparation: "sent",
                ready: "success",
                paid: "finished",
                finished: "default",
            };

            setToastNotifications({
                title: `Pedido Nº ${modifiedOrder.doc.numberOrder} teve seu status alterado`,
                description: `O pedido está ${statusLabels[modifiedOrder.doc.status] ?? modifiedOrder.doc.status}`,
                variant: statusVariants[modifiedOrder.doc.status] ?? "default",
            });
        }, { email: customerEmail });

        return () => unsubscribe?.();
    }, [session?.user?.email]);


    useEffect(() => {
        const cartLocal = localStorage.getItem('cartItems');
        setIsLoadingCart(false)
        if (cartLocal) return () => {
            const cart = JSON.parse(cartLocal);
            setCartItems(cart)
        }
        setIsLoadingCart(false)
    }, [isLoadingCart])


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


    return (
        <ContextCostumer.Provider value={{
            tableData,
            cartItems,
            setCartItems,
            handleAddToCart,
            handleDecrementCartItem,
            deleteCartItemById,
            isLoadingCart,
            toastNotifications,
            setToastNotifications,
        }}>
            {children}
        </ContextCostumer.Provider>
    )
}