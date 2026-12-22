import type { Metadata, Viewport } from 'next';
import type { ReactNode } from 'react';
import localFont from 'next/font/local';
import { brand, seo } from '@/content';
import { buildJsonLd, serializeJsonLd } from '@/lib/jsonld';
import '@/styles/tokens.css';
import '@/styles/base.css';
import '@/styles/layout.css';
import '@/styles/ui.css';
import '@/styles/sections.css';
import '@/styles/datacore.css';

const yekanBakh = localFont({
  src: './fonts/YekanBakh-Regular.woff2',
  weight: '400',
  style: 'normal',
  display: 'swap',
  variable: '--font-yekan',
  fallback: ['Tahoma', 'Segoe UI', 'system-ui', 'sans-serif'],
  adjustFontFallback: false,
});

export const metadata: Metadata = {
  // Absolute URLs (canonical, Open Graph) are only emitted once NEXT_PUBLIC_SITE_URL is configured.
  metadataBase: brand.siteUrl ? new URL(brand.siteUrl) : undefined,
  title: seo.title,
  description: seo.description,
  keywords: [...seo.keywords],
  applicationName: brand.name,
  alternates: brand.siteUrl ? { canonical: '/' } : undefined,
  openGraph: {
    type: 'website',
    locale: brand.ogLocale,
    siteName: seo.siteName,
    title: seo.title,
    description: seo.description,
    url: brand.siteUrl ?? undefined,
    images: [{ url: seo.ogImage.path, width: seo.ogImage.width, height: seo.ogImage.height, alt: seo.ogImage.alt }],
  },
  twitter: {
    card: 'summary_large_image',
    title: seo.title,
    description: seo.description,
    images: [seo.ogImage.path],
  },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  themeColor: '#050B16',
  colorScheme: 'dark',
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang={brand.locale} dir={brand.dir} className={yekanBakh.variable}>
      <body>
        {children}
        {/* JSON-LD is built from verified data only and escaped so it cannot close the script tag. */}
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: serializeJsonLd(buildJsonLd()) }} />
      </body>
    </html>
  );
}
