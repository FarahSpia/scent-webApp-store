"use client";

import { useEffect, useState } from "react";
import { useDebounce } from "@/src/common/lib/hook/useDebounce";
import type { CategoryItem, ProductSort } from "../../types/product.type";

export const SORT_OPTIONS: { value: ProductSort; label: string }[] = [
  { value: "popular", label: "محبوب‌ترین" },
  { value: "newest", label: "جدیدترین" },
  { value: "price_asc", label: "ارزان‌ترین" },
  { value: "price_desc", label: "گران‌ترین" },
];

const SCENT_FAMILY_TITLES = ["خنک و سبز", "گرم و چوبی", "گلی و لطیف"];
const PRODUCT_TYPE_TITLES = [
  "دیفیوزر چوبی",
  "اسپری فضا",
  "رایحه خودرو",
  "رایحه خانه",
];

export const PRICE_MIN = 0;
export const PRICE_MAX = 2000000;
export const PRICE_STEP = 50000;

interface FilterSidebarProps {
  categories: CategoryItem[];
  sort: ProductSort;
  categoryId?: number;
  minPrice?: number;
  maxPrice?: number;
  inStock: boolean;
  onUpdate: (updates: Record<string, string | undefined>) => void;
  onReset: () => void;
}

export default function FilterSidebar({
  categories,
  sort,
  categoryId,
  minPrice,
  maxPrice,
  inStock,
  onUpdate,
  onReset,
}: FilterSidebarProps) {
  const scentFamilies = categories.filter((c) =>
    SCENT_FAMILY_TITLES.includes(c.title)
  );
  const productTypes = categories.filter((c) =>
    PRODUCT_TYPE_TITLES.includes(c.title)
  );
  const fallbackTypes =
    productTypes.length > 0
      ? productTypes
      : categories.filter((c) => !SCENT_FAMILY_TITLES.includes(c.title)).slice(0, 6);

  const committedMin = minPrice ?? PRICE_MIN;
  const committedMax = maxPrice ?? PRICE_MAX;

  const [draftMinPrice, setDraftMinPrice] = useState<number>(committedMin);
  const [draftMaxPrice, setDraftMaxPrice] = useState<number>(committedMax);
  const debouncedMinPrice = useDebounce(draftMinPrice, 1000);
  const debouncedMaxPrice = useDebounce(draftMaxPrice, 1000);

  // Keep sliders synced if filters are cleared/changed externally
  const [prevCommittedMin, setPrevCommittedMin] = useState<number>(committedMin);
  if (prevCommittedMin !== committedMin) {
    setPrevCommittedMin(committedMin);
    setDraftMinPrice(committedMin);
  }

  const [prevCommittedMax, setPrevCommittedMax] = useState<number>(committedMax);
  if (prevCommittedMax !== committedMax) {
    setPrevCommittedMax(committedMax);
    setDraftMaxPrice(committedMax);
  }

  // Apply price filters 1s after user stops dragging
  useEffect(() => {
    if (debouncedMinPrice === committedMin && debouncedMaxPrice === committedMax) {
      return;
    }
    onUpdate({
      minPrice: debouncedMinPrice <= PRICE_MIN ? undefined : String(debouncedMinPrice),
      maxPrice: debouncedMaxPrice >= PRICE_MAX ? undefined : String(debouncedMaxPrice),
      page: undefined,
    });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [debouncedMinPrice, debouncedMaxPrice]);

  const hasAnyFilter =
    Boolean(categoryId) ||
    minPrice !== undefined ||
    maxPrice !== undefined ||
    inStock ||
    sort !== "popular";

  return (
    <div className="flex flex-col gap-4 text-right">
      {/* Sort */}
      <div>
        <h3 className="mb-2.5 text-sm font-bold text-ink">مرتب‌سازی</h3>
        <div className="flex flex-col gap-1.5">
          {SORT_OPTIONS.map((option) => {
            const active = sort === option.value;
            return (
              <button
                key={option.value}
                type="button"
                onClick={() =>
                  onUpdate({
                    sort: option.value === "popular" ? undefined : option.value,
                    page: undefined,
                  })
                }
                className="flex cursor-pointer items-center justify-between py-1 text-xs transition-colors"
              >
                <span className={active ? "font-bold text-ink" : "text-ink-secondary"}>
                  {option.label}
                </span>
                <span
                  className={`flex h-4 w-4 items-center justify-center rounded-full border transition-colors ${
                    active ? "border-primary" : "border-border-default"
                  }`}
                >
                  {active && <span className="h-2 w-2 rounded-full bg-primary" />}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      <hr className="border-border-subtle" />

      {/* Product types */}
      {fallbackTypes.length > 0 && (
        <>
          <div>
            <h3 className="mb-2.5 text-sm font-bold text-ink">نوع محصول</h3>
            <div className="flex flex-col gap-2">
              {fallbackTypes.map((cat) => {
                const active = categoryId === cat.id;
                return (
                  <button
                    key={cat.id}
                    type="button"
                    onClick={() =>
                      onUpdate({
                        categoryId: active ? undefined : String(cat.id),
                        page: undefined,
                      })
                    }
                    className="flex cursor-pointer items-center justify-between text-xs transition-colors"
                  >
                    <span className={active ? "font-bold text-ink" : "text-ink-secondary"}>
                      {cat.title}
                    </span>
                    <span
                      className={`flex h-4 w-4 items-center justify-center rounded-[4px] border transition-colors ${
                        active
                          ? "border-primary bg-primary text-ink-inverse"
                          : "border-border-default bg-surface"
                      }`}
                    >
                      {active && (
                        <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth={2.2} className="h-3 w-3">
                          <path strokeLinecap="round" strokeLinejoin="round" d="M3.5 8.5 6.5 11.5 12.5 4.5" />
                        </svg>
                      )}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          <hr className="border-border-subtle" />
        </>
      )}

      {/* Scent families */}
      {scentFamilies.length > 0 && (
        <>
          <div>
            <h3 className="mb-2.5 text-sm font-bold text-ink">گروه بویایی</h3>
            <div className="flex flex-wrap gap-1.5">
              <button
                type="button"
                onClick={() => onUpdate({ categoryId: undefined, page: undefined })}
                className={`cursor-pointer rounded-full border px-3 py-1 text-xs transition-colors ${
                  !categoryId
                    ? "border-primary bg-primary text-ink-inverse"
                    : "border-border-default bg-surface text-ink-secondary hover:border-border-strong"
                }`}
              >
                همه
              </button>
              {scentFamilies.map((cat) => {
                const active = categoryId === cat.id;
                return (
                  <button
                    key={cat.id}
                    type="button"
                    onClick={() =>
                      onUpdate({
                        categoryId: active ? undefined : String(cat.id),
                        page: undefined,
                      })
                    }
                    className={`cursor-pointer rounded-full border px-3 py-1 text-xs transition-colors ${
                      active
                        ? "border-primary bg-primary text-ink-inverse"
                        : "border-border-default bg-surface text-ink-secondary hover:border-border-strong"
                    }`}
                  >
                    {cat.title}
                  </button>
                );
              })}
            </div>
          </div>

          <hr className="border-border-subtle" />
        </>
      )}

      {/* Price range */}
      <div>
        <h3 className="mb-2.5 text-sm font-bold text-ink">محدوده قیمت</h3>
        <div className="flex flex-col gap-3">
          <div className="flex flex-col gap-1">
            <div className="flex items-center justify-between text-[11px] text-ink-muted">
              <span>حداقل قیمت</span>
              <span>{draftMinPrice.toLocaleString("fa-IR")} تومان</span>
            </div>
            <input
              type="range"
              min={PRICE_MIN}
              max={PRICE_MAX}
              step={PRICE_STEP}
              value={draftMinPrice}
              onChange={(e) => {
                const val = Number(e.target.value);
                setDraftMinPrice(Math.min(val, draftMaxPrice));
              }}
              className="w-full cursor-pointer accent-botanical"
            />
          </div>

          <div className="flex flex-col gap-1">
            <div className="flex items-center justify-between text-[11px] text-ink-muted">
              <span>حداکثر قیمت</span>
              <span>{draftMaxPrice.toLocaleString("fa-IR")} تومان</span>
            </div>
            <input
              type="range"
              min={PRICE_MIN}
              max={PRICE_MAX}
              step={PRICE_STEP}
              value={draftMaxPrice}
              onChange={(e) => {
                const val = Number(e.target.value);
                setDraftMaxPrice(Math.max(val, draftMinPrice));
              }}
              className="w-full cursor-pointer accent-botanical"
            />
          </div>

          <p className="text-center text-xs text-ink-secondary">
            {draftMinPrice.toLocaleString("fa-IR")} تا {draftMaxPrice.toLocaleString("fa-IR")} تومان
          </p>
        </div>
      </div>

      <hr className="border-border-subtle" />

      {/* In stock toggle */}
      <div className="flex items-center justify-between">
        <span className="text-xs font-medium text-ink">فقط کالاهای موجود</span>
        <button
          type="button"
          role="switch"
          aria-checked={inStock}
          onClick={() =>
            onUpdate({
              inStock: inStock ? undefined : "true",
              page: undefined,
            })
          }
          className={`relative h-6 w-11 cursor-pointer rounded-full transition-colors ${
            inStock ? "bg-botanical" : "bg-border-default"
          }`}
        >
          <span
            className={`absolute top-0.5 h-5 w-5 rounded-full bg-white shadow-sm transition-all ${
              inStock ? "left-0.5" : "left-[22px]"
            }`}
          />
        </button>
      </div>

      {/* Reset filters */}
      {hasAnyFilter && (
        <button
          type="button"
          onClick={onReset}
          className="mt-1 flex cursor-pointer items-center justify-center gap-1.5 rounded-[12px] border border-border-default py-2 text-xs font-medium text-ink-secondary transition-colors hover:border-border-strong hover:text-ink"
        >
          <span>حذف همه فیلترها</span>
        </button>
      )}
    </div>
  );
}
