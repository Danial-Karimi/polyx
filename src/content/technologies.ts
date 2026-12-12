import type { TechnologyCategory } from '@/types/content';

/**
 * Add only technologies the POLYX team has confirmed.
 * Next.js and React are confirmed as the stack of this website; they are labelled as such
 * and are not presented as a complete statement of team expertise.
 */
export const technologyCategories: TechnologyCategory[] = [
  {
    id: 'frontend',
    title: 'مهندسی فرانت‌اند',
    summary: 'رابط‌های سریع، قابل‌دسترس و قابل‌نگهداری که کاربر مستقیم با آن‌ها کار می‌کند.',
    items: [
      { id: 'nextjs', name: 'Next.js', icon: 'nextjs', note: 'به‌کاررفته در همین وب‌سایت' },
      { id: 'react', name: 'React', icon: 'react', note: 'به‌کاررفته در همین وب‌سایت' },
    ],
  },
  {
    id: 'backend',
    title: 'مهندسی بک‌اند',
    summary: 'منطق کسب‌وکار، یکپارچه‌سازی سامانه‌ها و لایه‌ی داده‌ی محصول.',
    items: [],
  },
  {
    id: 'ai-data',
    title: 'هوش مصنوعی و داده',
    summary: 'مدل‌ها و جریان‌های داده‌ای که هوشمندی را به دل محصول می‌آورند.',
    items: [],
  },
  {
    id: 'mobile-web',
    title: 'وب و موبایل',
    summary: 'تجربه‌ای یکدست روی هر اندازه از صفحه و هر دستگاه.',
    items: [],
  },
  {
    id: 'infrastructure',
    title: 'زیرساخت و ابزار توسعه',
    summary: 'استقرار، پایش و ابزارهایی که توسعه‌ی مداوم را ممکن می‌کنند.',
    items: [],
  },
];

/** Set to false to hide layers that have no confirmed technologies yet. */
export const showEmptyTechnologyCategories = true;

/** Visible once, under the grid, when any layer has no confirmed technologies yet. */
export const emptyCategoryLabel = 'فناوری‌های تأییدشده‌ی لایه‌های دیگر پس از نهایی شدن در همین‌جا اضافه می‌شوند.';
/** Announced to screen readers for each empty layer. */
export const emptyLayerLabel = 'فناوری‌ای برای این لایه هنوز ثبت نشده است.';
