import { ButtonAddcart } from "@/components/button-addcart";
import { ButtonBack } from "@/components/button-back";
import ButtonFavorite from "@/components/button-favorite";
import { ProductItem } from "@/components/product-item";
import { getProductById, getProducts } from "@/lib/firebase/firestore";
import { getAuthenticatedAppForUser } from "@/lib/firebase/serverApp";
import { getFirestore } from "firebase/firestore";
import { ChevronRight } from "lucide-react";
import Link from "next/link";

export default async function Page({
    params,
}: {
    params: Promise<{ id: string }>
}) {
    const { firebaseServerApp } = await getAuthenticatedAppForUser();
    const product = await getProductById(getFirestore(firebaseServerApp), (await params).id);
    const products = await getProducts(getFirestore(firebaseServerApp), { category: product?.category });

        return (
            <main className="relative min-h-screen h-full pb-8">
                <div className="absolute top-[4.5rem] lg:top-24 left-4 lg:left-8">
                    <ButtonBack />
                </div>

                <div className="lg:flex lg:pt-20 lg:px-5 lg:gap-5">
                    <img className="w-full h-full max-sm:min-h-[362px] max-sm:max-h-[362px] md:max-h-[500px] lg:rounded-lg  max object-cover" src={product?.image} alt={product?.name} />

                    <div className="absolute top-[4.5rem] lg:top-24 right-5">
                        <ButtonFavorite productId={(await params).id} />
                    </div>


                    <div className='flex flex-col h-full w-full lg:max-h-[507px] p-5 lg:px-0 lg:pl-5 gap-4 overflow-y-hidden'>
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

                        <ButtonAddcart product={product} idProduct={(await params).id} />

                        <section className="w-full space-y-4 my-5 md:hidden">
                            <div className='flex justify-between w-full items-center pr-5'>
                                <h1 className='text-secondary-foreground font-semibold'>
                                    Produtos relacionados
                                </h1>

                                <Link href="/" className='text-primary hover:text-textColor-300 text-xs flex gap-1 items-center'>
                                    <span>
                                        Ver todos
                                    </span>
                                    <ChevronRight size={18} />
                                </Link>
                            </div>
                            <div className="flex w-full overflow-x-auto gap-4 [&::-webkit-scrollbar]:hidden">
                                {products.map((product) => (
                                    <ProductItem key={product.id} product={product} />
                                ))}
                            </div>
                        </section>
                    </div>
                </div>
                <section className="w-full space-y-4 my-5 px-5 max-md:hidden">
                    <div className='flex justify-between w-full items-center pr-5'>
                        <h1 className='text-secondary-foreground font-semibold'>
                            Produtos relacionados
                        </h1>

                        <Link href="/" className='text-primary hover:text-textColor-300 text-xs flex gap-1 items-center'>
                            <span>
                                Ver todos
                            </span>
                            <ChevronRight size={18} />
                        </Link>
                    </div>
                    <div className="flex w-full overflow-x-auto gap-4 [&::-webkit-scrollbar]:hidden">
                        {products.map((product) => (
                            <ProductItem key={product.id} product={product} />
                        ))}
                    </div>
                </section>
            </main>
        )
}
