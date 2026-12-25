import type { SVGProps } from "react";

type GlyphProps = SVGProps<SVGSVGElement>;

const base: GlyphProps = {
  viewBox: "0 0 32 32",
  width: 32,
  height: 32,
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.5,
  strokeLinecap: "square",
  strokeLinejoin: "miter",
  "aria-hidden": true,
  focusable: false,
};

/** Layered system blocks. */
export function SoftwareGlyph(props: GlyphProps) {
  return (
    <svg {...base} {...props}>
      <path d="M5 6h15l3 3v5H8l-3-3V6Z" />
      <path d="M9 14h15l3 3v5H12l-3-3v-5Z" />
      <path d="M5 22h15l3 3v1H8l-3-3v-1Z" />
    </svg>
  );
}

/** Connected nodes (data and intelligence). */
export function AiGlyph(props: GlyphProps) {
  return (
    <svg {...base} {...props}>
      <path d="M16 5l5 5-5 5-5-5 5-5Z" />
      <path d="M7 17l5 5-5 5-5-5 5-5Z" transform="translate(4 0)" />
      <path d="M25 17l5 5-5 5-5-5 5-5Z" transform="translate(-4 0)" />
      <path d="M16 15v4M16 19h-5M16 19h5" />
    </svg>
  );
}

/** Interface frame with a cut corner. */
export function ProductGlyph(props: GlyphProps) {
  return (
    <svg {...base} {...props}>
      <path d="M5 5h17l5 5v17H5V5Z" />
      <path d="M22 5v5h5" />
      <path d="M10 15h12M10 20h8" />
    </svg>
  );
}

/** Device over stacked infrastructure. */
export function InfrastructureGlyph(props: GlyphProps) {
  return (
    <svg {...base} {...props}>
      <rect x="5" y="6" width="14" height="20" />
      <path d="M19 10h8v16h-8" />
      <path d="M9 26h6" />
      <path d="M10 11h4" />
    </svg>
  );
}
