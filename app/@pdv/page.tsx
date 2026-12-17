import { CartPDV } from "@/components/cart-pdv";
import { CategoriesListPDV } from "@/components/categories-list-pdv";
import { InputSearch } from "@/components/input-search";
import { ProductsListPDV } from "@/components/products-list-pdv";
import { Spinner } from "@/components/spinner";
import { Separator } from "@/components/ui/separator";
import { getCategories, getProducts } from "@/lib/firebase/firestore-admin";
import { Suspense } from "react";


export default async function Pdv() {
    const categories = await getCategories();
    const products = await getProducts();

    return (
        <Suspense fallback={<Spinner />}>
            <main className="py-5 md:pl-5 h-full flex gap-5 max-[1180px]:gap-0 items-center justify-between relative">
                <div className="flex flex-col h-full w-full overflow-x-hidden gap-5">
                    <div className="px-5">
                        <InputSearch />
                    </div>

                    <CategoriesListPDV categories={categories} />
                    
                    <div className="px-5">
                        <ProductsListPDV initialproducts={products} />
                    </div>
                </div>

                <Separator orientation="vertical" className="max-[1180px]:hidden" />
                <CartPDV />
            </main>
        </Suspense>
    );
};
