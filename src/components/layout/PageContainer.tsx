import type { ElementType, ReactNode } from 'react';
import { cn } from '@/lib/cn';

export function PageContainer({ as: Tag = 'div', className, children }: { as?: ElementType; className?: string; children: ReactNode }) {
  return <Tag className={cn('container', className)}>{children}</Tag>;
}
