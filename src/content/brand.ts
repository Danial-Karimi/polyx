import { siteUrl } from '@/lib/env';

export const brand = {
  name: 'POLYX',
  locale: 'fa',
  ogLocale: 'fa_IR',
  dir: 'rtl' as const,
  category: 'استودیوی مهندسی نرم‌افزار و هوش مصنوعی',
  description:
    'POLYX یک استودیوی محصول نرم‌افزار و هوش مصنوعی است. وب‌اپلیکیشن‌ها، سامانه‌های یکپارچه و محصولات هوشمند را از تحلیل مسئله تا تحویل و توسعه‌ی بعدی طراحی و مهندسی می‌کنیم.',
  footerNote:
    'وب‌اپلیکیشن، سامانه‌های یکپارچه و محصولات هوشمند؛ از ایده تا تحویل.',
  siteUrl,
  assets: {
    lockupReverse: '/brand/POLYX_05_lockup_horizontal_reverse.svg',
    symbolWhite: '/brand/POLYX_03_symbol_white.svg',
  },
} as const;
