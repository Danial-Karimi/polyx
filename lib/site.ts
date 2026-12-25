export const SITE = {
  name: "POLYX",
  url: "https://polyxteam.ir",
  email: "polyxco@gmail.com",
  title: "POLYX | استودیوی مهندسی نرم‌افزار و هوش مصنوعی",
  description:
    "POLYX نرم‌افزار سفارشی، وب‌اپلیکیشن و محصولات هوش مصنوعی می‌سازد؛ از تحلیل مسئله و معماری تا توسعه، تحویل و بهبود.",
  locale: "fa_IR",
} as const;

export type NavLink = {
  href: string;
  label: string;
};

export const NAV_LINKS: readonly NavLink[] = [
  { href: "#services", label: "خدمات" },
  { href: "#about", label: "رویکرد" },
  { href: "#stack", label: "فناوری‌ها" },
  { href: "#process", label: "فرایند کار" },
  { href: "#support", label: "پشتیبانی" },
  { href: "#team", label: "تیم" },
  { href: "#faq", label: "پرسش‌ها" },
];

export const CONTACT_CTA = "پروژه‌تان را تعریف کنید";
