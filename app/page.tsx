import { CarouselPromo } from "@/components/carousel-promo";
import { CategoryItem } from "@/components/category-item";
import { InputSearch } from "@/components/input-search";
import { ProductItem } from "@/components/product-item";
import { getCategories, getProducts } from "@/lib/firebase/firestore";
import { getAuthenticatedAppForUser } from "@/lib/firebase/serverApp";
import { getFirestore } from "firebase/firestore";
import { ChevronRight } from "lucide-react";
import Link from "next/link";


export default async function Page() {
  const { firebaseServerApp } = await getAuthenticatedAppForUser();
  const categories = await getCategories(getFirestore(firebaseServerApp));
  const products = await getProducts(getFirestore(firebaseServerApp));

  return (
    <div className="flex flex-col gap-5 w-full pt-20 h-full">
      <section className="px-5">
        <InputSearch />
      </section>

      <section className="md:hidden flex w-full overflow-x-auto pl-5 gap-3 [&::-webkit-scrollbar]:hidden">
        {categories.map((category) => (
          <CategoryItem key={category.id} category={category} />
        ))}
      </section>

      <section className="w-full px-5 h-full max-md:max-h-[148px] max-lg:max-h-[309px] lg:max-h-[450px]  overflow-hidden items-center">
        <CarouselPromo />
      </section>

      <section className="max-md:hidden flex w-full overflow-x-auto pl-5 gap-3 [&::-webkit-scrollbar]:hidden">
        {categories.map((category) => (
          <CategoryItem key={category.id} category={category} />
        ))}
      </section>

      <section className="w-full pl-5 space-y-4">
        <div className='flex justify-between w-full items-center pr-5'>
          <h1 className='text-secondary-foreground font-semibold'>
            Mais populares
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
  );
}
