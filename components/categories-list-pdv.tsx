'use client';
import React, { Suspense } from 'react';
import { CategoryItem, CategoryItemSkeleton } from './category-item';
import { DocumentData } from 'firebase/firestore';
import { useRouter, useSearchParams, usePathname } from 'next/navigation';

interface CategoriesListProps {
    categories: DocumentData[];
}

export function CategoriesListPDV({ categories }: CategoriesListProps) {
    const { replace } = useRouter();
    const searchParams = useSearchParams();
    const path = usePathname();
    const category = searchParams.get("category");

    function handleSelectCategory(categoryId: string) {
        const params = new URLSearchParams();

        if (categoryId === category) {
            replace(path);
        } else if (categoryId && category !== categoryId) {
            params.set("category", categoryId);
            replace(`?${params.toString()}`);
        }
    }


    return (
        <Suspense fallback={<CategoriesListSkeleton />}>
            <section className="overflow-hidden flex w-full max-w-[100vw]">
                <div
                    className="flex items-center overflow-x-scroll px-5 gap-3 [&::-webkit-scrollbar]:hidden"
                >
                    {categories.map((category) => (
                        <div key={category.id} onClick={() => handleSelectCategory(category.id)}>
                            <CategoryItem category={category} />
                        </div>
                    ))}
                </div>
            </section>
        </Suspense>
    );
};

export function CategoriesListSkeleton() {
    return (
        <section className="overflow-hidden  w-full max-w-[100vw]">
            <div className="overflow-x-hidden flex px-5 gap-3 ">
                {Array.from({ length: 14 }).map((_, index) => (
                    <CategoryItemSkeleton key={index} />
                ))}
            </div>
        </section>
    )
}
