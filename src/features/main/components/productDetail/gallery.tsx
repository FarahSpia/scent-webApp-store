"use client"
import Image from "next/image";
import { useState } from "react";
import type { image } from "../../types/product.type";
import PlaceHolder from "@/src/assets/images/image_placeHolder.webp";

export default function Gallery({images,title}:{images:image[],title:string}) {

  const sorted = [...images].sort((a, b) => Number(b.isMain) - Number(a.isMain) || a.sortOrder - b.sortOrder);
  const [active,setActive] = useState<number>(0);
  const [isFavorite,setIsFavorite] = useState<boolean>(false);

  const current = sorted[active];

  return (
    <div className="w-full flex flex-col gap-3">

      <div className="relative w-full aspect-[9/9] max-md:aspect-square overflow-hidden rounded-[20px] bg-light-surface-muted">
        <Image
          priority
          src={current?.url ?? PlaceHolder}
          alt={current?.alt || title}
          fill
          sizes="(max-width: 768px) 100vw, 50vw"
          className="object-cover"
        />

        <button
          type="button"
          onClick={() => setIsFavorite((prev) => !prev)}
          aria-label={isFavorite ? "حذف از علاقه‌مندی‌ها" : "افزودن به علاقه‌مندی‌ها"}
          className="absolute top-4 left-4 flex h-10 w-10 items-center justify-center rounded-full bg-light-surface/90 shadow-sm transition-transform hover:scale-105"
        >
          <svg viewBox="0 0 24 24" fill={isFavorite ? "currentColor" : "none"} stroke="currentColor" strokeWidth={1.75}
            className={`h-5 w-5 ${isFavorite ? "text-light-error" : "text-light-foreground"}`}>
            <path strokeLinecap="round" strokeLinejoin="round"
              d="M21 8.25c0-2.485-2.099-4.5-4.688-4.5-1.935 0-3.597 1.126-4.312 2.733-.715-1.607-2.377-2.733-4.313-2.733C5.1 3.75 3 5.765 3 8.25c0 7.22 9 12 9 12s9-4.78 9-12Z" />
          </svg>
        </button>
      </div>

      {sorted.length > 1 && (
        <div className="flex gap-3 overflow-x-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
          {sorted.map((img, idx) => (
            <button
              key={img.id}
              type="button"
              onClick={() => setActive(idx)}
              aria-label={`تصویر ${(idx + 1).toLocaleString("fa-IR")}`}
              aria-current={idx === active}
              className={`relative h-[72px] w-[72px] shrink-0 overflow-hidden rounded-[14px] border-2 bg-light-surface-muted transition-colors ${idx === active ? "border-light-foreground" : "border-transparent"}`}
            >
              <Image
                src={img.url}
                alt={img.alt || title}
                fill
                sizes="72px"
                className="object-cover"
              />
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
