import React from 'react'
import { Card, CardContent, CardFooter, CardHeader } from './ui/card'
import { ScrollText } from 'lucide-react'
import { DocumentData } from 'firebase/firestore'

interface OrderCountCardProps {
    orders: DocumentData[]
}
export function OrderCountCard({ orders }: OrderCountCardProps) {
    const count = orders.length
    return (
        <Card>
            <CardHeader className="flex flex-row items-center justify-between max-h-[34px]">
                <h1 className="font-semibold mt-2">Pedidos</h1>
                <ScrollText size={16} />
            </CardHeader>
            <CardContent className=" max-h-[32px]">
                    <span className="text-xl font-bold">{count}</span>
            </CardContent>
            <CardFooter>
                <p className="text-xs">+19% em relação ao mês passado</p>
            </CardFooter>
        </Card>
    )
}
