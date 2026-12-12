import type { MetadataRoute } from 'next';
import { brand } from '@/content';

export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: '*', allow: '/' },
    ...(brand.siteUrl ? { sitemap: `${brand.siteUrl}/sitemap.xml`, host: brand.siteUrl } : {}),
  };
}
