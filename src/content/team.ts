import type { TeamMember } from '@/types/content';

/**
 * Roles, biographies, skills, expertise, portraits and social links have NOT been supplied.
 * Leave them null / empty until verified; the UI shows an editable placeholder and hides empty links.
 */
export const teamMembers: TeamMember[] = [
  {
    id: 'danial-karimi',
    name: 'Danial Karimi',
    nameFa: 'دانیال کریمی',
    monogram: 'DK',
    role: null,
    bio: null,
    skills: [],
    expertise: [],
    socials: {},
    portrait: null,
  },
  {
    id: 'mohammad-sadegh-tolaei',
    name: 'Mohammad Sadegh Tolaei',
    nameFa: 'محمد صادق تولایی',
    monogram: 'MT',
    role: null,
    bio: null,
    skills: [],
    expertise: [],
    socials: {},
    portrait: null,
  },
  {
    id: 'abolfazl-sadeghian',
    name: 'Abolfazl Sadeghian',
    nameFa: 'ابوالفضل صادقیان',
    monogram: 'AS',
    role: null,
    bio: null,
    skills: [],
    expertise: [],
    socials: {},
    portrait: null,
  },
];

export const teamUi = {
  rolePlaceholder: 'نقش حرفه‌ای هنوز ثبت نشده است',
  bioPlaceholder:
    'معرفی کوتاه این عضو تیم پس از تأیید خودش در این بخش منتشر می‌شود.',
  skillsTitle: 'مهارت‌ها',
  expertiseTitle: 'حوزه‌های تخصصی',
  skillsPlaceholder: 'فهرست مهارت‌ها در حال تکمیل است.',
  linksTitle: 'پیوندها',
  carouselLabel: 'اعضای تیم',
  slideLabel: (current: string, total: string) => `عضو ${current} از ${total}`,
  previous: 'عضو قبلی',
  next: 'عضو بعدی',
  pagerLabel: 'انتخاب عضو تیم',
  socialLabels: { linkedin: 'لینکدین', github: 'گیت‌هاب', website: 'وب‌سایت شخصی' },
} as const;
