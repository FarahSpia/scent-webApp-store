import Image from "next/image";
import Link from "next/link";
import HeroImage from "@/src/assets/images/HeroSection.webp";
import { heroContent } from "./heroData";
import type { HeroAction } from "./heroData";

const actionClassName: Record<HeroAction["variant"], string> = {
  primary:
    "bg-light-surface text-light-foreground hover:opacity-90 focus-visible:outline-light-surface",
  outline:
    "border border-light-background/50 text-light-background hover:bg-light-background/10 focus-visible:outline-light-background",
};

const HeroSection = () => {
  return (
    <section dir="rtl" aria-labelledby="hero-title" className="w-full">
      <div className="mx-auto w-full max-w-[1600px] px-4 pt-4 sm:px-6 lg:px-8">
        <div className="relative flex min-h-[560px] flex-col overflow-hidden rounded-[24px] bg-light-foreground text-light-background md:min-h-[620px]">
          <Image
            src={HeroImage}
            alt={heroContent.imageAlt}
            fill
            priority
            placeholder="blur"
            sizes="(min-width: 1540px) 1400px, 100vw"
            className="object-cover object-center"
          />

          <div
            aria-hidden="true"
            className="absolute inset-0 bg-linear-to-t from-black/80 via-black/40 to-black/15 md:bg-linear-to-l md:from-black/75 md:via-black/40 md:to-black/5"
          />

          <div className="relative z-10 flex flex-1 items-center px-6 py-12 sm:px-10 md:px-14">
            <div className="max-w-xl">
              <p className="text-sm text-light-background/80">
                {heroContent.eyebrow}
              </p>

              <h1
                id="hero-title"
                className="mt-4 text-4xl leading-[1.35] font-medium sm:text-5xl md:text-6xl md:leading-[1.3]"
              >
                {heroContent.titleLines.map((line) => (
                  <span key={line} className="block">
                    {line}
                  </span>
                ))}
              </h1>

              <p className="mt-5 max-w-md text-sm leading-7 text-light-background/80 md:text-base md:leading-8">
                {heroContent.description}
              </p>

              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                {heroContent.actions.map((action) => (
                  <Link
                    key={action.id}
                    href={action.href}
                    className={`inline-flex h-12 items-center justify-center rounded-[10px] px-7 text-sm font-medium whitespace-nowrap transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 ${actionClassName[action.variant]}`}
                  >
                    {action.label}
                  </Link>
                ))}
              </div>
            </div>
          </div>

          <div className="relative z-10 mx-6 flex flex-col gap-2 border-t border-light-background/25 py-4 text-xs text-light-background/80 sm:mx-10 sm:flex-row sm:items-center sm:justify-between md:mx-14">
            {heroContent.highlights.map((highlight) => (
              <p key={highlight}>{highlight}</p>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
