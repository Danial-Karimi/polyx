import type { ServiceVisualKind } from '@/types/content';

/** Abstract compositions built from the POLYX vocabulary: modular grid, 45° cuts, a semicircle. */
export function ServiceVisual({ kind }: { kind: ServiceVisualKind }) {
  return (
    <svg className="svc-visual" viewBox="0 0 360 260" aria-hidden="true" focusable="false">
      <defs>
        <pattern id="svc-grid" width="36" height="36" patternUnits="userSpaceOnUse">
          <path d="M36 0H0V36" className="svc-v-hair" />
        </pattern>
      </defs>
      <rect width="360" height="260" fill="url(#svc-grid)" className="svc-v-bg" />
      {kind === 'systems' && (
        <g>
          <path className="svc-v-line" d="M108 72H180V108H252V144" />
          <path className="svc-v-line" d="M108 180H180V144" />
          <rect className="svc-v-solid" x="36" y="36" width="72" height="72" />
          <path className="svc-v-fill" d="M180 72h72v72h-72z" />
          <rect className="svc-v-outline" x="252" y="108" width="72" height="72" />
          <path className="svc-v-solid" d="M36 144h72v36l-36 36H36z" />
          <rect className="svc-v-outline" x="144" y="180" width="72" height="36" />
        </g>
      )}
      {kind === 'intelligence' && (
        <g>
          <path className="svc-v-outline" d="M72 216A108 108 0 0 1 288 216" />
          <path className="svc-v-outline" d="M108 216A72 72 0 0 1 252 216" />
          <path className="svc-v-outline" d="M144 216A36 36 0 0 1 216 216" />
          <path className="svc-v-line" d="M180 216L180 108M180 216L252 144M180 216L108 144" />
          <path className="svc-v-line" d="M180 108L252 36M180 108L108 36" />
          <circle className="svc-v-fill-dot" cx="180" cy="216" r="10" />
          <circle className="svc-v-solid-dot" cx="180" cy="108" r="8" />
          <circle className="svc-v-solid-dot" cx="252" cy="144" r="7" />
          <circle className="svc-v-solid-dot" cx="108" cy="144" r="7" />
          <circle className="svc-v-outline-dot" cx="252" cy="36" r="7" />
          <circle className="svc-v-outline-dot" cx="108" cy="36" r="7" />
        </g>
      )}
      {kind === 'mobile' && (
        <g>
          <rect className="svc-v-outline" x="36" y="54" width="216" height="144" />
          <path className="svc-v-line" d="M36 90H252M108 90V198" />
          <path className="svc-v-solid" d="M258 36h72v144l-18 18h-54z" />
          <path className="svc-v-bg-cut" d="M270 60h48M270 78h48M270 96h30" />
          <rect className="svc-v-fill" x="270" y="120" width="48" height="36" />
          <path className="svc-v-line" d="M252 126H270" />
        </g>
      )}
    </svg>
  );
}
