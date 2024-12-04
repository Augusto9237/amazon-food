'use client'
import { DocumentData} from "firebase/firestore";
import { ProductItem } from "./product-item";
import { SetStateAction, useEffect, useState } from "react";
import { getProductsSnapshot } from "@/lib/firebase/firestore";

interface ProductListProps {
    products: DocumentData[]
}

export function ProductsList({ products: initialProducts }: ProductListProps) {
    const [products, setProducts] = useState(initialProducts);

    useEffect(() => {
        const unsubscribe = getProductsSnapshot((data: SetStateAction<DocumentData[]>) => {
            setProducts(data);
        }, "");

        return () => {
            if (unsubscribe) {
                unsubscribe();
            }
        };
    }, []);

    return (
        <div className="flex w-full overflow-x-auto gap-4 [&::-webkit-scrollbar]:hidden">
            {products.map((product) => (
                <ProductItem key={product.id} product={product} />
            ))}
        </div>
    );
}