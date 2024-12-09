import { ButtonAddcart } from "@/components/button-addcart";
import { ButtonBack } from "@/components/button-back";
import { getProductById } from "@/lib/firebase/firestore";
import { getAuthenticatedAppForUser } from "@/lib/firebase/serverApp";
import { getFirestore } from "firebase/firestore";

export default async function Page({
    params,
}: {
    params: Promise<{ id: string }>
}) {
    const { firebaseServerApp } = await getAuthenticatedAppForUser();
    const product = await getProductById(getFirestore(firebaseServerApp), (await params).id);

    return (
        <main className="relative min-h-screen pb-12">
            <div className="absolute top-[4.5rem] left-4">
                <ButtonBack />
            </div>
            <img className="w-full h-full max-sm:min-h-[362px] max-sm:max-h-[362px] object-cover" src={product?.image} alt={product?.name} />

            <div className='flex flex-col flex-1 h-full w-full p-5 gap-4'>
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

                <ButtonAddcart product={product} idProduct={(await params).id}/>

            </div>
        </main>
    )
}
