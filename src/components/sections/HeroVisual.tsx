import type { CSSProperties } from 'react';
import { hero } from '@/content';

/**
 * The POLYX mark shown as an engineering drawing. Facet geometry is copied verbatim from the official
 * symbol (grid unit u = 216, form box 204–852, two 45° cuts, bowl radius 216) and stays white;
 * the blue construction layer around it is purely illustrative.
 */
const FACETS = [
  'M465 204H636A216 216 0 0 1 764.6 246.4L636 375Z',
  'M204 204H375L591 420L204 807Z',
  'M681 420L809.6 291.4A216 216 0 0 1 809.6 548.6Z',
  'M636 465L465 636H636A216 216 0 0 0 764.6 593.6Z',
  'M420 681V852H249Z',
] as const;

const GRID = [204, 420, 636, 852] as const;

export function HeroVisual() {
  return (
    <div className="hero-visual">
      <svg
        className="hero-visual__svg"
        viewBox="-70 -70 1164 1190"
        role="img"
        aria-label={hero.visualLabel}
        focusable="false"
      >
        <rect className="hv-tile" x="0" y="0" width="1024" height="1024" rx="176" />

        <g className="hv-grid" aria-hidden="true">
          {GRID.map((p, i) => (
            <g key={p}>
              <line pathLength={1} x1={p} y1={-20} x2={p} y2={1044} style={{ '--i': i } as CSSProperties} />
              <line pathLength={1} x1={-20} y1={p} x2={1044} y2={p} style={{ '--i': i } as CSSProperties} />
            </g>
          ))}
        </g>

        <g className="hv-facets">
          {FACETS.map((d, i) => (
            <path key={d} d={d} className={`hv-facet hv-facet--${i + 1}`} />
          ))}
        </g>

        <g className="hv-guides" aria-hidden="true">
          <line pathLength={1} x1="204" y1="852" x2="852" y2="204" />
          <line pathLength={1} x1="420" y1="204" x2="852" y2="636" className="hv-guides__dash" />
          <circle cx="636" cy="420" r="216" className="hv-guides__dash" />
          <path d="M624 420h24M636 408v24" />
        </g>

        <g className="hv-axis" aria-hidden="true">
          <path d="M204 1068v-16M420 1068v-16M636 1068v-16M852 1068v-16M204 1060H852" />
          <text x="312" y="1112" textAnchor="middle">u</text>
          <text x="528" y="1112" textAnchor="middle">u</text>
          <text x="744" y="1112" textAnchor="middle">u</text>
        </g>
      </svg>
    </div>
  );
}
