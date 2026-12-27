"use client";

import type { CSSProperties } from "react";

interface AnimatedStarsProps {
  rate: number;
  animate: boolean;
}

function StarIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
      className={className}
    >
      <path d="M12 2.25l2.917 5.91 6.523.948-4.72 4.6 1.114 6.496L12 17.136l-5.834 3.068 1.114-6.496-4.72-4.6 6.523-.948L12 2.25z" />
    </svg>
  );
}

const BURST_OFFSETS = ["-40px", "-20px", "0px", "20px", "40px"];

export default function AnimatedStars({ rate, animate }: AnimatedStarsProps) {
  const filledCount = Math.min(Math.max(Math.round(rate), 0), 5);

  return (
    <div
      className="relative inline-flex h-6 w-fit items-center gap-1"
      aria-label={`امتیاز ${filledCount.toLocaleString("fa-IR")} از ۵`}
      role="img"
    >
      {animate && (
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 flex items-center justify-center"
          style={{
            animation: "singleStarPop 1.2s cubic-bezier(0.22, 1, 0.36, 1) forwards",
          }}
        >
          <StarIcon className="h-5 w-5 text-[#eab308]" />
        </span>
      )}

      {[1, 2, 3, 4, 5].map((starNumber, idx) => {
        const isFilled = starNumber <= filledCount;
        const burstDelay = 0.95 + idx * 0.1;
        const floatDelay = 2.05 + idx * 0.18;
        const burstStyle: CSSProperties = animate
          ? ({
              "--burst-from-x": BURST_OFFSETS[idx],
              opacity: 0,
              animation: `starBurstOut 1.05s cubic-bezier(0.22, 1, 0.36, 1) ${burstDelay}s forwards, starFloat 2.2s ease-in-out ${floatDelay}s infinite`,
            } as CSSProperties)
          : { opacity: 0.2 };

        return (
          <span
            key={starNumber}
            className="inline-flex items-center justify-center"
            style={burstStyle}
          >
            <StarIcon
              className={`h-4 w-4 ${
                isFilled ? "text-[#eab308]" : "text-border-default"
              }`}
            />
          </span>
        );
      })}
    </div>
  );
}
