import Link from "next/link";

export default function ProductNotFound() {
  return (
    <section
      dir="rtl"
      className="mx-auto flex min-h-[60vh] w-full max-w-xl flex-col items-center justify-center px-4 py-16 text-center"
    >
      <div className="flex w-full flex-col items-center gap-5 rounded-[24px] border border-border-subtle bg-surface p-8 shadow-card max-md:p-6">
        <span className="rounded-full bg-warm-soft px-4 py-1.5 text-xs font-medium text-warm">
          ۴۰۴ · محصول ناموجود
        </span>

        <h1 className="text-2xl font-bold text-ink md:text-3xl">
          این رایحه پیدا نشد
        </h1>

        <p className="text-sm leading-7 text-ink-secondary">
          ممکن است این محصول حذف شده باشد یا نشانی واردشده نادرست باشد. می‌توانید دیگر رایحه‌های نَفَس را ببینید.
        </p>

        <div className="mt-2 flex w-full flex-col gap-3 sm:flex-row">
          <Link
            href="/product"
            className="flex h-12 w-full shrink-0 items-center justify-center rounded-[12px] bg-primary px-5 text-sm font-medium text-ink-inverse transition-colors hover:bg-primary-hover sm:w-auto sm:flex-1"
          >
            مشاهده محصولات
          </Link>
          <Link
            href="/home"
            className="flex h-12 w-full shrink-0 items-center justify-center rounded-[12px] border border-border-default bg-surface px-5 text-sm font-medium text-ink transition-colors hover:bg-surface-subtle sm:w-auto sm:flex-1"
          >
            بازگشت به خانه
          </Link>
        </div>
      </div>
    </section>
  );
}
