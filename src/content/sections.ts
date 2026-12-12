import type { SectionCopy, SectionId } from '@/types/content';

/** Headings and lead paragraphs for every section after the hero. */
export const sections: Record<Exclude<SectionId, 'top'>, SectionCopy> = {
  technologies: {
    id: 'technologies',
    title: 'فناوری‌هایی که محصول را می‌سازند',
    description:
      'یک محصول نرم‌افزاری از چند لایه ساخته می‌شود. این‌جا لایه‌هایی را می‌بینید که POLYX در آن‌ها کار می‌کند و فناوری‌های تأییدشده‌ی هر لایه.',
  },
  services: {
    id: 'services',
    title: 'سه حوزه‌ی تخصصی، یک رویکرد محصول‌محور',
    description:
      'هر پروژه را مثل یک محصول می‌بینیم، نه یک تحویل یک‌باره: با هدف روشن، معماری سنجیده و مسیر مشخص برای رشد.',
  },
  projects: {
    id: 'projects',
    title: 'پروژه‌های منتخب',
    description:
      'نمونه‌کارهایی که منتشر می‌شوند با مسئله، راه‌حل و فناوری‌های به‌کاررفته معرفی خواهند شد.',
  },
  process: {
    id: 'process',
    title: 'از ایده تا محصول در پنج گام',
    description:
      'مسیری روشن که ابهام را به تصمیم، و تصمیم را به محصولی قابل‌استفاده تبدیل می‌کند.',
  },
  team: {
    id: 'team',
    title: 'تیمی که پشت POLYX است',
    description: 'سه مهندس که محصول را از نخستین طرح تا آخرین جزئیات خودشان دنبال می‌کنند.',
  },
  faq: {
    id: 'faq',
    title: 'پرسش‌های متداول',
    description: 'پاسخ کوتاه به پرسش‌هایی که پیش از شروع همکاری بیشتر مطرح می‌شوند.',
  },
  contact: {
    id: 'contact',
    title: 'بیایید با هم بسازیم',
    description:
      'مسئله، ایده یا محصولی که در ذهن دارید را برایمان بنویسید. در گام نخست می‌شنویم و می‌سنجیم؛ سپس درباره‌ی مسیر ساخت با شما گفت‌وگو می‌کنیم.',
  },
};

export const hero = {
  eyebrow: 'استودیوی محصول نرم‌افزار و هوش مصنوعی',
  headline: 'ایده را به محصولی دقیق، هوشمند و ماندگار تبدیل می‌کنیم',
  description:
    'POLYX وب‌اپلیکیشن‌ها، سامانه‌های یکپارچه و محصولات مبتنی بر هوش مصنوعی را از تحلیل مسئله تا تحویل و توسعه‌ی بعدی طراحی و مهندسی می‌کند.',
  primaryCta: { label: 'شروع همکاری', href: '#contact' },
  secondaryCta: { label: 'مشاهده‌ی پروژه‌ها', href: '#projects' },
  scrollHint: { label: 'فناوری‌های ما', href: '#technologies' },
  visualLabel:
    'نمای ساختاری نماد POLYX بر روی شبکه‌ی مدولار؛ پنج وجه و دو برش ۴۵ درجه',
} as const;
