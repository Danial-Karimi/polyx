// Local smoke harness: SSR + hydrate the real SitePage without Next.js, so it can be checked in a real browser.
// Usage: node scripts/harness/build.mjs   (needs esbuild + react resolvable; see TEST_REPORT.md)
import { readFileSync, writeFileSync, mkdirSync, cpSync } from 'node:fs';
import { createRequire } from 'node:module';
import path from 'node:path';
import { pathToFileURL } from 'node:url';

const requireEsm = createRequire(import.meta.url);
// ESM ignores NODE_PATH, so resolve esbuild through require (set ESBUILD_PATH if it is not installed locally).
const { build } = requireEsm(process.env.ESBUILD_PATH ?? 'esbuild');
const root = path.resolve(import.meta.dirname, '../..');
const out = path.join(root, '.harness-out');
mkdirSync(out, { recursive: true });
const nodePaths = (process.env.HARNESS_NODE_PATH ?? '').split(':').filter(Boolean);
const alias = { '@': path.join(root, 'src'), 'next/image': path.join(import.meta.dirname, 'shims/next-image.tsx') };
const common = { bundle: true, alias, nodePaths, jsx: 'automatic', loader: { '.svg': 'dataurl' }, logLevel: 'warning', define: { 'process.env.NEXT_PUBLIC_SITE_URL': JSON.stringify(process.env.NEXT_PUBLIC_SITE_URL ?? ''), 'process.env.NEXT_PUBLIC_CONTACT_EMAIL': JSON.stringify(process.env.NEXT_PUBLIC_CONTACT_EMAIL ?? '') } };

await build({ ...common, entryPoints: [path.join(import.meta.dirname, 'entry-ssr.tsx')], platform: 'node', format: 'cjs', outfile: path.join(out, 'ssr.cjs') });
await build({ ...common, entryPoints: [path.join(import.meta.dirname, 'entry-client.tsx')], platform: 'browser', format: 'iife', minify: false, outfile: path.join(out, 'client.js') });

const require = createRequire(import.meta.url);
const { render } = require(path.join(out, 'ssr.cjs'));
const html = render();

const css = ['tokens', 'base', 'layout', 'ui', 'sections'].map((n) => readFileSync(path.join(root, `src/styles/${n}.css`), 'utf8')).join('\n');
mkdirSync(path.join(out, 'brand'), { recursive: true });
cpSync(path.join(root, 'public/brand'), path.join(out, 'brand'), { recursive: true });
cpSync(path.join(root, 'src/app/fonts/YekanBakh-Regular.woff2'), path.join(out, 'YekanBakh-Regular.woff2'));

const page = `<!doctype html>
<html lang="fa" dir="rtl" style="--font-yekan:'Yekan Bakh'">
<head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>harness</title>
<style>@font-face{font-family:'Yekan Bakh';src:url(YekanBakh-Regular.woff2) format('woff2');font-weight:400;font-display:swap}</style>
<style>${css}</style></head>
<body><div id="root">${html}</div><script src="client.js"></script></body></html>`;
writeFileSync(path.join(out, 'index.html'), page);
console.log('harness built:', pathToFileURL(path.join(out, 'index.html')).href, `(${html.length} bytes of SSR HTML)`);
