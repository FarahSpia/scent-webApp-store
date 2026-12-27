"use client";

import { useState } from "react";
import { toast } from "sonner";
import { useCartStore } from "@/src/common/lib/store/cartStore";
import type { productList } from "../types/product.type";
import Link from "next/link";
import Image from "next/image";
import PlaceHolder from "@/src/assets/images/image_placeHolder.webp";

interface dataList {
  data: productList;
}

export default function Cards({ data }: dataList) {
  const [isFavorite, setIsFavorite] = useState(Boolean(data.isFavorites));
  const addItem = useCartStore((state) => state.addItem);

  const image = data.images?.find((el) => el.isMain === true) ?? data.images?.[0];
  const imageUrl = image?.url?.trim() ? image.url : PlaceHolder;
  const alt = image?.alt ?? data.title ?? "تصویر محصول";
  const href = `/product/${data.slug}`;

  const defaultVariant =
    data.variants?.find((v) => v.isDefault) ?? data.variants?.[0];

  const rawPrice = data.minPrice ?? (defaultVariant ? Number(defaultVariant.price) : 0);
  const formattedPrice = rawPrice
    ? rawPrice.toLocaleString("fa-IR")
    : "";

  return (
    <article
      dir="rtl"
      className="group w-full h-full flex flex-col rounded-[20px] border border-border-subtle bg-surface p-2.5 transition-all duration-300 hover:border-border-default hover:shadow-card"
    >
      {/* Image container */}
      <div className="relative w-full aspect-square overflow-hidden rounded-[15px] bg-surface-warm">
        <Link href={href} draggable={false} className="block h-full w-full" aria-label={data.title}>
          <Image
            unoptimized
            loading="eager"
            draggable={false}
            alt={alt}
            src={imageUrl}
            fill
            sizes="(max-width: 640px) 240px, (max-width: 1024px) 260px, 25vw"
            className="object-cover select-none transition-transform duration-500 ease-out group-hover:scale-105"
          />
        </Link>

        {/* Favorite button */}
        <button
          type="button"
          onClick={() => setIsFavorite((prev) => !prev)}
          aria-label={isFavorite ? "حذف از علاقه‌مندی‌ها" : "افزودن به علاقه‌مندی‌ها"}
          className="absolute top-3 left-3 flex h-9 w-9 items-center justify-center rounded-full bg-surface/90 text-ink shadow-sm backdrop-blur-sm transition-all duration-200 hover:scale-105 hover:bg-surface"
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 24 24"
            fill={isFavorite ? "currentColor" : "none"}
            stroke="currentColor"
            strokeWidth={1.75}
            className={`h-[18px] w-[18px] transition-colors ${
              isFavorite ? "text-danger" : "text-ink"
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
          <p className="text-[11px] font-medium text-ink-muted line-clamp-1">
            {defaultVariant.title}
          </p>
        ) : null}

        <h3 className="mt-1 text-[15px] font-bold text-ink line-clamp-1">
          <Link href={href} className="transition-colors hover:text-botanical">
            {data.title}
          </Link>
        </h3>

        {data.shortDescription ? (
          <p className="mt-0.5 text-xs text-ink-secondary line-clamp-1">
            {data.shortDescription}
          </p>
        ) : null}

        {/* Price */}
        <div className="mt-auto pt-3 flex items-baseline gap-1 text-ink">
          <span className="text-sm font-bold">{formattedPrice}</span>
          {formattedPrice ? (
            <span className="text-[11px] font-medium text-ink-secondary">تومان</span>
          ) : null}
        </div>

        {/* Add to cart button */}
        <button
          type="button"
          disabled={!data.inStock || !defaultVariant}
          onClick={(e) => {
            e.preventDefault();
            e.stopPropagation();
            if (!defaultVariant || !data.inStock) return;
            addItem({
              productId: data.id,
              variantId: defaultVariant.id,
              slug: data.slug,
              title: data.title,
              variantTitle: defaultVariant.title,
              imageUrl: typeof imageUrl === "string" ? imageUrl : undefined,
              price: Number(defaultVariant.price),
              discount: defaultVariant.discount ?? 0,
              stock: defaultVariant.stock,
            });
            toast.success(`«${data.title}» به سبد خرید اضافه شد`);
          }}
          className="mt-4 w-full flex cursor-pointer items-center justify-center gap-1.5 rounded-full bg-surface-subtle py-2.5 text-xs font-medium text-ink transition-colors duration-200 hover:bg-primary hover:text-ink-inverse active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-50"
        >
          <span>{data.inStock ? "افزودن به سبد" : "ناموجود"}</span>
          {data.inStock && <span className="text-sm leading-none">+</span>}
        </button>
      </div>
    </article>
  );
}