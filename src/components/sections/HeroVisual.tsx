import { services } from '@/content';
import { Icon } from '@/components/ui/Icon';

/**
 * One calm glass card with the AI orb. Every line of copy comes from the
 * services data: no invented metrics.
 */
const AI_SERVICE = services.find((s) => s.id === 'intelligence');

export function HeroVisual() {
  return (
    <div className="hero-visual">
      <div className="hv-stage">
        <div className="hv-orb-card">
          <p className="hv-orb-card__eyebrow">
            <Icon name="sparkles" size={14} />
            <span>هوش مصنوعی</span>
          </p>
          <p className="hv-orb-card__title">هوش مصنوعی، لایه‌ای از محصول شما</p>
          <div className="hv-orb" aria-hidden="true">
            <svg viewBox="0 0 320 264" focusable="false">
              <defs>
                <radialGradient id="hv-orb-glow" cx="50%" cy="50%" r="50%">
                  <stop offset="0%" stopColor="#9bd4ff" stopOpacity="0.55" />
                  <stop offset="45%" stopColor="#3b8dff" stopOpacity="0.26" />
                  <stop offset="100%" stopColor="#0a1e44" stopOpacity="0" />
                </radialGradient>
                <radialGradient id="hv-orb-body" cx="38%" cy="28%" r="80%">
                  <stop offset="0%" stopColor="#f2faff" />
                  <stop offset="22%" stopColor="#9ad2ff" />
                  <stop offset="52%" stopColor="#3b8dff" />
                  <stop offset="80%" stopColor="#1746a8" />
                  <stop offset="100%" stopColor="#081c3e" />
                </radialGradient>
                <linearGradient id="hv-orb-floor" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#3b8dff" stopOpacity="0.5" />
                  <stop offset="100%" stopColor="#3b8dff" stopOpacity="0" />
                </linearGradient>
              </defs>
              <circle cx="160" cy="132" r="150" fill="url(#hv-orb-glow)" />
              <ellipse cx="160" cy="244" rx="118" ry="18" fill="url(#hv-orb-floor)" />
              <g className="hv-orb__ring hv-orb__ring--outer">
                <circle cx="160" cy="132" r="118" fill="none" stroke="rgba(130,185,255,0.34)" strokeDasharray="2 9" />
                <circle cx="160" cy="14" r="4" fill="#dff1ff" />
              </g>
              <g className="hv-orb__ring hv-orb__ring--mid">
                <circle
                  cx="160"
                  cy="132"
                  r="98"
                  fill="none"
                  stroke="rgba(155,210,255,0.5)"
                  strokeDasharray="24 12 5 12"
                />
                <circle cx="61" cy="132" r="3" fill="#bfe2ff" />
              </g>
              <circle cx="160" cy="132" r="76" fill="url(#hv-orb-body)" />
              <g fill="none" stroke="rgba(225,245,255,0.34)" strokeWidth="1">
                <ellipse cx="160" cy="132" rx="76" ry="24" />
                <ellipse cx="160" cy="132" rx="76" ry="50" />
                <ellipse cx="160" cy="132" rx="32" ry="76" />
                <ellipse cx="160" cy="132" rx="58" ry="76" />
              </g>
              <circle cx="160" cy="132" r="76" fill="none" stroke="rgba(205,235,255,0.6)" />
              <ellipse cx="130" cy="96" rx="24" ry="14" fill="rgba(255,255,255,0.34)" transform="rotate(-28 130 96)" />
            </svg>
          </div>
          {AI_SERVICE ? <p className="hv-orb-card__foot">{AI_SERVICE.title}</p> : null}
        </div>
      </div>
    </div>
  );
}
