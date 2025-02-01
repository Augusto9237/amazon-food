'use client';
import { Dispatch, SetStateAction, createContext } from "react";
import { CartItem, ProductType, ToastNotificationsProps } from "./provider-customer";
import { User } from "firebase/auth";
import { DocumentData } from "firebase/firestore";

export interface ContextCustomerProps {
    tableData: DocumentData | null
    cartItems: CartItem[];
    session: User | null;
    setCartItems: Dispatch<SetStateAction<CartItem[]>>
    handleAddToCart(product: ProductType, quantity: number): Promise<void>;
    handleDecrementCartItem(product: ProductType): void;
    deleteCartItemById(array: CartItem[], productId: string): Promise<void>;
    isLoadingCart: boolean;
    toastNotifications: ToastNotificationsProps;
    setToastNotifications: Dispatch<SetStateAction<ToastNotificationsProps>>
}

export const ContextCostumer = createContext<ContextCustomerProps>(null!);