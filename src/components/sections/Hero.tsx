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

export function Hero() {
  return (
    <section id="top" data-theme="dark" aria-labelledby="hero-title" className="hero">
      <div className="hero__glow" aria-hidden="true" />
      <PageContainer className="hero__inner">
        <div className="hero__copy">
          <p className="hero__badge">
            <span className="hero__badge-dot" aria-hidden="true" />
            {hero.eyebrow}
          </p>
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
