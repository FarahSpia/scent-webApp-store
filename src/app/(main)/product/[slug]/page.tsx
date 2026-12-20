import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import type { Metadata } from "next";
import Gallery from "@/src/features/main/components/productDetail/gallery";
import ProductInfo from "@/src/features/main/components/productDetail/productInfo";
import PurchasePanel from "@/src/features/main/components/productDetail/purchasePanel";
import ProductNotes from "@/src/features/main/components/productDetail/productNotes";
import ProductAccordions from "@/src/features/main/components/productDetail/productAccordions";
import ProductReviews from "@/src/features/main/components/productDetail/productReviews";
import RelatedProducts from "@/src/features/main/components/productDetail/relatedProducts";
import ProductSkeleton from "@/src/features/main/components/productDetail/productSkeleton";
import { getProductDetail } from "@/src/features/main/service/product.service";

type Props = { params: Promise<{ slug: string }> };

// getProductDetail is cached, so metadata + page share one request
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const product = (await getProductDetail(decodeURIComponent(slug))).data;
  return {
    title: product ? `${product.title} | نَفَس` : "محصول | نَفَس",
    description: product?.shortDescription,
  };
}

async function ProductContent({ params }: Props) {
  const { slug } = await params;
  const decodedSlug = decodeURIComponent(slug);
  const product = (await getProductDetail(decodedSlug)).data;

  if (!product) notFound();

  const firstCategory = product.categories?.[0]?.category;

  return (
    <>
      <nav aria-label="مسیر" className="mb-4 flex items-center gap-2 text-xs text-light-muted-foreground">
        <Link href="/home" className="hover:text-light-foreground">خانه</Link>
        <span>/</span>
        {firstCategory && (<><span>{firstCategory.title}</span><span>/</span></>)}
        <span className="text-light-foreground">{product.title}</span>
      </nav>

      <div className="grid grid-cols-2 gap-x-10 gap-y-8 max-lg:grid-cols-1">
        <div className="lg:col-start-1 lg:row-start-1">
          <Gallery images={product.images ?? []} title={product.title} />
        </div>

        <div className="flex flex-col gap-6 lg:col-start-2 lg:row-span-2 lg:row-start-1 lg:sticky lg:top-[88px] lg:self-start">
          <ProductInfo product={product} />
          <hr className="border-light-border" />
          <PurchasePanel variants={product.variants ?? []} />
          <ProductNotes notes={product.details?.notes} />
        </div>

        <div className="flex flex-col gap-8 lg:col-start-1 lg:row-start-2">
          <ProductAccordions product={product} />
          <ProductReviews comments={product.comments ?? []} productId={product.id} slug={decodedSlug} />
        </div>
      </div>

      <div className="mt-10">
        <Suspense fallback={null}>
          <RelatedProducts currentSlug={product.slug} />
        </Suspense>
      </div>
    </>
  );
}

export default function ProductDetail_page({ params }: Props) {
  return (
    <div className="w-full px-6 py-6 max-md:px-4" dir="rtl">
      <Suspense fallback={<ProductSkeleton />}>
        <ProductContent params={params} />
      </Suspense>
    </div>
  );
}
