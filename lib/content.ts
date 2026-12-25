import type { TechIconKey } from "@/lib/tech-icons";

export type Service = {
  id: "web" | "ai" | "software" | "product" | "infrastructure";
  title: string;
  summary: string;
  tags: readonly string[];
};

export const SERVICES: readonly Service[] = [
  {
    id: "web",
    title: "طراحی و توسعه‌ی وب‌سایت",
    summary:
      "وب‌سایت سریع، واکنش‌گرا و بهینه برای جست‌وجو می‌سازیم که محتوای شما را روشن ارائه کند و مسیر تماس با کسب‌وکار را ساده نگه دارد.",
    tags: ["Next.js", "React", "Tailwind CSS", "SEO فنی", "طراحی واکنش‌گرا"],
  },
  {
    id: "ai",
    title: "هوش مصنوعی و راهکارهای هوشمند",
    summary:
      "هوش مصنوعی را جایی به کار می‌گیریم که تصمیم‌ها را دقیق‌تر یا کارهای تکراری را خودکار کند؛ از دستیار گفت‌وگویی و RAG تا تحلیل داده و پیش‌بینی.",
    tags: [
      "LLM و RAG",
      "عامل‌های هوشمند",
      "پردازش زبان طبیعی",
      "بینایی ماشین",
      "تحلیل پیش‌بین",
    ],
  },
  {
    id: "software",
    title: "توسعه‌ی نرم‌افزار اختصاصی",
    summary:
      "سامانه‌هایی می‌سازیم که فرایندهای واقعی کسب‌وکار را ساده و یکپارچه کنند؛ از پنل مدیریت و وب‌اپلیکیشن و SaaS تا اتصال سرویس‌ها به یکدیگر.",
    tags: [
      "نرم‌افزار سفارشی",
      "وب‌اپلیکیشن و SaaS",
      "سامانه‌های یکپارچه",
      "معماری نرم‌افزار",
      "API",
    ],
  },
  {
    id: "product",
    title: "طراحی و توسعه‌ی محصول دیجیتال",
    summary:
      "از ایده تا MVP، رابط و مسیر کاربر را طوری می‌سازیم که بدون آموزش طولانی قابل استفاده باشد و محصول برای رشد آماده شود.",
    tags: [
      "طراحی محصول و UI/UX",
      "دیزاین سیستم",
      "MVP",
      "اپلیکیشن موبایل با Flutter",
      "بهینه‌سازی تجربه‌ی کاربری",
    ],
  },
  {
    id: "infrastructure",
    title: "زیرساخت و بک‌اند",
    summary:
      "بک‌اند، پایگاه داده و زیرساختی می‌سازیم که محصول روی آن پایدار بماند و نگهداری و توسعه‌اش ساده باشد.",
    tags: ["Laravel", "NestJS", "Go", "PostgreSQL", "Docker و Linux", "CI/CD"],
  },
];

export type ProcessStep = {
  id: "discover" | "plan" | "build" | "test" | "launch";
  shortTitle: string;
  title: string;
  description: string;
  output: string;
};

export const PROCESS_STEPS: readonly ProcessStep[] = [
  {
    id: "discover",
    shortTitle: "آشنایی",
    title: "آشنایی با نیاز و ایده",
    description:
      "گفت‌وگو می‌کنیم تا بدانیم چه چیزی می‌خواهید، برای چه کسی و چرا. در این مرحله آماده‌کردن سند فنی لازم نیست.",
    output: "تصویری روشن از مسئله، هدف و محدوده‌ی کار",
  },
  {
    id: "plan",
    shortTitle: "تحلیل و برنامه",
    title: "تحلیل و برنامه‌ریزی",
    description:
      "نیازها را به اجزا تقسیم می‌کنیم، اولویت‌ها را مشخص می‌کنیم و معماری، فناوری و مسیر اجرا را طراحی می‌کنیم.",
    output: "نقشه‌ی راه، معماری و برنامه‌ی اجرا",
  },
  {
    id: "build",
    shortTitle: "طراحی و ساخت",
    title: "طراحی و ساخت",
    description:
      "رابط کاربری و بخش‌های مختلف محصول را می‌سازیم و در بازه‌های کوتاه نسخه‌ی قابل مشاهده نشان می‌دهیم.",
    output: "نسخه‌های قابل مشاهده و آزمایش",
  },
  {
    id: "test",
    shortTitle: "آزمایش و بهبود",
    title: "آزمایش و بهبود",
    description:
      "عملکرد، امنیت و تجربه‌ی کاربری را بررسی می‌کنیم، خطاها را رفع می‌کنیم و بخش‌های کند را بهتر می‌کنیم.",
    output: "محصولی پایدار و آماده‌ی استفاده",
  },
  {
    id: "launch",
    shortTitle: "تحویل و همراهی",
    title: "تحویل و همراهی",
    description:
      "محصول را تحویل می‌دهیم، مستندات و آموزش لازم را می‌دهیم و برای نگهداری و توسعه‌ی بعدی در دسترس می‌مانیم.",
    output: "تحویل کامل و همراهی ادامه‌دار",
  },
];

export type Technology = {
  name: string;
  icon: TechIconKey;
};

/** Only technologies used by POLYX or present in the verified team skills. */
export const TECHNOLOGIES: readonly Technology[] = [
  { name: "Next.js", icon: "nextdotjs" },
  { name: "React", icon: "react" },
  { name: "TypeScript", icon: "typescript" },
  { name: "Tailwind CSS", icon: "tailwindcss" },
  { name: "Laravel", icon: "laravel" },
  { name: "PHP", icon: "php" },
  { name: "PostgreSQL", icon: "postgresql" },
  { name: "NestJS", icon: "nestjs" },
  { name: "Go", icon: "go" },
  { name: "Python", icon: "python" },
  { name: "NumPy", icon: "numpy" },
  { name: "Pandas", icon: "pandas" },
  { name: "Scikit-learn", icon: "scikitlearn" },
  { name: "Flutter", icon: "flutter" },
  { name: "Dart", icon: "dart" },
  { name: "Docker", icon: "docker" },
  { name: "Linux", icon: "linux" },
  { name: "Git", icon: "git" },
];

export type TeamMember = {
  id: string;
  initial: string;
  name: string;
  role: string;
  skills: readonly string[];
  github?: string;
};

export const TEAM_MEMBERS: readonly TeamMember[] = [
  {
    id: "danial-karimi",
    initial: "D",
    name: "دانیال کریمی",
    role: "توسعه‌دهنده‌ی هوش مصنوعی",
    skills: ["Python", "Scikit-learn", "NumPy", "Pandas"],
    github: "https://github.com/danial-karimi",
  },
  {
    id: "mohammad-sadegh-tavalaie-fard",
    initial: "M",
    name: "محمد صادق تولایی فرد",
    role: "توسعه‌دهنده‌ی بک‌اند",
    skills: ["Go", "Laravel", "NestJS", "Git", "Linux"],
    github: "https://github.com/mirza-mst",
  },
  {
    id: "abolfazl-sadeghian",
    initial: "A",
    name: "ابوالفضل صادقیان",
    role: "توسعه‌دهنده‌ی فرانت‌اند",
    skills: ["React", "Next.js", "Tailwind CSS"],
  },
];

export type FaqItem = {
  id: string;
  question: string;
  answer: string;
};

export const FAQ_ITEMS: readonly FaqItem[] = [
  {
    id: "what",
    question: "POLYX چه نوع نرم‌افزاری می‌سازد؟",
    answer:
      "POLYX نرم‌افزار سفارشی، وب‌اپلیکیشن و محصولات SaaS، سامانه‌های یکپارچه، محصولات مبتنی بر هوش مصنوعی، اپلیکیشن‌های Flutter و زیرساخت و استقرار می‌سازد.",
  },
  {
    id: "custom",
    question: "آیا نرم‌افزار سفارشی هم توسعه می‌دهید؟",
    answer:
      "بله. کار با تحلیل مسئله و طراحی معماری شروع می‌شود و بر اساس نیاز پروژه، سیستم را می‌سازیم، با سرویس‌های دیگر یکپارچه می‌کنیم و توسعه می‌دهیم.",
  },
  {
    id: "ai",
    question: "هوش مصنوعی چه جایگاهی در کار POLYX دارد؟",
    answer:
      "هوش مصنوعی و داده یکی از حوزه‌های اصلی کار ماست؛ از کاربردهای مبتنی بر LLM و RAG تا عامل‌های هوشمند، پردازش زبان طبیعی، بینایی ماشین و تحلیل پیش‌بین.",
  },
  {
    id: "after",
    question: "بعد از تحویل پروژه چه اتفاقی می‌افتد؟",
    answer:
      "رابطه با تحویل تمام نمی‌شود. POLYX در نگهداری، پایش سلامت سیستم، به‌روزرسانی‌های امنیتی و بهبود محصول در کنار شما می‌ماند.",
  },
  {
    id: "start",
    question: "چطور می‌شود درباره‌ی یک پروژه گفت‌وگو کرد؟",
    answer:
      "از فرم بخش تماس استفاده کنید یا مستقیم به polyxco@gmail.com ایمیل بزنید. فرم یک ایمیل آماده در Gmail می‌سازد که قبل از ارسال می‌توانید بررسی و ویرایش کنید.",
  },
];
