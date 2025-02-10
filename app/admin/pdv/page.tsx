import { CarouselPromo } from "@/components/carousel-promo";
import { CartPDV } from "@/components/cart-pdv";
import { CategoriesListPDV } from "@/components/categories-list-pdv";
import { CategoryItemPdv } from "@/components/category-item-pdv";
import { InputSearch } from "@/components/input-search";
import { ModalFormNewOrder } from "@/components/modal-form-new-order";
import { ProductItemPdv } from "@/components/product-item-pdv";
import { ProductsListPDV } from "@/components/products-list-pdv";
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


                <CategoriesListPDV categories={categories} />

                <ProductsListPDV initialproducts={products} />
            </div>

            <CartPDV />
        </main>
    );
};
