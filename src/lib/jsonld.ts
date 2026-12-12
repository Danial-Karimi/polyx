import { brand } from '@/content/brand';
import { seo } from '@/content/seo';

type JsonLd = Record<string, unknown>;

/** Builds Organization + WebSite structured data from verified information only. */
export function buildJsonLd(siteUrl: string | null = brand.siteUrl): JsonLd[] {
  const organization: JsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: brand.name,
    description: seo.description,
    ...(siteUrl
      ? { url: siteUrl, logo: `${siteUrl}/brand/POLYX_03_symbol_white.svg` }
      : {}),
  };

  const website: JsonLd = {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    name: brand.name,
    inLanguage: brand.locale,
    ...(siteUrl ? { url: siteUrl } : {}),
  };

  return [organization, website];
}

/** Serialises JSON-LD so it cannot terminate the surrounding <script> element. */
export function serializeJsonLd(data: JsonLd[]): string {
  return JSON.stringify(data).replace(/</g, '\\u003c').replace(/\u2028|\u2029/g, '');
}
