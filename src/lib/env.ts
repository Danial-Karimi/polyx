/** Normalised public environment values. Empty strings become null so callers branch on a single condition. */
function clean(value: string | undefined): string | null {
  const v = (value ?? '').trim();
  return v.length > 0 ? v : null;
}

export const siteUrl: string | null = (() => {
  const v = clean(process.env.NEXT_PUBLIC_SITE_URL);
  return v ? v.replace(/\/+$/, '') : null;
})();

export const contactEmail: string | null = clean(process.env.NEXT_PUBLIC_CONTACT_EMAIL);
