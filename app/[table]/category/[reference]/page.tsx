import { ProductItem } from '@/components/product-item'
import { getCategory, getProducts } from '@/lib/firebase/firestore';
import { getAuthenticatedAppForUser } from '@/lib/firebase/serverApp';
import { getFirestore } from 'firebase/firestore';


interface Category {
    id: string;
    name: string;
}

export default async function Page({
    params,
}: {
    params: Promise<{ reference: string }>
}) {
    const { firebaseServerApp } = await getAuthenticatedAppForUser();
    const category = await getCategory((await params).reference) as Category;
    const products = await getProducts(getFirestore(firebaseServerApp), { category: (await params).reference });
    
    return (
        <main className=" flex flex-col  gap-4 w-full overflow-x-hidden overflow-y-auto justify-center pt-20 p-5 max-sm:pt-20">
            <div className='flex gap-5 max-sm:gap-3 items-center'>
                <h1 className='font-semibold text-lg md:text-xl text-secondary-foreground'>{category?.name}</h1>
            </div>
            <div className="grid grid-cols-5 justify-center gap-4 items-center w-full max-sm:grid-cols-2 max-[1024px]:grid-cols-4">
                {products.map((product) => (
                    <ProductItem product={product} key={product.id} />
                ))}
            </div>
        </main>
    )
}
