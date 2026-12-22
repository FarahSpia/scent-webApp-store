import Link from "next/link";

export default function NotFound() {
  return (
    <main
      dir="rtl"
      className="flex min-h-screen w-full items-center justify-center bg-page px-4 py-12 text-ink"
    >
      <div className="flex w-full max-w-[440px] flex-col items-center gap-5 rounded-[24px] border border-border-subtle bg-surface p-8 text-center shadow-card max-md:p-6">
        <span className="text-5xl font-bold tracking-tight text-warm">۴۰۴</span>

        <h1 className="text-2xl font-bold text-ink">
          صفحه مورد نظر یافت نشد
        </h1>

        <p className="text-sm leading-7 text-ink-secondary">
          صفحه‌ای که به دنبال آن هستید وجود ندارد یا به نشانی دیگری منتقل شده است.
        </p>

        <div className="mt-2 flex w-full flex-col gap-3 sm:flex-row">
          <Link
            href="/home"
            className="flex h-12 w-full shrink-0 items-center justify-center rounded-[12px] bg-primary px-5 text-sm font-medium text-ink-inverse transition-colors hover:bg-primary-hover sm:w-auto sm:flex-1"
          >
            بازگشت به خانه
          </Link>
          <Link
            href="/product"
            className="flex h-12 w-full shrink-0 items-center justify-center rounded-[12px] border border-border-default bg-surface px-5 text-sm font-medium text-ink transition-colors hover:bg-surface-subtle sm:w-auto sm:flex-1"
          >
            فروشگاه
          </Link>
        </div>
      </div>
    </main>
  );
}
