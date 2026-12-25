import { Suspense } from "react";
import type { Metadata } from "next";
import { getAccessToken } from "@/src/common/lib/services/authToken";
import {
  getCategories,
  getProducts,
  getUserProducts,
} from "@/src/features/main/service/product.service";
import ProductListClient from "@/src/features/main/components/productList/productListClient";
import type {
  ProductMeta,
  ProductSort,
} from "@/src/features/main/types/product.type";

export const metadata: Metadata = {
  title: "همه رایحه‌ها | نَفَس",
  description: "جستجو، فیلتر و مشاهده تمام رایحه‌های نَفَس",
};

const VALID_SORTS: ProductSort[] = [
  "popular",
  "newest",
  "price_asc",
  "price_desc",
  "rate",
];

type SearchParams = Promise<Record<string, string | string[] | undefined>>;

function getSingleParam(
  value: string | string[] | undefined
): string | undefined {
  return Array.isArray(value) ? value[0] : value;
}

async function ProductListContent({
  searchParams,
}: {
  searchParams: SearchParams;
}) {
  const raw = await searchParams;

  const pageParam = Number(getSingleParam(raw.page));
  const page = Number.isFinite(pageParam) && pageParam >= 1 ? pageParam : 1;

  const search = getSingleParam(raw.search)?.trim() ?? "";

  const categoryParam = Number(getSingleParam(raw.categoryId));
  const categoryId =
    Number.isInteger(categoryParam) && categoryParam > 0
      ? categoryParam
      : undefined;

  const minPriceParam = Number(getSingleParam(raw.minPrice));
  const minPrice =
    Number.isFinite(minPriceParam) && minPriceParam >= 0
      ? minPriceParam
      : undefined;

  const maxPriceParam = Number(getSingleParam(raw.maxPrice));
  const maxPrice =
    Number.isFinite(maxPriceParam) && maxPriceParam >= 0
      ? maxPriceParam
      : undefined;

  const inStock = getSingleParam(raw.inStock) === "true";

  const sortRaw = getSingleParam(raw.sort) as ProductSort | undefined;
  const sort: ProductSort =
    sortRaw && VALID_SORTS.includes(sortRaw) ? sortRaw : "popular";

  const query = {
    page,
    limit: 12,
    search: search || undefined,
    categoryId,
    minPrice,
    maxPrice,
    inStock,
    sort,
  };

  const token = await getAccessToken();

  const [productRes, categoryRes] = await Promise.all([
    token ? getUserProducts(query) : getProducts(query),
    getCategories(),
  ]);

  return (
    <ProductListClient
      products={productRes?.data ?? []}
      meta={productRes?.meta as ProductMeta | undefined}
      categories={categoryRes?.data ?? []}
      initialQuery={{
        page,
        search,
        categoryId,
        minPrice,
        maxPrice,
        inStock,
        sort,
      }}
    />
  );
}

function ProductListSkeleton() {
  return (
    <div
      dir="rtl"
      className="mx-auto w-full max-w-[1400px] animate-pulse px-4 py-6 sm:px-6 lg:px-8"
    >
      <div className="mb-6 h-10 w-64 rounded-xl bg-surface-subtle" />
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-[270px_1fr]">
        <div className="hidden h-[460px] rounded-[20px] bg-surface-subtle lg:block" />
        <div className="grid grid-cols-2 gap-4 xl:grid-cols-3">
          {Array.from({ length: 6 }).map((_, i) => (
            <div
              key={i}
              className="aspect-[3/4] rounded-[20px] bg-surface-subtle"
            />
          ))}
        </div>
      </div>
    </div>
  );
}

export default function ProductsPage({
  searchParams,
}: {
  searchParams: SearchParams;
}) {
  return (
    <Suspense fallback={<ProductListSkeleton />}>
      <ProductListContent searchParams={searchParams} />
    </Suspense>
  );
}
