import { formaterCurrency } from '@/utils/formater-currency';
import Link from 'next/link'
import React from 'react'
import { Button } from './ui/button';
import { ChevronLeftIcon, ChevronRightIcon, Trash2 } from 'lucide-react';

const product = {
    name: "Pastel de Queijo Cremoso",
    subtitle: "Porção com 4 unidades - 200g",
    description: "O Pastel de Queijo Cremoso é uma iguaria irresistível, ideal para quem busca sabor e crocância em cada mordida. A massa leve e dourada envolve um recheio generoso de queijos selecionados, derretendo suavemente na boca e proporcionando uma experiência única. Perfeito como entrada ou lanche, acompanhado de um molho caseiro especial, que traz um toque de sabor ainda mais sofisticado.",
    ingredients: [
        "Massa folhada crocante",
        "Queijo muçarela",
        "Queijo parmesão",
        "Creme de leite fresco",
        "Sal e pimenta-do-reino a gosto",
        "Ervas finas (orégano e manjericão)",
        "Óleo para fritar",
        "Molho de tomate caseiro"
    ],
    image: "https://www.sabornamesa.com.br/media/k2/items/cache/990810f9242641a8e264ce996a78ed28_XL.jpg",
    price: 14.90
};

export function CartItem() {
    return (
        <div className="relative w-full min-w-[157px] max-h-[78px] flex bg-background  items-center">
            <Link href={`/`}>
                <img
                    className="w-[77px] h-[77px] rounded-lg shadow-sm"
                    src={product.image}
                    alt={product.name} />
            </Link>
            <div className="flex flex-col flex-1 ml-3 items-start justify-between">
                <span className="text-secondary-foreground">
                    {product.name}
                </span>
                <span className="text-sm">
                    {product.subtitle}
                </span>
                <div className="flex w-full justify-between items-center mt-3">
                    <h1 className="font-semibold text-secondary-foreground">
                        {formaterCurrency(Number(product.price))}
                    </h1>
                    <div className="flex justify-between gap-4">
                        <Button
                            // onClick={() => handleDecrementCartItem(product)} 
                            className="bg-primary/30 w-7 h-7"
                        >
                            <ChevronLeftIcon size={16}/>
                        </Button>
                        <span className="text-textColor-50">{5}</span>
                        <Button
                            // onClick={() => handleAddToCart(product)}
                            className="w-7 h-7"
                        >
                            <ChevronRightIcon size={16}/>
                        </Button>
                    </div>
                    <Button
                        // onClick={() => deleteCartItemById(cartItems, product.id)}
                        className="absolute top-0.5 right-0 h-7 w-7"
                        variant="outline"
                    >
                        <Trash2 size={16}/>
                    </Button>
                </div>
            </div>
        </div>
    )
}

