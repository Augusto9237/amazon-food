import { CarouselPromo } from "@/components/carousel-promo";
import { CategoryItemPdv } from "@/components/category-item-pdv";
import { InputSearch } from "@/components/input-search";
import { ModalFormNewOrder } from "@/components/modal-form-new-order";
import { ProductItemPdv } from "@/components/product-item-pdv";
import { Button } from "@/components/ui/button";
import { getBanners, getCategories, getProducts } from "@/lib/firebase/firestore";
import { PlusCircle } from "lucide-react";


export default async function Page() {
    const categories = await getCategories();
    const products = await getProducts();
    const banners = await getBanners();
    return (
        <main className="p-5 h-full flex-1 flex items-center justify-between">
            <div className="space-y-5 w-full  h-full px-5">
                <section className="">
                    <InputSearch />
                </section>

                {/* <section className="flex flex-1 h-fit  overflow-y-hidden">
                    <CarouselPromo banners={banners} />
                </section> */}


                <section className="max-md:hidden flex w-full overflow-x-auto gap-3 [&::-webkit-scrollbar]:hidden">
                    {categories.map((category) => (
                        <CategoryItemPdv key={category.id} category={category} />
                    ))}
                </section>

                <section className="w-full space-y-4">
                    <div className='flex justify-between w-full items-center'>
                        <h1 className='text-secondary-foreground font-semibold'>
                            Produtos
                        </h1>

                        {/* <Link href={`/${table?.id}`} className='text-primary hover:text-textColor-300 text-xs flex gap-1 items-center'>
                            <span>
                                Ver todos
                            </span>
                            <ChevronRight size={18} />
                        </Link> */}
                    </div>
                    <div className="grid grid-cols-5 w-full overflow-x-auto [&::-webkit-scrollbar]:hidden">
                        {products.map((product) => (
                            <ProductItemPdv key={product.id} product={product} />
                        ))}
                    </div>
                </section>
            </div>

            <div className="flex flex-col w-1/2 h-full px-5">
                <ModalFormNewOrder />
            </div>
        </main>
    );
};
