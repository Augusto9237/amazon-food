import { ButtonBack } from "@/components/button-back";
import { CartItem } from "@/components/cart-item";
import { CheckoutCart } from "@/components/checkout-cart";

export default function Page() {
    return (
        <main className=" flex flex-col  gap-4 w-full h-full max-h-screen overflow-hidden justify-center pt-20 px-5">
            <div className='flex gap-5 max-sm:gap-3 items-center'>
                <ButtonBack />
                <h1 className='font-semibold text-lg md:text-xl text-secondary-foreground'>Carrinho</h1>
            </div>
            <div className='flex flex-col flex-1 h-full w-full mx-auto overflow-y-auto'>
                <span className="pb-2 text-sm">Detalhes do pedido</span>
                <div className="flex flex-col gap-4 overflow-y-auto [&::-webkit-scrollbar]:hidden">
                    {Array.from({ length: 10}).map((_, i) => (

                        <CartItem key={i} />
                    ))}
                </div>
            </div>
            <CheckoutCart/>
        </main>
    )
}
