'use client'
import Link from "next/link";
import { Card } from "./ui/card";
import { Badge } from "./ui/badge";
import { ArrowDown, ChevronLeftIcon, ChevronRightIcon } from "lucide-react";
import { DocumentData } from "firebase/firestore";
import { formaterCurrency } from "@/utils/formater-currency";
import { applyDiscount } from "@/utils/apply-discount";

import {
    Dialog,
    DialogContent,
    DialogHeader,
    DialogTitle,
    DialogTrigger,
} from "@/components/ui/dialog";
import { useContext, useState } from "react";
import { ButtonAddcart } from "./button-addcart";
import { Ingredients } from "./ingredients";
import { Button } from "./ui/button";
import { ContextPdv } from "@/providers/context-pdv";
import { ProductType } from "@/providers/provider-pdv";
import { toast } from "@/hooks/use-toast";

interface ProductItemProps {
    product: DocumentData
}
interface ExcludedIngredientsProps {
    values: { index: number, name: string }
}

export function ProductItemPdv({ product }: ProductItemProps) {
    const { handleAddToCart } = useContext(ContextPdv);
    const [quantity, setQuantity] = useState(1);
    const [excludedIngredients, setExcludedIngredients] = useState<ExcludedIngredientsProps['values'][]>([]);

    const [isOpen, setIsOpen] = useState(false);

    async function addToCart() {
        const convertedProduct: ProductType = {
            id: product.id,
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

    return (
        <Dialog
            open={isOpen}
            onOpenChange={() => setIsOpen((open) => !open)}
        >
            <DialogTrigger asChild>
                <Link href="#" className="h-full min-h-[259px] max-h-[259px] w-full min-w-[165px]  max-w-[165px] space-y-2 p-[0.50px] overflow-hidden">
                    <Card className="overflow-hidden border-none relative">
                        {product.discountPercentage > 0 && (
                            <Badge className="absolute left-2 top-2 h-[22px] w-12 px-0 justify-center" >
                                <ArrowDown size={12} />
                                <span>
                                    {product.discountPercentage}%
                                </span>
                            </Badge>
                        )}
                        <img className="h-[165px] max-h-[165px] w-[165px] max-w-[165px] object-cover" src={product.image} alt={product.name} />
                    </Card>

                    <div className="flex flex-col flex-1 p-2 w-full justify-between">
                        <p className="text-ellipsis whitespace-nowrap  overflow-hidden text-secondary-foreground">
                            {product.name}
                        </p>
                        <div className="flex w-full justify-between items-center" >
                            {
                                product.discountPercentage > 0 ? (
                                    <div className="flex gap-2 items-center">
                                        <span className="text-[18px] font-semibold flex items-center text-secondary-foreground">
                                            {formaterCurrency(applyDiscount(Number(product?.price), product?.discountPercentage))}
                                        </span>
                                        <span className="line-through text-xs text-textColor-50">
                                            {formaterCurrency(Number(product.price))}
                                        </span>
                                    </div>

                                ) :
                                    (
                                        <span className="text-[18px] font-semibold text-secondary-foreground">
                                            {formaterCurrency(Number(product.price))}
                                        </span>
                                    )
                            }
                        </div>
                    </div>
                </Link>
            </DialogTrigger>
            <DialogContent className="p-0">
                <DialogTitle className="hidden" />
                <main className="relative h-full">
                    <div className="flex flex-col space-y-5">
                        <img className="w-full h-full max-sm:min-h-[362px] max-sm:max-h-[362px] md:max-h-[500px] lg:rounded-lg  max object-cover" src={product?.image} alt={product?.name} />

                        <div className='flex flex-col h-full w-full px-5 gap-4 overflow-y-hidden'>
                            <div className="flex flex-col w-full">
                                <h2 className="text-xl text-primary font-semibold">{product?.name}</h2>
                                <span className="text-sm">{product?.subtitle}</span>
                            </div>

                            <div>
                                <span className="text-secondary-foreground font-semibold">
                                    Sobre
                                </span>
                                <p className="text-justify text-sm">
                                    {product?.description}
                                </p>
                            </div>

                            <Ingredients ingredients={product?.ingredients} excludedIngredients={excludedIngredients} setExcludedIngredients={setExcludedIngredients} />
                        </div>

                        <div className="flex flex-col flex-1 justify-end gap-4 p-5">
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
                    </div>
                </main>
            </DialogContent>
        </Dialog>
    )
}
