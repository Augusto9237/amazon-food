import CartListItems from "@/components/cart-list-items";
import { CheckoutCart } from "@/components/checkout-cart";

export default function Page() {
    return (
        <main className=" flex flex-col  gap-4 w-full h-full max-h-screen min-h-screen overflow-hidden justify-center pt-20 max-md:pb-10 md:pb-5 px-5">
            <div className='flex gap-5 max-sm:gap-3 items-center'>
                <h1 className='font-semibold text-lg md:text-xl text-secondary-foreground'>Carrinho</h1>
            </div>
            <div className='flex flex-col flex-1 h-full w-full mx-auto overflow-y-auto'>
                <CartListItems/>
            </div>
            <CheckoutCart/>
        </main>
    )
}
