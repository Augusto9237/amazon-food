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
        const newOrder = JSON.parse(localStorage.getItem("NewOrderPDV") || '[]')
        if (newOrder.length > 0) {
            setCart({
                tableId: newOrder.tableId,
                customerName: newOrder.customerName,
                cartItems: []
            });
        }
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
                setCart((prevState) => prevState ? { ...prevState, cartItems: newCartItems } : null!);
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
            setCart((prevState) => prevState ? { ...prevState, cartItems: newCartItems } : null!);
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
            setCart((prevState) => prevState ? { ...prevState, cartItems: newCartItems } : null!);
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
        }}>
            {children}
        </ContextPdv.Provider>
    )
}