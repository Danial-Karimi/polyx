import { hero } from '@/content';
import { PageContainer } from '@/components/layout/PageContainer';
import { Button } from '@/components/ui/Button';
import { Eyebrow } from '@/components/ui/Eyebrow';
import { Icon } from '@/components/ui/Icon';
import { HeroVisual } from './HeroVisual';

export function Hero() {
  return (
    <section id="top" aria-labelledby="hero-title" className="hero">
      <PageContainer className="hero__inner">
        <div className="hero__copy">
          <Eyebrow>{hero.eyebrow}</Eyebrow>
          <h1 id="hero-title" className="hero__title">
            {hero.headline}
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
        </div>
        <HeroVisual />
      </PageContainer>
      <a className="hero__scroll" href={hero.scrollHint.href}>
        <span>{hero.scrollHint.label}</span>
        <Icon name="arrow-down" size={16} />
      </a>
    </section>
  );
}
