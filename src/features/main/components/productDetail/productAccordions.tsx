import type { productDetail } from "../../types/product.type";

// native <details>: accordion without any client js
function Item({title,children,open}:{title:string,children:React.ReactNode,open?:boolean}) {
  return (
    <details open={open} className="group border-b border-border-subtle py-4 first:pt-0">
      <summary className="flex cursor-pointer list-none items-center justify-between text-base font-bold text-ink [&::-webkit-details-marker]:hidden">
        {title}
        <span aria-hidden className="text-xl leading-none group-open:hidden">+</span>
        <span aria-hidden className="hidden text-xl leading-none group-open:inline">−</span>
      </summary>
      <div className="mt-3 flex flex-col gap-2 text-sm leading-7 text-ink-secondary">
        {children}
      </div>
    </details>
  );
}

export default function ProductAccordions({product}:{product:productDetail}) {
  return (
    <section className="flex flex-col">
      {product.howToUse && (
        <Item title="چطور استفاده کنیم؟" open>
          <p>{product.howToUse}</p>
          {product.Warning && <p className="text-xs">{product.Warning}</p>}
        </Item>
      )}
      <Item title="ارسال و خیالِ راحت">
        <p>بسته‌بندی امن و ضمانت اصالت. اگر بسته آسیب دید، تا ۲۴ ساعت پس از دریافت با پشتیبانی در میان بگذار.</p>
      </Item>
    </section>
  );
}
