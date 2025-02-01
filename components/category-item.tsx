'use client'
import { ContextCostumer } from "@/providers/context-customers";
import { DocumentData } from "firebase/firestore";
import Link from "next/link";
import { useContext } from "react";

interface CategoryItemProps {
    category: DocumentData;
}

export function CategoryItem({ category }: CategoryItemProps) {
    const {  tableData } = useContext(ContextCostumer);

    return (
        <Link href={`${tableData?.id}/category/${category.id}`} className="flex flex-col gap-1 items-center justify-center">
            <div className="w-16 min-h-16 h-16 bg-background rounded-full shadow-lg shadow-background-100 flex justify-center items-center p-1.5 overflow-hidden">
                <img className="w-full h-auto" src={category.image} alt={category.name} />
            </div>
            <span className="text-secondary-foreground font-semibold text-sm">{category.name}</span>
        </Link>
    )
}