"use client"
import Image from "next/image";
import Link from "next/link";
import HeroImage from "@/src/assets/images/Story.webp";
import { storyContent, type StoryFeatureIcon } from "./storyData";

const featureIcons: Record<StoryFeatureIcon, string> = {
  shipping:
    "M3 7h11v9H3V7Zm11 3h4l3 3v3h-7v-6ZM7 18.5a1.5 1.5 0 1 0 0-3 1.5 1.5 0 0 0 0 3Zm10 0a1.5 1.5 0 1 0 0-3 1.5 1.5 0 0 0 0 3Z",
  authenticity:
    "M12 3 5 6v5c0 4.5 3 8.5 7 10 4-1.5 7-5.5 7-10V6l-7-3Zm-2.5 9 1.8 1.8 3.7-3.8",
  support:
    "M4 13v-1a8 8 0 0 1 16 0v1m-14 0h2v5H6a2 2 0 0 1-2-2v-1a2 2 0 0 1 2-2Zm12 0h2a2 2 0 0 1 2 2v1a2 2 0 0 1-2 2h-2v-5Z",
};

export default function StorySection() {
  return (
    <section
      dir="rtl"
      aria-labelledby="story-section-title"
      className="w-full"
    >
      <div className="mx-auto w-full max-w-[1600px] px-4 py-10 sm:px-6 sm:py-14 lg:px-8">
        {/* Header row */}
        <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between lg:gap-10">
          <div className="flex flex-col gap-1.5">
            <p className="text-xs text-ink-muted">{storyContent.eyebrow}</p>
            <h2
              id="story-section-title"
              className="text-2xl font-bold text-ink sm:text-3xl md:text-4xl"
            >
              {storyContent.title}
            </h2>
          </div>

          <p className="max-w-lg text-sm leading-7 text-ink-secondary">
            {storyContent.description}
          </p>
        </div>

        {/* Lifestyle image */}
        <div className="relative mt-6 aspect-[16/10] w-full overflow-hidden rounded-[20px] border border-border-subtle bg-surface-warm sm:mt-8 sm:rounded-[24px] md:aspect-auto md:h-[448px]">
          <Image
            src={HeroImage}
            alt={storyContent.imageAlt}
            fill
            placeholder="blur"
            sizes="(max-width: 768px) 100vw, (min-width: 1540px) 1400px, 100vw"
            className="object-cover object-center"
          />
        </div>

        {/* Story link */}
        <div className="mt-4">
          <Link
            href={storyContent.ctaHref}
            className="inline-flex items-center gap-1.5 text-xs font-medium text-ink-secondary transition-colors hover:text-ink sm:text-sm"
          >
            <span>{storyContent.ctaLabel}</span>
            <span aria-hidden="true">←</span>
          </Link>
        </div>

        <ul className="mt-10 grid grid-cols-1 gap-6 border-t border-border-subtle pt-8 sm:grid-cols-3 sm:gap-8">
          {storyContent.features.map((feature) => (
            <li key={feature.id} className="flex items-center gap-3.5">
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-border-subtle bg-surface-subtle text-ink">
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth={1.6}
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                  className="h-5 w-5"
                >
                  <path d={featureIcons[feature.icon]} />
                </svg>
              </span>

              <div className="flex flex-col gap-0.5 text-right">
                <span className="text-sm font-bold text-ink">
                  {feature.title}
                </span>
                <span className="text-xs text-ink-muted">
                  {feature.subtitle}
                </span>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
