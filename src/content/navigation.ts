import type { NavItem } from '@/types/content';

export const navigation: NavItem[] = [
  { id: 'technologies', label: 'فناوری‌ها', href: '#technologies' },
  { id: 'services', label: 'خدمات', href: '#services' },
  { id: 'projects', label: 'پروژه‌ها', href: '#projects' },
  { id: 'process', label: 'فرایند', href: '#process' },
  { id: 'team', label: 'تیم', href: '#team' },
  { id: 'faq', label: 'پرسش‌ها', href: '#faq' },
];

export const headerCta = { label: 'شروع همکاری', href: '#contact' } as const;

export const skipLink = { label: 'پرش به محتوای اصلی', href: '#main' } as const;
