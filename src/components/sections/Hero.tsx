import type { CSSProperties } from 'react';
import { hero, navigation, technologyCategories } from '@/content';
import { PageContainer } from '@/components/layout/PageContainer';
import { Button } from '@/components/ui/Button';
import { Icon } from '@/components/ui/Icon';
import { HeroVisual } from './HeroVisual';

/** The headline is split at spaces only, so Persian letter joining is never broken. */
const HEADLINE_WORDS = hero.headline.split(/\s+/);

/** The words that carry the promise get the accent colour (visual emphasis only). */
const ACCENT_FROM = 4;
const ACCENT_TO = 7;

/** Real technology names, taken from the data source, shown as a small stack strip. */
const STACK = technologyCategories
  .flatMap((category) => category.items.map((item) => item.name))
  .slice(0, 6);

/** Nodes of the decorative network: edges describe a simple product pipeline. */
const NODES = [
  { x: 90, y: 60 },
  { x: 260, y: 30 },
  { x: 430, y: 90 },
  { x: 600, y: 40 },
  { x: 780, y: 100 },
  { x: 950, y: 50 },
  { x: 180, y: 190 },
  { x: 360, y: 170 },
  { x: 540, y: 200 },
  { x: 720, y: 180 },
  { x: 900, y: 210 },
] as const;

const EDGES = [
  [0, 1],
  [1, 2],
  [2, 3],
  [3, 4],
  [4, 5],
  [0, 6],
  [1, 6],
  [1, 7],
  [2, 7],
  [3, 7],
  [3, 8],
  [4, 8],
  [4, 9],
  [5, 9],
  [6, 7],
  [7, 8],
  [8, 9],
  [9, 10],
] as const;

export function Hero() {
  return (
    <section id="top" data-theme="dark" aria-labelledby="hero-title" className="hero">
      <div className="hero__glow" aria-hidden="true" />
      <div className="hero__glow hero__glow--start" aria-hidden="true" />
      <svg className="hero__mesh" viewBox="0 0 1040 260" aria-hidden="true" focusable="false">
        {EDGES.map(([a, b], i) => (
          <line
            key={`${a}-${b}`}
            className="hero__mesh-edge"
            x1={NODES[a].x}
            y1={NODES[a].y}
            x2={NODES[b].x}
            y2={NODES[b].y}
            style={{ '--i': i } as CSSProperties}
          />
        ))}
        {NODES.map((node, i) => (
          <g key={`${node.x}-${node.y}`} transform={`translate(${node.x} ${node.y})`}>
            <circle className="hero__mesh-pulse" r="10" style={{ '--i': i } as CSSProperties} />
            <circle className="hero__mesh-node" r="3.2" style={{ '--i': i } as CSSProperties} />
          </g>
        ))}
      </svg>

      <PageContainer className="hero__inner">
        <div className="hero__copy">
          <h1 id="hero-title" className="hero__title">
            {HEADLINE_WORDS.map((word, index) => (
              <span key={`${word}-${index}`}>
                <span className="hero__word">
                  <span
                    data-accent={index >= ACCENT_FROM && index <= ACCENT_TO ? 'true' : undefined}
                    style={{ '--i': index } as CSSProperties}
                  >
                    {word}
                  </span>
                </span>
                {index < HEADLINE_WORDS.length - 1 ? ' ' : null}
              </span>
            ))}
          </h1>
          <p className="hero__text">{hero.description}</p>
          <div className="hero__actions">
            <Button href={hero.primaryCta.href} size="lg" icon="arrow-end">
              {hero.primaryCta.label}
            </Button>
            <Button href={hero.secondaryCta.href} size="lg" variant="secondary">
              {hero.secondaryCta.label}
            </Button>
          </div>
          <ul className="hero__stack" aria-label="فناوری‌های هسته">
            {STACK.map((name) => (
              <li key={name} dir="ltr" lang="en">
                {name}
              </li>
            ))}
          </ul>
        </div>
        <div className="hero__aside">
          <HeroVisual />
          <p className="hero__caption">{hero.visualLabel}</p>
        </div>
      </PageContainer>

      <PageContainer>
        <div className="hero__foot">
          <nav aria-label="فهرست بخش‌ها">
            <ul className="hero__index">
              {navigation.map((item) => (
                <li key={item.id}>
                  <a href={item.href}>{item.label}</a>
                </li>
              ))}
            </ul>
          </nav>
          <a className="hero__scroll" href={hero.scrollHint.href}>
            <span>{hero.scrollHint.label}</span>
            <Icon name="arrow-down" size={16} />
          </a>
        </div>
      </PageContainer>
    </section>
  );
}
