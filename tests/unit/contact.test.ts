import { describe, expect, it } from 'vitest';
import {
  buildMailto,
  buildMessageBody,
  isValidEmail,
  resolveSubmission,
  validateContact,
  CONTACT_ERRORS,
  type ContactValues,
} from '@/lib/contact';

const types = [
  { value: 'ai-ml', label: 'هوش مصنوعی و یادگیری ماشین' },
  { value: 'web-systems', label: 'وب‌اپلیکیشن یا سامانه‌ی یکپارچه' },
];
const valid: ContactValues = {
  fullName: 'علی رضایی',
  email: 'ali@example.com',
  projectType: 'ai-ml',
  description: 'می‌خواهیم یک پلتفرم مدیریت سفارش با گزارش‌های هوشمند بسازیم.',
};

describe('validateContact', () => {
  it('accepts a complete, valid form', () => {
    expect(validateContact(valid, types)).toEqual({});
  });

  it('reports every empty field', () => {
    const errors = validateContact({ fullName: '', email: '', projectType: '', description: '' }, types);
    expect(Object.keys(errors)).toHaveLength(4);
    expect(errors.fullName).toBe(CONTACT_ERRORS.nameRequired);
    expect(errors.email).toBe(CONTACT_ERRORS.emailRequired);
    expect(errors.projectType).toBe(CONTACT_ERRORS.typeRequired);
    expect(errors.description).toBe(CONTACT_ERRORS.descriptionRequired);
  });

  it('treats whitespace-only input as empty', () => {
    expect(validateContact({ ...valid, fullName: '   ' }, types).fullName).toBe(CONTACT_ERRORS.nameRequired);
  });

  it('rejects malformed emails', () => {
    for (const bad of ['plain', 'a@b', 'a b@c.com', '@x.com', 'a@.com']) {
      expect(validateContact({ ...valid, email: bad }, types).email).toBe(CONTACT_ERRORS.emailInvalid);
    }
  });

  it('rejects a project type that is not in the configured list', () => {
    expect(validateContact({ ...valid, projectType: 'made-up' }, types).projectType).toBe(CONTACT_ERRORS.typeRequired);
  });

  it('enforces description and name length bounds', () => {
    expect(validateContact({ ...valid, description: 'کوتاه' }, types).description).toBe(CONTACT_ERRORS.descriptionShort);
    expect(validateContact({ ...valid, description: 'x'.repeat(2001) }, types).description).toBe(CONTACT_ERRORS.descriptionLong);
    expect(validateContact({ ...valid, fullName: 'ع' }, types).fullName).toBe(CONTACT_ERRORS.nameShort);
    expect(validateContact({ ...valid, fullName: 'ع'.repeat(101) }, types).fullName).toBe(CONTACT_ERRORS.nameLong);
  });
});

describe('isValidEmail', () => {
  it('accepts ordinary addresses and trims', () => {
    expect(isValidEmail('hello@polyx.example')).toBe(true);
    expect(isValidEmail('  a.b+c@sub.domain.io ')).toBe(true);
  });
});

describe('buildMailto', () => {
  it('returns null without a configured destination', () => {
    expect(buildMailto(null, valid, types)).toBeNull();
    expect(buildMailto('not-an-email', valid, types)).toBeNull();
  });

  it('builds a populated, encoded mailto URL', () => {
    const url = buildMailto('hello@polyx.example', valid, types) ?? '';
    expect(url.startsWith('mailto:hello@polyx.example?subject=')).toBe(true);
    const body = decodeURIComponent(url.split('&body=')[1] ?? '');
    expect(body).toContain(valid.fullName);
    expect(body).toContain(valid.email);
    expect(body).toContain('هوش مصنوعی و یادگیری ماشین');
    expect(body).toContain(valid.description);
  });

  it('cannot be used to inject extra mail headers through the name field', () => {
    const url = buildMailto('hello@polyx.example', { ...valid, fullName: 'علی\r\nBcc: evil@x.com' }, types) ?? '';
    expect(url.split('&')).toHaveLength(2); // only subject and body
    const body = decodeURIComponent(url.split('&body=')[1] ?? '');
    expect(body.split('\n').some((line) => line.startsWith('Bcc'))).toBe(false);
  });
});

describe('resolveSubmission', () => {
  it('returns invalid with field errors and never a draft', () => {
    const r = resolveSubmission({ ...valid, email: '' }, 'hello@polyx.example', types);
    expect(r.status).toBe('invalid');
  });

  it('reports no-destination (never success) when no email is configured', () => {
    const r = resolveSubmission(valid, null, types);
    expect(r.status).toBe('no-destination');
    if (r.status === 'no-destination') expect(r.message).toContain(valid.description);
  });

  it('returns a draft only when a destination exists', () => {
    const r = resolveSubmission(valid, 'hello@polyx.example', types);
    expect(r.status).toBe('draft');
    if (r.status === 'draft') expect(r.mailto.startsWith('mailto:')).toBe(true);
  });

  it('message body keeps the full description verbatim', () => {
    expect(buildMessageBody(valid, types)).toContain(valid.description);
  });
});
