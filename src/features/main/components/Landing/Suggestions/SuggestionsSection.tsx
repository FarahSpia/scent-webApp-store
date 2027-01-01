"use client"
import Image from "next/image";
import Link from "next/link";
import Fragrance2 from "@/src/assets/images/suggestion.webp";
// import { getProductList } from "@/src/features/main/service/product.service";
import type { productList } from "@/src/features/main/types/product.type";
import { suggestionsContent } from "./suggestionsData";

function getProductPrice(product: productList): number {
  if (typeof product.minPrice === "number" && product.minPrice > 0) {
    return product.minPrice;
  }
  const defaultVariant =
    product.variants?.find((v) => v.isDefault) ?? product.variants?.[0];
  return defaultVariant ? Number(defaultVariant.price) : 0;
}

export function SuggestionsSkeleton() {
  return (
    <section dir="rtl" aria-busy="true" className="w-full">
      <div className="mx-auto w-full max-w-[1600px] px-4 py-8 sm:px-6 sm:py-12 lg:px-8">
        <div className="overflow-hidden rounded-[24px] border border-border-subtle bg-surface-warm animate-pulse">
          <div className="flex flex-col md:min-h-[380px] md:flex-row md:items-center md:justify-end md:p-10 lg:min-h-[420px] lg:p-12">
            <div className="aspect-[16/10] w-full bg-surface-subtle md:hidden" />
            <div className="flex w-full flex-col gap-4 bg-surface p-6 md:max-w-[420px] md:rounded-[20px] md:p-8">
              <div className="h-3 w-32 rounded bg-surface-subtle" />
              <div className="h-7 w-48 rounded bg-surface-subtle" />
              <div className="h-12 w-full rounded bg-surface-subtle" />
              <div className="h-6 w-28 rounded bg-surface-subtle" />
              <div className="h-12 w-full rounded-[12px] bg-surface-subtle" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

interface SuggestionsSectionProps {
  products?: productList[];
}

export default function SuggestionsSection({
  products,
}: SuggestionsSectionProps) {
  const sourceProducts =
    products ??  [];
    //(await getProductList({ limit: 2, page: 1 }))?.data ??

  const featured = sourceProducts.slice(0, 2);
  if (featured.length === 0) return null;

  const [first, second] = featured;
  const rawTotal = featured.reduce((sum, item) => sum + getProductPrice(item), 0);
  const discountPercent = suggestionsContent.discountPercent;
  const discountedTotal = second
    ? Math.max(Math.round(rawTotal * (1 - discountPercent / 100)), 0)
    : rawTotal;

  const firstImage =
    first.images?.find((img) => img.isMain === true) ?? first.images?.[0];
  const imageSrc = firstImage?.url?.trim() ? firstImage.url : Fragrance2;
  const imageAlt = firstImage?.alt?.trim() || suggestionsContent.imageAlt;

  const description = second
    ? `ترکیب «${first.title}» و «${second.title}»، یک همراهی دلنشین برای خانه با ${discountPercent.toLocaleString("fa-IR")}٪ تخفیف خرید باهم.`
    : first.shortDescription || suggestionsContent.emptyFallbackDescription;

  const ctaHref = `/product/${first.slug}`;

  return (
    <section
      dir="ltr"
      aria-labelledby="landing-suggestions-title"
      className="w-full"
    >
      <div className="mx-auto w-full max-w-[1600px] px-4 py-8 sm:px-6 sm:py-12 lg:px-8">
        <div className="relative flex flex-col overflow-hidden rounded-[24px] border border-border-subtle bg-surface-warm md:min-h-[380px] md:flex-row md:items-center md:justify-end md:p-10 lg:min-h-[420px] lg:p-12">
          {/* Mobile image */}
          <div className="relative aspect-[16/10] w-full overflow-hidden bg-surface-warm md:hidden">
            <Image
              unoptimized={typeof imageSrc === "string"}
              src={imageSrc}
              alt={imageAlt}
              fill
              sizes="100vw"
              className="object-cover object-center"
            />
          </div>

          {/* Desktop background image */}
          <Image
            unoptimized={typeof imageSrc === "string"}
            src={imageSrc}
            alt={imageAlt}
            fill
            sizes="(min-width: 1540px) 1400px, 100vw"
            className="hidden object-cover object-center md:block"
          />

          {/* Subtle gradient overlay on desktop for contrast */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 hidden bg-linear-to-r from-overlay-dark/30 via-overlay-dark/5 to-transparent md:block"
          />

          {/* Floating content card */}
          <div className="relative z-10 flex w-full flex-col gap-3 bg-surface p-6 text-right sm:p-7 md:max-w-[420px] md:rounded-[20px] md:border md:border-border-subtle md:p-8 md:shadow-card">
            <p className="text-xs text-ink-muted">
              {suggestionsContent.eyebrow}
            </p>

            <h2
              id="landing-suggestions-title"
              className="text-xl font-bold text-ink sm:text-2xl"
            >
              {suggestionsContent.title}
            </h2>

            <p className="text-sm leading-7 text-ink-secondary">
              {description}
            </p>

            {/* Quick links to the paired products */}
            {featured.length > 0 && (
              <div className="flex flex-wrap items-center gap-2 pt-0.5">
                {featured.map((item) => (
                  <Link
                    key={item.id}
                    href={`/product/${item.slug}`}
                    className="rounded-full border border-border-subtle bg-surface-subtle px-3 py-1 text-[11px] font-medium text-ink-secondary transition-colors hover:border-border-default hover:text-ink"
                  >
                    {item.title}
                  </Link>
                ))}
              </div>
            )}

            {/* Price block */}
            {rawTotal > 0 && (
              <div className="mt-2 flex flex-col gap-0.5">
                {second && (
                  <span className="text-xs text-ink-muted line-through">
                    {rawTotal.toLocaleString("fa-IR")}{" "}
                    {suggestionsContent.currencyLabel}
                  </span>
                )}
                <div className="flex items-baseline gap-1.5 text-ink">
                  <span className="text-lg font-bold sm:text-xl">
                    {discountedTotal.toLocaleString("fa-IR")}
                  </span>
                  <span className="text-sm font-medium text-ink-secondary">
                    {suggestionsContent.currencyLabel}
                  </span>
                </div>
              </div>
            )}

            <Link
              href={ctaHref}
              className="mt-3 flex h-12 w-full items-center justify-center rounded-[12px] bg-primary px-6 text-sm font-medium text-ink-inverse transition-colors hover:bg-primary-hover focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-border-strong"
            >
              {suggestionsContent.ctaLabel}
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
