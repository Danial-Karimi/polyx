import type { SVGProps } from 'react';

export type IconName =
  | 'arrow-end'
  | 'arrow-start'
  | 'arrow-down'
  | 'menu'
  | 'close'
  | 'plus'
  | 'check'
  | 'mail'
  | 'copy'
  | 'external'
  | 'linkedin'
  | 'github'
  | 'globe'
  | 'x'
  | 'instagram'
  | 'telegram'
  | 'nextjs'
  | 'react'
  | 'layers'
  | 'cpu'
  | 'sparkles'
  | 'route';

interface IconProps extends Omit<SVGProps<SVGSVGElement>, 'name'> {
  name: IconName;
  size?: number;
}

const stroke = {
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: 1.75,
  strokeLinecap: 'round',
  strokeLinejoin: 'round',
} as const;

function glyph(name: IconName) {
  switch (name) {
    // Directional icons are drawn pointing to the physical right; CSS mirrors them in RTL.
    case 'arrow-end':
    case 'arrow-start':
      return <path d="M5 12h14M13 6l6 6-6 6" {...stroke} />;
    case 'arrow-down':
      return <path d="M12 5v14M6 13l6 6 6-6" {...stroke} />;
    case 'menu':
      return <path d="M4 7h16M4 12h16M4 17h16" {...stroke} />;
    case 'close':
      return <path d="M6 6l12 12M18 6L6 18" {...stroke} />;
    case 'plus':
      return <path d="M12 5v14M5 12h14" {...stroke} />;
    case 'check':
      return <path d="M5 12.5l4.5 4.5L19 7.5" {...stroke} />;
    case 'mail':
      return (
        <>
          <rect x="3" y="5" width="18" height="14" rx="2" {...stroke} />
          <path d="M3.5 7l8.5 6 8.5-6" {...stroke} />
        </>
      );
    case 'copy':
      return (
        <>
          <rect x="9" y="9" width="11" height="11" rx="2" {...stroke} />
          <path d="M5 15V6a2 2 0 0 1 2-2h9" {...stroke} />
        </>
      );
    case 'external':
      return <path d="M14 5h5v5M19 5l-8 8M18 14v4a1 1 0 0 1-1 1H6a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h4" {...stroke} />;
    case 'globe':
      return (
        <>
          <circle cx="12" cy="12" r="9" {...stroke} />
          <path d="M3 12h18M12 3c2.5 2.6 3.7 5.6 3.7 9s-1.2 6.4-3.7 9c-2.5-2.6-3.7-5.6-3.7-9S9.5 5.6 12 3z" {...stroke} />
        </>
      );
    case 'linkedin':
      return (
        <path
          fill="currentColor"
          d="M4.98 3.5a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5zM3 9.75h4v11.5H3zM9.5 9.75h3.83v1.57h.05c.53-1 1.84-2.07 3.78-2.07 4.04 0 4.79 2.66 4.79 6.12v5.88h-4v-5.2c0-1.24-.02-2.84-1.73-2.84-1.73 0-2 1.35-2 2.75v5.29h-4z"
        />
      );
    case 'github':
      return (
        <path
          fill="currentColor"
          transform="scale(1.5)"
          d="M8 0c4.42 0 8 3.58 8 8a8.013 8.013 0 0 1-5.45 7.59c-.4.08-.55-.17-.55-.38 0-.27.01-1.13.01-2.2 0-.75-.25-1.23-.54-1.48 1.78-.2 3.65-.88 3.65-3.95 0-.88-.31-1.59-.82-2.15.08-.2.36-1.02-.08-2.12 0 0-.67-.22-2.2.82-.64-.18-1.32-.27-2-.27-.68 0-1.36.09-2 .27-1.53-1.03-2.2-.82-2.2-.82-.44 1.1-.16 1.92-.08 2.12-.51.56-.82 1.28-.82 2.15 0 3.06 1.86 3.75 3.64 3.95-.23.2-.44.55-.51 1.07-.46.21-1.61.55-2.33-.66-.15-.24-.6-.83-1.23-.82-.67.01-.27.38.01.53.34.19.73.9.82 1.13.16.45.68 1.31 2.69.94 0 .67.01 1.3.01 1.49 0 .21-.15.45-.55.38A7.995 7.995 0 0 1 0 8c0-4.42 3.58-8 8-8Z"
        />
      );
    case 'x':
      return <path fill="currentColor" d="M18.9 2H22l-7.2 8.2L23 22h-6.6l-5.2-6.8L5.2 22H2l7.7-8.8L1.6 2h6.8l4.7 6.2L18.9 2zm-1.2 18h1.7L6.4 3.9H4.6z" />;
    case 'instagram':
      return (
        <>
          <rect x="3.5" y="3.5" width="17" height="17" rx="5" {...stroke} />
          <circle cx="12" cy="12" r="4" {...stroke} />
          <circle cx="17" cy="7" r="1" fill="currentColor" />
        </>
      );
    case 'telegram':
      return <path {...stroke} d="M21 4L3 11l6 2.2L11 20l3.2-4.2L19 19.5 21 4zM9 13.2l9-6.2" />;
    case 'nextjs':
      return (
        <>
          <circle cx="12" cy="12" r="9.25" {...stroke} />
          <path d="M9 8v8M9 8l7.5 9.5M15.25 8v4" {...stroke} />
        </>
      );
    case 'react':
      return (
        <>
          <circle cx="12" cy="12" r="1.6" fill="currentColor" />
          <ellipse cx="12" cy="12" rx="9.5" ry="3.9" {...stroke} />
          <ellipse cx="12" cy="12" rx="9.5" ry="3.9" transform="rotate(60 12 12)" {...stroke} />
          <ellipse cx="12" cy="12" rx="9.5" ry="3.9" transform="rotate(120 12 12)" {...stroke} />
        </>
      );
    case 'layers':
      return <path d="M12 3l9 5-9 5-9-5 9-5zM3 12l9 5 9-5M3 16l9 5 9-5" {...stroke} />;
    case 'cpu':
      return (
        <>
          <rect x="6" y="6" width="12" height="12" rx="2.5" {...stroke} />
          <rect x="9.5" y="9.5" width="5" height="5" rx="1" {...stroke} />
          <path d="M9 2.5V6M15 2.5V6M9 18v3.5M15 18v3.5M2.5 9H6M2.5 15H6M18 9h3.5M18 15h3.5" {...stroke} />
        </>
      );
    case 'sparkles':
      return <path d="M12 3l1.9 5.1L19 10l-5.1 1.9L12 17l-1.9-5.1L5 10l5.1-1.9L12 3zM19 15l.8 2.2L22 18l-2.2.8L19 21l-.8-2.2L16 18l2.2-.8L19 15z" {...stroke} />;
    case 'route':
      return (
        <>
          <circle cx="6" cy="18" r="2.5" {...stroke} />
          <circle cx="18" cy="6" r="2.5" {...stroke} />
          <path d="M8.5 18H14a3.5 3.5 0 0 0 0-7h-4a3.5 3.5 0 0 1 0-5h5.5" {...stroke} />
        </>
      );
  }
}

export function Icon({ name, size = 20, className, ...rest }: IconProps) {
  const directional =
    name === 'arrow-end' ? 'icon icon--end' : name === 'arrow-start' ? 'icon icon--start' : 'icon';
  return (
    <svg
      viewBox="0 0 24 24"
      width={size}
      height={size}
      aria-hidden="true"
      focusable="false"
      className={[directional, className].filter(Boolean).join(' ')}
      {...rest}
    >
      {glyph(name)}
    </svg>
  );
}
