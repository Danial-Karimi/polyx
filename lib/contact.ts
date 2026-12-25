import { SITE } from "@/lib/site";

export const PROJECT_TYPES = [
  "نرم‌افزار سفارشی",
  "وب‌اپلیکیشن یا محصول SaaS",
  "هوش مصنوعی و داده",
  "طراحی محصول و UI/UX",
  "اپلیکیشن موبایل (Flutter)",
  "زیرساخت و DevOps",
  "موضوع دیگر",
] as const;

export type ProjectType = (typeof PROJECT_TYPES)[number];

export type ContactFields = {
  name: string;
  email: string;
  projectType: string;
  message: string;
};

export type FieldName = keyof ContactFields;

export type FieldErrors = Partial<Record<FieldName, string>>;

export const EMPTY_CONTACT_FIELDS: ContactFields = {
  name: "",
  email: "",
  projectType: "",
  message: "",
};

export const FIELD_LABELS: Record<FieldName, string> = {
  name: "نام و نام خانوادگی",
  email: "ایمیل",
  projectType: "نوع پروژه یا خدمت",
  message: "پیام",
};

export const FIELD_ORDER: readonly FieldName[] = [
  "name",
  "email",
  "projectType",
  "message",
];

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export function validateField(field: FieldName, rawValue: string): string | undefined {
  const value = rawValue.trim();

  switch (field) {
    case "name":
      if (!value) return "نام خود را وارد کنید.";
      if (value.length < 2) return "نام باید حداقل ۲ نویسه باشد.";
      return undefined;
    case "email":
      if (!value) return "ایمیل خود را وارد کنید.";
      if (!EMAIL_PATTERN.test(value))
        return "ایمیل معتبر نیست. نمونه‌ی درست: name@example.com";
      return undefined;
    case "projectType":
      if (!value) return "یکی از گزینه‌ها را انتخاب کنید.";
      if (!PROJECT_TYPES.includes(value as ProjectType))
        return "گزینه‌ی انتخاب‌شده معتبر نیست.";
      return undefined;
    case "message":
      if (!value) return "کمی درباره‌ی پروژه بنویسید.";
      if (value.length < 10)
        return "پیام کوتاه است. دست‌کم ۱۰ نویسه درباره‌ی مسئله یا هدف پروژه بنویسید.";
      return undefined;
  }
}

export function validateContact(values: ContactFields): FieldErrors {
  const errors: FieldErrors = {};
  for (const field of FIELD_ORDER) {
    const error = validateField(field, values[field]);
    if (error) errors[field] = error;
  }
  return errors;
}

function normalize(values: ContactFields): ContactFields {
  return {
    name: values.name.trim(),
    email: values.email.trim(),
    projectType: values.projectType.trim(),
    message: values.message.trim(),
  };
}

export function buildSubject(values: ContactFields): string {
  const clean = normalize(values);
  return `درخواست پروژه از وب‌سایت POLYX (${clean.projectType})، ${clean.name}`;
}

export function buildBody(values: ContactFields): string {
  const clean = normalize(values);
  return [
    `نام: ${clean.name}`,
    `ایمیل: ${clean.email}`,
    `نوع پروژه یا خدمت: ${clean.projectType}`,
    "",
    "پیام:",
    clean.message,
    "",
    "این ایمیل از فرم وب‌سایت POLYX ساخته شده است.",
  ].join("\n");
}

export function buildGmailUrl(values: ContactFields): string {
  const params = new URLSearchParams({
    view: "cm",
    fs: "1",
    to: SITE.email,
    su: buildSubject(values),
    body: buildBody(values),
  });
  return `https://mail.google.com/mail/?${params.toString()}`;
}

export function buildMailtoUrl(values: ContactFields): string {
  const params = new URLSearchParams({
    subject: buildSubject(values),
    body: buildBody(values),
  });
  return `mailto:${SITE.email}?${params.toString()}`;
}
