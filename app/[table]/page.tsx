import { CarouselPromo } from "@/components/carousel-promo";
import { CategoryItem } from "@/components/category-item";
import { InputSearch } from "@/components/input-search";
import { ProductItem } from "@/components/product-item";
import { getBanners, getCategories, getProducts, getTable } from "@/lib/firebase/firestore";
import { getAuthenticatedAppForUser } from "@/lib/firebase/serverApp";
import { DocumentData, getFirestore } from "firebase/firestore";
import { ChevronRight } from "lucide-react";
import Link from "next/link";

export default async function Page({
  params,
}: {
  params: Promise<{ table: string }>
}) {
  const { firebaseServerApp } = await getAuthenticatedAppForUser();
  const table = (await getTable((await params).table)) as DocumentData;
  const categories = await getCategories(getFirestore(firebaseServerApp));
  const products = await getProducts(getFirestore(firebaseServerApp));
  const banners = await getBanners(getFirestore(firebaseServerApp));
  console.log(table)

  if (!table) {
    return (
      <div className="flex flex-1 items-center justify-center pt-20">
        <h1 className="text-2xl font-bold text-secondary-foreground">
          Mesa não encontrada
        </h1>
      </div>
    );
  }
  return (
    <div className="space-y-5 w-full pt-20 max-sm:pb-20 h-full">
      <section className="px-5">
        <InputSearch />
      </section>

      <section className="md:hidden flex w-full overflow-x-auto pl-5 gap-3 [&::-webkit-scrollbar]:hidden">
        {categories.map((category) => (
          <CategoryItem key={category.id} category={category} tableId={table.id} />
        ))}
      </section>

      <section className="flex flex-1 h-fit px-5 overflow-y-hidden">
        <CarouselPromo banners={banners} tableId={table.id} />
      </section>


      <section className="max-md:hidden flex w-full overflow-x-auto pl-5 gap-3 [&::-webkit-scrollbar]:hidden">
        {categories.map((category) => (
          <CategoryItem key={category.id} category={category} tableId={table.id} />
        ))}
      </section>

      <section className="w-full space-y-4">
        <div className='flex justify-between w-full items-center px-5'>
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
        <div className="flex w-full overflow-x-auto gap-4 pl-5 [&::-webkit-scrollbar]:hidden">
          {products.map((product) => (
            <ProductItem key={product.id} product={product} tableId={table.id} />
          ))}
        </div>
      </section>

    </div>
  );
}
