export interface HeroAction {
  id: number;
  label: string;
  href: string;
  variant: "primary" | "outline";
}

export const heroContent = {
  eyebrow: "مجموعه رایحه‌های طبیعت",
  titleLines: ["حالِ خوب،", "در هوای خانه."],
  description:
    "کمی برای عوض شدن حال خانه، یک رایحه کافیست. با نفس، طبیعت را به لحظه‌های هر روزت دعوت کن.",
  actions: [
    { id: 1, label: "کشف رایحه‌ها", href: "/", variant: "primary" },
    { id: 2, label: "راهنمای انتخاب رایحه", href: "/help", variant: "outline" },
  ] satisfies HeroAction[],
  highlights: [
    "برای خانه، برای مسیر، برای لحظه‌ای مکث",
    "ارسال رایگان سفارش‌های بالای ۱ میلیون تومان",
  ],
  imageAlt: "بطری رایحه نَفَس در کنار برگ‌های سبز و لیمو",
} as const;
