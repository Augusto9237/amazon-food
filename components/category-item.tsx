'use client'
import { DocumentData } from "firebase/firestore";
import { Skeleton } from "./ui/skeleton";

interface CategoryItemProps {
    category: DocumentData;
}

export function CategoryItem({ category }: CategoryItemProps) {
    return (
        <div
            className="flex flex-col gap-1 items-center justify-center">
            <div className="w-16 min-h-16 h-16 bg-background rounded-full shadow-lg shadow-background-100 flex justify-center items-center p-1.5 overflow-hidden">
                <img className="w-full h-auto" src={category.image} alt={category.name} />
            </div>
            <span className="text-secondary-foreground font-semibold text-sm">{category.name}</span>
        </div>
    )
}

export function CategoryItemSkeleton() {
    return (
        <div className="flex flex-col gap-2 items-center justify-center">
            <Skeleton className="w-16 h-16 rounded-full p-1.5" />
            <Skeleton className="w-16 h-4" />
        </div>
    )
}