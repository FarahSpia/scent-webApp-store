import Link from "next/link";
import { categories, categoryContent } from "./categoryData";
import type { CategoryIcon } from "./categoryData";

const categoryIcons: Record<CategoryIcon, string> = {
  home: "M3.5 10.5 12 3.5l8.5 7M5.5 9.5V20h13V9.5M10 20v-5.5h4V20",
  car: "M4.5 16.5h15v-4l-2-4.5h-11l-2 4.5v4Zm2 0v2m11-2v2M7 12.5h10",
  spray: "M9 8h6v12H9V8Zm3 0V5m-2-1h4M5 11h2m-2 3h2m-2 3h2",
  diffuser: "M9 21h6v-8H9v8Zm3-8L9 4m3 9 3-9m-2 7 3-6.5",
};

const CategorySection = () => {
  return (
    <section dir="rtl" aria-labelledby="category-title" className="w-full">
      <div className="mx-auto w-full max-w-[1600px] px-4 pt-10 sm:px-6 lg:px-8">
        <h2 id="category-title" className="text-lg font-bold text-ink md:text-xl">
          {categoryContent.title}
        </h2>

        <ul className="mt-5 grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
          {categories.map((item) => (
            <li key={item.id}>
              <Link
                href={item.href}
                className="group flex h-full min-h-[128px] flex-col gap-1 rounded-[16px] border border-border-subtle bg-surface p-4 transition-colors hover:border-border-default hover:shadow-card focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-border-strong sm:p-5"
              >
                <span className="text-sm font-bold text-ink md:text-base">
                  {item.title}
                </span>
                <span className="text-xs text-ink-muted">{item.subtitle}</span>
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth={1.5}
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                  className="mt-3 h-6 w-6 text-ink transition-transform duration-200 group-hover:-translate-y-0.5"
                >
                  <path d={categoryIcons[item.icon]} />
                </svg>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
};

export default CategorySection;
