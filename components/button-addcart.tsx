'use client'
import React, { useContext, useState } from 'react'
import { Button } from './ui/button'
import { ProductType } from '@/providers/provider-customer';
import { ContextCostumer } from '@/providers/context-customers';
import { formaterCurrency } from '@/utils/formater-currency';
import { Ingredients } from './ingredients';
import { ChevronLeftIcon, ChevronRightIcon } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';

interface ProductProps {
    product: {
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        [x: string]: any;
    } | undefined
    idProduct: string
}
interface ExcludedIngredientsProps {
    values: { index: number, name: string }
}


export function ButtonAddcart({ product, idProduct }: ProductProps) {
    const { handleAddToCart } = useContext(ContextCostumer);
    const [excludedIngredients, setExcludedIngredients] = useState<ExcludedIngredientsProps['values'][]>([]);
    const [quantity, setQuantity] = useState(1);
    const { toast } = useToast()

    async function addToCart() {
        const convertedProduct: ProductType = {
            id: idProduct,
            name: product?.name,
            subtitle: product?.subtitle,
            price: product?.price,
            image: product?.image,
            excludedIngredients: excludedIngredients.map((item) => item.name)
        };

        try {
            handleAddToCart(convertedProduct, quantity);
            toast({
                title: "Produto adicionado ao carrinho",
                description: `O produto ${product?.name} foi adicionado com sucesso`,
                variant: "finished",
            })
        } catch (error) {
            console.log(error)
            toast({
                title: "Erro ao adicionar produto ao carrinho",
                description: "Ocorreu um erro ao adicionar o produto ao carrinho",
                variant: 'destructive',
            })
        }
    }

    function applyDiscount(price: number, discountPercentage: number): number {
        const discountAmount = (price * discountPercentage) / 100;
        const finalPrice = price - discountAmount;
        return finalPrice;
    }


    return (
        <>
            <Ingredients ingredients={product?.ingredients} excludedIngredients={excludedIngredients} setExcludedIngredients={setExcludedIngredients} />
            <div className="flex flex-col flex-1 justify-end gap-4">
                <div className="flex w-full justify-between items-center ">
                    <div className="flex justify-between gap-4 items-center">
                        <Button
                            onClick={() => setQuantity((prev) => (prev > 1 ? prev - 1 : prev))}
                            className="bg-primary/30 w-7 h-7"
                        >
                            <ChevronLeftIcon size={16} />
                        </Button>
                        <span className="text-textColor-50">{quantity}</span>
                        <Button
                            onClick={() => setQuantity((prev) => (prev + 1))}
                            className="w-7 h-7"
                        >
                            <ChevronRightIcon size={16} />
                        </Button>
                    </div>
                    {
                        product?.discountPercentage > 0 ? (
                            <div className="flex flex-col items-end">
                                <span className="text-sm line-through">
                                    {formaterCurrency(Number(product?.price))}
                                </span>
                                <h1 className="text-primary text-xl font-semibold flex items-center gap-2">
    
                                    {formaterCurrency(applyDiscount(Number(product?.price), product?.discountPercentage))}
                                </h1>
                            </div>

                        ) :
                            (
                        <h1 className="text-secondary-foreground text-xl font-semibold">
                            {formaterCurrency(Number(product?.price))}
                        </h1>
                        )
                    }
                </div>
                <Button onClick={addToCart}>
                    Adicionar ao Carrinho
                </Button>
            </div>
        </>
    )
}
