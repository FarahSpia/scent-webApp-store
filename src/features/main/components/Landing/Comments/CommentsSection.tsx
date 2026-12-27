"use client";

import { useEffect, useRef, useState } from "react";
import AnimatedStars from "./AnimatedStars";
import {
  commentsContent,
  fallbackComments,
  type LandingComment,
} from "./commentsData";

interface CommentsSectionProps {
  comments?: LandingComment[];
}

export default function CommentsSection({ comments }: CommentsSectionProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const [hasAnimated, setHasAnimated] = useState(false);

  const list =
    comments && comments.length > 0 ? comments.slice(0, 3) : fallbackComments;
  const isFallback = !comments || comments.length === 0;

  useEffect(() => {
    const el = sectionRef.current;
    if (!el || hasAnimated) return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setHasAnimated(true);
          observer.disconnect();
        }
      },
      { threshold: 0.25 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [hasAnimated]);

  return (
    <section
      ref={sectionRef}
      dir="rtl"
      aria-labelledby="landing-comments-title"
      className="w-full"
    >
      <div className="mx-auto w-full max-w-[1600px] px-4 py-10 sm:px-6 sm:py-14 lg:px-8">
        <p className="text-xs text-ink-muted">{commentsContent.eyebrow}</p>

        <h2
          id="landing-comments-title"
          className="mt-1.5 text-lg font-bold text-ink sm:text-xl md:text-2xl"
        >
          {commentsContent.title}
        </h2>

        <ul className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-3">
          {list.map((comment) => (
            <li
              key={comment.id}
              className="flex flex-col justify-between gap-5 rounded-[20px] border border-border-subtle bg-surface p-5 transition-colors hover:border-border-default hover:shadow-card sm:p-6"
            >
              <div className="flex flex-col gap-3">
                <AnimatedStars rate={comment.rate} animate={hasAnimated} />

                <p className="text-sm leading-7 text-ink">
                  «{comment.content}»
                </p>
              </div>

              <div className="flex items-center justify-between gap-2 border-t border-border-subtle pt-3 text-xs">
                <span className="font-medium text-ink">{comment.author}</span>
                <span className="text-ink-muted">{comment.productTitle}</span>
              </div>
            </li>
          ))}
        </ul>

        {isFallback && (
          <p className="mt-4 text-[11px] text-ink-muted">
            {commentsContent.note}
          </p>
        )}
      </div>
    </section>
  );
}
