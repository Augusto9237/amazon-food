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
    customerEmail: string;
    cartItems: CartItem[];
}

export const ProviderPdv = ({ children }: GlobalsProps) => {
    const [cart, setCart] = useState<Cart>(null!);
    const [isLoadingCart, setIsLoadingCart] = useState(true);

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
        if (!cart) {
            return { status: 400, message: 'Inicie um pedido antes de adicionar produtos ao carrinho' }
        }

        setCart((prevState) => {
            // Garante que prevState.cartItems seja sempre um array
            const cartItems = prevState?.cartItems ?? [];

            const itemIndex = cartItems.findIndex(
                (cartItem) => cartItem.product.id === product.id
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
                // Adiciona o novo item ao array, garantindo que seja um array válido
                const newCartItems = [...cartItems, newItem];
                const updatedCart = { ...prevState, cartItems: newCartItems };
                localStorage.setItem('cartItems', JSON.stringify(newCartItems));
                return updatedCart;
            }

            const newCartItems = [...cartItems];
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
        return { status: 200, message: 'Produto adicionado ao carrinho com sucesso' }
    }


    function handleDecrementCartItem(product: ProductType) {
        setCart((prevState) => {
            // Garante que prevState.cartItems seja sempre um array
            const cartItems = prevState.cartItems ?? [];

            const itemIndex = cartItems.findIndex(
                (cartItem) => cartItem.product.id === product.id
            );

            // Se o item não estiver no carrinho, retorna o estado atual
            if (itemIndex < 0) return prevState;

            const item = cartItems[itemIndex];
            const newCartItems = [...cartItems];

            // Se a quantidade for 1, remove o item do carrinho
            if (item.quantity === 1) {
                newCartItems.splice(itemIndex, 1);
                const updatedCart = { ...prevState, cartItems: newCartItems };
                localStorage.setItem('cartItems', JSON.stringify(newCartItems));
                return updatedCart;
            }

            // Decrementa a quantidade do item
            newCartItems[itemIndex] = {
                ...item,
                quantity: item.quantity - 1,
            };

            const updatedCart = { ...prevState, cartItems: newCartItems };
            localStorage.setItem('cartItems', JSON.stringify(newCartItems));
            return updatedCart;
        });
    }


    async function deleteCartItemById(array: CartItem[], productId: string) {
        setCart((prevState) => {
            const deleteItem = array.filter(item => item.product.id !== productId);
            localStorage.setItem('cartItems', JSON.stringify(deleteItem));
            return prevState ? { ...prevState, cartItems: deleteItem } : null!;
        })
    }

    function handleClearCart() {
        setCart(null!);
        localStorage.removeItem('cartItems');
        localStorage.removeItem('NewOrderPDV');
    }


    return (
        <ContextPdv.Provider value={{
            cart,
            setCart,
            handleAddToCart,
            handleDecrementCartItem,
            deleteCartItemById,
            handleClearCart,
            isLoadingCart,
            setIsLoadingCart
        }}>
            {children}
        </ContextPdv.Provider>
    )
}