import type { SVGProps } from "react";

type BrandMarkProps = {
  size?: number;
  className?: string;
  decorative?: boolean;
};

/**
 * Official POLYX symbol (POLYX_02_symbol_black.svg), inlined without changes.
 */
export function BrandSymbol({ size = 36, className, decorative = true }: BrandMarkProps) {
  const a11y: SVGProps<SVGSVGElement> = decorative
    ? { "aria-hidden": true, focusable: false }
    : { role: "img", "aria-label": "نشان POLYX" };

  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 1024 1024"
      width={size}
      height={size}
      className={className}
      {...a11y}
    >
      <rect width="1024" height="1024" rx="176" fill="#000000" />
      <path fill="#FFFFFF" d="M465 204H636A216 216 0 0 1 764.6 246.4L636 375Z" />
      <path fill="#FFFFFF" d="M204 204H375L591 420L204 807Z" />
      <path fill="#FFFFFF" d="M681 420L809.6 291.4A216 216 0 0 1 809.6 548.6Z" />
      <path fill="#FFFFFF" d="M636 465L465 636H636A216 216 0 0 0 764.6 593.6Z" />
      <path fill="#FFFFFF" d="M420 681V852H249Z" />
    </svg>
  );
}

type LogoProps = {
  size?: number;
  className?: string;
  wordmarkClassName?: string;
};

/**
 * Header/footer lockup: the official symbol plus a temporary text wordmark
 * that can be swapped for a vector wordmark later (see README).
 */
export function Logo({ size = 34, className, wordmarkClassName }: LogoProps) {
  return (
    <span className={`inline-flex items-center gap-2.5 ${className ?? ""}`}>
      <span className="inline-flex shrink-0 rounded-[17%] shadow-[0_8px_26px_-8px_rgba(167,139,250,0.65)] ring-1 ring-white/15">
        <BrandSymbol size={size} />
      </span>
      <span
        lang="en"
        translate="no"
        className={`font-extrabold leading-none text-fg ${wordmarkClassName ?? "text-[1.2rem] tracking-[0.09em]"}`}
      >
        POLYX
      </span>
    </span>
  );
}
