"use client";

import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { useDebounce } from "@/src/common/lib/hook/useDebounce";
import Cards from "../productCard";
import FilterSidebar, { SORT_OPTIONS } from "./filterSidebar";
import type {
  CategoryItem_productList,
  ProductMeta,
  ProductSort,
  productList,
} from "../../types/product.type";

interface ProductListClientProps {
  products: productList[];
  meta?: ProductMeta;
  categories: CategoryItem_productList[];
  initialQuery: {
    page: number;
    search: string;
    categoryId?: number;
    minPrice?: number;
    maxPrice?: number;
    inStock: boolean;
    sort: ProductSort;
  };
}

export default function ProductListClient({
  products,
  meta,
  categories,
  initialQuery,
}: ProductListClientProps) {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  const [searchInput, setSearchInput] = useState(initialQuery.search);
  const [mobileFilterOpen, setMobileFilterOpen] = useState(false);
  const [mobileSortOpen, setMobileSortOpen] = useState(false);
  const sortMenuRef = useRef<HTMLDivElement | null>(null);
  const sidebarRef = useRef<HTMLElement | null>(null);
  const [stickyTop, setStickyTop] = useState<number>(84);

  useEffect(() => {
    if (!mobileSortOpen) return;
    const handleOutside = (e: MouseEvent) => {
      if (sortMenuRef.current && !sortMenuRef.current.contains(e.target as Node)) {
        setMobileSortOpen(false);
      }
    };
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMobileSortOpen(false);
    };
    document.addEventListener("mousedown", handleOutside);
    document.addEventListener("keydown", handleEsc);
    return () => {
      document.removeEventListener("mousedown", handleOutside);
      document.removeEventListener("keydown", handleEsc);
    };
  }, [mobileSortOpen]);

  useEffect(() => {
    const el = sidebarRef.current;
    if (!el) return;

    const updateTop = () => {
      const height = el.offsetHeight;
      setStickyTop(Math.min(84, window.innerHeight - height - 24));
    };

    updateTop();
    const observer = new ResizeObserver(updateTop);
    observer.observe(el);
    window.addEventListener("resize", updateTop);

    return () => {
      observer.disconnect();
      window.removeEventListener("resize", updateTop);
    };
  }, []);

  const debouncedSearch = useDebounce(searchInput, 1000);

  // sync the input when the url query changes (back button, reset, etc.)
  const [prevInitialSearch, setPrevInitialSearch] = useState(initialQuery.search);
  if (prevInitialSearch !== initialQuery.search) {
    setPrevInitialSearch(initialQuery.search);
    setSearchInput(initialQuery.search);
  }

  const updateParams = (
    updates: Record<string, string | undefined>,
    scrollToTop = false
  ) => {
    const next = new URLSearchParams(searchParams.toString());
    Object.entries(updates).forEach(([key, val]) => {
      if (val === undefined || val === "") {
        next.delete(key);
      } else {
        next.set(key, val);
      }
    });
    const qs = next.toString();
    router.push(qs ? `${pathname}?${qs}` : pathname, { scroll: false });
    if (scrollToTop && typeof window !== "undefined") {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  // Auto-search 1 second after typing stops
  useEffect(() => {
    const normalizedInput = debouncedSearch.trim();
    const normalizedInitial = initialQuery.search.trim();
    if (normalizedInput === normalizedInitial) return;

    updateParams({
      search: normalizedInput || undefined,
      page: undefined,
    });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [debouncedSearch]);

  const resetAll = () => {
    setSearchInput("");
    router.push(pathname, { scroll: false });
  };

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const normalizedInput = searchInput.trim();
    if (normalizedInput === initialQuery.search.trim()) return;
    updateParams({
      search: normalizedInput || undefined,
      page: undefined,
    });
  };

  const totalCount = meta?.total ?? products.length;
  const currentPage = meta?.page ?? initialQuery.page;
  const totalPages = meta?.totalPage ?? 1;

  const activeCategory = categories.find(
    (c) => c.id === initialQuery.categoryId
  );

  const activeFilterCount =
    (initialQuery.categoryId ? 1 : 0) +
    (initialQuery.inStock ? 1 : 0) +
    (initialQuery.maxPrice !== undefined ? 1 : 0) +
    (initialQuery.minPrice !== undefined ? 1 : 0);

  const currentSortLabel =
    SORT_OPTIONS.find((o) => o.value === initialQuery.sort)?.label ??
    "محبوب‌ترین";

  const quickChips = categories.slice(0, 7);

  return (
    <div dir="rtl" className="mx-auto w-full max-w-[1400px] px-4 py-6 sm:px-6 lg:px-8">
      {/* Breadcrumb */}
      <nav aria-label="مسیر" className="mb-3 flex items-center gap-2 text-xs text-ink-muted">
        <Link href="/home" className="transition-colors hover:text-ink">
          خانه
        </Link>
        <span>/</span>
        <span className="text-ink">همه محصولات</span>
      </nav>

      {/* Top Header + Search */}
      <div className="mb-6 flex flex-col justify-between gap-4 lg:flex-row lg:items-center">
        <div className="flex items-baseline gap-3">
          <h1 className="text-2xl font-bold text-ink md:text-3xl">
            همه رایحه‌ها
          </h1>
          <span className="text-xs text-ink-muted">
            {totalCount.toLocaleString("fa-IR")} محصول
          </span>
        </div>

        <form
          onSubmit={handleSearchSubmit}
          className="relative w-full lg:w-[340px]"
        >
          <input
            type="search"
            value={searchInput}
            onChange={(e) => setSearchInput(e.target.value)}
            placeholder="جستجوی رایحه، محصول یا کاربرد..."
            className="h-11 w-full rounded-full border border-border-default bg-surface pr-4 pl-10 text-sm text-ink placeholder:text-ink-muted outline-none transition-colors focus:border-border-strong"
          />
          <button
            type="submit"
            aria-label="جستجو"
            className="absolute top-1/2 left-3.5 -translate-y-1/2 cursor-pointer text-ink-muted hover:text-ink"
          >
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.75} className="h-4 w-4">
              <path strokeLinecap="round" strokeLinejoin="round" d="m21 21-4.3-4.3M11 18a7 7 0 1 1 0-14 7 7 0 0 1 0 14Z" />
            </svg>
          </button>
        </form>
      </div>

      {/* Mobile Controls (< lg) */}
      <div className="mb-5 flex flex-col gap-3 lg:hidden">
        <div className="grid grid-cols-2 gap-2.5">
          <button
            type="button"
            onClick={() => setMobileFilterOpen(true)}
            className="flex h-11 cursor-pointer items-center justify-center gap-2 rounded-[12px] border border-border-default bg-surface px-3 text-xs font-medium text-ink"
          >
            <span>فیلترها</span>
            {activeFilterCount > 0 && (
              <span className="flex h-5 min-w-5 items-center justify-center rounded-full bg-primary px-1 text-[10px] font-bold text-ink-inverse">
                {activeFilterCount.toLocaleString("fa-IR")}
              </span>
            )}
          </button>

          <div ref={sortMenuRef} className="relative">
            <button
              type="button"
              aria-haspopup="listbox"
              aria-expanded={mobileSortOpen}
              onClick={() => setMobileSortOpen((prev) => !prev)}
              className="flex h-11 w-full cursor-pointer items-center justify-between gap-2 rounded-[12px] border border-border-default bg-surface px-3 text-xs font-medium text-ink transition-colors hover:border-border-strong"
            >
              <span className="truncate">مرتب‌سازی: {currentSortLabel}</span>
              <svg
                viewBox="0 0 20 20"
                fill="none"
                stroke="currentColor"
                strokeWidth={1.75}
                className={`h-4 w-4 shrink-0 text-ink-muted transition-transform duration-200 ${
                  mobileSortOpen ? "rotate-180" : ""
                }`}
              >
                <path strokeLinecap="round" strokeLinejoin="round" d="m6 8 4 4 4-4" />
              </svg>
            </button>

            {mobileSortOpen && (
              <ul
                role="listbox"
                aria-label="مرتب‌سازی"
                className="absolute inset-x-0 top-full z-30 mt-2 flex flex-col gap-1 rounded-[16px] border border-border-subtle bg-elevated p-1.5 shadow-card"
              >
                {SORT_OPTIONS.map((opt) => {
                  const active = initialQuery.sort === opt.value;
                  return (
                    <li key={opt.value} role="option" aria-selected={active}>
                      <button
                        type="button"
                        onClick={() => {
                          setMobileSortOpen(false);
                          updateParams({
                            sort: opt.value === "popular" ? undefined : opt.value,
                            page: undefined,
                          });
                        }}
                        className={`flex w-full cursor-pointer items-center justify-between rounded-[10px] px-3 py-2.5 text-right text-xs transition-colors ${
                          active
                            ? "bg-surface-subtle font-bold text-ink"
                            : "text-ink-secondary hover:bg-surface-subtle hover:text-ink"
                        }`}
                      >
                        <span>{opt.label}</span>
                        {active && (
                          <span className="h-2 w-2 rounded-full bg-botanical" />
                        )}
                      </button>
                    </li>
                  );
                })}
              </ul>
            )}
          </div>
        </div>

        {/* Mobile Horizontal Category Chips */}
        {quickChips.length > 0 && (
          <div className="flex gap-2 overflow-x-auto pb-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
            <button
              type="button"
              onClick={() =>
                updateParams({ categoryId: undefined, page: undefined })
              }
              className={`shrink-0 cursor-pointer rounded-full border px-3.5 py-1.5 text-xs transition-colors ${
                !initialQuery.categoryId
                  ? "border-primary bg-primary text-ink-inverse"
                  : "border-border-default bg-surface text-ink-secondary"
              }`}
            >
              همه
            </button>
            {quickChips.map((cat) => {
              const active = initialQuery.categoryId === cat.id;
              return (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() =>
                    updateParams({
                      categoryId: active ? undefined : String(cat.id),
                      page: undefined,
                    })
                  }
                  className={`shrink-0 cursor-pointer rounded-full border px-3.5 py-1.5 text-xs transition-colors ${
                    active
                      ? "border-primary bg-primary text-ink-inverse"
                      : "border-border-default bg-surface text-ink-secondary"
                  }`}
                >
                  {cat.title}
                </button>
              );
            })}
          </div>
        )}
      </div>

      {/* Main 2-column Layout */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-[270px_1fr]">
        {/* Desktop Sticky Sidebar (scrolls until bottom of filter bar is visible, then sticks) */}
        <aside
          ref={sidebarRef}
          style={{ top: `${stickyTop}px` }}
          className="hidden lg:block lg:self-start lg:sticky"
        >
          <div className="rounded-[20px] border border-border-subtle bg-surface p-4 shadow-card">
            <FilterSidebar
              categories={categories}
              sort={initialQuery.sort}
              categoryId={initialQuery.categoryId}
              minPrice={initialQuery.minPrice}
              maxPrice={initialQuery.maxPrice}
              inStock={initialQuery.inStock}
              onUpdate={updateParams}
              onReset={resetAll}
            />
          </div>
        </aside>

        {/* Product Grid Column */}
        <div className="flex min-w-0 flex-col gap-4">
          {/* Active Filter Chips */}
          {(activeCategory ||
            initialQuery.inStock ||
            initialQuery.search ||
            initialQuery.minPrice !== undefined ||
            initialQuery.maxPrice !== undefined) && (
            <div className="flex flex-wrap items-center gap-2">
              {activeCategory && (
                <button
                  type="button"
                  onClick={() =>
                    updateParams({ categoryId: undefined, page: undefined })
                  }
                  className="flex cursor-pointer items-center gap-1.5 rounded-full border border-border-default bg-surface px-3 py-1 text-xs text-ink"
                >
                  <span>{activeCategory.title}</span>
                  <span className="text-ink-muted">×</span>
                </button>
              )}
              {initialQuery.inStock && (
                <button
                  type="button"
                  onClick={() =>
                    updateParams({ inStock: undefined, page: undefined })
                  }
                  className="flex cursor-pointer items-center gap-1.5 rounded-full border border-border-default bg-surface px-3 py-1 text-xs text-ink"
                >
                  <span>موجود در انبار</span>
                  <span className="text-ink-muted">×</span>
                </button>
              )}
              {initialQuery.minPrice !== undefined && (
                <button
                  type="button"
                  onClick={() =>
                    updateParams({ minPrice: undefined, page: undefined })
                  }
                  className="flex cursor-pointer items-center gap-1.5 rounded-full border border-border-default bg-surface px-3 py-1 text-xs text-ink"
                >
                  <span>از {initialQuery.minPrice.toLocaleString("fa-IR")} تومان</span>
                  <span className="text-ink-muted">×</span>
                </button>
              )}
              {initialQuery.maxPrice !== undefined && (
                <button
                  type="button"
                  onClick={() =>
                    updateParams({ maxPrice: undefined, page: undefined })
                  }
                  className="flex cursor-pointer items-center gap-1.5 rounded-full border border-border-default bg-surface px-3 py-1 text-xs text-ink"
                >
                  <span>تا {initialQuery.maxPrice.toLocaleString("fa-IR")} تومان</span>
                  <span className="text-ink-muted">×</span>
                </button>
              )}
              {initialQuery.search && (
                <button
                  type="button"
                  onClick={() => {
                    setSearchInput("");
                    updateParams({ search: undefined, page: undefined });
                  }}
                  className="flex cursor-pointer items-center gap-1.5 rounded-full border border-border-default bg-surface px-3 py-1 text-xs text-ink"
                >
                  <span>جستجو: {initialQuery.search}</span>
                  <span className="text-ink-muted">×</span>
                </button>
              )}
            </div>
          )}

          {/* Grid */}
          {products.length === 0 ? (
            <div className="flex flex-col items-center justify-center gap-3 rounded-[20px] border border-border-subtle bg-surface px-6 py-16 text-center">
              <p className="text-base font-bold text-ink">
                محصولی با این فیلترها پیدا نشد
              </p>
              <p className="text-xs text-ink-muted">
                فیلترها را تغییر دهید یا جستجوی دیگری امتحان کنید.
              </p>
              <button
                type="button"
                onClick={resetAll}
                className="mt-2 cursor-pointer rounded-[12px] bg-primary px-5 py-2.5 text-xs font-medium text-ink-inverse transition-colors hover:bg-primary-hover"
              >
                حذف همه فیلترها
              </button>
            </div>
          ) : (
            <ul className="grid grid-cols-2 gap-3 sm:gap-4 xl:grid-cols-3">
              {products.map((item) => (
                <li key={item.id} className="h-full">
                  <Cards data={item} />
                </li>
              ))}
            </ul>
          )}

          {/* Pagination */}
          {totalPages > 1 && (
            <nav
              aria-label="صفحه‌بندی"
              className="mt-6 flex items-center justify-center gap-2"
            >
              <button
                type="button"
                disabled={currentPage <= 1}
                onClick={() =>
                  updateParams({ page: String(currentPage - 1) }, true)
                }
                className="cursor-pointer rounded-full px-3 py-1.5 text-xs font-medium text-ink-secondary transition-colors hover:text-ink disabled:cursor-not-allowed disabled:opacity-40"
              >
                ‹ قبلی
              </button>

              {Array.from({ length: totalPages }, (_, idx) => idx + 1).map(
                (p) => (
                  <button
                    key={p}
                    type="button"
                    aria-current={p === currentPage ? "page" : undefined}
                    onClick={() => updateParams({ page: String(p) }, true)}
                    className={`flex h-8 w-8 cursor-pointer items-center justify-center rounded-full text-xs font-medium transition-colors ${
                      p === currentPage
                        ? "bg-primary text-ink-inverse"
                        : "text-ink-secondary hover:bg-surface-subtle hover:text-ink"
                    }`}
                  >
                    {p.toLocaleString("fa-IR")}
                  </button>
                )
              )}

              <button
                type="button"
                disabled={currentPage >= totalPages}
                onClick={() =>
                  updateParams({ page: String(currentPage + 1) }, true)
                }
                className="cursor-pointer rounded-full px-3 py-1.5 text-xs font-medium text-ink-secondary transition-colors hover:text-ink disabled:cursor-not-allowed disabled:opacity-40"
              >
                بعدی ›
              </button>
            </nav>
          )}
        </div>
      </div>

      {/* Mobile Filter Drawer */}
      {mobileFilterOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="فیلتر محصولات"
          className="fixed inset-0 z-50 flex items-end lg:hidden"
        >
          <button
            type="button"
            aria-label="بستن فیلترها"
            onClick={() => setMobileFilterOpen(false)}
            className="fixed inset-0 bg-black/50 backdrop-blur-[2px]"
          />
          <div className="relative z-10 max-h-[85vh] w-full overflow-y-auto rounded-t-[24px] border-t border-border-subtle bg-surface p-5 text-ink shadow-card">
            <div className="mb-4 flex items-center justify-between border-b border-border-subtle pb-3">
              <h2 className="text-base font-bold text-ink">فیلترها</h2>
              <button
                type="button"
                onClick={() => setMobileFilterOpen(false)}
                aria-label="بستن"
                className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-full border border-border-default text-xs"
              >
                ✕
              </button>
            </div>

            <FilterSidebar
              categories={categories}
              sort={initialQuery.sort}
              categoryId={initialQuery.categoryId}
              minPrice={initialQuery.minPrice}
              maxPrice={initialQuery.maxPrice}
              inStock={initialQuery.inStock}
              onUpdate={updateParams}
              onReset={() => {
                resetAll();
                setMobileFilterOpen(false);
              }}
            />

            <button
              type="button"
              onClick={() => setMobileFilterOpen(false)}
              className="mt-5 h-11 w-full cursor-pointer rounded-[12px] bg-primary text-sm font-medium text-ink-inverse"
            >
              نمایش {totalCount.toLocaleString("fa-IR")} محصول ({currentSortLabel})
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
