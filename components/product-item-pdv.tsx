'use client'
import Link from "next/link";
import { Card } from "./ui/card";
import { Badge } from "./ui/badge";
import { ArrowDown } from "lucide-react";
import { DocumentData } from "firebase/firestore";
import { formaterCurrency } from "@/utils/formater-currency";
import { applyDiscount } from "@/utils/apply-discount";

import {
    Dialog,
    DialogContent,
    DialogHeader,
    DialogTitle,
    DialogTrigger,
} from "@/components/ui/dialog";
import { useState } from "react";
import { ButtonAddcart } from "./button-addcart";

interface ProductItemProps {
    product: DocumentData
}

export function ProductItemPdv({ product }: ProductItemProps) {
    const [isOpen, setIsOpen] = useState(false);

    return (
        <Dialog
            open={isOpen}
            onOpenChange={() => setIsOpen((open) => !open)}
        >
            <DialogTrigger asChild>
                <Link href="#" className="h-full min-h-[259px] max-h-[259px] w-full min-w-[165px]  max-w-[165px] space-y-2 p-[0.50px] overflow-hidden">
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
                </Link>
            </DialogTrigger>
            <DialogContent className="p-0">
                <DialogTitle className="hidden" />
                <main className="relative h-full">
                    <div className="flex flex-col">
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

                            {/* <ButtonAddcart product={product} idProduct={(await params).id} /> */}

                        </div>
                    </div>
                </main>
            </DialogContent>
        </Dialog>
    )
}
