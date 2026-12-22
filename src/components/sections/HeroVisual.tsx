import type { CSSProperties } from 'react';
import { hero, services, teamMembers, technologyCategories } from '@/content';
import { toFa } from '@/lib/format';
import { Icon, type IconName } from '@/components/ui/Icon';

/**
 * Dashboard-style engineering console: dark cards with circular emerald icon badges,
 * verified counts derived from the content data, a decorative chart and the stack layers.
 * No invented metrics: every number is a count of real data entries.
 */
const LAYERS = technologyCategories
  .map((category) => ({
    id: category.id,
    title: category.title,
    items: category.items.map((item) => item.name).slice(0, 3),
  }))
  .filter((layer) => layer.items.length > 0);

const TECH_COUNT = technologyCategories.reduce((sum, c) => sum + c.items.length, 0);

const STATS: Array<{ id: string; label: string; value: number; icon: IconName }> = [
  { id: 'layers', label: 'لایه‌های فناوری', value: technologyCategories.length, icon: 'layers' },
  { id: 'tech', label: 'فناوری تأییدشده', value: TECH_COUNT, icon: 'cpu' },
  { id: 'services', label: 'حوزه‌ی تخصصی', value: services.length, icon: 'sparkles' },
  { id: 'team', label: 'عضو تیم مهندسی', value: teamMembers.length, icon: 'route' },
];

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
          <span className="hero-window__path">polyx / workspace</span>
          <span className="hero-window__badge" dir="ltr">
            live
          </span>
        </div>

        <div className="hero-window__canvas">
          <div className="hero-visual__grid">
            {STATS.map((stat) => (
              <div className="hero-stat" key={stat.id}>
                <div className="hero-stat__head">
                  <span>{stat.label}</span>
                  <span className="hero-stat__icon" aria-hidden="true">
                    <Icon name={stat.icon} size={18} />
                  </span>
                </div>
                <p className="hero-stat__value">{toFa(stat.value)}</p>
              </div>
            ))}
          </div>

          <div className="hero-chart">
            <div className="hero-chart__head">
              <span>نمای شماتیک مسیر محصول</span>
              <span className="hero-chart__pill">polyx</span>
            </div>
            <svg
              viewBox="0 0 420 130"
              role="img"
              aria-label={hero.visualLabel}
              focusable="false"
            >
              <defs>
                <linearGradient id="hero-chart-fill" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="var(--c-accent)" stopOpacity="0.38" />
                  <stop offset="100%" stopColor="var(--c-accent)" stopOpacity="0" />
                </linearGradient>
              </defs>
              <line className="hero-chart__guide" x1="0" y1="34" x2="420" y2="34" />
              <line className="hero-chart__guide" x1="0" y1="72" x2="420" y2="72" />
              <line className="hero-chart__guide" x1="0" y1="110" x2="420" y2="110" />
              <path
                className="hero-chart__area"
                d="M0 112 L46 96 L94 102 L142 78 L190 86 L238 56 L286 64 L334 38 L382 44 L420 22 L420 130 L0 130 Z"
              />
              <path
                className="hero-chart__line"
                d="M0 112 L46 96 L94 102 L142 78 L190 86 L238 56 L286 64 L334 38 L382 44 L420 22"
              />
              <circle className="hero-chart__dot" cx="142" cy="78" r="4.5" />
              <circle className="hero-chart__dot" cx="238" cy="56" r="4.5" />
              <circle className="hero-chart__dot" cx="334" cy="38" r="4.5" />
              <circle className="hero-chart__dot" cx="420" cy="22" r="4.5" />
            </svg>
          </div>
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
