import { CarouselPromo } from "@/components/carousel-promo";
import { CategoryItem } from "@/components/category-item";
import { InputSearch } from "@/components/input-search";


export default function Home() {
  return (
    <div className="flex flex-col gap-5 w-full pt-20">
      <section className="px-5">
        <InputSearch />
      </section>

      <section className="flex w-full overflow-x-auto pl-5 gap-3">
        {Array.from({ length: 10 }).map((_, index) => (
          <CategoryItem key={index} />
        ))}
      </section>

      <section className="w-full px-5">
        <CarouselPromo />
      </section>

    </div>
  );
}
