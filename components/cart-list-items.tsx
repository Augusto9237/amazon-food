'use client'
import { useContext } from 'react'
import { CartItem } from './cart-item'
import { ContextCostumer } from '@/providers/context-customers'

export default function CartListItems() {
    const { cartItems } = useContext(ContextCostumer)

    return (
        <div className="flex flex-col flex-1 h-full gap-4 overflow-y-auto [&::-webkit-scrollbar]:hidden ">
            {cartItems.map((item, i) => (
                <CartItem key={i} product={item.product} quantity={item.quantity} />
            ))}
        </div>
    )
}
