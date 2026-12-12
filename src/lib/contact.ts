import type { ProjectTypeOption } from '@/types/content';

export interface ContactValues {
  fullName: string;
  email: string;
  projectType: string;
  description: string;
}

export type ContactField = keyof ContactValues;
export type ContactErrors = Partial<Record<ContactField, string>>;

export const CONTACT_LIMITS = {
  nameMin: 2,
  nameMax: 100,
  descriptionMin: 20,
  descriptionMax: 2000,
} as const;

export const CONTACT_ERRORS = {
  nameRequired: 'نام و نام خانوادگی را وارد کنید.',
  nameShort: `نام باید دست‌کم ${CONTACT_LIMITS.nameMin} نویسه باشد.`,
  nameLong: `نام نباید بیش از ${CONTACT_LIMITS.nameMax} نویسه باشد.`,
  emailRequired: 'ایمیل را وارد کنید.',
  emailInvalid: 'ایمیل معتبر نیست. نمونه: name@example.com',
  typeRequired: 'نوع پروژه را انتخاب کنید.',
  descriptionRequired: 'شرح پروژه را بنویسید.',
  descriptionShort: `شرح پروژه باید دست‌کم ${CONTACT_LIMITS.descriptionMin} نویسه باشد.`,
  descriptionLong: `شرح پروژه نباید بیش از ${CONTACT_LIMITS.descriptionMax} نویسه باشد.`,
} as const;

export const EMPTY_CONTACT_VALUES: ContactValues = {
  fullName: '',
  email: '',
  projectType: '',
  description: '',
};

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export function isValidEmail(value: string): boolean {
  return EMAIL_PATTERN.test(value.trim());
}

function trimmed(values: ContactValues): ContactValues {
  return {
    fullName: values.fullName.trim(),
    email: values.email.trim(),
    projectType: values.projectType.trim(),
    description: values.description.trim(),
  };
}

export function validateContact(
  input: ContactValues,
  projectTypes: ProjectTypeOption[],
): ContactErrors {
  const v = trimmed(input);
  const errors: ContactErrors = {};

  if (!v.fullName) errors.fullName = CONTACT_ERRORS.nameRequired;
  else if (v.fullName.length < CONTACT_LIMITS.nameMin) errors.fullName = CONTACT_ERRORS.nameShort;
  else if (v.fullName.length > CONTACT_LIMITS.nameMax) errors.fullName = CONTACT_ERRORS.nameLong;

  if (!v.email) errors.email = CONTACT_ERRORS.emailRequired;
  else if (!isValidEmail(v.email)) errors.email = CONTACT_ERRORS.emailInvalid;

  if (!v.projectType || !projectTypes.some((t) => t.value === v.projectType)) {
    errors.projectType = CONTACT_ERRORS.typeRequired;
  }

  if (!v.description) errors.description = CONTACT_ERRORS.descriptionRequired;
  else if (v.description.length < CONTACT_LIMITS.descriptionMin) {
    errors.description = CONTACT_ERRORS.descriptionShort;
  } else if (v.description.length > CONTACT_LIMITS.descriptionMax) {
    errors.description = CONTACT_ERRORS.descriptionLong;
  }

  return errors;
}

/** Order used to move focus to the first invalid field. */
export const CONTACT_FIELD_ORDER: ContactField[] = ['fullName', 'email', 'projectType', 'description'];

export function projectTypeLabel(value: string, projectTypes: ProjectTypeOption[]): string {
  return projectTypes.find((t) => t.value === value)?.label ?? value;
}

export function buildMessageSubject(values: ContactValues, projectTypes: ProjectTypeOption[]): string {
  const label = projectTypeLabel(values.projectType.trim(), projectTypes);
  return `درخواست همکاری با POLYX: ${label}`.replace(/[\r\n]+/g, ' ');
}

export function buildMessageBody(values: ContactValues, projectTypes: ProjectTypeOption[]): string {
  const v = trimmed(values);
  return [
    `نام: ${v.fullName.replace(/[\r\n]+/g, ' ')}`,
    `ایمیل: ${v.email}`,
    `نوع پروژه: ${projectTypeLabel(v.projectType, projectTypes)}`,
    '',
    'شرح پروژه:',
    v.description,
  ].join('\n');
}

/** Returns a mailto: URL, or null when the destination is missing or malformed. */
export function buildMailto(
  to: string | null,
  values: ContactValues,
  projectTypes: ProjectTypeOption[],
): string | null {
  if (!to || !isValidEmail(to)) return null;
  const subject = encodeURIComponent(buildMessageSubject(values, projectTypes));
  const body = encodeURIComponent(buildMessageBody(values, projectTypes));
  return `mailto:${to.trim()}?subject=${subject}&body=${body}`;
}

export type SubmissionResult =
  | { status: 'invalid'; errors: ContactErrors }
  /** Valid form but no destination configured. Nothing is sent; the caller must say so. */
  | { status: 'no-destination'; message: string }
  /** Valid form and a destination exists; the caller opens `mailto`. Nothing has been sent yet. */
  | { status: 'draft'; mailto: string; message: string };

export function resolveSubmission(
  values: ContactValues,
  destination: string | null,
  projectTypes: ProjectTypeOption[],
): SubmissionResult {
  const errors = validateContact(values, projectTypes);
  if (Object.keys(errors).length > 0) return { status: 'invalid', errors };

  const message = buildMessageBody(values, projectTypes);
  const mailto = buildMailto(destination, values, projectTypes);
  if (!mailto) return { status: 'no-destination', message };
  return { status: 'draft', mailto, message };
}
