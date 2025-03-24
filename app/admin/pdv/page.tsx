import { CartPDV } from "@/components/cart-pdv";
import { CategoriesListPDV } from "@/components/categories-list-pdv";
import { InputSearch } from "@/components/input-search";
import { ModalFormNewOrder } from "@/components/modal-form-new-order";
import { ProductsListPDV } from "@/components/products-list-pdv";
import { Spinner } from "@/components/spinner";
import { Separator } from "@/components/ui/separator";
import { getCategories, getProducts } from "@/lib/firebase/firestore";
import { Suspense } from "react";


export default async function Page() {
    const categories = await getCategories();
    const products = await getProducts();

    return (
        <Suspense fallback={<Spinner />}>
            <main className="p-5 h-full flex-1 flex gap-5 max-[820px]:gap-0 items-center justify-between relative">
                <div className="space-y-5 w-full  h-full px-5">
                    <section className="">
                        <InputSearch />
                    </section>

                    <CategoriesListPDV categories={categories} />

                    <ProductsListPDV initialproducts={products} />
                </div>

                <Separator orientation="vertical" className="max-[820px]:hidden" />

                <CartPDV />
            </main>
        </Suspense>
    );
};
