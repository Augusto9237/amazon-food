
import Link from "next/link";
import { Card } from "./ui/card";
import { Badge } from "./ui/badge";
import { ArrowDown } from "lucide-react";


export function ProductItem() {

    return (
        <Link href={`/product`} className="h-full min-h-[259px] max-h-[259px] w-full min-w-[165px]  max-w-[165px] space-y-2 p-[0.50px] overflow-hidden">
            <Card className="overflow-hidden border-none relative">
                <Badge className="absolute left-2 top-2 h-[22px] w-12 px-0 justify-center" >
                    <ArrowDown size={12}/>
                    <span>     
                        10%
                    </span>
                </Badge>
                <img className="h-[165px] max-h-[165px] w-[165px] max-w-[165px] object-cover" src="https://www.sabornamesa.com.br/media/k2/items/cache/990810f9242641a8e264ce996a78ed28_XL.jpg" alt="" />
            </Card>

            <div className="flex flex-col flex-1 p-2 w-full justify-between">
                <p className="text-ellipsis whitespace-nowrap  overflow-hidden text-secondary-foreground">
                    {/* {product.name} */}
                    Pastel de queijo mussarela
                </p>
                <div className="flex w-full justify-between items-center" >
                    {/* {
                        promotion.promoPrice > 0 ? (
                            <div className="flex gap-2 items-center">
                                <span className="text-[18px] font-semibold flex items-center">
                                    {formatReal(Number(promotion.promoPrice))}
                                </span>
                                <span className="line-through text-xs text-textColor-50">
                                    {formatReal(Number(product.price))}
                                </span>
                            </div>

                        ) :
                            ( */}
                                <span className="text-[18px] font-semibold text-secondary-foreground">
                                    {/* {formatReal(Number(product.price))} */}
                                    R$ 5,00
                                </span>
                            {/* )
                    } */}
                    
                </div>
            </div>
        </Link>

    )
}