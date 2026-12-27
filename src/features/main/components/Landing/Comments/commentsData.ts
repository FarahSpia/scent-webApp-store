export interface LandingComment {
  id: string;
  rate: number;
  content: string;
  author: string;
  productTitle: string;
}

export const commentsContent = {
  eyebrow: "چند تجربه برای مرور یک انتخاب",
  title: "از حسِ خوبشان می‌گویند",
  note: "این دیدگاه‌ها برای نمایش طرح مفهومی نوشته شده‌اند.",
} as const;

export const fallbackComments: LandingComment[] = [
  {
    id: "sample-1",
    rate: 5,
    content:
      "بوی چوب و تازگی می‌دهد، بدون اینکه تند باشد. دقیقاً همان حسی که برای گوشه مطالعه‌ام می‌خواستم.",
    author: "سارا م.",
    productTitle: "سکوتِ جنگل",
  },
  {
    id: "sample-2",
    rate: 5,
    content:
      "رایحه‌اش ملایم است و توی مسیرهای طولانی خسته‌کننده نمی‌شود. ظاهر ساده‌اش را هم خیلی دوست دارم.",
    author: "نیما ر.",
    productTitle: "راهِ سبز",
  },
  {
    id: "sample-3",
    rate: 5,
    content:
      "چند پاف قبل از رسیدن مهمون‌ها و خونه بوی بهار می‌گیرد. ترکیبش با دیفیوزر خیلی دلنشین شده.",
    author: "مریم الف.",
    productTitle: "صبحِ نارنج",
  },
];
