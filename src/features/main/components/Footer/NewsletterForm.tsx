"use client";

import { useState } from "react";
import { toast } from "sonner";
import { newsletterContent } from "./footerData";

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const NewsletterForm = () => {
  const [email, setEmail] = useState("");

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const value = email.trim();

    if (!EMAIL_PATTERN.test(value)) {
      toast.error("لطفاً یک ایمیل معتبر وارد کنید");
      return;
    }

    setEmail("");
    toast.success("عضویت شما ثبت شد؛ از تخفیف‌ها و محصولات تازه باخبر می‌شوی.");
  };

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="mx-auto flex w-full max-w-xl flex-col gap-3 sm:flex-row"
    >
      <label htmlFor="newsletter-email" className="sr-only">
        {newsletterContent.placeholder}
      </label>
      <input
        id="newsletter-email"
        name="email"
        type="email"
        dir="ltr"
        autoComplete="email"
        inputMode="email"
        required
        value={email}
        onChange={(event) => setEmail(event.target.value)}
        placeholder={newsletterContent.placeholder}
        className="h-12 w-full shrink-0 rounded-[12px] border border-border-subtle bg-surface px-4 text-right text-sm text-ink placeholder:text-ink-muted focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white sm:w-auto sm:min-w-0 sm:flex-1"
      />
      <button
        type="submit"
        className="h-12 shrink-0 cursor-pointer rounded-[12px] border border-border-subtle bg-surface px-6 text-sm font-medium text-ink transition-colors hover:bg-surface-subtle focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
      >
        {newsletterContent.buttonLabel}
      </button>
    </form>
  );
};

export default NewsletterForm;
