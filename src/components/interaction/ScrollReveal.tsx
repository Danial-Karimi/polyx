'use client';

import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from 'react';
import { cn } from '@/lib/cn';

interface ScrollRevealProps {
  as?: 'div' | 'li' | 'article';
  /** Stagger in ms. */
  delay?: number;
  className?: string;
  children: ReactNode;
}

/**
 * Content is visible by default (server render, no JavaScript, reduced motion).
 * Only elements that start below the fold are hidden after hydration and revealed once, on entry.
 */
export function ScrollReveal({ as: Tag = 'div', delay = 0, className, children }: ScrollRevealProps) {
  const ref = useRef<HTMLElement | null>(null);
  const [state, setState] = useState<'visible' | 'hidden'>('visible');

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced || typeof IntersectionObserver === 'undefined') return;
    if (el.getBoundingClientRect().top < window.innerHeight * 0.92) return;

    setState('hidden');
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry?.isIntersecting) {
          setState('visible');
          observer.disconnect();
        }
      },
      { threshold: 0.25, rootMargin: '0px 0px -6% 0px' },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <Tag
      ref={ref as never}
      className={cn('reveal', className)}
      data-reveal={state}
      style={{ '--reveal-delay': `${delay}ms` } as CSSProperties}
    >
      {children}
    </Tag>
  );
}
