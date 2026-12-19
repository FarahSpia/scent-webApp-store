"use client";

import { useState } from "react";
import type { productList } from "../types/product.type";
import Image from "next/image";
import PlaceHolder from "@/src/assets/images/image_placeHolder.webp";

interface dataList {
  data: productList;
}

export default function Cards({ data }: dataList) {
  const [isFavorite, setIsFavorite] = useState(Boolean(data.isFavorites));

  const image = data.images?.find((el) => el.isMain === true) ?? data.images?.[0];
  const imageUrl = image?.url ?? PlaceHolder;
  const alt = image?.alt ?? data.title ?? "تصویر محصول";

  const defaultVariant =
    data.variants?.find((v) => v.isDefault) ?? data.variants?.[0];

  const rawPrice = data.minPrice ?? (defaultVariant ? Number(defaultVariant.price) : 0);
  const formattedPrice = rawPrice
    ? rawPrice.toLocaleString("fa-IR")
    : "";

  return (
    <article
      dir="rtl"
      className="group w-full h-full flex flex-col rounded-[20px] border border-[#eae6e0] bg-white p-2.5 transition-all duration-300 hover:border-[#d6cfc5] hover:shadow-[0_8px_24px_rgba(0,0,0,0.06)]"
    >
      {/* Image container */}
      <div className="relative w-full aspect-square overflow-hidden rounded-[15px] bg-[#f4f1ec]">
        <Image
          unoptimized
          loading="eager"
          alt={alt}
          src={imageUrl}
          fill
          sizes="(max-width: 640px) 240px, (max-width: 1024px) 260px, 25vw"
          className="object-cover transition-transform duration-500 ease-out group-hover:scale-105"
        />

        {/* Favorite button */}
        <button
          type="button"
          onClick={() => setIsFavorite((prev) => !prev)}
          aria-label={isFavorite ? "حذف از علاقه‌مندی‌ها" : "افزودن به علاقه‌مندی‌ها"}
          className="absolute top-3 left-3 flex h-9 w-9 items-center justify-center rounded-full bg-white/90 text-neutral-700 shadow-sm backdrop-blur-sm transition-all duration-200 hover:scale-105 hover:bg-white"
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 24 24"
            fill={isFavorite ? "currentColor" : "none"}
            stroke="currentColor"
            strokeWidth={1.75}
            className={`h-[18px] w-[18px] transition-colors ${
              isFavorite ? "text-rose-500" : "text-neutral-700"
            }`}
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M21 8.25c0-2.485-2.099-4.5-4.688-4.5-1.935 0-3.597 1.126-4.312 2.733-.715-1.607-2.377-2.733-4.313-2.733C5.1 3.75 3 5.765 3 8.25c0 7.22 9 12 9 12s9-4.78 9-12Z"
            />
          </svg>
        </button>
      </div>

      {/* Product info */}
      <div className="flex flex-1 flex-col px-1.5 pt-3.5 pb-1 text-right">
        {defaultVariant?.title ? (
          <p className="text-[11px] font-medium text-neutral-400 line-clamp-1">
            {defaultVariant.title}
          </p>
        ) : null}

        <h3 className="mt-1 text-[15px] font-bold text-neutral-900 line-clamp-1">
          {data.title}
        </h3>

        {data.shortDescription ? (
          <p className="mt-0.5 text-xs text-neutral-500 line-clamp-1">
            {data.shortDescription}
          </p>
        ) : null}

        {/* Price */}
        <div className="mt-3 flex items-baseline gap-1 text-neutral-900">
          <span className="text-sm font-bold">{formattedPrice}</span>
          {formattedPrice ? (
            <span className="text-[11px] font-medium text-neutral-500">تومان</span>
          ) : null}
        </div>

        {/* Add to cart button */}
        <button
          type="button"
          className="mt-4 w-full flex items-center justify-center gap-1.5 rounded-full bg-[#f5f3ef] py-2.5 text-xs font-medium text-neutral-800 transition-colors duration-200 hover:bg-[#1c1b1a] hover:text-white active:scale-[0.98]"
        >
          <span>افزودن به سبد</span>
          <span className="text-sm leading-none">+</span>
        </button>
      </div>
    </article>
  );
}