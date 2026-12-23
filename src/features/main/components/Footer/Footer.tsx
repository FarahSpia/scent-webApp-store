import Link from "next/link";
import Newsletter from "./Newsletter";
import { footerBrand, footerSections } from "./footerData";
import type { FooterLink } from "./footerData";

const linkClassName =
  "block py-1.5 text-sm text-ink-secondary transition-colors hover:text-botanical focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-border-strong";

function FooterItem({ item }: { item: FooterLink }) {
  if (!item.href) {
    return <span className="block py-1.5 text-sm text-ink-secondary">{item.label}</span>;
  }

  if (item.external) {
    return (
      <a
        href={item.href}
        target="_blank"
        rel="noopener noreferrer"
        className={linkClassName}
      >
        {item.label}
      </a>
    );
  }

  return (
    <Link href={item.href} className={linkClassName}>
      {item.label}
    </Link>
  );
}

const Footer = () => {
  return (
    <>
      <Newsletter />
      <footer dir="rtl" className="w-full border-t border-border-subtle bg-surface text-ink">
        <div className="mx-auto w-full max-w-[1400px] px-4 pt-10 pb-24 sm:px-6 md:py-12 lg:px-8">
          <div className="flex flex-col items-start justify-between gap-4 md:flex-row md:items-center">
            <div className="flex flex-col items-start gap-1">
              <p className="text-3xl font-bold text-ink md:text-4xl">{footerBrand.name}</p>
              <p className="text-xs text-ink-muted">{footerBrand.tagline}</p>
            </div>
            <p className="text-sm text-ink-secondary md:text-base">{footerBrand.note}</p>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-8 border-t border-border-subtle pt-8 sm:grid-cols-3 md:mt-10 md:pt-10">
            {footerSections.map((section) => (
              <nav key={section.id} aria-label={section.title} className="min-w-0">
                <h3 className="mb-3 text-sm font-bold text-ink">
                  {section.title}
                </h3>
                <ul className="flex flex-col">
                  {section.items.map((item) => (
                    <li key={item.id}>
                      <FooterItem item={item} />
                    </li>
                  ))}
                </ul>
              </nav>
            ))}
          </div>

          <div className="mt-10 flex flex-col justify-between gap-2 border-t border-border-subtle pt-6 text-xs text-ink-muted sm:flex-row">
            <p>{footerBrand.copyright}</p>
            <p>{footerBrand.credits}</p>
          </div>
        </div>
      </footer>
    </>
  );
};

export default Footer;
