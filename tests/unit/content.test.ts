import { readFileSync, readdirSync } from 'node:fs';
import path from 'node:path';
import { describe, expect, it } from 'vitest';
import {
  contact,
  faqs,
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

const unique = (xs: string[]) => new Set(xs).size === xs.length;

describe('navigation', () => {
  it('links every item to its own section id and to a section that has copy', () => {
    for (const item of navigation) {
      expect(item.href).toBe(`#${item.id}`);
      expect(item.id in sections).toBe(true);
    }
    expect(unique(navigation.map((n) => n.id))).toBe(true);
  });
});

describe('services', () => {
  it('has the three required pillars with capabilities and distinct visuals', () => {
    expect(services).toHaveLength(3);
    expect(unique(services.map((s) => s.id))).toBe(true);
    expect(unique(services.map((s) => s.visual))).toBe(true);
    for (const s of services) expect(s.capabilities.length).toBeGreaterThan(0);
  });
});

describe('process', () => {
  it('has exactly five stages with unique ids', () => {
    expect(processSteps).toHaveLength(5);
    expect(unique(processSteps.map((p) => p.id))).toBe(true);
  });
});

describe('team', () => {
  it('lists the three members with exact names, in order', () => {
    expect(teamMembers.map((m) => m.name)).toEqual([
      'Danial Karimi',
      'Mohammad Sadegh Tavalaie Fard',
      'Abolfazl Sadeghian',
    ]);
    expect(teamMembers.map((m) => m.nameFa)).toEqual([
      'دانیال کریمی',
      'محمد صادق تولایی فرد',
      'ابوالفضل صادقیان',
    ]);
  });
  it('uses a two-letter monogram and https-only social links', () => {
    for (const m of teamMembers) {
      expect(m.monogram).toMatch(/^[A-Z]{2}$/);
      for (const url of Object.values(m.socials)) expect(String(url).startsWith('https://')).toBe(true);
    }
  });
});

describe('faqs', () => {
  it('has unique ids and non-empty text', () => {
    expect(faqs.length).toBeGreaterThan(5);
    expect(unique(faqs.map((f) => f.id))).toBe(true);
    for (const f of faqs) {
      expect(f.question.length).toBeGreaterThan(5);
      expect(f.answer.length).toBeGreaterThan(20);
    }
  });
  it('makes no numeric promises (prices, durations, percentages)', () => {
    for (const f of faqs) expect(f.answer).not.toMatch(/[0-9۰-۹]/);
  });
});

describe('projects', () => {
  it('has unique ids and https URLs for any project that is added', () => {
    expect(unique(projects.map((p) => p.id))).toBe(true);
    for (const p of projects) {
      expect(p.name.length).toBeGreaterThan(0);
      for (const url of [p.url, p.caseStudyUrl]) if (url) expect(url.startsWith('https://')).toBe(true);
    }
  });
});

describe('technologies', () => {
  it('keeps the confirmed Next.js and React entries in the frontend layer', () => {
    const frontend = technologyCategories.find((c) => c.id === 'frontend');
    expect(frontend?.items.map((i) => i.name)).toEqual(['Next.js', 'React', 'Tailwind css']);
    expect(unique(technologyCategories.map((c) => c.id))).toBe(true);
  });
  it('only lists items that have an id and a name', () => {
    for (const c of technologyCategories) for (const i of c.items) expect(i.id.length > 0 && i.name.length > 0).toBe(true);
  });
});

describe('contact, social and seo', () => {
  it('has unique project type values', () => {
    expect(unique(contact.projectTypes.map((t) => t.value))).toBe(true);
  });
  it('only exposes social links that are verified https URLs', () => {
    for (const s of socialLinks) if (s.href) expect(s.href.startsWith('https://')).toBe(true);
  });
  it('keeps the title and description within sensible search-result lengths', () => {
    expect(seo.title.length).toBeLessThan(70);
    expect(seo.description.length).toBeGreaterThan(60);
    expect(seo.description.length).toBeLessThan(200);
  });
});

describe('design tokens', () => {
  const dir = path.resolve(__dirname, '../../src/styles');
  const css = readdirSync(dir).filter((f) => f.endsWith('.css')).map((f) => readFileSync(path.join(dir, f), 'utf8'));
  const all = css.join('\n');

  it('contains no green-dominant colour (green is prohibited as an accent)', () => {
    const hexes = readFileSync(path.join(dir, 'tokens.css'), 'utf8').match(/#[0-9a-fA-F]{6}\b/g) ?? [];
    expect(hexes.length).toBeGreaterThan(10);
    for (const h of hexes) {
      const [r, g, b] = [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16));
      expect(g! > r! + 24 && g! > b! + 24).toBe(false);
    }
  });

  it('never uses a CSS custom property that is not defined somewhere', () => {
    const defined = new Set([...all.matchAll(/(--[a-z0-9-]+)\s*:/g)].map((m) => m[1]));
    // Set at runtime, not in CSS: --font-yekan by next/font; the others inline from ScrollReveal, HeroVisual and TeamCarousel.
    const external = new Set(['--font-yekan', '--reveal-delay', '--i', '--index']);
    const used = [...all.matchAll(/var\((--[a-z0-9-]+)/g)].map((m) => m[1]!);
    const missing = used.filter((v) => !defined.has(v) && !external.has(v));
    expect(missing).toEqual([]);
  });

  it('never letter-spaces text (it breaks Persian joining)', () => {
    const nonZero = [...all.matchAll(/letter-spacing:\s*([^;]+);/g)].map((m) => m[1]!.trim()).filter((v) => v !== '0');
    expect(nonZero).toEqual([]);
  });
});
