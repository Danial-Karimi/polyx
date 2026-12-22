// WCAG 2.x contrast for the token pairs the two themes actually use.
// Pure math, no dependencies: node scripts/contrast.mjs
const hex = (h) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16) / 255);
const lin = (c) => (c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4);
const lum = (h) => { const [r, g, b] = hex(h).map(lin); return 0.2126 * r + 0.7152 * g + 0.0722 * b; };
const ratio = (a, b) => { const [x, y] = [lum(a), lum(b)].sort((p, q) => q - p); return (x + 0.05) / (y + 0.05); };

const dark = {
  bg: '#050B16', panel: '#0B1729',
  text: '#EEF4FF', text2: '#A9BBD6', text3: '#7D92B3',
  onBtn: '#FFFFFF', btn: '#1A5FE0', btnHover: '#1F6EF0',
  accentLink: '#7CB8FF', danger: '#FF8FA3', focus: '#7CB8FF', accent: '#2F80FF',
};
const light = {
  bg: '#07101F', panel: '#0D1C33',
  text: '#F0F6FF', text2: '#ADC0DC', text3: '#8095B6',
  onBtn: '#FFFFFF', btn: '#1A5FE0', btnHover: '#1F6EF0',
  accentLink: '#8CC3FF', danger: '#FF9AAC', focus: '#8CC3FF', accent: '#3B8DFF',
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
