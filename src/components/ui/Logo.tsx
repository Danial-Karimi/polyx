import Image from 'next/image';
import { brand } from '@/content/brand';

interface LogoProps {
  variant?: 'lockup' | 'symbol';
  /** Rendered height in px; width follows the artwork's aspect ratio (lockup 2816:1024, symbol 1:1). */
  height?: number;
  priority?: boolean;
  className?: string;
}

/** Renders the original supplied SVGs untouched. The reverse lockup differs only by swapped fills. */
export function Logo({ variant = 'lockup', height = 32, priority = false, className }: LogoProps) {
  const isLockup = variant === 'lockup';
  const width = isLockup ? Math.round((height * 2816) / 1024) : height;
  return (
    <Image
      src={isLockup ? brand.assets.lockupReverse : brand.assets.symbolWhite}
      alt={brand.name}
      width={width}
      height={height}
      priority={priority}
      unoptimized
      className={className}
    />
  );
}
