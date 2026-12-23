import Link from "next/link";
import navData from "./navbarData";

function NavLinks({ className }: { className: string }) {
  return (
    <ul className={className}>
      {navData.map((item) => (
        <li key={item.id}>
          <Link
            href={item.path}
            className="block rounded-md px-3 py-2.5 text-sm font-medium text-dark-background transition-colors hover:text-light-success focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 md:px-0 md:text-base"
          >
            {item.title}
          </Link>
        </li>
      ))}
    </ul>
  );
}

export default function Navbar() {
  return (
    <nav
      aria-label="کجا میخوای بری"
      className="min-w-0"
    >
      <details className="group rounded-[10px] border border-light-border md:hidden">
        <summary className="flex min-h-11 cursor-pointer list-none items-center justify-between gap-2 rounded-[10px] px-3 text-sm font-medium text-dark-background focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 [&::-webkit-details-marker]:hidden">
          کجا میخوای بری
          <svg
            aria-hidden="true"
            viewBox="0 0 20 20"
            fill="none"
            className="size-4 shrink-0 group-open:rotate-180"
          >
            <path
              d="m5 7.5 5 5 5-5"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </summary>
        <NavLinks className="flex flex-col border-t border-light-border p-1" />
      </details>
      <NavLinks className="hidden flex-wrap items-center gap-x-5 gap-y-1 md:flex lg:gap-x-7" />
    </nav>
  );
}
