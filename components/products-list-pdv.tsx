'use client';
import { DocumentData } from 'firebase/firestore';
import React, { useEffect, useState } from 'react';
import { ProductItemPdv } from './product-item-pdv';
import { getProductsSnapshot } from '@/lib/firebase/firestore';
import { useSearchParams } from 'next/navigation';


interface ProductsListProps {
    initialproducts: DocumentData[];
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
            <div className='flex justify-between w-full items-center'>
                <h1 className='text-secondary-foreground font-semibold'>
                    Produtos
                </h1>
            </div>
            <div className="grid grid-cols-5 w-full overflow-x-auto [&::-webkit-scrollbar]:hidden">
                {products.map((product) => (
                    <ProductItemPdv key={product.id} product={product} />
                ))}
            </div>
        </section>
    );
};
