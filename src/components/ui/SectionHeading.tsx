import type { ReactNode } from 'react';
import { cn } from '@/lib/cn';

interface SectionHeadingProps {
  /** Section id; the heading gets id `${id}-title` so the section can reference it. */
  id: string;
  title: string;
  description?: string;
  /** Short Latin label above the title. Decorative chrome, kept out of the reading order. */
  kicker?: string;
  layout?: 'stacked' | 'split';
  children?: ReactNode;
  className?: string;
}

export function SectionHeading({
  id,
  title,
  description,
  kicker,
  layout = 'stacked',
  children,
  className,
}: SectionHeadingProps) {
  return (
    <header className={cn('section-heading', `section-heading--${layout}`, className)}>
      <div className="section-heading__lead">
        {kicker ? (
          <p className="section-heading__kicker" aria-hidden="true">
            <span className="section-heading__kicker-mark">{'//'}</span>
            {kicker}
          </p>
        ) : null}
        <h2 id={`${id}-title`} className="section-heading__title">
          {title}
        </h2>
      </div>
      {description ? <p className="section-heading__text">{description}</p> : null}
      {children}
    </header>
  );
}
