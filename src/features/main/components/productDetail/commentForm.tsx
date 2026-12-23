"use client"
import { useActionState, useState } from "react";
import ApiToast from "@/src/common/components/apiToast";
import SubmitBt from "@/src/common/ui/buttons/SubmitBt";
import { create_comment, type comment_action } from "../../service/comment.service";

const initial: comment_action = { success: false };

const COMMENT_STATUS_MESSAGES = {
  401: "برای ثبت دیدگاه ابتدا وارد شوید",
};

export default function CommentForm({productId,slug}:{productId:string,slug:string}) {

  const [state, action] = useActionState(create_comment, initial);
  const [rate, setRate] = useState<number>(0);

  return (
    <form action={action} className="flex flex-col gap-3 rounded-[16px] border border-border-subtle bg-surface p-5">
      <ApiToast
        state={state}
        successMessage="دیدگاه شما ثبت شد"
        statusMessages={COMMENT_STATUS_MESSAGES}
      />
      <input type="hidden" name="productId" value={productId} />
      <input type="hidden" name="slug" value={slug} />
      <input type="hidden" name="rate" value={rate || ""} />

      <p className="text-sm font-bold text-ink">دیدگاه خود را بنویسید</p>

      <div role="radiogroup" aria-label="امتیاز" className="flex gap-1">
        {[1, 2, 3, 4, 5].map((n) => (
          <button
            key={n}
            type="button"
            role="radio"
            aria-checked={rate === n}
            aria-label={`${n.toLocaleString("fa-IR")} ستاره`}
            onClick={() => setRate(n)}
            className={`text-2xl leading-none ${n <= rate ? "text-warm" : "text-border-default"}`}
          >
            ★
          </button>
        ))}
      </div>

      <textarea
        name="content"
        rows={4}
        placeholder="تجربهٔ خود را از این رایحه بنویسید..."
        className="w-full resize-none rounded-[12px] border border-border-default bg-page p-3 text-sm text-ink placeholder:text-ink-muted outline-none focus:border-border-strong"
      />

      <SubmitBt subLabel="ثبت دیدگاه" />
    </form>
  );
}
