import { CartPDV } from "@/components/cart-pdv";
import { CategoriesListPDV } from "@/components/categories-list-pdv";
import { InputSearch } from "@/components/input-search";
import { ProductsListPDV } from "@/components/products-list-pdv";
import { Spinner } from "@/components/spinner";
import { Separator } from "@/components/ui/separator";
import { getCategories, getProducts } from "@/lib/firebase/firestore";
import { Suspense } from "react";


export default async function Pdv() {
    const categories = await getCategories();
    const products = await getProducts();

    return (
        <Suspense fallback={<Spinner />}>
            <main className="p-5 h-full flex-1 flex gap-5 max-[1180px]:gap-0 items-center justify-between relative">
                <div className="space-y-5 w-full  h-full px-5 max-[820px]:px-0">

                    <InputSearch />

                    <CategoriesListPDV categories={categories} />

                    <ProductsListPDV initialproducts={products} />
                </div>

                <Separator orientation="vertical" className="max-[1180px]:hidden" />

                <div className="max-[1180px]:hidden w-full max-w-sm h-full">
                    <CartPDV />
                </div>
            </main>
        </Suspense>
    );
};
