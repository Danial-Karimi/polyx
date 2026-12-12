import type { AnchorHTMLAttributes, ButtonHTMLAttributes, ReactNode } from 'react';
import { cn } from '@/lib/cn';
import { Icon, type IconName } from './Icon';

type Variant = 'primary' | 'secondary' | 'ghost';
type Size = 'sm' | 'md' | 'lg';

interface CommonProps {
  variant?: Variant;
  size?: Size;
  icon?: IconName;
  children: ReactNode;
  className?: string;
}

type AnchorProps = CommonProps & { href: string } & Omit<AnchorHTMLAttributes<HTMLAnchorElement>, 'href' | 'children' | 'className'>;
type NativeButtonProps = CommonProps & { href?: undefined } & Omit<ButtonHTMLAttributes<HTMLButtonElement>, 'children' | 'className'>;

export type ButtonProps = AnchorProps | NativeButtonProps;

export function Button(props: ButtonProps) {
  const { variant = 'primary', size = 'md', icon, children, className } = props;
  const classes = cn('btn', `btn--${variant}`, `btn--${size}`, className);
  const content = (
    <>
      <span className="btn__label">{children}</span>
      {icon ? <Icon name={icon} size={18} className="btn__icon" /> : null}
    </>
  );

  if (props.href !== undefined) {
    const { variant: _v, size: _s, icon: _i, children: _c, className: _cn, href, ...anchor } = props;
    void _v; void _s; void _i; void _c; void _cn;
    return (
      <a className={classes} href={href} {...anchor}>
        {content}
      </a>
    );
  }

  const { variant: _v, size: _s, icon: _i, children: _c, className: _cn, type, ...button } = props;
  void _v; void _s; void _i; void _c; void _cn;
  return (
    <button className={classes} type={type ?? 'button'} {...button}>
      {content}
    </button>
  );
}
