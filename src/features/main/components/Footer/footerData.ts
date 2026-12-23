export interface FooterLink {
  id: number;
  label: string;
  href?: string;
  external?: boolean;
}

export interface FooterSection {
  id: number;
  title: string;
  items: FooterLink[];
}

export const footerSections: FooterSection[] = [
  {
    id: 1,
    title: "دنیای نفس",
    items: [
      { id: 1, label: "فروشگاه", href: "/" },
      { id: 2, label: "راهنمای رایحه", href: "/help" },
      { id: 3, label: "قصه نفس", href: "/about" },
    ],
  },
  {
    id: 2,
    title: "همراه خرید",
    items: [
      { id: 1, label: "ارسال و بازگشت", href: "/shipping" },
      { id: 2, label: "پرسش‌های رایج", href: "/faq" },
      { id: 3, label: "حریم خصوصی", href: "/privacy" },
    ],
  },
  {
    id: 3,
    title: "با ما در ارتباط باشید",
    items: [
      { id: 1, label: "گفت‌وگو با پشتیبانی", href: "/contact" },
      { id: 2, label: "شنبه تا پنجشنبه، ۹ تا ۱۸" },
      {
        id: 3,
        label: "اینستاگرام نفس",
        href: "https://instagram.com",
        external: true,
      },
    ],
  },
];

export const footerBrand = {
  name: "نَفَس",
  tagline: "رایحه، به رسم طبیعت",
  note: "رایحه‌ای کوچک، برای حال خوب هر روز.",
  copyright: "© ۱۴۰۴ نفس — رایحه، به رسم طبیعت",
  credits: "طراحی مفهومی نفس، محصولات و ایده‌های فروشگاه نمونه‌اند.",
};

export const newsletterContent = {
  title: "از هوای تازه باخبر شو",
  subtitle: "رایحه‌های تازه و پیشنهادهای نفس، کم‌تعداد و به‌موقع.",
  placeholder: "ایمیل شما",
  buttonLabel: "همراه می‌شویم",
  note: "عضویت رایگان است و هر زمان بخواهید می‌توانید لغو کنید.",
};
