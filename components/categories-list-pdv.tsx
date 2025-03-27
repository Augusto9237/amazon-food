'use client';
import React from 'react';
import { CategoryItem } from './category-item';
import { DocumentData } from 'firebase/firestore';
import { useRouter, useSearchParams, usePathname } from 'next/navigation';

interface CategoriesListProps {
    categories: DocumentData[];
}

export function CategoriesListPDV({ categories }: CategoriesListProps) {
    const { replace } = useRouter();
    const searchParams = useSearchParams();
    const path = usePathname()
    const category = searchParams.get("category");

    function handleSelectCategory(categoryId: string) {
        const params = new URLSearchParams();

        if (categoryId === category) {
            replace(path)
        } else if (categoryId && category !== categoryId) {
            params.set("category", categoryId);
            replace(`?${params.toString()}`);
        }
    }

    return (
        <section className="overflow-hidden w-full max-w-screen">
            <div className='flex items-center overflow-x-scroll pl-5 gap-3 [&::-webkit-scrollbar]:hidden whitespace-nowrap'>
                {categories.map((category) => (
                    <div key={category.id} onClick={() => handleSelectCategory(category.id)}>
                        <CategoryItem category={category} />
                    </div>
                ))}
            </div>
        </section>
    );
};
