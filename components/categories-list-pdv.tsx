'use client';
import React from 'react';
import { CategoryItem } from './category-item';
import { DocumentData } from 'firebase/firestore';
import { useRouter } from 'next/navigation';

interface CategoriesListProps {
    categories: DocumentData[];
}

export function CategoriesListPDV({ categories }: CategoriesListProps) {
    const { replace } = useRouter();

    function handleSelectCategory(categoryId: string) {
        const params = new URLSearchParams();

        if (categoryId) {
            params.set("category", categoryId);
        }

        replace(`?${params.toString()}`);
    }

    return (
        <section className="flex w-full overflow-x-auto pl-5 gap-3 [&::-webkit-scrollbar]:hidden">
            {categories.map((category) => (
                <button key={category.id} onClick={() => handleSelectCategory(category.id)}>
                    <CategoryItem category={category} />
                </button>
            ))}
        </section>
    );
};
