import type { TechnologyCategory } from '@/types/content';

/**
 * Technologies the POLYX team has confirmed.
 * Names follow official capitalization; logos are authentic brand marks rendered in TechLogo.
 */
export const technologyCategories: TechnologyCategory[] = [
  {
    id: 'frontend',
    title: 'مهندسی فرانت‌اند',
    summary: 'رابط‌های سریع، قابل‌دسترس و قابل‌نگهداری که کاربر مستقیم با آن‌ها کار می‌کند.',
    items: [
      { id: 'nextjs', name: 'Next.js', note: 'به‌کاررفته در همین وب‌سایت' },
      { id: 'react', name: 'React', note: 'به‌کاررفته در همین وب‌سایت' },
      { id: 'tailwind', name: 'Tailwind CSS' },
    ],
  },
  {
    id: 'backend',
    title: 'مهندسی بک‌اند',
    summary: 'منطق کسب‌وکار، یکپارچه‌سازی سامانه‌ها و لایه‌ی داده‌ی محصول.',
    items: [
      { id: 'laravelgo', name: 'Laravel' },
      { id: 'laravelphp', name: 'PHP' },
      { id: 'postgresql', name: 'PostgreSQL' },
      { id: 'golang', name: 'Go' },
      { id: 'nestjs', name: 'NestJS' },
    ],
  },
  {
    id: 'ai-data',
    title: 'هوش مصنوعی و داده',
    summary: 'مدل‌ها و جریان‌های داده‌ای که هوشمندی را به دل محصول می‌آورند.',
    items: [
      { id: 'python', name: 'Python' },
      { id: 'numpy', name: 'NumPy' },
      { id: 'pandas', name: 'Pandas' },
    ],
  },
  {
    id: 'mobile-web',
    title: 'وب و موبایل',
    summary: 'تجربه‌ای یکدست روی هر اندازه از صفحه و هر دستگاه.',
    items: [
      { id: 'dart', name: 'Dart' },
      { id: 'flutter', name: 'Flutter' },
    ],
  },
  {
    id: 'infrastructure',
    title: 'زیرساخت و ابزار توسعه',
    summary: 'استقرار، پایش و ابزارهایی که توسعه‌ی مداوم را ممکن می‌کنند.',
    items: [
      { id: 'docker', name: 'Docker' },
      { id: 'linux', name: 'Linux' },
    ],
  },
];

/** Set to false to hide layers that have no confirmed technologies yet. */
export const showEmptyTechnologyCategories = true;

/** Visible once, under the slider, when any layer has no confirmed technologies yet. */
export const emptyCategoryLabel = 'فناوری‌های لایه‌های دیگر پس از نهایی شدن در همین‌جا اضافه می‌شوند.';
/** Announced to screen readers for each empty layer. */
export const emptyLayerLabel = 'فناوری‌ای برای این لایه هنوز ثبت نشده است.';

export const techUi = {
  previous: 'لایه‌ی قبلی',
  next: 'لایه‌ی بعدی',
  pagerLabel: 'انتخاب لایه‌ی فناوری',
  slideLabel: (current: string, total: string) => `لایه ${current} از ${total}`,
} as const;
