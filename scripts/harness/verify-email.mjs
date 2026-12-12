// Contact form with a configured destination. Build first:
//   NEXT_PUBLIC_CONTACT_EMAIL=hello@polyx.example node scripts/harness/build.mjs
import { createRequire } from 'node:module';
import http from 'node:http';
import path from 'node:path';
import { readFileSync } from 'node:fs';
const { chromium } = createRequire(import.meta.url)(process.env.PLAYWRIGHT_PATH ?? 'playwright');
const out = path.resolve(import.meta.dirname, '../../.harness-out');
const types = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript', '.svg': 'image/svg+xml', '.woff2': 'font/woff2' };
const server = http.createServer((req, res) => {
  const p = (req.url ?? '/').split('?')[0];
  if (p === '/favicon.ico') { res.writeHead(204); return res.end(); }
  try { res.writeHead(200, { 'content-type': types[path.extname(p)] ?? 'text/html; charset=utf-8' }); res.end(readFileSync(path.join(out, p === '/' ? 'index.html' : p))); } catch { res.writeHead(404); res.end(); }
});
await new Promise((r) => server.listen(0, '127.0.0.1', r));
const browser = await chromium.launch();
const page = await (await browser.newContext({ viewport: { width: 1280, height: 900 } })).newPage();
const errors = []; page.on('console', (m) => m.type() === 'error' && errors.push(m.text())); page.on('pageerror', (e) => errors.push(e.message));
const navs = []; page.on('framenavigated', (f) => navs.push(f.url()));
await page.goto(`http://127.0.0.1:${server.address().port}/`); await page.waitForFunction(() => window.__hydrated);
let fails = 0; const rec = (n, ok, d = '') => { if (!ok) fails++; console.log(`${ok ? 'PASS' : 'FAIL'}  [email-variant] ${n}${d ? ' :: ' + d : ''}`); };
const form = page.locator('form.contact-form');
rec('email area shows a mailto link, no "not configured" text', (await page.locator('.contact__intro a[href="mailto:hello@polyx.example"]').count()) === 1 && (await page.locator('.contact__email-missing').count()) === 0);
rec('footer shows the same address', (await page.locator('.site-footer a[href="mailto:hello@polyx.example"]').count()) === 1);
rec('submit button offers a draft, not a save', (await form.getByRole('button', { name: 'آماده‌سازی پیش‌نویس ایمیل' }).count()) === 1);
await form.locator('[name=fullName]').fill('علی رضایی'); await form.locator('[name=email]').fill('ali@example.com');
await form.locator('[name=projectType]').selectOption('web-systems'); await form.locator('[name=description]').fill('یک سامانه‌ی یکپارچه برای مدیریت سفارش‌ها می‌خواهیم.');
await form.getByRole('button', { name: 'آماده‌سازی پیش‌نویس ایمیل' }).click(); await page.waitForTimeout(500);
const st = await form.locator('.contact-form__status').textContent();
rec('status says the draft opened and that nothing is sent yet', st.includes('پیش‌نویس') && st.includes('فرستاده نشده'), st);
rec('no success claim', !/موفق/.test(st));
rec('form content retained', (await form.locator('[name=description]').inputValue()).includes('سامانه'));
rec('page stayed on the site (no silent navigation away)', page.url().startsWith('http://127.0.0.1'));
rec('no console errors', errors.length === 0, errors.join(' | '));
await browser.close(); server.close(); process.exit(fails ? 1 : 0);
