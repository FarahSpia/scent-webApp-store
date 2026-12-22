import NewsletterForm from "./NewsletterForm";
import { newsletterContent } from "./footerData";

const Newsletter = () => {
  return (
    <section
      dir="rtl"
      aria-labelledby="newsletter-title"
      className="w-full bg-overlay-dark py-14 text-white md:py-16"
    >
      <div className="mx-auto flex w-full max-w-[1400px] flex-col items-center gap-3 px-4 text-center sm:px-6 lg:px-8">
        <h2 id="newsletter-title" className="text-2xl font-bold text-white md:text-3xl">
          {newsletterContent.title}
        </h2>
        <p className="text-sm text-white/75">
          {newsletterContent.subtitle}
        </p>
        <div className="mt-4 w-full">
          <NewsletterForm />
        </div>
        <p className="mt-2 text-xs text-white/60">
          {newsletterContent.note}
        </p>
      </div>
    </section>
  );
};

export default Newsletter;
