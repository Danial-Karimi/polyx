'use client';

import { useEffect, useState } from 'react';

/**
 * Returns the id of the section currently crossing a thin band near the upper-middle of the viewport.
 * Pass every observed id, including the hero ("top"), so scrolling back up clears the nav highlight.
 */
export function useActiveSection(ids: readonly string[]): string | null {
  const [active, setActive] = useState<string | null>(null);
  const key = ids.join('|');

  useEffect(() => {
    if (typeof IntersectionObserver === 'undefined') return;
    const list = key.split('|');
    const elements = list
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);
    if (elements.length === 0) return;

    const intersecting = new Map<string, boolean>();
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) intersecting.set(entry.target.id, entry.isIntersecting);
        const current = list.filter((id) => intersecting.get(id)).pop();
        // Keep the previous value while the band sits in a gap (e.g. over the footer).
        if (current) setActive(current);
      },
      { rootMargin: '-40% 0px -55% 0px', threshold: 0 },
    );
    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [key]);

  return active;
}
