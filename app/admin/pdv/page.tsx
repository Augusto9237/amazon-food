import { CartPDV } from "@/components/cart-pdv";
import { CategoriesListPDV } from "@/components/categories-list-pdv";
import { CategoryItemPdv } from "@/components/category-item-pdv";
import { InputSearch } from "@/components/input-search";
import { ProductsListPDV } from "@/components/products-list-pdv";
import { Separator } from "@/components/ui/separator";
import { getBanners, getCategories, getProducts } from "@/lib/firebase/firestore";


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

                <CategoriesListPDV categories={categories} />

                <ProductsListPDV initialproducts={products} />
            </div>

            <Separator orientation="vertical"/>

            <CartPDV />
        </main>
    );
};
