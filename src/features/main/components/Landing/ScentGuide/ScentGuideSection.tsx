"use client";

import { useRef, useState } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import Link from "next/link";
import Fragrance2 from "@/src/assets/images/Fragrance2.webp";
import HeroImage from "@/src/assets/images/HeroSection.webp";
import type { CategoryItem_landing } from "@/src/features/main/types/product.type";
import { scentGuideContent } from "./scentGuideData";

gsap.registerPlugin(ScrollTrigger, useGSAP);

interface ScentGuideSectionProps {
  categories: CategoryItem_landing[];
  productSlugByCategory?: Record<string, string>;
}

export default function ScentGuideSection({
  categories,
  productSlugByCategory,
}: ScentGuideSectionProps) {
  const preferred = scentGuideContent.preferredTitles
    .map((title) => categories.find((cat) => cat.title.trim() === title))
    .filter((cat): cat is CategoryItem_landing => Boolean(cat));

  const items =
    preferred.length > 0
      ? preferred
      : categories.filter((cat) => (cat._count?.products ?? 1) > 0).slice(0, 3);

  const [activeId, setActiveId] = useState<string>(
    items[0] ? String(items[0].id) : "",
  );

  const stage = useRef<HTMLDivElement>(null);
  const itemKey = JSON.stringify(items.map((item) => item.id));

  useGSAP(
    () => {
      const root = stage.current;
      if (!root) return;
      const photo = root.querySelector<HTMLElement>("[data-photo]")!;
      const card = root.querySelector<HTMLElement>("[data-card]")!;
      const copy = card.querySelectorAll("[data-copy]");
      const media = gsap.matchMedia();

      media.add(
        {
          desktop: "(min-width: 64rem)",
          mobile: "(max-width: 63.999rem)",
          reduced: "(prefers-reduced-motion: reduce)",
        },
        ({ conditions }) => {
          if (conditions?.reduced) return;
          const desktop = conditions?.desktop;
          const reveal = (trigger: HTMLElement) =>
            gsap.timeline({
              scrollTrigger: {
                trigger,
                start: "clamp(top 96%)",
                end: "clamp(top 32%)",
                scrub: 0.65,
                invalidateOnRefresh: true,
              },
            });

          const scene = reveal(root);
          scene
            .from(
              photo,
              {
                xPercent: desktop ? -18 : -12,
                opacity: 0,
                duration: 1.25,
                ease: "power2.out",
              },
              0,
            )
            .from(
              photo.firstElementChild!,
              {
                scale: 1.14,
                duration: 1.7,
                ease: "sine.out",
              },
              0,
            );

          const panel = desktop ? scene : reveal(card.parentElement!);
          const at = desktop ? 0.22 : 0;
          panel
            .from(
              card,
              {
                xPercent: desktop ? 38 : 14,
                opacity: 0,
                duration: 1.1,
                ease: "power3.out",
              },
              at,
            )
            .from(
              copy,
              {
                y: 18,
                opacity: 0,
                stagger: 0.085,
                duration: 0.62,
                ease: "power2.out",
              },
              at + 0.33,
            );
        },
      );
      return () => media.revert();
    },
    { scope: stage, dependencies: [itemKey], revertOnUpdate: true },
  );

  const reduceMotion = useReducedMotion();
  const [loaded, setLoaded] = useState<Set<string>>(() => new Set());
  const activeItem =
    items.find((item) => String(item.id) === activeId) ?? items[0];

  const getImageSrc = (item: CategoryItem_landing) => {
    if (item.imageUrl?.trim()) return item.imageUrl;
    return String(item.id) === String(items[1]?.id) ? HeroImage : Fragrance2;
  };

  const slides = items.map((item) => {
    const src = getImageSrc(item);
    return {
      item,
      src,
      key: JSON.stringify([item.id, typeof src === "string" ? src : src.src]),
    };
  });
  const target = slides.find(({ item }) => item === activeItem)?.key;

  if (!items.length) return null;
  const visible = target && loaded.has(target) ? target : slides[0].key;

  return (
    <section
      dir="rtl"
      aria-labelledby="scent-guide-title"
      className="w-full overflow-x-clip"
    >
      <div className="mx-auto w-full max-w-[1600px] px-4 py-10 sm:px-6 sm:py-14 lg:px-8">
        <div ref={stage} className="grid items-center lg:rounded-[28px]">
          <div
            data-photo
            className="relative aspect-[16/10] w-full overflow-hidden rounded-[24px] bg-surface-warm lg:col-start-1 lg:row-start-1 lg:h-full lg:min-h-[540px] lg:aspect-auto lg:rounded-[28px]"
          >
            <div className="absolute inset-0 isolate">
              {slides.map(({ item, src, key }) => {
                const current = key === visible;
                return (
                  <motion.div
                    key={key}
                    aria-hidden={!current}
                    className="absolute inset-0"
                    style={{ mixBlendMode: "plus-lighter" }}
                    initial={false}
                    animate={{ opacity: current ? 1 : 0 }}
                    transition={{
                      duration: reduceMotion ? 0 : 0.65,
                      ease: [0.4, 0, 0.2, 1],
                    }}
                  >
                    <Image
                      src={src}
                      unoptimized={typeof src === "string"}
                      alt={item.title}
                      fill
                      sizes="(max-width: 1600px) 100vw, 1600px"
                      className="object-cover object-center"
                      onLoad={() =>
                        setLoaded((prev) =>
                          prev.has(key) ? prev : new Set(prev).add(key),
                        )
                      }
                    />
                  </motion.div>
                );
              })}
            </div>
          </div>

          <div className="relative z-10 -mt-8 mx-3 lg:col-start-1 lg:row-start-1 lg:m-12 lg:w-[46%] lg:max-w-[530px] lg:justify-self-start">
            <div
              data-card
              className="flex flex-col rounded-[24px] bg-white p-5 shadow-lg sm:p-8"
            >
              <p data-copy className="text-xs text-ink-muted">
                {scentGuideContent.eyebrow}
              </p>
              <h2
                data-copy
                id="scent-guide-title"
                className="mt-2 mb-5 text-xl font-bold text-ink md:text-2xl"
              >
                {scentGuideContent.title}
              </h2>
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
                    <li data-copy key={itemId}>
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
                data-copy
                href={scentGuideContent.helperHref}
                className="mt-5 inline-flex w-fit items-center gap-1.5 text-xs font-medium text-ink-secondary transition-colors hover:text-ink sm:text-sm"
              >
                <span>{scentGuideContent.helperText}</span>
                <span aria-hidden="true">←</span>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
