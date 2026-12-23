import Link from "next/link";
import ThemeToggle from "@/src/common/ui/buttons/themeToggle";

const links = [
  { href: "/home", label: "خانه" },
  { href: "/product", label: "محصولات" },
  { href: "/home", label: "داستان ما" },
  { href: "/home", label: "تماس" },
];

const Icon = ({d}:{d:string}) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.6} strokeLinecap="round" strokeLinejoin="round" className="h-5 w-5">
    <path d={d} />
  </svg>
);

const CART = "M6 7h12l-1 13H7L6 7Zm3 0a3 3 0 0 1 6 0";
const USER = "M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8Zm-7 8a7 7 0 0 1 14 0";
const SEARCH = "m21 21-4.3-4.3M11 18a7 7 0 1 1 0-14 7 7 0 0 1 0 14Z";

export default function Header() {
  return (
    <header className="sticky top-0 z-40 border-b border-border-subtle bg-page/95 backdrop-blur">
      <div className="mx-auto grid h-16 w-full max-w-[1540px] grid-cols-[1fr_auto_1fr] items-center px-6 max-md:px-4">
        <nav aria-label="منوی اصلی" className="hidden items-center gap-6 text-sm md:flex">
          {links.map((l) => (
            <Link key={l.label} href={l.href} className="text-ink transition-colors hover:text-botanical">{l.label}</Link>
          ))}
        </nav>
        <span className="md:hidden" />

        <Link href="/home" className="text-3xl font-bold leading-none text-ink">نَفَس</Link>

        <div className="flex items-center justify-end gap-4">
          <ThemeToggle />
          <Link href="/product" aria-label="جستجو" className="hidden text-ink transition-colors hover:text-botanical md:block"><Icon d={SEARCH} /></Link>
          <Link href="/login" aria-label="حساب کاربری" className="hidden text-ink transition-colors hover:text-botanical md:block"><Icon d={USER} /></Link>
          <Link href="/home" aria-label="سبد خرید" className="text-ink transition-colors hover:text-botanical"><Icon d={CART} /></Link>
        </div>
      </div>
    </header>
  );
}
