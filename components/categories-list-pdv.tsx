'use client';
import React, { useState, useEffect } from 'react';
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

    // Estado para armazenar a largura da tela, inicialmente como 0
    const [screenWidth, setScreenWidth] = useState<number>(0);

    useEffect(() => {
        // Apenas executa no lado do cliente
        if (typeof window !== 'undefined') {
            setScreenWidth(window.innerWidth);

            // Função para atualizar a largura da tela
            const handleResize = () => {
                setScreenWidth(window.innerWidth);
            };

            // Adicionar o event listener para o redimensionamento da janela
            window.addEventListener('resize', handleResize);

            // Limpar o event listener quando o componente for desmontado
            return () => {
                window.removeEventListener('resize', handleResize);
            };
        }
    }, []); // O array de dependências vazio faz isso ser executado apenas uma vez após o componente ser montado

    function handleSelectCategory(categoryId: string) {
        const params = new URLSearchParams();

        if (categoryId === category) {
            replace(path);
        } else if (categoryId && category !== categoryId) {
            params.set("category", categoryId);
            replace(`?${params.toString()}`);
        }
    }

    if (screenWidth === 0) {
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

    return (
        <section className="overflow-hidden flex">
            <div
                className="flex items-center overflow-x-scroll px-5 gap-3 [&::-webkit-scrollbar]:hidden"
                style={{ maxWidth: screenWidth }} // Limita a largura para a largura da tela
            >
                {categories.map((category) => (
                    <div key={category.id} onClick={() => handleSelectCategory(category.id)}>
                        <CategoryItem category={category} />
                    </div>
                ))}
            </div>
        </section>
    );
};
