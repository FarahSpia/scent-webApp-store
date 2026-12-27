export type StoryFeatureIcon = "shipping" | "authenticity" | "support";

export interface StoryFeature {
  id: number;
  title: string;
  subtitle: string;
  icon: StoryFeatureIcon;
}

export const storyContent = {
  eyebrow: "قصه نَفَس",
  title: "کمتر، اما دلنشین‌تر.",
  description:
    "ما به تغییرهای کوچک باور داریم؛ به نوری که روی دیوار می‌افتد، به پنجره‌ای باز و رایحه‌ای که خانه را شبیه خودمان می‌کند. نَفَس، دقیقاً برای همین سادگی.",
  ctaLabel: "با نَفَس بیشتر آشنا شو",
  ctaHref: "/product",
  imageAlt: "فضای آرام و روشن خانه همراه با رایحه‌های طبیعی نَفَس",
  features: [
    {
      id: 1,
      title: "ارسال با خیال راحت",
      subtitle: "بسته‌بندی ایمن تا در خانه",
      icon: "shipping",
    },
    {
      id: 2,
      title: "ضمانت اصالت",
      subtitle: "محصول اصل با بسته‌بندی کامل",
      icon: "authenticity",
    },
    {
      id: 3,
      title: "کنارت هستیم",
      subtitle: "راهنمایی پیش و پس از خرید",
      icon: "support",
    },
  ] satisfies StoryFeature[],
} as const;
