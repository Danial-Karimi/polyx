// WCAG 2.x contrast for the token pairs the two themes actually use.
// Pure math, no dependencies: node scripts/contrast.mjs
const hex = (h) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16) / 255);
const lin = (c) => (c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4);
const lum = (h) => { const [r, g, b] = hex(h).map(lin); return 0.2126 * r + 0.7152 * g + 0.0722 * b; };
const ratio = (a, b) => { const [x, y] = [lum(a), lum(b)].sort((p, q) => q - p); return (x + 0.05) / (y + 0.05); };

const dark = {
  bg: '#08090A', panel: '#121415',
  text: '#F3F6F5', text2: '#B2BCB8', text3: '#8D9893',
  onBtn: '#0A0C0B', btn: '#F2F4F3', btnHover: '#FFFFFF',
  accentLink: '#63E6B4', danger: '#FF9AA8', focus: '#63E6B4', accent: '#2FCE93',
};
const light = {
  bg: '#0B0D0E', panel: '#171B1C',
  text: '#F4F7F6', text2: '#B7C1BD', text3: '#8F9A95',
  onBtn: '#0A0C0B', btn: '#F4F6F5', btnHover: '#FFFFFF',
  accentLink: '#6EE8BA', danger: '#FF9AA8', focus: '#6EE8BA', accent: '#34D69A',
};
const themes = [['dark', dark], ['raised', light]];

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
