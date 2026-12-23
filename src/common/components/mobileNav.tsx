import Link from "next/link";

const items = [
  { href: "/home", label: "خانه", d: "M3 11l9-8 9 8v9a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1v-9Z" },
  { href: "/product", label: "دسته‌بندی", d: "M4 4h7v7H4V4Zm9 0h7v7h-7V4ZM4 13h7v7H4v-7Zm9 0h7v7h-7v-7Z" },
  { href: "/home", label: "سبد خرید", d: "M6 7h12l-1 13H7L6 7Zm3 0a3 3 0 0 1 6 0" },
  { href: "/login", label: "حساب من", d: "M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8Zm-7 8a7 7 0 0 1 14 0" },
];

export default function MobileNav() {
  return (
    <nav aria-label="منوی موبایل" className="fixed inset-x-0 bottom-0 z-40 grid h-[64px] grid-cols-4 border-t border-border-subtle bg-surface md:hidden">
      {items.map((i) => (
        <Link key={i.label} href={i.href} className="flex flex-col items-center justify-center gap-1 text-[11px] text-ink-muted transition-colors hover:text-ink">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.6} strokeLinecap="round" strokeLinejoin="round" className="h-5 w-5">
            <path d={i.d} />
          </svg>
          {i.label}
        </Link>
      ))}
    </nav>
  );
}
