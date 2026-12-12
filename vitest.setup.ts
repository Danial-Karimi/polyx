import '@testing-library/jest-dom/vitest';
import { cleanup } from '@testing-library/react';
import { createElement } from 'react';
import { afterEach, vi } from 'vitest';

// next/image needs the Next runtime; a plain <img> is enough for component tests.
vi.mock('next/image', () => ({
  default: ({ priority: _p, unoptimized: _u, ...props }: Record<string, unknown>) => {
    void _p;
    void _u;
    return createElement('img', props);
  },
}));

afterEach(() => cleanup());

// jsdom does not implement IntersectionObserver; components must degrade without it.
if (typeof window !== 'undefined' && !('IntersectionObserver' in window)) {
  class IO {
    observe() {}
    unobserve() {}
    disconnect() {}
    takeRecords() {
      return [];
    }
  }
  // @ts-expect-error test-only stub
  window.IntersectionObserver = IO;
}

// jsdom has no matchMedia; components read prefers-reduced-motion and the desktop breakpoint through it.
if (typeof window !== 'undefined' && !window.matchMedia) {
  window.matchMedia = (query: string) =>
    ({
      matches: false,
      media: query,
      onchange: null,
      addEventListener: () => {},
      removeEventListener: () => {},
      addListener: () => {},
      removeListener: () => {},
      dispatchEvent: () => false,
    }) as MediaQueryList;
}
