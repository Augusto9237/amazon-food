'use server'
import { createOrder } from "@/lib/firebase/firestore-admin";
import type { DocumentData } from "firebase-admin/firestore";
import { revalidatePath } from "next/cache";

export async function addOrder(data: DocumentData) {
    const order = await createOrder({
        customerName: data.displayName,
        customerEmail: data.email,
        table: 'teste',
        tableId: 'teste',
        items: data.cartItems,
        rate: data.rate,
        total: data.total
    })
    revalidatePath('/cart')
    return {order: order}
}