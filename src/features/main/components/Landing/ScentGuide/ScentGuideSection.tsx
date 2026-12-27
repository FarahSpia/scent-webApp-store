"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import Fragrance2 from "@/src/assets/images/Fragrance2.webp";
import HeroImage from "@/src/assets/images/HeroSection.webp";
import type { categoryItem } from "@/src/features/main/types/product.type";
import { scentGuideContent } from "./scentGuideData";

interface ScentGuideSectionProps {
  categories: categoryItem[];
  productSlugByCategory?: Record<string, string>;
}

export default function ScentGuideSection({
  categories,
  productSlugByCategory,
}: ScentGuideSectionProps) {
  const preferred = scentGuideContent.preferredTitles
    .map((title) => categories.find((cat) => cat.title.trim() === title))
    .filter((cat): cat is categoryItem => Boolean(cat));

  const items =
    preferred.length > 0
      ? preferred
      : categories.filter((cat) => (cat._count?.products ?? 1) > 0).slice(0, 3);

  const [activeId, setActiveId] = useState<string>(
    items[0] ? String(items[0].id) : "",
  );

  if (items.length === 0) return null;

  const activeItem =
    items.find((item) => String(item.id) === activeId) ?? items[0];

  const getImageSrc = (item: categoryItem) => {
    if (item.imageUrl?.trim()) return item.imageUrl;
    return String(item.id) === String(items[1]?.id) ? HeroImage : Fragrance2;
  };

  const activeImageSrc = getImageSrc(activeItem);

  return (
    <section dir="rtl" aria-labelledby="scent-guide-title" className="w-full">
      <div className="mx-auto w-full max-w-[1600px] px-4 py-10 sm:px-6 sm:py-14 lg:px-8">
        <p className="text-xs text-ink-muted">{scentGuideContent.eyebrow}</p>

        <h2
          id="scent-guide-title"
          className="mt-1.5 text-lg font-bold text-ink sm:text-xl md:text-2xl"
        >
          {scentGuideContent.title}
        </h2>

        <div className="mt-6 flex flex-col gap-6 lg:mt-8 lg:grid lg:grid-cols-12 lg:items-center lg:gap-10">
          <div className="relative aspect-[16/10] w-full overflow-hidden rounded-[20px] border border-border-subtle bg-surface-warm lg:order-2 lg:col-span-5 lg:aspect-[4/3]">
            <Image
              key={String(activeItem.id)}
              unoptimized={typeof activeImageSrc === "string"}
              src={activeImageSrc}
              alt={activeItem.title}
              fill
              sizes="(max-width: 1024px) 100vw, 40vw"
              className="object-cover object-center transition-transform duration-500 ease-out"
            />
          </div>

          <div className="flex flex-col lg:order-1 lg:col-span-7">
            <ul className="divide-y divide-border-subtle border-y border-border-subtle">
              {items.map((item, index) => {
                const itemId = String(item.id);
                const isActive = itemId === String(activeItem.id);
                const productSlug = productSlugByCategory?.[itemId];
                const href = productSlug
                  ? `/product/${productSlug}`
                  : `/product?categoryId=${encodeURIComponent(itemId)}`;
                const rowNumber = (index + 1).toLocaleString("fa-IR");
                const productCount = item._count?.products;

                return (
                  <li key={itemId}>
                    <div
                      onMouseEnter={() => setActiveId(itemId)}
                      onFocus={() => setActiveId(itemId)}
                      className={`group flex flex-col gap-2 py-4 px-2 transition-colors sm:flex-row sm:items-center sm:justify-between sm:gap-4 sm:py-5 sm:px-3 ${
                        isActive
                          ? "bg-surface-subtle/70"
                          : "hover:bg-surface-subtle/40"
                      }`}
                    >
                      <Link
                        href={href}
                        onClick={() => setActiveId(itemId)}
                        className="flex flex-1 items-start gap-3 text-right sm:items-center sm:gap-4"
                      >
                        <span className="mt-1 text-xs font-medium text-ink-muted sm:mt-0">
                          {rowNumber}
                        </span>
                        <span className="flex flex-col gap-0.5">
                          <span
                            className={`text-base font-bold transition-colors sm:text-lg ${
                              isActive
                                ? "text-ink"
                                : "text-ink/85 group-hover:text-ink"
                            }`}
                          >
                            {item.title}
                          </span>
                          {item.description ? (
                            <span className="text-xs leading-6 text-ink-secondary sm:text-sm">
                              {item.description}
                            </span>
                          ) : null}
                        </span>
                      </Link>

                      <div className="flex items-center justify-between gap-4 pr-6 sm:justify-end sm:pr-0">
                        {typeof productCount === "number" ? (
                          <span className="text-[11px] font-medium text-ink-muted sm:text-xs whitespace-nowrap">
                            {productCount.toLocaleString("fa-IR")} محصول
                          </span>
                        ) : null}

                        <Link
                          href={href}
                          aria-label={`مشاهده محصول ${item.title}`}
                          className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-transparent text-ink-secondary transition-colors hover:border-border-default hover:bg-surface hover:text-ink"
                        >
                          <span
                            aria-hidden="true"
                            className="text-sm leading-none"
                          >
                            ←
                          </span>
                        </Link>
                      </div>
                    </div>
                  </li>
                );
              })}
            </ul>

            <Link
              href={scentGuideContent.helperHref}
              className="mt-5 inline-flex w-fit items-center gap-1.5 text-xs font-medium text-ink-secondary transition-colors hover:text-ink sm:text-sm"
            >
              <span>{scentGuideContent.helperText}</span>
              <span aria-hidden="true">←</span>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
