import NewsletterForm from "./NewsletterForm";
import { newsletterContent } from "./footerData";

const Newsletter = () => {
  return (
    <section
      aria-labelledby="newsletter-title"
      className="w-full bg-light-foreground py-14 text-light-background md:py-16"
    >
      <div className="mx-auto flex w-full max-w-[1400px] flex-col items-center gap-3 px-4 text-center sm:px-6 lg:px-8">
        <h2 id="newsletter-title" className="text-2xl font-medium md:text-3xl">
          {newsletterContent.title}
        </h2>
        <p className="text-sm text-light-background/70">
          {newsletterContent.subtitle}
        </p>
        <div className="mt-4 w-full">
          <NewsletterForm />
        </div>
        <p className="mt-2 text-xs text-light-background/60">
          {newsletterContent.note}
        </p>
      </div>
    </section>
  );
};

export default Newsletter;
