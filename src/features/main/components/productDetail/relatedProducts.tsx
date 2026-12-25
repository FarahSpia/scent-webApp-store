import Link from "next/link";
import { getProductList } from "../../service/product.service";
import Cards from "../productCard";

// streamed behind <Suspense>: never blocks the main product content
export default async function RelatedProducts({currentSlug}:{currentSlug:string}) {
  const lists = await getProductList();
  const products = (lists?.data ?? []).filter((p) => p.slug !== currentSlug).slice(0, 4);

  if (products.length === 0) return null;

  return (
    <section className="flex flex-col gap-4">
      <div className="flex items-center justify-between">
        <h2 className="text-xl font-bold text-ink">همراه‌های دلنشین</h2>
        <Link href="/product" className="text-xs text-ink-muted transition-colors hover:text-ink">مشاهده همه</Link>
      </div>
      <ul className="grid grid-cols-4 gap-4 max-lg:grid-cols-2">
        {products.map((p) => (
          <li key={p.id}>
            <Link href={`/product/${p.slug}`} className="block h-full">
              <Cards data={p} />
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
