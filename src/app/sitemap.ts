import type { MetadataRoute } from 'next';
import { brand } from '@/content';

/** Empty until NEXT_PUBLIC_SITE_URL is set: sitemap entries must be absolute and real. */
export default function sitemap(): MetadataRoute.Sitemap {
  if (!brand.siteUrl) return [];
  return [{ url: brand.siteUrl, changeFrequency: 'monthly', priority: 1 }];
}
