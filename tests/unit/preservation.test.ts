import { createHash } from 'node:crypto';
import { readFileSync } from 'node:fs';
import path from 'node:path';
import { describe, expect, it } from 'vitest';
import {
  contact,
  faqs,
  hero,
  navigation,
  processSteps,
  projects,
  sections,
  seo,
  services,
  socialLinks,
  teamMembers,
  technologyCategories,
} from '@/content';

const root = path.resolve(__dirname, '../..');
const read = (p: string) => readFileSync(path.join(root, p));
const sha = (p: string) => createHash('sha256').update(read(p)).digest('hex');

/**
 * Preservation contract for the redesign: brand assets, the font, and the data the
 * team added by hand must stay byte-for-byte / value-for-value identical.
 * If one of these fails, the redesign changed something it was not allowed to change.
 */
describe('brand assets and fonts are untouched', () => {
  const hashes: Record<string, string> = {
    'public/brand/POLYX_01_symbol_master.svg': '75e33bb50836b2e7083655c3a6e4ac62bb0d33fe4da25df722ac55a76b10e362',
    'public/brand/POLYX_02_symbol_black.svg': 'c6055db87b3e9cdb34a5ca886367ab4d9fdd543a2d58395eb097194c39367313',
    'public/brand/POLYX_03_symbol_white.svg': '548886df2d41750f7d5f2850765bb278c00542c41a999528c649fa0d0af94d5a',
    'public/brand/POLYX_04_lockup_horizontal.svg': '72e819c8408fbcee7c7e1b0da2e714daf4565395367003f91e3e5e678fd7d57f',
    'public/brand/POLYX_05_lockup_horizontal_reverse.svg': 'd3486d571e05413f5accae0856e28ccbb6d58f79ac8fd238bef7ccfa148650d8',
    'src/app/fonts/YekanBakh-Regular.woff2': '762db64828edc3fb8879398ba8176a7c143e80cd4f9aaf199e28db492d315cfd',
    'public/fonts/YekanBakh-Regular.ttf': '84057f6cd4be8d575e739379c993fb2b89c2da40f9d1958661cd6eec84373e9e',
    'public/fonts/YekanBakh-Regular.woff': '2463603040d7f91cc256da097aee58d1268adf865d743d6b41d8f42249209567',
    'public/og.png': 'fbc051c4fb47a528a8df7b4a15f617b1d9240c980c8ac8c6796686f5f4370e1b',
    'src/app/apple-icon.png': '540e24a31ef259d9a1a8f9561a88d67a2ec1dafa6bca746c722becb95c56cfd9',
    'src/app/icon.svg': 'c6055db87b3e9cdb34a5ca886367ab4d9fdd543a2d58395eb097194c39367313',
  };

  for (const [file, hash] of Object.entries(hashes)) {
    it(`${file} keeps its original bytes`, () => {
      expect(sha(file)).toBe(hash);
    });
  }

  it('loads the same single local font through next/font', () => {
    const layout = read('src/app/layout.tsx').toString();
    expect(layout).toContain("src: './fonts/YekanBakh-Regular.woff2'");
    expect(layout).toContain("variable: '--font-yekan'");
    expect(layout).toContain("weight: '400'");
    expect(layout).not.toMatch(/font-family:\s*['"]?(Inter|Roboto|Poppins|Vazir)/i);
  });
});

describe('team data is preserved', () => {
  it('keeps every member and every field exactly as supplied', () => {
    expect(
      teamMembers.map((m) => ({
        id: m.id,
        name: m.name,
        nameFa: m.nameFa,
        monogram: m.monogram,
        role: m.role,
        bio: m.bio,
        skills: m.skills,
        expertise: m.expertise,
        socials: m.socials,
        portrait: m.portrait,
      })),
    ).toEqual([
      {
        id: 'danial-karimi',
        name: 'Danial Karimi',
        nameFa: 'دانیال کریمی',
        monogram: 'DK',
        role: 'Ai Developer',
        bio: null,
        skills: ['Python', 'Scikit learn', 'numpy', 'pandas'],
        expertise: [],
        socials: { github: 'https://github.com/danial-karimi' },
        portrait: null,
      },
      {
        id: 'mohammad-sadegh-tavalaie',
        name: 'Mohammad Sadegh Tavalaie Fard',
        nameFa: 'محمد صادق تولایی فرد',
        monogram: 'MT',
        role: 'Backend Developer',
        bio: null,
        skills: ['Go', 'laravel', 'nestjs', 'git', 'linux'],
        expertise: [],
        socials: { github: 'https://github.com/mirza-mst' },
        portrait: null,
      },
      {
        id: 'abolfazl-sadeghian',
        name: 'Abolfazl Sadeghian',
        nameFa: 'ابوالفضل صادقیان',
        monogram: 'AS',
        role: 'Frontend Developer',
        bio: null,
        skills: ['React', 'Nextjs', 'Tailwind css'],
        expertise: [],
        socials: {},
        portrait: null,
      },
    ]);
  });
});

describe('technology data is preserved', () => {
  it('keeps every category, every item, its id and its name', () => {
    expect(
      technologyCategories.map((c) => ({
        id: c.id,
        title: c.title,
        items: c.items.map((i) => ({ id: i.id, name: i.name })),
      })),
    ).toEqual([
      {
        id: 'frontend',
        title: 'مهندسی فرانت‌اند',
        items: [
          { id: 'nextjs', name: 'Next.js' },
          { id: 'react', name: 'React' },
          { id: 'tailwind', name: 'Tailwind css' },
        ],
      },
      {
        id: 'backend',
        title: 'مهندسی بک‌اند',
        items: [
          { id: 'laravelgo', name: 'Laravel Golang' },
          { id: 'laravelphp', name: 'Laravel PHP' },
          { id: 'postgresql', name: 'postgresql' },
          { id: 'golang', name: 'Golang' },
          { id: 'nestjs', name: 'Nestjs' },
        ],
      },
      {
        id: 'ai-data',
        title: 'هوش مصنوعی و داده',
        items: [
          { id: 'python', name: 'Python' },
          { id: 'numpy', name: 'numpy' },
          { id: 'pandas', name: 'Pandas' },
        ],
      },
      {
        id: 'mobile-web',
        title: 'وب و موبایل',
        items: [
          { id: 'dart', name: 'Dart' },
          { id: 'flutter', name: 'Flutter' },
        ],
      },
      {
        id: 'infrastructure',
        title: 'زیرساخت و ابزار توسعه',
        items: [
          { id: 'docker', name: 'Docker' },
          { id: 'linux', name: 'Linux' },
        ],
      },
    ]);
  });
});

describe('the rest of the content is preserved', () => {
  it('keeps the three services with their capabilities', () => {
    expect(services.map((s) => [s.id, s.title, s.capabilities.length, s.visual])).toEqual([
      ['systems', 'مهندسی وب و سامانه‌های یکپارچه', 3, 'systems'],
      ['intelligence', 'هوش مصنوعی و یادگیری ماشین', 3, 'intelligence'],
      ['mobile', 'وب‌اپلیکیشن‌های موبایل‌محور', 3, 'mobile'],
    ]);
  });

  it('keeps the five process steps in order', () => {
    expect(processSteps.map((p) => [p.id, p.title, p.outcome])).toEqual([
      ['discovery', 'کشف و راهبرد', 'تعریف مسئله و نیازمندی‌ها'],
      ['design', 'طراحی محصول و تجربه', 'ساختار، طرح رابط و نمونه‌ی اولیه'],
      ['engineering', 'مهندسی و توسعه', 'معماری و پیاده‌سازی محصول'],
      ['quality', 'آزمون و تضمین کیفیت', 'محصول آزموده و اصلاح‌شده'],
      ['delivery', 'تحویل و تکامل', 'استقرار و بهبود مستمر'],
    ]);
  });

  it('keeps every FAQ entry', () => {
    expect(faqs.map((f) => f.id)).toEqual([
      'what-products',
      'what-services',
      'how-start',
      'idea-to-product',
      'ai',
      'scope',
      'collaborate',
    ]);
  });

  it('keeps the projects list empty rather than filling it with demo work', () => {
    expect(projects).toEqual([]);
  });

  it('keeps navigation, section copy, hero copy and contact configuration', () => {
    expect(navigation.map((n) => n.id)).toEqual([
      'technologies',
      'services',
      'projects',
      'process',
      'team',
      'faq',
    ]);
    expect(sections.technologies.title).toBe('فناوری‌هایی که محصول را می‌سازند');
    expect(sections.services.title).toBe('سه حوزه‌ی تخصصی، یک رویکرد محصول‌محور');
    expect(sections.projects.title).toBe('پروژه‌های منتخب');
    expect(sections.process.title).toBe('از ایده تا محصول در پنج گام');
    expect(sections.team.title).toBe('تیمی که پشت POLYX است');
    expect(sections.faq.title).toBe('پرسش‌های متداول');
    expect(sections.contact.title).toBe('بیایید با هم بسازیم');
    expect(hero.headline).toBe('ایده را به محصولی دقیق، هوشمند و ماندگار تبدیل می‌کنیم');
    expect(hero.primaryCta).toEqual({ label: 'شروع همکاری', href: '#contact' });
    expect(contact.email).toBeNull();
    expect(contact.projectTypes.map((t) => t.value)).toEqual([
      'web-systems',
      'ai-ml',
      'mobile-web',
      'undecided',
      'collaboration',
    ]);
    expect(socialLinks.every((s) => s.href === null)).toBe(true);
  });
});

describe('SEO configuration is preserved', () => {
  it('keeps the exact title, description, keywords and social image', () => {
    expect(seo.title).toBe('POLYX | استودیوی مهندسی نرم‌افزار و هوش مصنوعی');
    expect(seo.description).toBe(
      'POLYX استودیوی مهندسی نرم‌افزار و هوش مصنوعی است؛ طراحی و توسعه‌ی وب‌اپلیکیشن، سامانه‌های یکپارچه، راهکارهای یادگیری ماشین و محصولات دیجیتال موبایل‌محور.',
    );
    expect(seo.keywords).toEqual([
      'مهندسی نرم‌افزار',
      'توسعه‌ی نرم‌افزار',
      'توسعه‌ی وب‌اپلیکیشن',
      'هوش مصنوعی',
      'یادگیری ماشین',
      'محصول دیجیتال',
      'POLYX',
    ]);
    expect(seo.ogImage).toEqual({ path: '/og.png', width: 1200, height: 630, alt: 'POLYX' });
  });

  it('still emits metadata, JSON-LD, robots and sitemap from the same sources', () => {
    const layout = read('src/app/layout.tsx').toString();
    expect(layout).toContain('export const metadata: Metadata');
    expect(layout).toContain('metadataBase: brand.siteUrl ? new URL(brand.siteUrl) : undefined');
    expect(layout).toContain('alternates: brand.siteUrl ? { canonical: \'/\' } : undefined');
    expect(layout).toContain('robots: { index: true, follow: true }');
    expect(layout).toContain('serializeJsonLd(buildJsonLd())');
    expect(read('src/app/robots.ts').toString()).toContain('MetadataRoute.Robots');
    expect(read('src/app/sitemap.ts').toString()).toContain('MetadataRoute.Sitemap');
  });
});
