import type { CSSProperties } from 'react';
import { hero, technologyCategories } from '@/content';

/**
 * The POLYX mark shown as an engineering drawing inside an editor-style window.
 * Facet geometry is copied verbatim from the official symbol (grid unit u = 216, form box 204–852,
 * two 45° cuts, bowl radius 216) and stays white; the blue construction layer around it is illustrative.
 * The layer rows below the drawing only repeat technologies that already exist in the data source.
 */
const FACETS = [
  'M465 204H636A216 216 0 0 1 764.6 246.4L636 375Z',
  'M204 204H375L591 420L204 807Z',
  'M681 420L809.6 291.4A216 216 0 0 1 809.6 548.6Z',
  'M636 465L465 636H636A216 216 0 0 0 764.6 593.6Z',
  'M420 681V852H249Z',
] as const;

const GRID = [204, 420, 636, 852] as const;

const LAYERS = technologyCategories
  .map((category) => ({
    id: category.id,
    title: category.title,
    items: category.items.map((item) => item.name).slice(0, 3),
  }))
  .filter((layer) => layer.items.length > 0);

export function HeroVisual() {
  return (
    <div className="hero-visual">
      <div className="hero-window">
        <div className="hero-window__bar" aria-hidden="true">
          <span className="hero-window__dots">
            <i />
            <i />
            <i />
          </span>
          <span className="hero-window__path">polyx / symbol.svg</span>
          <span className="hero-window__badge" dir="ltr">
            svg
          </span>
        </div>

        <div className="hero-window__canvas">
          <svg
            className="hero-visual__svg"
            viewBox="-70 -70 1164 1190"
            role="img"
            aria-label={hero.visualLabel}
            focusable="false"
          >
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
          </svg>
        </div>

        <ul className="hero-window__layers" aria-label="لایه‌های فناوری">
          {LAYERS.map((layer, i) => (
            <li key={layer.id} className="hero-layer" style={{ '--i': i } as CSSProperties}>
              <span className="hero-layer__label">{layer.title}</span>
              <span className="hero-layer__items" dir="ltr" lang="en">
                {layer.items.join(' · ')}
              </span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
