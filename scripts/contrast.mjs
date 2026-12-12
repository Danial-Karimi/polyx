// WCAG 2.x contrast for the token pairs the design actually uses. Pure math, no dependencies: node scripts/contrast.mjs
const hex = (h) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16) / 255);
const lin = (c) => (c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4);
const lum = (h) => { const [r, g, b] = hex(h).map(lin); return 0.2126 * r + 0.7152 * g + 0.0722 * b; };
const ratio = (a, b) => { const [x, y] = [lum(a), lum(b)].sort((p, q) => q - p); return (x + 0.05) / (y + 0.05); };

const t = { bg1: '#080D18', bg2: '#0D1422', surface: '#121D30', surface2: '#192740', text: '#F3F6FC', text2: '#A7B5CC', text3: '#8091AD', ink: '#060B16', accent: '#5488FF', accentHover: '#6E9CFF', accent2: '#76B7FF', danger: '#FF9BAD', focus: '#A9CCFF' };
// [foreground, background, minimum, usage]
const pairs = [
  ['text', 'bg1', 4.5, 'body text'], ['text', 'bg2', 4.5, 'body on raised sections'], ['text', 'surface', 4.5, 'text on panels'],
  ['text2', 'bg1', 4.5, 'secondary text'], ['text2', 'bg2', 4.5, 'secondary on raised'], ['text2', 'surface', 4.5, 'secondary on panels'],
  ['text3', 'bg1', 4.5, 'notes / footer'], ['text3', 'bg2', 4.5, 'notes on raised'], ['text3', 'surface', 4.5, 'notes on panels'],
  ['ink', 'accent', 4.5, 'primary button label'], ['ink', 'accentHover', 4.5, 'primary button hover'],
  ['accent2', 'bg1', 4.5, 'eyebrow / links'], ['accent2', 'bg2', 4.5, 'links on raised'], ['accent2', 'surface', 4.5, 'links/role on panels'],
  ['danger', 'surface', 4.5, 'field errors on panel'], ['danger', 'bg1', 4.5, 'error text'],
  ['focus', 'bg1', 3, 'focus ring (non-text 3:1)'], ['focus', 'surface', 3, 'focus ring on panels'], ['accent', 'bg1', 3, 'accent UI lines / indicator'],
];
let fail = 0;
for (const [f, b, min, use] of pairs) {
  const r = ratio(t[f], t[b]);
  const ok = r >= min; if (!ok) fail++;
  console.log(`${ok ? 'PASS' : 'FAIL'}  ${r.toFixed(2).padStart(5)}:1 (min ${min})  ${f} on ${b}  [${use}]`);
}
console.log(`\n${pairs.length - fail}/${pairs.length} pairs meet their WCAG 2.2 AA threshold`);
process.exit(fail ? 1 : 0);
