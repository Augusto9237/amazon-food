import React from 'react'
import { Card, CardContent, CardFooter, CardHeader } from './ui/card'
import { DollarSign } from 'lucide-react'
import { DocumentData } from 'firebase/firestore'
import { formaterCurrency } from '@/utils/formater-currency'

interface RecipeCardProps {
    orders: DocumentData[]
}
export function RecipeCard({ orders }: RecipeCardProps) {

    const total = orders.reduce((total, order) => {
        return total + order.total
    }, 0)

    return (
        <Card>
            <CardHeader className="flex flex-row items-center justify-between max-h-[34px]">
                <h1 className="font-semibold mt-2">Receita</h1>
                <DollarSign size={16} />
            </CardHeader>
            <CardContent className=" max-h-[32px]">
                <span className="text-xl font-bold">{formaterCurrency(Number(total))}</span>
            </CardContent>
            <CardFooter>
                <p className="text-xs">+20,1% em relação ao mês passado</p>
            </CardFooter>
        </Card>
    )
}
