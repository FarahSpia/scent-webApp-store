"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import HeroImage from "@/src/assets/images/heroSectionPoster.webp";
import { heroContent } from "./heroData";
import type { HeroAction } from "./heroData";

gsap.registerPlugin(ScrollTrigger, useGSAP);

const HERO_VIDEO_SRC = "/video/hero.mp4";
const REVEAL_DURATION = 0.8;
const REVEAL_PROGRESS_THRESHOLD = 0.72; // start revealing hero content near end of video

const actionClassName: Record<HeroAction["variant"], string> = {
  primary:
    "bg-surface text-ink hover:bg-surface-subtle focus-visible:outline-surface",
  outline:
    "border border-white/50 text-white hover:bg-white/10 focus-visible:outline-white",
};

const HeroSection = () => {
  const trackRef = useRef<HTMLElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const overlayRef = useRef<HTMLDivElement>(null);
  const hintRef = useRef<HTMLDivElement>(null);

  const hasRevealedRef = useRef(false);
  const maxProgressRef = useRef(0);
  const targetTimeRef = useRef(0);
  const [videoFailed, setVideoFailed] = useState(false);

  useGSAP(
    () => {
      const track = trackRef.current;
      const video = videoRef.current;
      if (!track) return;

      const items = gsap.utils.toArray<HTMLElement>("[data-hero-item]", track);
      const highlights = track.querySelector<HTMLElement>("[data-hero-highlight]");
      const overlay = overlayRef.current;
      const hint = hintRef.current;

      const revealHero = () => {
        if (hasRevealedRef.current) return;
        hasRevealedRef.current = true;

        const tl = gsap.timeline({
          defaults: { duration: REVEAL_DURATION, ease: "power3.out" },
        });

        if (overlay) {
          tl.to(overlay, { opacity: 1, duration: REVEAL_DURATION, ease: "power2.out" }, 0);
        }

        if (items.length > 0) {
          tl.to(
            items,
            {
              x: 0,
              opacity: 1,
              duration: REVEAL_DURATION,
              stagger: 0.08,
              clearProps: "transform",
            },
            0
          );
        }

        if (highlights) {
          tl.to(
            highlights,
            {
              x: 0,
              opacity: 1,
              duration: REVEAL_DURATION,
              clearProps: "transform",
            },
            0.12
          );
        }
      };

      const hideHint = () => {
        if (!hint) return;
        gsap.to(hint, {
          opacity: 0,
          y: 8,
          duration: 0.3,
          ease: "power2.out",
          overwrite: "auto",
          onComplete: () => {
            gsap.set(hint, { display: "none" });
          },
        });
      };

      const prefersReducedMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
      ).matches;

      if (prefersReducedMotion) {
        if (overlay) gsap.set(overlay, { opacity: 1 });
        gsap.set(items, { x: 0, opacity: 1 });
        if (highlights) gsap.set(highlights, { x: 0, opacity: 1 });
        if (hint) gsap.set(hint, { opacity: 0, display: "none" });
        hasRevealedRef.current = true;
        maxProgressRef.current = 1;
        return;
      }

      // Initial state: hero content sits off to the opposite side (left in RTL)
      if (overlay) gsap.set(overlay, { opacity: 0 });
      gsap.set(items, { x: -80, opacity: 0 });
      if (highlights) gsap.set(highlights, { x: -50, opacity: 0 });

      // Smooth rAF scrubber so video seeks never stutter during rapid scrolling
      let rafId: number | null = null;
      const syncVideoFrame = () => {
        if (
          video &&
          Number.isFinite(video.duration) &&
          video.duration > 0 &&
          !video.seeking
        ) {
          const target = Math.min(targetTimeRef.current, video.duration);
          const diff = target - video.currentTime;
          if (Math.abs(diff) > 0.015) {
            video.currentTime = target;
          }
        }
        rafId = requestAnimationFrame(syncVideoFrame);
      };
      rafId = requestAnimationFrame(syncVideoFrame);

      const applyProgress = (progress: number) => {
        // Never reverse when scrolling back up
        if (progress > 0.01) hideHint();
        if (progress <= maxProgressRef.current) return;
        maxProgressRef.current = progress;

        if (video && Number.isFinite(video.duration) && video.duration > 0) {
          targetTimeRef.current = progress * video.duration;
        }

        if (progress >= REVEAL_PROGRESS_THRESHOLD) {
          revealHero();
        }
      };

      const handleLoadedMetadata = () => {
        if (!video || !Number.isFinite(video.duration) || video.duration <= 0) return;
        targetTimeRef.current = maxProgressRef.current * video.duration;
        video.currentTime = targetTimeRef.current;
      };

      if (video) {
        video.addEventListener("loadedmetadata", handleLoadedMetadata);
        // Ensure first frame is painted immediately
        if (video.readyState >= 1) {
          handleLoadedMetadata();
        }
      }

      const trigger = ScrollTrigger.create({
        trigger: track,
        start: "top top+=64",
        end: "bottom bottom",
        onUpdate: (self) => applyProgress(self.progress),
        onLeave: () => {
          applyProgress(1);
          revealHero();
        },
      });

      // Sync immediately on mount (e.g. if page reloaded mid-scroll)
      applyProgress(trigger.progress);

      return () => {
        if (rafId !== null) cancelAnimationFrame(rafId);
        trigger.kill();
        if (video) {
          video.removeEventListener("loadedmetadata", handleLoadedMetadata);
        }
      };
    },
    { scope: trackRef }
  );

  return (
    <section
      ref={trackRef}
      dir="rtl"
      aria-labelledby="hero-title"
      className="relative h-[190vh] w-full"
    >
      <div className="sticky top-[64px] flex min-h-[calc(100vh-64px)] w-full items-start">
        <div className="mx-auto w-full max-w-[1600px] px-4 pt-4 pb-4 sm:px-6 lg:px-8">
          <div className="relative flex min-h-[560px] flex-col overflow-hidden rounded-[24px] bg-overlay-dark text-white md:min-h-[620px]">
            {/* Fallback background image */}
            <Image
              src={HeroImage}
              alt={heroContent.imageAlt}
              fill
              priority
              placeholder="blur"
              sizes="(min-width: 1540px) 1400px, 100vw"
              className="z-0 object-cover object-center"
            />

            {/* Scroll-scrubbed hero video; freezes on last frame and never reverses */}
            {!videoFailed && (
              <video
                ref={videoRef}
                src={HERO_VIDEO_SRC}
                poster={HeroImage.src}
                muted
                playsInline
                preload="auto"
                aria-label={heroContent.imageAlt}
                onError={() => setVideoFailed(true)}
                className="absolute inset-0 z-[1] h-full w-full object-cover object-center"
              />
            )}

            {/* Gradient overlay fades in with hero content */}
            <div
              ref={overlayRef}
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 z-[2] bg-linear-to-t from-black/80 via-black/40 to-black/15 opacity-0 md:bg-linear-to-l md:from-black/75 md:via-black/40 md:to-black/5"
            />

            {/* Subtle scroll cue before scrolling starts */}
            <div
              ref={hintRef}
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 bottom-6 z-20 flex justify-center"
            >
              <div className="flex items-center gap-2 rounded-full border border-white/25 bg-black/40 px-4 py-2 text-xs text-white/90 backdrop-blur-sm">
                <span>برای مشاهده اسکرول کنید</span>
                <svg
                  viewBox="0 0 20 20"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth={1.75}
                  className="h-4 w-4 animate-bounce"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" d="m6 8 4 4 4-4" />
                </svg>
              </div>
            </div>

            <div className="relative z-10 flex flex-1 items-center px-6 py-12 sm:px-10 md:px-14">
              <div className="max-w-xl">
                <p
                  data-hero-item
                  className="text-sm text-white/80 opacity-0"
                >
                  {heroContent.eyebrow}
                </p>

                <h1
                  id="hero-title"
                  data-hero-item
                  className="mt-4 text-4xl leading-[1.35] font-medium opacity-0 sm:text-5xl md:text-6xl md:leading-[1.3]"
                >
                  {heroContent.titleLines.map((line) => (
                    <span key={line} className="block">
                      {line}
                    </span>
                  ))}
                </h1>

                <p
                  data-hero-item
                  className="mt-5 max-w-md text-sm leading-7 text-white/80 opacity-0 md:text-base md:leading-8"
                >
                  {heroContent.description}
                </p>

                <div
                  data-hero-item
                  className="mt-8 flex flex-col gap-3 opacity-0 sm:flex-row"
                >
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

            <div
              data-hero-highlight
              className="relative z-10 mx-6 flex flex-col gap-2 border-t border-white/25 py-4 text-xs text-white/80 opacity-0 sm:mx-10 sm:flex-row sm:items-center sm:justify-between md:mx-14"
            >
              {heroContent.highlights.map((highlight) => (
                <p key={highlight}>{highlight}</p>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
