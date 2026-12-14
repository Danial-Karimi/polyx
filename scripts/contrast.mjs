// WCAG 2.x contrast for the token pairs the two themes actually use.
// Pure math, no dependencies: node scripts/contrast.mjs
const hex = (h) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16) / 255);
const lin = (c) => (c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4);
const lum = (h) => { const [r, g, b] = hex(h).map(lin); return 0.2126 * r + 0.7152 * g + 0.0722 * b; };
const ratio = (a, b) => { const [x, y] = [lum(a), lum(b)].sort((p, q) => q - p); return (x + 0.05) / (y + 0.05); };

const dark = {
  bg: '#080D18', panel: '#0F1A2C',
  text: '#F2F6FD', text2: '#B8C5DB', text3: '#93A2BB',
  onBtn: '#FFFFFF', btn: '#2A5CE0', btnHover: '#2450C8',
  accentLink: '#A9C5FF', danger: '#FFB4C1', focus: '#A9C5FF', accent: '#356DF3',
};
const light = {
  bg: '#F4F7FC', panel: '#FFFFFF',
  text: '#0A1220', text2: '#46536A', text3: '#5D6B82',
  onBtn: '#FFFFFF', btn: '#1E4FD0', btnHover: '#1640AC',
  accentLink: '#1E4FD0', danger: '#B3263C', focus: '#1E4FD0', accent: '#2457D6',
};

// [foreground, background, minimum, usage]
const pairs = [
  ['text', 'bg', 4.5, 'body text'],
  ['text', 'panel', 4.5, 'text on panels'],
  ['text2', 'bg', 4.5, 'secondary text'],
  ['text2', 'panel', 4.5, 'secondary text on panels'],
  ['text3', 'bg', 4.5, 'notes / footer / indices'],
  ['text3', 'panel', 4.5, 'notes on panels'],
  ['onBtn', 'btn', 4.5, 'primary button label'],
  ['onBtn', 'btnHover', 4.5, 'primary button hover'],
  ['accentLink', 'bg', 4.5, 'links / eyebrow'],
  ['accentLink', 'panel', 4.5, 'links on panels'],
  ['danger', 'panel', 4.5, 'field errors'],
  ['focus', 'bg', 3, 'focus ring (non-text 3:1)'],
  ['accent', 'bg', 3, 'accent rules and nodes (non-text)'],
];

const themes = [['dark', dark], ['light', light]];
let fail = 0;
for (const [name, t] of themes) {
  console.log(`\n${name} theme`);
  for (const [f, b, min, use] of pairs) {
    const r = ratio(t[f], t[b]);
    const ok = r >= min;
    if (!ok) fail++;
    console.log(`${ok ? 'PASS' : 'FAIL'}  ${r.toFixed(2).padStart(5)}:1 (min ${min})  ${f} on ${b}  [${use}]`);
  }
}
const total = pairs.length * themes.length;
console.log(`\n${total - fail}/${total} pairs meet their WCAG 2.2 AA threshold`);
process.exit(fail ? 1 : 0);
