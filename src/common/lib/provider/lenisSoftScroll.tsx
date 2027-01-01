"use client";

import { useEffect, ReactNode } from "react";
import Lenis from "lenis";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

// رجیستر کردن پلاگین در کلاینت
gsap.registerPlugin(ScrollTrigger);

export default function SmoothScrollProvider({ children }: { children: ReactNode }) {
  useEffect(() => {
    const lenis = new Lenis({
      duration: 0.8,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      orientation: "vertical",
    });

    // ۱. هماهنگ کردن Lenis با ScrollTrigger در هر اسکرول
    lenis.on("scroll", ScrollTrigger.update);

    // ۲. اتصال فریم ریت GSAP به Lenis (به جای requestAnimationFrame دستی)
    const updateGsapTicker = (time: number) => {
      lenis.raf(time * 1000);
    };

    gsap.ticker.add(updateGsapTicker);
    gsap.ticker.lagSmoothing(0); // جلوگیری از پرش فریم در لگ‌های لحظه‌ای

    return () => {
      gsap.ticker.remove(updateGsapTicker);
      lenis.destroy();
    };
  }, []);

  return <>{children}</>;
}
