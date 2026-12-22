import type { CSSProperties } from 'react';
import { processSteps, services, teamMembers, technologyCategories } from '@/content';
import { toFa } from '@/lib/format';
import { Icon } from '@/components/ui/Icon';

/**
 * DataCore-style floating glass composition. Every number and name comes from
 * the real content data: no invented metrics.
 */
const TECH_COUNT = technologyCategories.reduce((sum, c) => sum + c.items.length, 0);
const PIPELINE = processSteps.slice(0, 4);
const TEAM = teamMembers.slice(0, 3);

const BARS = technologyCategories
  .map((category) => ({ id: category.id, count: category.items.length }))
  .filter((b) => b.count > 0);
const MAX_BAR = Math.max(1, ...BARS.map((b) => b.count));

export function HeroVisual() {
  return (
    <div className="hero-visual">
      <div className="hv-stage">
        <div className="hv-card hv-card--pipeline">
          <div className="hv-card__bar" aria-hidden="true">
            <i />
            <i />
            <i />
          </div>
          <p className="hv-card__title">مسیر ساخت محصول</p>
          <ol className="hv-pipe">
            {PIPELINE.map((step, i) => (
              <li key={step.id} className="hv-pipe__step" style={{ '--i': i } as CSSProperties}>
                <span className="hv-pipe__dot" aria-hidden="true" />
                <span className="hv-pipe__label">{step.title}</span>
                {i < PIPELINE.length - 1 ? <span className="hv-pipe__line" aria-hidden="true" /> : null}
              </li>
            ))}
          </ol>
          <span className="hv-pipe__chip">محصول‌محور</span>
        </div>

        <div className="hv-card hv-card--stack">
          <p className="hv-card__eyebrow">فناوری‌ها</p>
          <p className="hv-card__value">{toFa(TECH_COUNT)}</p>
          <p className="hv-card__sub">فناوری تأییدشده</p>
          <div className="hv-bars" aria-hidden="true">
            {BARS.map((bar, i) => (
              <span
                key={bar.id}
                className="hv-bars__bar"
                style={{ '--w': `${Math.round((bar.count / MAX_BAR) * 100)}%`, '--i': i } as CSSProperties}
              />
            ))}
          </div>
        </div>

        <div className="hv-card hv-card--orb">
          <p className="hv-card__title hv-card__title--orb">هوش مصنوعی، لایه‌ای از محصول شما</p>
          <div className="hv-orb" aria-hidden="true">
            <svg viewBox="0 0 320 260" focusable="false">
              <defs>
                <radialGradient id="hv-orb-glow" cx="50%" cy="78%" r="62%">
                  <stop offset="0%" stopColor="#9bd4ff" stopOpacity="0.95" />
                  <stop offset="38%" stopColor="#3b8dff" stopOpacity="0.8" />
                  <stop offset="100%" stopColor="#0a1e44" stopOpacity="0" />
                </radialGradient>
                <radialGradient id="hv-orb-body" cx="42%" cy="30%" r="75%">
                  <stop offset="0%" stopColor="#e8f6ff" />
                  <stop offset="30%" stopColor="#67b6ff" />
                  <stop offset="68%" stopColor="#1f5fd6" />
                  <stop offset="100%" stopColor="#071a35" />
                </radialGradient>
                <linearGradient id="hv-orb-floor" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#3b8dff" stopOpacity="0.55" />
                  <stop offset="100%" stopColor="#3b8dff" stopOpacity="0" />
                </linearGradient>
              </defs>
              <ellipse cx="160" cy="244" rx="150" ry="30" fill="url(#hv-orb-glow)" />
              <g className="hv-orb__ring hv-orb__ring--outer">
                <circle cx="160" cy="178" r="122" fill="none" stroke="rgba(120,180,255,0.4)" strokeDasharray="2 9" />
              </g>
              <g className="hv-orb__ring hv-orb__ring--inner">
                <circle cx="160" cy="178" r="96" fill="none" stroke="rgba(140,200,255,0.55)" strokeDasharray="18 10 4 10" />
              </g>
              <circle cx="160" cy="152" r="78" fill="url(#hv-orb-body)" />
              <g className="hv-orb__lines" fill="none" stroke="rgba(220,244,255,0.5)" strokeWidth="1">
                <ellipse cx="160" cy="152" rx="78" ry="26" />
                <ellipse cx="160" cy="152" rx="78" ry="52" />
                <ellipse cx="160" cy="152" rx="34" ry="78" />
                <ellipse cx="160" cy="152" rx="62" ry="78" />
                <path d="M82 152h156" />
              </g>
              <ellipse cx="160" cy="230" rx="90" ry="16" fill="url(#hv-orb-floor)" />
            </svg>
            <span className="hv-orb__stream hv-orb__stream--a">1010 0101 1100 0110</span>
            <span className="hv-orb__stream hv-orb__stream--b">0011 1001 0110 1101</span>
          </div>
          <p className="hv-orb__foot">
            <Icon name="sparkles" size={14} />
            <span>{toFa(services.length)} حوزه‌ی تخصصی، یک تیم</span>
          </p>
        </div>

        <div className="hv-card hv-card--score">
          <div className="hv-ring" aria-hidden="true">
            <svg viewBox="0 0 96 96" focusable="false">
              <circle cx="48" cy="48" r="40" className="hv-ring__track" />
              <circle cx="48" cy="48" r="40" className="hv-ring__value" />
            </svg>
            <span className="hv-ring__num">{toFa(teamMembers.length)}</span>
          </div>
          <p className="hv-card__sub">عضو تیم مهندسی</p>
        </div>

        <div className="hv-card hv-card--chart">
          <div className="hv-chart__head">
            <span>رشد محصول</span>
            <span className="hv-chart__pill" dir="ltr">
              +{toFa(TECH_COUNT)}
            </span>
          </div>
          <svg viewBox="0 0 180 84" aria-hidden="true" focusable="false">
            <defs>
              <linearGradient id="hv-mini-fill" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#3b8dff" stopOpacity="0.5" />
                <stop offset="100%" stopColor="#3b8dff" stopOpacity="0" />
              </linearGradient>
            </defs>
            <path
              className="hv-chart__area"
              d="M0 66 L28 58 L54 62 L82 44 L110 50 L138 28 L162 34 L180 14 L180 84 L0 84 Z"
              fill="url(#hv-mini-fill)"
            />
            <path
              className="hv-chart__line"
              d="M0 66 L28 58 L54 62 L82 44 L110 50 L138 28 L162 34 L180 14"
              fill="none"
              stroke="#6fb6ff"
              strokeWidth="2.4"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <circle cx="138" cy="28" r="4" fill="#eaf5ff" stroke="#3b8dff" strokeWidth="2" />
          </svg>
        </div>

        <div className="hv-card hv-card--shield">
          <p className="hv-card__title">کیفیت و امنیت</p>
          <div className="hv-shield" aria-hidden="true">
            <svg viewBox="0 0 120 110" focusable="false">
              <defs>
                <linearGradient id="hv-shield-fill" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#4c8fe6" stopOpacity="0.55" />
                  <stop offset="100%" stopColor="#0b1c36" stopOpacity="0.2" />
                </linearGradient>
              </defs>
              <path
                d="M60 8l40 14v32c0 26-16 42-40 50-24-8-40-24-40-50V22z"
                fill="url(#hv-shield-fill)"
                stroke="rgba(130,185,255,0.55)"
                strokeWidth="1.5"
              />
              <path
                d="M42 56l12 12 24-26"
                fill="none"
                stroke="#7cc4ff"
                strokeWidth="4"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </div>
        </div>

        <div className="hv-card hv-card--team">
          <p className="hv-card__title">تیم مهندسی</p>
          <ul className="hv-team">
            {TEAM.map((member) => (
              <li key={member.id}>
                <span className="hv-team__avatar" aria-hidden="true">
                  {member.monogram}
                </span>
                <span className="hv-team__text">
                  <b>{member.nameFa}</b>
                  <small>{member.role ?? 'مهندس محصول'}</small>
                </span>
              </li>
            ))}
          </ul>
        </div>

        <span className="hv-tile hv-tile--a" aria-hidden="true">
          <Icon name="layers" size={26} />
        </span>
        <span className="hv-tile hv-tile--b" aria-hidden="true">
          <Icon name="cpu" size={26} />
        </span>
        <span className="hv-tile hv-tile--c" aria-hidden="true">
          <Icon name="route" size={24} />
        </span>
      </div>
    </div>
  );
}
