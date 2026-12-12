import { render } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { SitePage } from '@/components/SitePage';

const SECTION_IDS = ['top', 'technologies', 'services', 'projects', 'process', 'team', 'faq', 'contact'];

describe('SitePage', () => {
  it('renders header, eight labelled sections (hero included) and footer, with a single h1', () => {
    const { container } = render(<SitePage />);
    for (const id of SECTION_IDS) {
      const el = container.querySelector(`section#${id}`);
      expect(el, id).not.toBeNull();
      const labelledBy = el!.getAttribute('aria-labelledby') ?? '';
      expect(container.querySelector(`#${labelledBy}`), `${id} label`).not.toBeNull();
    }
    expect(container.querySelector('header.site-header')).not.toBeNull();
    expect(container.querySelector('footer.site-footer')).not.toBeNull();
    expect(container.querySelectorAll('h1')).toHaveLength(1);
    expect(container.querySelectorAll('main')).toHaveLength(1);
  });

  it('has no in-page anchor that points to a missing id', () => {
    const { container } = render(<SitePage />);
    const broken = [...container.querySelectorAll<HTMLAnchorElement>('a[href^="#"]')]
      .map((a) => a.getAttribute('href')!)
      .filter((h) => h.length > 1 && !container.querySelector(`[id="${h.slice(1)}"]`));
    expect(broken).toEqual([]);
  });

  it('hides unavailable social links and email when nothing is configured', () => {
    const { container } = render(<SitePage />);
    expect(container.querySelectorAll('.social-link')).toHaveLength(0);
    expect(container.querySelector('a[href^="mailto:"]')).toBeNull();
  });
});
