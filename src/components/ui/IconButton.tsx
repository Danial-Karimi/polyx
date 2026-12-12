import type { ComponentPropsWithRef } from 'react';
import { cn } from '@/lib/cn';
import { Icon, type IconName } from './Icon';

interface IconButtonProps extends Omit<ComponentPropsWithRef<'button'>, 'children'> {
  /** Accessible name; required because the button has no visible text. */
  label: string;
  icon: IconName;
  iconClassName?: string;
}

/** React 19: `ref` is a regular prop, forwarded through `rest`. */
export function IconButton({ label, icon, iconClassName, className, type = 'button', ...rest }: IconButtonProps) {
  return (
    <button type={type} aria-label={label} className={cn('icon-btn', className)} {...rest}>
      <Icon name={icon} size={20} className={iconClassName} />
    </button>
  );
}
