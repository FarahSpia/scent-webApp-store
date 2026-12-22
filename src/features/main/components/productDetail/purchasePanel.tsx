"use client"
import { useState } from "react";
import type { productDetail } from "../../types/product.type";

type variant = productDetail["variants"][number];

const finalPrice = (v: variant) => {
  const discount = v.discount ?? 0;
  if (discount <= 0) return v.price;
  return Math.max(Math.round(v.price * (1 - discount / 100)), 0);
};

export default function PurchasePanel({variants}:{variants:variant[]}) {

  const active = variants.filter((v) => v.isActive);
  const list = active.length > 0 ? active : variants;

  const [selectedId,setSelectedId] = useState<string | undefined>(
    (list.find((v) => v.isDefault) ?? list[0])?.id
  );
  const [quantity,setQuantity] = useState<number>(1);

  const selected = list.find((v) => v.id === selectedId);
  const inStock = (selected?.stock ?? 0) > 0;
  const maxQty = Math.min(selected?.stock ?? 1, 20);

  if (!selected) return null;

  const hasDiscount = (selected.discount ?? 0) > 0;
  const price = finalPrice(selected).toLocaleString("fa-IR");

  const pick = (id:string) => { setSelectedId(id); setQuantity(1); };

  const stockLabel = (
    <span className={`flex items-center gap-1.5 text-xs ${inStock ? "text-success" : "text-danger"}`}>
      <span className="h-1.5 w-1.5 rounded-full bg-current" />
      {inStock ? "موجود در انبار" : "ناموجود"}
    </span>
  );

  const priceLabel = (
    <div className="flex items-baseline gap-2">
      {hasDiscount && (
        <span className="text-xs text-ink-muted line-through">
          {selected.price.toLocaleString("fa-IR")}
        </span>
      )}
      <span className="text-2xl font-bold text-ink max-md:text-xl">{price}</span>
      <span className="text-sm text-ink-secondary">تومان</span>
    </div>
  );

  return (
    <>
      <div className="flex flex-col gap-4">
        <div className="flex items-center justify-between gap-3 max-md:flex-row-reverse">
          {priceLabel}
          {stockLabel}
        </div>

        {/* variants: select on desktop, chips on mobile */}
        {list.length > 1 && (
          <>
            <label className="relative hidden md:block">
              <span className="sr-only">حجم محصول</span>
              <select
                value={selectedId}
                onChange={(e) => pick(e.target.value)}
                className="h-12 w-full appearance-none rounded-[12px] border border-border-default bg-surface px-4 text-sm text-ink outline-none focus:border-border-strong"
              >
                {list.map((v) => (
                  <option key={v.id} value={v.id}>
                    {`حجم محصول: ${v.volume ?? v.title}`}
                  </option>
                ))}
              </select>
            </label>

            <div role="radiogroup" aria-label="حجم محصول" className="flex items-center justify-between gap-3 md:hidden">
              <span className="text-sm text-ink">حجم محصول</span>
              <div className="flex gap-2">
                {list.map((v) => (
                  <button
                    key={v.id}
                    type="button"
                    role="radio"
                    aria-checked={v.id === selectedId}
                    onClick={() => pick(v.id)}
                    className={`rounded-[12px] border px-4 py-2 text-sm transition-colors ${v.id === selectedId ? "border-border-strong bg-surface text-ink" : "border-border-default bg-surface text-ink-muted"}`}
                  >
                    {v.volume ?? v.title}
                  </button>
                ))}
              </div>
            </div>
          </>
        )}

        <div className="flex items-stretch gap-3 max-md:flex-row-reverse">
          <div className="flex h-12 w-[130px] items-center justify-between rounded-[12px] border border-border-default bg-surface px-2 text-ink max-md:w-[120px]">
            <button type="button" aria-label="افزایش" disabled={!inStock || quantity >= maxQty}
              onClick={() => setQuantity((q) => Math.min(q + 1, maxQty))}
              className="h-8 w-8 text-lg disabled:opacity-40">+</button>
            <span className="text-sm">{quantity.toLocaleString("fa-IR")}</span>
            <button type="button" aria-label="کاهش" disabled={quantity <= 1}
              onClick={() => setQuantity((q) => Math.max(q - 1, 1))}
              className="h-8 w-8 text-lg disabled:opacity-40">−</button>
          </div>

          <button
            type="button"
            disabled={!inStock}
            className="h-12 flex-1 rounded-[12px] bg-primary text-sm font-medium text-ink-inverse transition-colors hover:bg-primary-hover disabled:cursor-not-allowed disabled:opacity-50"
          >
            {inStock ? "افزودن به سبد" : "ناموجود"}
          </button>
        </div>

        <p className="flex items-center gap-2 text-xs text-ink-muted">
          آمادهٔ ارسال در ۱ تا ۲ روز کاری
        </p>
      </div>

      {/* mobile sticky bar (sits above the bottom nav) */}
      <div className="fixed inset-x-0 bottom-[64px] z-30 flex items-center gap-3 border-t border-border-subtle bg-surface px-4 py-3 md:hidden">
        <button
          type="button"
          disabled={!inStock}
          className="h-12 flex-1 rounded-[14px] bg-primary text-sm font-medium text-ink-inverse transition-colors hover:bg-primary-hover disabled:opacity-50"
        >
          {inStock ? "افزودن به سبد" : "ناموجود"}
        </button>
        <div className="text-right">
          <p className="text-sm font-bold text-ink">{price} تومان</p>
          <p className="text-[11px] text-ink-muted">{selected.volume ?? selected.title}</p>
        </div>
      </div>
    </>
  );
}
