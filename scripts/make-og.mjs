// Generates static social and touch icons from the official POLYX SVG files.
// Run with: bun run og   (or: node scripts/make-og.mjs)
import { readFile, writeFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import sharp from "sharp";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const brandDir = path.join(root, "public", "brand");

const lockupSvg = await readFile(path.join(brandDir, "POLYX_04_lockup_horizontal.svg"), "utf8");
const symbolSvg = await readFile(path.join(brandDir, "POLYX_02_symbol_black.svg"), "utf8");

// Official lockup artwork (viewBox 0 0 2816 1024), used unmodified on a light panel.
const lockupInner = lockupSvg
  .replace(/^[\s\S]*?<svg[^>]*>/, "")
  .replace(/<\/svg>\s*$/, "");

const symbolInner = symbolSvg
  .replace(/^[\s\S]*?<svg[^>]*>/, "")
  .replace(/<\/svg>\s*$/, "");

const WIDTH = 1200;
const HEIGHT = 630;

const gridLines = [];
for (let x = 56; x < WIDTH; x += 56) {
  gridLines.push(`<line x1="${x}" y1="0" x2="${x}" y2="${HEIGHT}" stroke="#a78bfa" stroke-opacity="0.07" stroke-width="1"/>`);
}
for (let y = 56; y < HEIGHT; y += 56) {
  gridLines.push(`<line x1="0" y1="${y}" x2="${WIDTH}" y2="${y}" stroke="#a78bfa" stroke-opacity="0.07" stroke-width="1"/>`);
}

const ogSvg = `
<svg xmlns="http://www.w3.org/2000/svg" width="${WIDTH}" height="${HEIGHT}" viewBox="0 0 ${WIDTH} ${HEIGHT}">
  <rect width="${WIDTH}" height="${HEIGHT}" fill="#070510"/>
  ${gridLines.join("\n  ")}
  <path d="M32 32 H1136 L1168 64 V566 L1136 598 H64 L32 566 Z" fill="none" stroke="#2a2344" stroke-width="1.5"/>
  <line x1="32" y1="116" x2="1168" y2="116" stroke="#2a2344" stroke-width="1"/>
  <line x1="32" y1="514" x2="1168" y2="514" stroke="#2a2344" stroke-width="1"/>
  <rect x="64" y="148" width="10" height="10" transform="rotate(45 69 153)" fill="#a78bfa"/>
  <rect x="1126" y="472" width="10" height="10" transform="rotate(45 1131 477)" fill="#a78bfa"/>
  <path d="M72 172 H1104 L1128 196 V458 H96 L72 434 Z" fill="#f3efff"/>
  <g transform="translate(325 215) scale(0.1953)">
    ${lockupInner}
  </g>
</svg>`;

await sharp(Buffer.from(ogSvg)).png().toFile(path.join(root, "public", "og.png"));

const appleSvg = `
<svg xmlns="http://www.w3.org/2000/svg" width="180" height="180" viewBox="0 0 180 180">
  <rect width="180" height="180" fill="#070510"/>
  <g transform="translate(22 22) scale(0.1328)">
    ${symbolInner}
  </g>
</svg>`;

await sharp(Buffer.from(appleSvg)).png().toFile(path.join(root, "app", "apple-icon.png"));

await writeFile(path.join(root, "app", "icon.svg"), symbolSvg, "utf8");

console.log("Generated public/og.png, app/apple-icon.png, app/icon.svg");
