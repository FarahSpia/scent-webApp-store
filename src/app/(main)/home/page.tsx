import { getAccessToken } from '@/src/common/lib/services/authToken';
import { getCategories, getProductDetail, getProductList, getUserProductList } from "@/src/features/main/service/product.service";
import { Suspense } from "react";
import HeroSection from '@/src/features/main/components/Landing/HeroSection/HeroSection';
import CategorySection from '@/src/features/main/components/Landing/catgory/CategorySection';
import ListCards from "@/src/features/main/components/Landing/ProductSlider/listCards";
import SuggestionsSection, { SuggestionsSkeleton } from "@/src/features/main/components/Landing/Suggestions/SuggestionsSection";
import ScentGuideSection from "@/src/features/main/components/Landing/ScentGuide/ScentGuideSection";
import StorySection from "@/src/features/main/components/Landing/Story/StorySection";
import CommentsSection from "@/src/features/main/components/Landing/Comments/CommentsSection";
import type { LandingComment } from "@/src/features/main/components/Landing/Comments/commentsData";


function ProductSliderSkeleton() {
  return (
    <section dir="rtl" aria-busy="true" className="w-full">
      <div className="mx-auto w-full max-w-[1600px] px-4 py-12 sm:px-6 lg:px-8 animate-pulse">
        <div className="h-3 w-32 rounded bg-surface-subtle" />
        <div className="mt-2 h-6 w-48 rounded bg-surface-subtle" />
        <div className="mt-5 flex gap-2">
          {[1, 2, 3, 4].map((pill) => (
            <div key={pill} className="h-8 w-20 rounded-full bg-surface-subtle" />
          ))}
        </div>
        <div className="mt-6 flex gap-4 overflow-hidden pb-4">
          {[1, 2, 3, 4].map((card) => (
            <div
              key={card}
              className="w-[240px] sm:w-[260px] lg:w-[calc(25%-12px)] shrink-0 rounded-[20px] border border-border-subtle bg-surface p-2.5"
            >
              <div className="aspect-square w-full rounded-[15px] bg-surface-subtle" />
              <div className="mt-4 h-3 w-1/3 rounded bg-surface-subtle" />
              <div className="mt-2 h-4 w-2/3 rounded bg-surface-subtle" />
              <div className="mt-2 h-3 w-4/5 rounded bg-surface-subtle" />
              <div className="mt-4 h-4 w-1/2 rounded bg-surface-subtle" />
              <div className="mt-4 h-9 w-full rounded-full bg-surface-subtle" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}


async function ProductList() {
  const token = await getAccessToken();
  const [lists, categoriesRes] = await Promise.all([
    token ? getUserProductList({ limit: 7, page: 1 }) : getProductList({ limit: 7, page: 1 }),
    getCategories(),
  ]);
  const products = (lists?.data || []).slice(0, 7);
  const categories = categoriesRes?.data || [];
  return <ListCards products={products} categories={categories} />;
}

async function ScentGuide() {
  const categoriesRes = await getCategories();
  const categories = categoriesRes?.data ?? [];

  const preferredTitles = ["خنک و سبز", "گرم و چوبی", "گلی و لطیف"];
  const preferred = preferredTitles
    .map((title) => categories.find((cat) => cat.title.trim() === title))
    .filter((cat): cat is NonNullable<typeof cat> => Boolean(cat));
  const selectedCategories =
    preferred.length > 0
      ? preferred
      : categories.filter((cat) => (cat._count?.products ?? 1) > 0).slice(0, 3);

  const productResults = await Promise.all(
    selectedCategories.map((cat) =>
      getProductList({ limit: 1, page: 1, categoryId: cat.id })
    )
  );

  const productSlugByCategory: Record<string, string> = {};
  selectedCategories.forEach((cat, idx) => {
    const firstProduct = productResults[idx]?.data?.[0];
    if (firstProduct?.slug) {
      productSlugByCategory[String(cat.id)] = firstProduct.slug;
    }
  });

  return (
    <ScentGuideSection
      categories={selectedCategories}
      productSlugByCategory={productSlugByCategory}
    />
  );
}

async function LandingComments() {
  const listRes = await getProductList({ limit: 3, page: 1 });
  const products = listRes?.data ?? [];
  const details = await Promise.all(
    products.map((p) => getProductDetail(p.slug))
  );

  const realComments: LandingComment[] = details.flatMap((res) => {
    const product = res?.data;
    if (!product?.comments?.length) return [];
    return product.comments.map((c) => ({
      id: c.id,
      rate: c.rate,
      content: c.content,
      author: "خریدار نَفَس", 
      productTitle: product.title,
    }));
  });

  return <CommentsSection comments={realComments.slice(0, 3)} />;
}

export default function Home() {
  return (
    <>
      <HeroSection />
      <CategorySection />
      <Suspense fallback={<ProductSliderSkeleton />}>
        <ProductList />
      </Suspense>
      <Suspense fallback={<SuggestionsSkeleton />}>
        <SuggestionsSection /> {/*it not client side need fixed*/}
      </Suspense>
      <Suspense fallback={null}>
        <ScentGuide />
      </Suspense>
      <StorySection />
      <Suspense fallback={<CommentsSection />}>
        <LandingComments />
      </Suspense>
    </>
  );
}


