import type { commentItem } from "../../types/product.type";
import CommentForm from "./commentForm";

interface reviewsProps {
  comments: commentItem[];
  productId: string;
  slug: string;
}

export default function ProductReviews({comments,productId,slug}:reviewsProps) {
  return (
    <section className="flex flex-col gap-4">
      <h2 className="text-xl font-bold">حسِ یک انتخاب</h2>

      {comments.length > 0 ? (
        <ul className="flex flex-col gap-3">
          {comments.map((c) => (
            <li key={c.id} className="flex flex-col gap-3 rounded-[16px] border border-border-subtle bg-surface p-5">
              <span aria-label={`امتیاز ${c.rate} از ۵`} className="text-sm text-warm">
                {"★".repeat(c.rate)}<span className="text-border-default">{"★".repeat(5 - c.rate)}</span>
              </span>
              <p className="text-sm leading-7 text-ink">«{c.content}»</p>
              <p className="text-xs text-ink-muted">
                {new Date(c.createdAt).toLocaleDateString("fa-IR")}
              </p>
            </li>
          ))}
        </ul>
      ) : (
        <p className="text-sm text-ink-secondary">هنوز دیدگاهی ثبت نشده است. اولین نفر باش!</p>
      )}

      <CommentForm productId={productId} slug={slug} />
    </section>
  );
}
