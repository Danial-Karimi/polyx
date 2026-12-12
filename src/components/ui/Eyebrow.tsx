import type { ReactNode } from 'react';

/** Short category label with a 45° tick taken from the POLYX mark. */
export function Eyebrow({ children }: { children: ReactNode }) {
  return (
    <p className="eyebrow">
      <span className="eyebrow__tick" aria-hidden="true" />
      {children}
    </p>
  );
}
