import type { ReactNode } from 'react';
import { cn } from '@/lib/cn';
import { PageContainer } from './PageContainer';

interface SectionContainerProps {
  id: string;
  /** id of the element that labels the section (usually the h2). Defaults to `${id}-title`. */
  labelledBy?: string;
  /** Light or dark surface; the section sets data-theme so all inner tokens follow. */
  tone?: 'light' | 'dark';
  className?: string;
  children: ReactNode;
}

export function SectionContainer({ id, labelledBy, tone = 'dark', className, children }: SectionContainerProps) {
  return (
    <section
      id={id}
      data-theme={tone}
      aria-labelledby={labelledBy ?? `${id}-title`}
      className={cn('section', `section--${tone}`, className)}
    >
      <PageContainer>{children}</PageContainer>
    </section>
  );
}
