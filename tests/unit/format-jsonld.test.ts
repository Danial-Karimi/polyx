import { describe, expect, it } from 'vitest';
import { faYear, toFa } from '@/lib/format';
import { buildJsonLd, serializeJsonLd } from '@/lib/jsonld';

describe('toFa', () => {
  it('converts Latin digits to Persian digits only', () => {
    expect(toFa('2026')).toBe('۲۰۲۶');
    expect(toFa(7)).toBe('۷');
    expect(toFa('POLYX 3')).toBe('POLYX ۳');
  });
  it('formats a year without grouping', () => {
    expect(faYear(new Date('2027-05-01T00:00:00Z'))).toBe('۲۰۲۷');
  });
});

describe('structured data', () => {
  it('emits Organization and WebSite', () => {
    const [org, site] = buildJsonLd(null);
    expect(org?.['@type']).toBe('Organization');
    expect(site?.['@type']).toBe('WebSite');
  });

  it('omits url/logo until the real domain is configured', () => {
    for (const node of buildJsonLd(null)) {
      expect('url' in node).toBe(false);
      expect('logo' in node).toBe(false);
    }
  });

  it('never invents unverifiable facts', () => {
    for (const node of buildJsonLd('https://polyx.example')) {
      for (const key of ['address', 'telephone', 'sameAs', 'foundingDate', 'numberOfEmployees', 'aggregateRating', 'award', 'review']) {
        expect(key in node).toBe(false);
      }
    }
  });

  it('includes url when configured', () => {
    expect(buildJsonLd('https://polyx.example')[0]?.url).toBe('https://polyx.example');
  });

  it('serialises safely inside a <script> element', () => {
    const out = serializeJsonLd([{ name: '</script><script>alert(1)</script>' }]);
    expect(out).not.toContain('</script>');
    expect(out).not.toContain('<');
  });
});
