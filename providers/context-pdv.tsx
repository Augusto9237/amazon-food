'use client';
import { createContext, Dispatch, SetStateAction } from "react";
import { Cart, CartItem, ProductType } from "./provider-pdv";

export interface ContextPdvProps {
    cart: Cart;
    setCartItems: Dispatch<SetStateAction<CartItem[]>>
    handleAddToCart(product: ProductType, quantity: number): Promise<void>;
    handleDecrementCartItem(product: ProductType): void;
    deleteCartItemById(array: CartItem[], productId: string): Promise<void>;
    isLoadingCart: boolean;
    setIsLoadingCart: Dispatch<SetStateAction<boolean>>
}

export const ContextPdv = createContext<ContextPdvProps>(null!);