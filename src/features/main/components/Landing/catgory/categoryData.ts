export type CategoryIcon = "home" | "car" | "spray" | "diffuser";

export interface CategoryItem {
  id: number;
  title: string;
  subtitle: string;
  href: string;
  icon: CategoryIcon;
}

export const categoryContent = {
  title: "برای هر فضا، یک نفس",
};

export const categories: CategoryItem[] = [
  {
    id: 1,
    title: "رایحه خانه",
    subtitle: "آرامش در فضای خانه",
    href: "/product",
    icon: "home",
  },
  {
    id: 2,
    title: "رایحه خودرو",
    subtitle: "برای مسیر و سفر",
    href: "/product",
    icon: "car",
  },
  {
    id: 3,
    title: "اسپری فضا",
    subtitle: "طراوت فوری فضا",
    href: "/product",
    icon: "spray",
  },
  {
    id: 4,
    title: "دیفیوزر چوبی",
    subtitle: "پخش بوی مداوم",
    href: "/product",
    icon: "diffuser",
  },
];
