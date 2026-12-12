// Local-harness stand-in for next/image (plain <img>). Not used by the real Next.js build.
import type { ImgHTMLAttributes } from 'react';

interface Props extends Omit<ImgHTMLAttributes<HTMLImageElement>, 'src'> {
  src: string;
  alt: string;
  width: number;
  height: number;
  priority?: boolean;
  unoptimized?: boolean;
}

export default function Image({ priority: _p, unoptimized: _u, ...rest }: Props) {
  void _p; void _u;
  // eslint-disable-next-line @next/next/no-img-element
  return <img {...rest} />;
}
