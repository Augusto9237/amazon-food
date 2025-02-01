'use client'
import clsx from "clsx"
import { Button } from "./ui/button"
import { Card } from "./ui/card"
import { useContext } from "react";
import { ContextCostumer } from "@/providers/context-customers";
import { formaterCurrency } from "@/utils/formater-currency";
import Link from "next/link";
import { ShoppingCart } from "lucide-react";
import { usePathname } from "next/navigation";

export function CartFoorter() {
    const { cartItems, tableData } = useContext(ContextCostumer);
    const path = usePathname()

    if (path === '/cart' || path === '/orders') {
        return null
    }

    const total = cartItems.reduce((acc, cartItem) => {
        return acc + cartItem.quantity * Number(cartItem.product.price);
    }, 0);

    function calculatePercentage(number: number, percentage: number): number {
        return (percentage / 100) * number;
    }
    const percentage = 10;
    const rate = calculatePercentage(total, percentage);

    return (
        <Card className={clsx('max-md:hidden overflow-hidden fixed bottom-0 left-0 right-0 rounded-none items-center transition-transform duration-75', cartItems.length > 0 ? 'h-[74px] px-4 py-3' : 'h-[0px]')}>
            <div className="flex justify-between w-full  max-w-[1184px] items-center mx-auto lg:px-5">
                <div>
                    <p className="text-foreground">Total</p>
                    <div className="flex gap-1 items-center">
                        <span className="font-semibold text-lg text-secondary-foreground">
                            {formaterCurrency(total + rate)}
                        </span>
                        /
                        <span className="text-foreground">{cartItems.length} itens</span>
                    </div>
                </div>

                <Link href={`/${tableData?.id}/cart`}>
                    <Button>
                        <ShoppingCart size={20} />
                        Carrinho
                    </Button>
                </Link>
            </div>
        </Card>
    )
}