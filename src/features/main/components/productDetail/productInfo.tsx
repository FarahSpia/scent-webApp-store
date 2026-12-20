import type { productDetail } from "../../types/product.type";

function Stars({rate}:{rate:number}) {
  const full = Math.round(rate);
  return (
    <span aria-hidden className="tracking-tight text-light-warning">
      {"★".repeat(full)}<span className="text-light-border">{"★".repeat(5 - full)}</span>
    </span>
  );
}

export default function ProductInfo({product}:{product:productDetail}) {

  const categories = product.categories?.map((c) => c.category.title) ?? [];
  // list/detail aggregates can lag behind: fall back to the comments we have
  const comments = product.comments ?? [];
  const rateCount = product.rateCount || comments.length;
  const rateAvg = product.rateAvg || (comments.length ? comments.reduce((s, c) => s + c.rate, 0) / comments.length : 0);
  const meta = [product.details?.brand].filter(Boolean).join(" · ");

  return (
    <div className="flex flex-col gap-3">
      {meta && <p className="text-sm text-light-muted-foreground">{meta}</p>}

      <h1 className="text-4xl font-bold max-md:text-3xl">{product.title}</h1>

      {rateCount > 0 && (
        <p className="flex items-center gap-2 text-xs text-light-muted-foreground">
          <Stars rate={rateAvg} />
          <span>{`${(Math.round(rateAvg * 10) / 10).toLocaleString("fa-IR")} از ۵ · ${rateCount.toLocaleString("fa-IR")} دیدگاه`}</span>
        </p>
      )}

      {(product.shortDescription || product.description) && (
        <p className="text-sm leading-7 text-light-muted-foreground">
          {product.shortDescription || product.description}
        </p>
      )}

      {categories.length > 0 && (
        <ul className="flex flex-wrap gap-2">
          {categories.map((c) => (
            <li key={c} className="rounded-full border border-light-border bg-light-surface px-3 py-1 text-xs">
              {c}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
