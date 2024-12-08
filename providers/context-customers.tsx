'use client';
import { Dispatch, SetStateAction, createContext } from "react";
import { CartItem, ProductType } from "./provider-customer";

export interface ContextCustomerProps {
    // categories: DocumentData[];
    // products: DocumentData[];
    // promotions: DocumentData[];
    cartItems: CartItem[];
    // orders: DocumentData[];
    setCartItems: Dispatch<SetStateAction<CartItem[]>>
    handleAddToCart(product: ProductType, quantity: number): Promise<void>;
    handleDecrementCartItem(product: ProductType): void;
    deleteCartItemById(array: CartItem[], productId: string): Promise<void>;
    isLoadingCart: boolean;
    // loadingOrders: boolean;
    // status: DocumentData;
    // filterPromo(id: string): { promoPrice: number; };
    // filterProductItems(id: string): Product;
    // table: string
}

export const ContextCostumer = createContext<ContextCustomerProps>(null!);