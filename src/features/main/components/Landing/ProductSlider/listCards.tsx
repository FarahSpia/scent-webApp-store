"use client";

import { useRef, useState } from "react";
import Link from "next/link";
import type { CategoryItem_landing, productList } from "../../../types/product.type";
import { getFilteredSliderProducts } from "../../../service/product.action";
import Cards from "../../productCard";

const PREFERRED_SCENT_FILTERS = ["خنک و سبز", "گلی و لطیف", "گرم و چوبی"];
const MAX_SLIDER_PRODUCTS = 7;

interface ListsProps {
  products: productList[];
  categories?: CategoryItem_landing[];
}

export default function Lists({ products, categories }: ListsProps) {
  const initialProducts = products.slice(0, MAX_SLIDER_PRODUCTS);
  const [activeFilter, setActiveFilter] = useState<string>("all");
  const [items, setItems] = useState<productList[]>(initialProducts);
  const [loading, setLoading] = useState<boolean>(false);
  const sliderRef = useRef<HTMLDivElement>(null);
  const dragStateRef = useRef({
    active: false,
    moved: false,
    startX: 0,
    startScrollLeft: 0,
  });

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.pointerType !== "mouse" || e.button !== 0) return;
    const el = sliderRef.current;
    if (!el) return;
    dragStateRef.current = {
      active: true,
      moved: false,
      startX: e.clientX,
      startScrollLeft: el.scrollLeft,
    };
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const state = dragStateRef.current;
    if (!state.active || e.pointerType !== "mouse") return;
    const el = sliderRef.current;
    if (!el) return;
    const delta = e.clientX - state.startX;
    if (Math.abs(delta) > 5) {
      state.moved = true;
    }
    if (state.moved) {
      el.scrollLeft = state.startScrollLeft - delta;
    }
  };

  const endDrag = () => {
    dragStateRef.current.active = false;
  };

  const handleClickCapture = (e: React.MouseEvent<HTMLDivElement>) => {
    if (dragStateRef.current.moved) {
      e.preventDefault();
      e.stopPropagation();
      dragStateRef.current.moved = false;
    }
  };

  const safeCategories = categories ?? [];
  const matchedTabs = PREFERRED_SCENT_FILTERS.map((label) =>
    safeCategories.find((cat) => cat.title.trim() === label)
  ).filter((cat): cat is CategoryItem_landing => Boolean(cat));

  const filterTabs = (matchedTabs.length > 0 ? matchedTabs : safeCategories.slice(0, 3)).map(
    (cat) => ({
      id: String(cat.id),
      label: cat.title,
    })
  );

  const handleFilterChange = async (id: string) => {
    if (id === activeFilter) return;
    setActiveFilter(id);

    if (id === "all") {
      setItems(initialProducts);
      sliderRef.current?.scrollTo({ left: 0, behavior: "smooth" });
      return;
    }

    setLoading(true);
    try {
      const nextItems = await getFilteredSliderProducts(id);
      setItems(nextItems.slice(0, MAX_SLIDER_PRODUCTS));
      sliderRef.current?.scrollTo({ left: 0, behavior: "smooth" });
    } catch {
      setItems([]);
    } finally {
      setLoading(false);
    }
  };

  const scrollSlider = (direction: "prev" | "next") => {
    const el = sliderRef.current;
    if (!el) return;
    const step = Math.max(el.clientWidth * 0.75, 280);
    // In RTL containers scrollLeft moves negatively to advance toward the left
    const delta = direction === "next" ? -step : step;
    el.scrollBy({ left: delta, behavior: "smooth" });
  };

  return (
    <section dir="rtl" aria-labelledby="landing-products-title" className="w-full">
      <div className="mx-auto w-full max-w-[1600px] px-4 py-12 sm:px-6 lg:px-8">
        {/* Eyebrow */}
        <p className="text-xs text-ink-muted">انتخاب‌های محبوب نَفَس</p>

        {/* Title row */}
        <div className="mt-1.5 flex items-center justify-between gap-4">
          <h2
            id="landing-products-title"
            className="text-lg font-bold text-ink md:text-xl"
          >
            رایحه‌های دوست‌داشتنی
          </h2>

          <Link
            href="/product"
            className="inline-flex shrink-0 items-center gap-1.5 text-xs font-medium text-ink-secondary transition-colors hover:text-ink"
          >
            <span>همه محصولات</span>
            <span aria-hidden="true">←</span>
          </Link>
        </div>

        {/* Filter pills & link */}
        <div className="mt-5 flex flex-wrap items-center justify-between gap-3">
          <div
            role="tablist"
            aria-label="فیلتر بر اساس خانواده رایحه"
            className="flex flex-wrap items-center gap-2"
          >
            <button
              type="button"
              role="tab"
              aria-selected={activeFilter === "all"}
              onClick={() => handleFilterChange("all")}
              className={`rounded-full border px-4 py-1.5 text-xs font-medium transition-colors cursor-pointer ${
                activeFilter === "all"
                  ? "border-primary bg-primary text-ink-inverse"
                  : "border-border-default bg-surface text-ink-secondary hover:border-border-strong hover:text-ink"
              }`}
            >
              همه
            </button>

            {filterTabs.map((tab) => {
              const isActive = activeFilter === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => handleFilterChange(tab.id)}
                  className={`rounded-full border px-4 py-1.5 text-xs font-medium transition-colors cursor-pointer ${
                    isActive
                      ? "border-primary bg-primary text-ink-inverse"
                      : "border-border-default bg-surface text-ink-secondary hover:border-border-strong hover:text-ink"
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>

          <Link
            href="/product"
            className="inline-flex items-center gap-1.5 text-xs font-medium text-ink-secondary transition-colors hover:text-ink"
          >
            <span>فیلتر رایحه‌ها</span>
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth={1.6}
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
              className="h-4 w-4"
            >
              <path d="M4 7h10M18 7h2M4 12h4M12 12h8M4 17h12M20 17h0" />
              <circle cx="16" cy="7" r="2" />
              <circle cx="10" cy="12" r="2" />
              <circle cx="18" cy="17" r="2" />
            </svg>
          </Link>
        </div>

        {/* Product slider */}
        <div className="relative mt-6 min-w-0">
          {loading ? (
            <div className="flex flex-row items-stretch gap-4 overflow-hidden pb-4">
              {[1, 2, 3, 4].map((skeleton) => (
                <div
                  key={skeleton}
                  aria-busy="true"
                  className="w-[240px] sm:w-[260px] lg:w-[calc(25%-12px)] shrink-0 rounded-[20px] border border-border-subtle bg-surface p-2.5 animate-pulse"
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
          ) : items.length > 0 ? (
            <>
              <div
                ref={sliderRef}
                onPointerDown={handlePointerDown}
                onPointerMove={handlePointerMove}
                onPointerUp={endDrag}
                onPointerCancel={endDrag}
                onPointerLeave={endDrag}
                onClickCapture={handleClickCapture}
                style={{ WebkitOverflowScrolling: "touch", touchAction: "pan-x pan-y" }}
                className="flex w-full max-w-full min-w-0 flex-nowrap items-stretch gap-4 overflow-x-auto pb-4 overscroll-x-contain select-none cursor-grab active:cursor-grabbing [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
              >
                {items.map((item: productList) => (
                  <div
                    key={item.id}
                    className="w-[240px] sm:w-[260px] lg:w-[calc(25%-12px)] shrink-0"
                  >
                    <Cards data={item} />
                  </div>
                ))}
              </div>

              {items.length > 4 && (
                <>
                  <button
                    type="button"
                    onClick={() => scrollSlider("prev")}
                    aria-label="محصولات قبلی"
                    className="hidden lg:flex absolute -right-3 top-[38%] z-10 h-10 w-10 items-center justify-center rounded-full border border-border-subtle bg-surface text-ink shadow-card transition-colors hover:border-border-default hover:bg-surface-subtle cursor-pointer"
                  >
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} className="h-4 w-4">
                      <path strokeLinecap="round" strokeLinejoin="round" d="m9 6 6 6-6 6" />
                    </svg>
                  </button>
                  <button
                    type="button"
                    onClick={() => scrollSlider("next")}
                    aria-label="محصولات بعدی"
                    className="hidden lg:flex absolute -left-3 top-[38%] z-10 h-10 w-10 items-center justify-center rounded-full border border-border-subtle bg-surface text-ink shadow-card transition-colors hover:border-border-default hover:bg-surface-subtle cursor-pointer"
                  >
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} className="h-4 w-4">
                      <path strokeLinecap="round" strokeLinejoin="round" d="m15 18-6-6 6-6" />
                    </svg>
                  </button>
                </>
              )}
            </>
          ) : (
            <div className="flex flex-col items-center justify-center rounded-[20px] border border-border-subtle bg-surface-subtle px-6 py-12 text-center">
              <p className="text-sm font-medium text-ink">
                در حال حاضر محصولی برای نمایش در این دسته‌بندی وجود ندارد.
              </p>
              {activeFilter !== "all" && (
                <button
                  type="button"
                  onClick={() => handleFilterChange("all")}
                  className="mt-4 rounded-full bg-primary px-5 py-2 text-xs font-medium text-ink-inverse transition-colors hover:bg-primary-hover cursor-pointer"
                >
                  مشاهده همه رایحه‌ها
                </button>
              )}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}

