import type { Project } from '@/types/content';

/**
 * Add real projects here. Never add invented work.
 * Example shape (do NOT ship sample data):
 *   {
 *     id: 'project-slug', name: '...', description: '...', category: '...',
 *     technologies: ['Next.js'], status: 'live',
 *     thumbnail: { src: '/projects/slug.png', alt: '...', width: 1200, height: 800 },
 *     url: 'https://...', caseStudyUrl: 'https://...', featured: true,
 *   }
 */
export const projects: Project[] = [];

export const projectsUi = {
  emptyTitle: 'نخستین پروژه‌های منتخب به‌زودی این‌جا منتشر می‌شوند',
  emptyBody:
    'تا آن زمان، پروژه‌ی خودتان می‌تواند نخستین نمونه‌ی این فهرست باشد. مسئله را برایمان شرح دهید.',
  slotLabel: 'جایگاه پروژه',
  slotHint: 'این قاب هنگام افزودن پروژه با تصویر و جزئیات واقعی جایگزین می‌شود.',
  cta: { label: 'پروژه‌ی خود را مطرح کنید', href: '#contact' },
  statusLabels: { live: 'منتشرشده', 'in-progress': 'در حال توسعه', concept: 'مفهومی' },
  visitLabel: 'مشاهده‌ی پروژه',
  caseStudyLabel: 'مطالعه‌ی موردی',
} as const;
