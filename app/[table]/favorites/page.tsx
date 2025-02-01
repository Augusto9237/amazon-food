import { ProductItem } from "@/components/product-item";
import { getFavorites } from "@/lib/firebase/firestore";
import { getAuthenticatedAppForUser } from "@/lib/firebase/serverApp";
import { DocumentData, getFirestore } from "firebase/firestore";
import { cookies } from "next/headers";

export default async function Page() {
    const session = (await cookies()).get('user');
    const { email } = JSON.parse(session?.value || '{}');
    const { firebaseServerApp } = await getAuthenticatedAppForUser();
    const favorites: DocumentData[] = await getFavorites(getFirestore(firebaseServerApp), { email: email });

    return (
        <main className=" flex flex-col  gap-4 w-full h-full min-h-screen overflow-hidden pt-20 pb-24 px-5">
            <div className='flex gap-5 max-sm:gap-3 items-center'>
                <h1 className='font-semibold text-lg md:text-xl text-secondary-foreground'>Pratos Favoritos</h1>
            </div>

            <div className="grid grid-cols-6 justify-center gap-4 items-center w-full max-sm:grid-cols-2 max-[1024px]:grid-cols-4">
                {favorites.map((favorite) => (
                    <ProductItem key={favorite.id} product={{ id: favorite.productId, ...favorite.product }} />
                ))}
            </div>

        </main>
    )
}