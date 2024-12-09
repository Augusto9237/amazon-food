"use client"
import { formaterCurrency } from '@/utils/formater-currency';
import Link from 'next/link'
import React, { useContext } from 'react'
import { Button } from './ui/button';
import { ChevronLeftIcon, ChevronRightIcon, Trash2 } from 'lucide-react';
import { CartItem as CartItemProps } from '@/providers/provider-customer';
import { ContextCostumer } from '@/providers/context-customers';
import { useToast } from "@/hooks/use-toast";

export function CartItem({ product, quantity }: CartItemProps) {
    const { handleAddToCart, handleDecrementCartItem, deleteCartItemById, cartItems } = useContext(ContextCostumer);
    const { toast } = useToast();

    async function handleDeleteCartItem() {
        try {
            deleteCartItemById(cartItems, product.id)
            toast({
                title: "Produto excluído do carrinho",
                description: `O produto ${product.name} foi excluído com sucesso`,
                variant: "default",
            })

        } catch (error) {
            console.log(error)
            toast({
                title: "Erro ao excluir produto do carrinho",
                description: "Ocorreu um erro ao excluir o produto do carrinho",
                variant: 'destructive',
            })

        }
    }

    async function decrementToCartItem() {
        try {
            handleDecrementCartItem(product)
            if (quantity === 1) {
                toast({
                    title: "Produto excluído do carrinho",
                    description: `O produto ${product.name} foi excluído com sucesso`,
                    variant: "default",
                })
            }
        } catch (error) {
            console.log(error)
            toast({
                title: "Erro ao excluir produto do carrinho",
                description: "Ocorreu um erro ao excluir o produto do carrinho",
                variant: 'destructive',
            })
        }
    }

    return (
        <div className="relative w-full min-w-[157px] h-full bg-background max-h-[78px] min-h-[78px] flex  items-center">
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
                <div className="flex w-full justify-between items-center mt-2">
                    <h1 className="font-semibold text-secondary-foreground">
                        {formaterCurrency(Number(product.price))}
                    </h1>
                    <div className="flex justify-between gap-4">
                        <Button
                            onClick={() => decrementToCartItem()}
                            className="bg-primary/30 w-7 h-7"
                        >
                            <ChevronLeftIcon size={16} />
                        </Button>
                        <span className="text-textColor-50">{quantity}</span>
                        <Button
                            onClick={() => handleAddToCart(product, 1)}
                            className="w-7 h-7"
                        >
                            <ChevronRightIcon size={16} />
                        </Button>
                    </div>
                    <Button
                        onClick={() => handleDeleteCartItem()}
                        className="absolute top-0.5 right-0 h-7 w-7"
                        variant="outline"
                    >
                        <Trash2 size={16} />
                    </Button>
                </div>
            </div>
        </div>
    )
}

