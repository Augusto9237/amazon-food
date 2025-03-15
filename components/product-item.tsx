'use client'
import Link from "next/link";
import { Card } from "./ui/card";
import { Badge } from "./ui/badge";
import { ArrowDown } from "lucide-react";
import { DocumentData } from "firebase/firestore";
import { formaterCurrency } from "@/utils/formater-currency";
import { applyDiscount } from "@/utils/apply-discount";
import { Skeleton } from "./ui/skeleton";
import { Suspense, useContext } from "react";
import { ContextCostumer } from "@/providers/context-customers";

interface ProductItemProps {
    product: DocumentData
}

export function ProductItem({ product }: ProductItemProps) {
    const { tableData } = useContext(ContextCostumer);

    return (
        <Suspense fallback={<SkeletonProductItem />}>
            <Link href={`/${tableData?.id}/product/${product.id}`}>
                <div className="h-full min-h-[259px] max-h-[259px] w-full min-w-[165px]  max-w-[165px] space-y-2 p-[0.50px] overflow-hidden">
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
                </div>
            </Link>
        </Suspense>
    )
}

function SkeletonProductItem() {
    return (
        <div className="h-full min-h-[259px] max-h-[259px] w-full min-w-[165px]  max-w-[165px] space-y-2 p-[0.50px] overflow-hidden">
            <Skeleton className="h-[165px] max-h-[165px] w-[165px] max-w-[165px]" />

            <div className="flex flex-col flex-1 p-2 w-full justify-between">
                <Skeleton className="h-4" />
                <div className="flex w-full justify-between items-center" >
                    <Skeleton className="h-[18px]" />
                </div>
            </div>
        </div>
    )
}