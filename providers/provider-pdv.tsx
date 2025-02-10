'use client'
import { ReactNode, useEffect, useState } from "react";
import { ContextPdv } from "./context-pdv";

interface GlobalsProps {
    children: ReactNode;
}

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

export interface Cart {
    tableId: string;
    customerName: string;
    cartItems: CartItem[];
}

export const ProviderPdv = ({ children }: GlobalsProps) => {
    const [cart, setCart] = useState<Cart>(null!);
    const [cartItems, setCartItems] = useState<CartItem[]>([]);
    const [isLoadingCart, setIsLoadingCart] = useState(true);
    console.log(cart)


    useEffect(() => {
        const newOrder = localStorage.getItem("NewOrderPDV")
        const itemsLocal = localStorage.getItem('cartItems');

        if (newOrder) {
            const orderLocal = JSON.parse(newOrder)
            setCart(orderLocal)

            if (itemsLocal) {
                const cart = JSON.parse(itemsLocal)
                setCart({ ...orderLocal, cartItems: cart });
            }
        }
        setIsLoadingCart(false)

    }, [isLoadingCart]);


    async function handleAddToCart(product: ProductType, quantity: number) {
        setCart((prevState) => {
            const itemIndex = prevState.cartItems.findIndex(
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
                const newCartItems = [...prevState.cartItems, newItem];
                const updatedCart = { ...prevState, cartItems: newCartItems };
                localStorage.setItem('cartItems', JSON.stringify(newCartItems));
                return updatedCart;
            }

            const newCartItems = [...prevState.cartItems];
            const item = newCartItems[itemIndex];

            newCartItems[itemIndex] = {
                ...item,
                quantity: item.quantity + quantity,
                product: {
                    ...item.product,
                    excludedIngredients: product.excludedIngredients
                },
            };

            const updatedCart = { ...prevState, cartItems: newCartItems };
            localStorage.setItem('cartItems', JSON.stringify(newCartItems));
            return updatedCart;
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
            setCart((prevState) => prevState ? { ...prevState, cartItems: deleteItem } : null!);
            return deleteItem
        })

    }

    return (
        <ContextPdv.Provider value={{
            cart,
            setCartItems,
            handleAddToCart,
            handleDecrementCartItem,
            deleteCartItemById,
            isLoadingCart,
            setIsLoadingCart
        }}>
            {children}
        </ContextPdv.Provider>
    )
}