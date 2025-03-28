'use client';
import { DocumentData } from 'firebase/firestore';
import React, { useContext, useEffect, useState } from 'react';
import { getProductsSnapshot } from '@/lib/firebase/firestore';
import { useSearchParams } from 'next/navigation';
import { ProductItem } from './product-item';
import { ProductType } from '@/providers/provider-pdv';
import toast from 'react-hot-toast';

import {
    Dialog,
    DialogContent,
    DialogTitle,
    DialogTrigger,
} from "@/components/ui/dialog";
import { Ingredients } from './ingredients';
import { Button } from './ui/button';
import { ChevronLeftIcon, ChevronRightIcon } from 'lucide-react';
import { formaterCurrency } from '@/utils/formater-currency';
import { applyDiscount } from '@/utils/apply-discount';
import { ContextPdv } from '@/providers/context-pdv';

interface ProductsListProps {
    initialproducts: DocumentData[];
}

interface ModalIdemPdvProps {
    product: DocumentData
}

interface ExcludedIngredientsProps {
    values: { index: number, name: string }
}

export function ModalItemPdv({ product }: ModalIdemPdvProps) {
    const { handleAddToCart } = useContext(ContextPdv);
    const [quantity, setQuantity] = useState(1);
    const [excludedIngredients, setExcludedIngredients] = useState<ExcludedIngredientsProps['values'][]>([]);

    const [isOpen, setIsOpen] = useState(false);

    async function addToCart() {
        try {
            const convertedProduct: ProductType = {
                id: product.id,
                name: product?.name,
                subtitle: product?.subtitle,
                price: product?.price,
                image: product?.image,
                excludedIngredients: excludedIngredients.map((item) => item.name)
            };

            const response = await handleAddToCart(convertedProduct, quantity);
            if (response.status === 400) {
                toast.error(response.message)
                return
            }
            if (response.status === 200) {
                toast.success(`O produto ${product?.name} foi adicionado com sucesso`)
                setQuantity(1);
                setIsOpen(false);
            }
        } catch (error) {
            console.log(error)
            toast.error("Erro ao adicionar produto ao carrinho")
        }
    }

    return (
        <Dialog
            open={isOpen}
            onOpenChange={() => setIsOpen((open) => !open)}
        >
            <DialogTrigger asChild>
                <button>
                    <ProductItem product={product} />
                </button>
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

export function ProductsListPDV({ initialproducts }: ProductsListProps) {
    const [products, setProducts] = useState<DocumentData[]>(initialproducts);
    const searchParams = useSearchParams();
    const category = searchParams.get("category");

    useEffect(() => {
        const unsubscribe = getProductsSnapshot((data: DocumentData[]) => {
            setProducts(data);
        }, category && category.length > 1 ? { category: category } : {});

        return () => {
            if (unsubscribe) {
                unsubscribe();
            }
        };
    }, [category]);

    return (
        <section className="w-full space-y-4">
            <div className='flex justify-between w-full max-sm:max-w-sm items-center'>
                <h1 className='text-secondary-foreground font-semibold'>
                    Produtos
                </h1>
            </div>
            <div className="grid grid-cols-5 max-[520px]:grid-cols-2 max-[520px]:space-x-4  max-[720px]:grid-cols-3  max-[1660px]:grid-cols-4 w-full overflow-x-auto [&::-webkit-scrollbar]:hidden">
                {products.map((product) => (
                    <ModalItemPdv key={product.id} product={product} />
                ))}
            </div>
        </section>
    );
};
