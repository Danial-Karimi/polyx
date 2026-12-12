import { contactEmail } from '@/lib/env';
import type { ContactConfig } from '@/types/content';

export const contact: ContactConfig = {
  email: contactEmail,
  projectTypes: [
    { value: 'web-systems', label: 'وب‌اپلیکیشن یا سامانه‌ی یکپارچه' },
    { value: 'ai-ml', label: 'هوش مصنوعی و یادگیری ماشین' },
    { value: 'mobile-web', label: 'وب‌اپلیکیشن موبایل‌محور' },
    { value: 'undecided', label: 'هنوز مطمئن نیستم' },
    { value: 'collaboration', label: 'پیشنهاد همکاری فنی' },
  ],
};

export const contactUi = {
  fields: {
    fullName: { label: 'نام و نام خانوادگی', placeholder: 'مثلاً علی رضایی' },
    email: { label: 'ایمیل', placeholder: 'name@example.com' },
    projectType: { label: 'نوع پروژه', placeholder: 'یک گزینه انتخاب کنید' },
    description: {
      label: 'شرح پروژه',
      placeholder: 'مسئله، هدف و هر چیزی که فکر می‌کنید دانستنش مهم است…',
    },
  },
  submit: 'آماده‌سازی پیش‌نویس ایمیل',
  submitNoEmail: 'بررسی پیام',
  copy: 'کپی متن پیام',
  copied: 'متن پیام کپی شد.',
  copyFailed: 'کپی خودکار ممکن نشد؛ متن را از فرم بردارید.',
  emailAreaTitle: 'ایمیل',
  emailMissing: 'نشانی ایمیل تیم هنوز تنظیم نشده است.',
  status: {
    draftOpened:
      'پیش‌نویس ایمیل در برنامه‌ی ایمیل شما باز شد. پیام تا وقتی از همان‌جا ارسال نکنید، فرستاده نشده است. محتوای فرم همچنان این‌جاست.',
    noDestination:
      'مقصد ایمیل هنوز پیکربندی نشده است، بنابراین پیامی ارسال نشد. محتوای فرم حفظ شده؛ می‌توانید متن را کپی کنید.',
    invalid: 'چند فیلد نیاز به اصلاح دارد.',
  },
  disclaimer:
    'این وب‌سایت سرور ندارد و پیام‌ها را ذخیره نمی‌کند. ارسال تنها از طریق برنامه‌ی ایمیل خودتان انجام می‌شود.',
} as const;
