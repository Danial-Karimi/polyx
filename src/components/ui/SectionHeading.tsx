import type { ReactNode } from 'react';
import { cn } from '@/lib/cn';

interface SectionHeadingProps {
  /** Section id; the heading gets id `${id}-title` so the section can reference it. */
  id: string;
  title: string;
  description?: string;
  layout?: 'stacked' | 'split';
  children?: ReactNode;
  className?: string;
}

export function SectionHeading({ id, title, description, layout = 'stacked', children, className }: SectionHeadingProps) {
  return (
    <header className={cn('section-heading', `section-heading--${layout}`, className)}>
      <h2 id={`${id}-title`} className="section-heading__title">
        {title}
      </h2>
      {description ? <p className="section-heading__text">{description}</p> : null}
      {children}
    </header>
  );
}
