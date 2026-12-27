import type { productList } from "../../types/product.type";
import Cards from "../productCard";

export default function Lists({ products }: { products: productList[] }) {
  return (
    <section className="w-full py-6" dir="rtl">
      <div className="w-full flex flex-row items-stretch gap-4 overflow-x-auto pb-4 snap-x snap-mandatory scroll-smooth [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
        {products?.length > 0
          ? products.map((item: productList) => (
              <div
                key={item.id}
                className="w-[240px] sm:w-[260px] lg:w-[calc(25%-12px)] shrink-0 snap-start"
              >
                <Cards data={item} />
              </div>
            ))
          : null}
      </div>
    </section>
  );
}

