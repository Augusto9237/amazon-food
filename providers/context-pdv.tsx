'use client';
import { createContext, Dispatch, SetStateAction } from "react";
import { Cart, CartItem, ProductType } from "./provider-pdv";

export interface ContextPdvProps {
    cart: Cart;
    setCart: Dispatch<SetStateAction<Cart>>;
    handleAddToCart(product: ProductType, quantity: number): Promise<{
        status: number;
        message: string;
    }>
    handleDecrementCartItem(product: ProductType): void;
    deleteCartItemById(array: CartItem[], productId: string): Promise<void>;
    handleClearCart(): void;
    isLoadingCart: boolean;
    setIsLoadingCart: Dispatch<SetStateAction<boolean>>
}

export const ContextPdv = createContext<ContextPdvProps>(null!);