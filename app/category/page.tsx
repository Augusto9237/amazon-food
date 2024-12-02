import { ButtonBack } from '@/components/button-back'
import { ProductItem } from '@/components/product-item'

export default function Page() {
    return (
        <main className=" flex flex-col  gap-4 w-full overflow-x-hidden overflow-y-auto justify-center pt-20 p-2 max-sm:p-4 max-sm:pt-20">
            <div className='flex gap-5 max-sm:gap-3 items-center'>
                <ButtonBack />
                <h1 className='font-semibold text-lg md:text-xl text-secondary-foreground'>Entradas</h1>
            </div>
            <div className="grid grid-cols-5 justify-center gap-4 items-center w-full max-sm:grid-cols-2 max-[1024px]:grid-cols-4">
                {Array.from({ length: 20 }).map((_, index) => (
                    <div key={index} className='mx-auto flex justify-center'>
                        <ProductItem />
                    </div>
                ))}

            </div>

        </main>
    )
}
