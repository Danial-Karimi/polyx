// Browser verification against the local harness build (.harness-out). Writes results to .harness-out/results.json.
// Usage: PLAYWRIGHT_PATH=/path/to/playwright node scripts/harness/verify.mjs [emailVariant]
import { createRequire } from 'node:module';
import { mkdirSync, writeFileSync } from 'node:fs';
import path from 'node:path';
import http from 'node:http';
import { readFileSync } from 'node:fs';

const req = createRequire(import.meta.url);
const { chromium } = req(process.env.PLAYWRIGHT_PATH ?? 'playwright');
const root = path.resolve(import.meta.dirname, '../..');
const out = path.join(root, '.harness-out');
const shots = path.join(out, 'shots');
mkdirSync(shots, { recursive: true });
const types = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript', '.svg': 'image/svg+xml', '.woff2': 'font/woff2' };
const server = http.createServer((req, res) => {
  const p = decodeURIComponent((req.url ?? '/').split('?')[0]);
  if (p === '/favicon.ico') { res.writeHead(204); return res.end(); }
  try {
    const file = path.join(out, p === '/' ? 'index.html' : p);
    if (!file.startsWith(out)) throw new Error('outside');
    res.writeHead(200, { 'content-type': types[path.extname(file)] ?? 'application/octet-stream' });
    res.end(readFileSync(file));
  } catch { res.writeHead(404); res.end('not found'); }
});
await new Promise((r) => server.listen(0, '127.0.0.1', r));
const url = `http://127.0.0.1:${server.address().port}/`;

const results = [];
const record = (group, name, pass, detail = '') => {
  results.push({ group, name, pass: Boolean(pass), detail });
  console.log(`${pass ? 'PASS' : 'FAIL'}  [${group}] ${name}${detail ? ' :: ' + detail : ''}`);
};

const browser = await chromium.launch();

async function open(width, height = 900, opts = {}) {
  const ctx = await browser.newContext({ viewport: { width, height }, hasTouch: false, ...opts });
  const page = await ctx.newPage();
  const errors = [];
  page.on('console', (m) => { if (['error', 'warning'].includes(m.type())) errors.push(`${m.type()}: ${m.text()}`); });
  page.on('pageerror', (e) => errors.push(`pageerror: ${e.message}`));
  await page.goto(url);
  await page.waitForFunction(() => window.__hydrated === true);
  await page.evaluate(() => document.fonts.ready);
  await page.waitForTimeout(1900); // let the hero entrance finish
  return { ctx, page, errors };
}

// ---------- 1. Viewports: overflow, console, screenshots ----------
const widths = [320, 360, 375, 390, 430, 768, 1024, 1280, 1440, 1920];
for (const w of widths) {
  const { ctx, page, errors } = await open(w, w < 768 ? 800 : 900);
  const m = await page.evaluate(() => {
    const vw = document.documentElement.clientWidth;
    const offenders = [];
    for (const el of document.querySelectorAll('body *')) {
      const r = el.getBoundingClientRect();
      if (r.width === 0 || r.height === 0) continue;
      const cs = getComputedStyle(el);
      if (cs.position === 'fixed') continue;
      if (r.right > vw + 1 || r.left < -1) {
        // ignore content clipped by an overflow:hidden/clip ancestor
        let p = el.parentElement, clipped = false;
        while (p && p !== document.body) {
          const o = getComputedStyle(p).overflowX;
          if (o === 'hidden' || o === 'clip' || o === 'auto' || o === 'scroll') { clipped = true; break; }
          p = p.parentElement;
        }
        if (!clipped) offenders.push(`${el.tagName.toLowerCase()}.${String(el.className?.baseVal ?? el.className).slice(0, 40)} L${Math.round(r.left)} R${Math.round(r.right)}`);
      }
    }
    return { vw, sw: document.documentElement.scrollWidth, offenders: offenders.slice(0, 6) };
  });
  record('responsive', `${w}px: no horizontal overflow`, m.sw <= m.vw && m.offenders.length === 0, `scrollWidth=${m.sw} clientWidth=${m.vw} offenders=${JSON.stringify(m.offenders)}`);
  record('console', `${w}px: no console errors/warnings`, errors.length === 0, errors.slice(0, 3).join(' | '));
  const touch = await page.evaluate(() => {
    const small = [];
    for (const el of document.querySelectorAll('a[href], button, input, select, textarea, [role=tab]')) {
      const r = el.getBoundingClientRect();
      if (r.width === 0 || r.height === 0) continue;
      if (el.closest('[hidden]')) continue;
      if (el.classList.contains('sr-only') || el.classList.contains('skip-link')) continue;
      if (r.width < 24 || r.height < 24) small.push(`${el.tagName.toLowerCase()} ${Math.round(r.width)}x${Math.round(r.height)} "${(el.textContent || el.getAttribute('aria-label') || '').trim().slice(0, 24)}"`);
    }
    return small.slice(0, 5);
  });
  record('a11y', `${w}px: targets >= 24px (WCAG 2.2 AA 2.5.8)`, touch.length === 0, touch.join('; '));
  await page.screenshot({ path: path.join(shots, `full-${w}.png`), fullPage: true });
  await page.evaluate(() => window.scrollTo(0, 0));
  await page.screenshot({ path: path.join(shots, `fold-${w}.png`) });
  await ctx.close();
}

// ---------- 2. Structure and semantics ----------
{
  const { ctx, page } = await open(1440);
  const s = await page.evaluate(() => {
    const ids = ['top', 'technologies', 'services', 'projects', 'process', 'team', 'faq', 'contact'];
    const secs = ids.map((id) => { const el = document.getElementById(id); return { id, tag: el?.tagName, label: el?.getAttribute('aria-labelledby'), labelOk: !!(el && document.getElementById(el.getAttribute('aria-labelledby') || '')) }; });
    const heads = [...document.querySelectorAll('h1,h2,h3,h4')].map((h) => +h.tagName[1]);
    let skips = 0; for (let i = 1; i < heads.length; i++) if (heads[i] - heads[i - 1] > 1) skips++;
    const broken = [...document.querySelectorAll('a[href^="#"]')].map((a) => a.getAttribute('href')).filter((h) => h.length > 1 && !document.getElementById(h.slice(1)));
    return {
      secs, h1: document.querySelectorAll('h1').length, headingSkips: skips,
      lang: document.documentElement.lang, dir: document.documentElement.dir,
      header: !!document.querySelector('header.site-header'), footer: !!document.querySelector('footer.site-footer'), main: document.querySelectorAll('main').length,
      broken, navs: [...document.querySelectorAll('nav')].map((n) => n.getAttribute('aria-label')),
      imgsNoAlt: [...document.querySelectorAll('img')].filter((i) => !i.hasAttribute('alt')).length,
      bodyFont: getComputedStyle(document.body).fontFamily.slice(0, 50),
      fontLoaded: document.fonts.check('16px "Yekan Bakh"'),
      synth: getComputedStyle(document.body).fontSynthesis,
    };
  });
  record('structure', 'nine required parts present (header, 8 sections incl. hero, footer)', s.secs.every((x) => x.tag === 'SECTION') && s.header && s.footer, JSON.stringify(s.secs.map((x) => x.id)));
  record('structure', 'every section is labelled by an existing heading', s.secs.every((x) => x.labelOk));
  record('structure', 'exactly one H1', s.h1 === 1, `h1=${s.h1}`);
  record('structure', 'no skipped heading levels', s.headingSkips === 0, `skips=${s.headingSkips}`);
  record('structure', 'html lang=fa dir=rtl', s.lang === 'fa' && s.dir === 'rtl', `${s.lang}/${s.dir}`);
  record('structure', 'single <main>, labelled nav landmarks', s.main === 1 && s.navs.every(Boolean), JSON.stringify(s.navs));
  record('structure', 'no broken in-page anchors', s.broken.length === 0, s.broken.join(','));
  record('structure', 'all images have alt', s.imgsNoAlt === 0);
  record('header', 'desktop: hamburger hidden, inline nav visible', !(await page.locator('.site-header__toggle').isVisible()) && (await page.locator('.site-nav').isVisible()));
  record('typography', 'Yekan Bakh loaded, font-synthesis none', s.fontLoaded && s.synth.includes('none') || s.synth === 'none', `${s.bodyFont} synth=${s.synth}`);
  await ctx.close();
}

// ---------- 3. Interactions (desktop) ----------
{
  const { ctx, page, errors } = await open(1440);

  // Skip link: first tab stop, hidden until focused, targets main
  await page.keyboard.press('Tab');
  const skip = await page.locator('.skip-link').evaluate((el) => ({ focused: el === document.activeElement, w: el.getBoundingClientRect().width }));
  record('a11y', 'skip link is the first tab stop and becomes visible on focus', skip.focused && skip.w > 50, JSON.stringify(skip));
  await page.keyboard.press('Enter');
  record('a11y', 'skip link moves to #main', page.url().endsWith('#main'));
  await page.evaluate(() => window.scrollTo(0, 0));
  // FAQ
  const trig = page.locator('.accordion__trigger');
  record('faq', 'first item open by default', (await trig.nth(0).getAttribute('aria-expanded')) === 'true');
  await trig.nth(1).click();
  record('faq', 'click expands second item', (await trig.nth(1).getAttribute('aria-expanded')) === 'true');
  await trig.nth(0).click();
  record('faq', 'click collapses first item', (await trig.nth(0).getAttribute('aria-expanded')) === 'false');
  await page.waitForTimeout(450);
  const closedVisible = await page.locator('#' + (await trig.nth(0).getAttribute('aria-controls'))).evaluate((el) => el.getBoundingClientRect().height);
  record('faq', 'collapsed panel has zero height', closedVisible === 0, `h=${closedVisible}`);
  await trig.nth(0).focus();
  await page.keyboard.press('ArrowDown');
  record('faq', 'ArrowDown moves focus to next trigger', await trig.nth(1).evaluate((el) => el === document.activeElement));
  await page.keyboard.press('End');
  record('faq', 'End moves focus to last trigger', await trig.last().evaluate((el) => el === document.activeElement));
  await page.keyboard.press('Space');
  record('faq', 'Space toggles via keyboard', (await trig.last().getAttribute('aria-expanded')) === 'true');
  const roles = await page.evaluate(() => [...document.querySelectorAll('.accordion__panel')].every((p) => p.getAttribute('role') === 'region' && p.getAttribute('aria-labelledby')));
  record('faq', 'panels are labelled regions', roles);

  // Services tabs
  const tabs = page.locator('[role=tab]');
  record('services', 'first tab selected, one panel visible', (await tabs.nth(0).getAttribute('aria-selected')) === 'true' && (await page.locator('[role=tabpanel]:visible').count()) === 1);
  await tabs.nth(1).click();
  record('services', 'click switches panel', (await tabs.nth(1).getAttribute('aria-selected')) === 'true' && (await page.locator('[role=tabpanel]:visible').count()) === 1);
  await page.keyboard.press('ArrowDown');
  record('services', 'ArrowDown selects next tab and moves focus', (await tabs.nth(2).getAttribute('aria-selected')) === 'true' && (await tabs.nth(2).evaluate((el) => el === document.activeElement)));
  await page.keyboard.press('Home');
  record('services', 'Home selects first tab', (await tabs.nth(0).getAttribute('aria-selected')) === 'true');

  // Carousel
  const live = page.locator('.carousel [aria-live]');
  const trackIdx = () => page.locator('.carousel__track').evaluate((el) => el.style.getPropertyValue('--index'));
  const slideState = () => page.locator('.carousel__slide').evaluateAll((els) => els.map((e) => `${e.getAttribute('aria-hidden')}/${e.inert}`));
  record('carousel', 'starts on member 1, others inert + aria-hidden', (await trackIdx()) === '0' && (await slideState()).join() === 'false/false,true/true,true/true', (await slideState()).join());
  await page.getByRole('button', { name: 'عضو بعدی' }).click();
  await page.waitForTimeout(700);
  record('carousel', 'next button advances', (await trackIdx()) === '1' && (await live.textContent()).includes('محمد صادق تولایی'), await live.textContent());
  await page.getByRole('button', { name: 'عضو قبلی' }).click();
  record('carousel', 'previous button goes back', (await trackIdx()) === '0');
  await page.getByRole('button', { name: 'عضو قبلی' }).click();
  record('carousel', 'previous from first wraps to last', (await trackIdx()) === '2');
  await page.getByRole('button', { name: 'عضو بعدی' }).click();
  await page.getByRole('button', { name: 'عضو بعدی' }).focus();
  await page.keyboard.press('ArrowLeft');
  record('carousel', 'RTL: ArrowLeft advances to next', (await trackIdx()) === '1', await trackIdx());
  await page.keyboard.press('ArrowRight');
  record('carousel', 'RTL: ArrowRight goes to previous', (await trackIdx()) === '0', await trackIdx());
  await page.locator('.carousel__dot').nth(2).click();
  record('carousel', 'pager jumps to member 3 and marks aria-current', (await trackIdx()) === '2' && (await page.locator('.carousel__dot').nth(2).getAttribute('aria-current')) === 'true');
  await page.locator('.carousel__dot').nth(0).click();
  const box = await page.locator('.carousel__viewport').boundingBox();
  await page.mouse.move(box.x + box.width / 2, box.y + 100);
  await page.mouse.down(); await page.mouse.move(box.x + box.width / 2 + 160, box.y + 104, { steps: 6 }); await page.mouse.up();
  record('carousel', 'RTL swipe/drag toward the right advances (pointer events)', (await trackIdx()) === '1', await trackIdx());
  await page.mouse.move(box.x + box.width / 2, box.y + 100);
  await page.mouse.down(); await page.mouse.move(box.x + box.width / 2 - 160, box.y + 104, { steps: 6 }); await page.mouse.up();
  record('carousel', 'RTL swipe toward the left goes back', (await trackIdx()) === '0', await trackIdx());
  await page.mouse.move(box.x + 300, box.y + 100);
  await page.mouse.down(); await page.mouse.move(box.x + 310, box.y + 180, { steps: 6 }); await page.mouse.up();
  record('carousel', 'mostly vertical drag does not change slide', (await trackIdx()) === '0');
  record('carousel', 'no automatic rotation (index stable for 2s)', await (async () => { const a = await trackIdx(); await page.waitForTimeout(2000); return a === (await trackIdx()); })());
  record('carousel', 'placeholder role/bio rendered, no invented data', await page.locator('.carousel__slide:not([inert]) [data-placeholder=true]').count() >= 2);

  // Active navigation
  await page.evaluate(() => document.getElementById('services').scrollIntoView({ behavior: 'instant' }));
  await page.waitForTimeout(600);
  const cur = await page.locator('.site-nav__link[aria-current=location]').allTextContents();
  record('nav', 'active link follows scroll (services)', cur.join() === 'خدمات', cur.join());
  const ind = await page.locator('.nav-indicator').evaluate((el) => ({ vis: el.dataset.visible, w: el.getBoundingClientRect().width }));
  record('nav', 'indicator visible under active link', ind.vis === 'true' && ind.w > 20, JSON.stringify(ind));
  await page.locator('.site-nav__link', { hasText: 'پرسش‌ها' }).click();
  await page.waitForTimeout(1800);
  record('nav', 'clicking nav link scrolls to section under sticky header', await page.evaluate(() => { const r = document.getElementById('faq').getBoundingClientRect(); return r.top >= -2 && r.top < 120; }));
  const sticky = await page.locator('.site-header').evaluate((el) => ({ pos: getComputedStyle(el).position, scrolled: el.dataset.scrolled, top: el.getBoundingClientRect().top }));
  record('nav', 'header stays fixed and gains scrolled state', sticky.pos === 'fixed' && sticky.scrolled === 'true' && sticky.top === 0, JSON.stringify(sticky));

  // Contact form (no destination configured)
  await page.evaluate(() => document.getElementById('contact').scrollIntoView({ behavior: 'instant' }));
  const form = page.locator('form.contact-form');
  await form.getByRole('button', { name: /بررسی پیام|آماده‌سازی/ }).click();
  const errs = await form.locator('.field__error').allTextContents();
  record('contact', 'empty submit shows 4 field errors', errs.length === 4, errs.join(' | '));
  record('contact', 'focus moves to first invalid field', await form.locator('[name=fullName]').evaluate((el) => el === document.activeElement));
  record('contact', 'invalid fields expose aria-invalid + describedby', await form.evaluate((f) => [...f.querySelectorAll('[aria-invalid=true]')].length === 4 && [...f.querySelectorAll('[aria-invalid=true]')].every((i) => document.getElementById(i.getAttribute('aria-describedby')))));
  await form.locator('[name=fullName]').fill('علی رضایی');
  await form.locator('[name=email]').fill('not-an-email');
  await form.locator('[name=description]').fill('کوتاه');
  await form.locator('[name=projectType]').selectOption('ai-ml');
  const live2 = await form.locator('.field__error').allTextContents();
  record('contact', 'errors update live after first attempt (bad email, short text)', live2.length === 2 && live2[0].includes('ایمیل') && live2[1].includes('۲۰') === false, live2.join(' | '));
  await form.locator('[name=email]').fill('ali@example.com');
  await form.locator('[name=description]').fill('می‌خواهیم یک پلتفرم مدیریت سفارش با گزارش‌های هوشمند بسازیم.');
  await form.getByRole('button', { name: /بررسی پیام|آماده‌سازی/ }).click();
  const st = await form.locator('.contact-form__status').textContent();
  record('contact', 'valid + no email configured: says destination missing, nothing sent', st.includes('پیکربندی نشده') && st.includes('ارسال نشد'), st);
  record('contact', 'no false success wording', !/با موفقیت|ارسال شد(?!ه)/.test(st) && !/موفق/.test(st), st);
  record('contact', 'form content retained after submit', (await form.locator('[name=fullName]').inputValue()) === 'علی رضایی' && (await form.locator('[name=description]').inputValue()).length > 20);
  record('contact', 'copy-message button offered', await form.getByRole('button', { name: 'کپی متن پیام' }).isVisible());
  record('contact', 'email area states not configured, no mailto link', (await page.locator('.contact__email-missing').count()) === 1 && (await page.locator('a[href^="mailto:"]').count()) === 0);
  record('contact', 'social links hidden when unset', (await page.locator('.social-list').count()) === 0);
  record('console', 'no console errors during desktop interactions', errors.length === 0, errors.slice(0, 3).join(' | '));
  await ctx.close();
}

// ---------- 4. Mobile menu + touch carousel ----------
{
  const { ctx, page, errors } = await open(390, 844, { hasTouch: true, isMobile: true });
  const toggle = page.locator('.site-header__toggle');
  record('mobile-menu', 'desktop nav hidden, toggle visible', !(await page.locator('.site-nav').isVisible()) && (await toggle.isVisible()));
  record('mobile-menu', 'closed state: aria-expanded=false, menu hidden', (await toggle.getAttribute('aria-expanded')) === 'false' && !(await page.locator('#mobile-menu').isVisible()));
  await toggle.click();
  record('mobile-menu', 'opens: aria-expanded=true, links visible, main inert', (await toggle.getAttribute('aria-expanded')) === 'true' && (await page.locator('.mobile-menu__link').first().isVisible()) && (await page.evaluate(() => document.getElementById('main').inert)));
  await page.screenshot({ path: path.join(shots, 'mobile-menu-open.png') });
  await page.keyboard.press('Escape');
  record('mobile-menu', 'Escape closes and returns focus to the toggle', (await toggle.getAttribute('aria-expanded')) === 'false' && (await toggle.evaluate((el) => el === document.activeElement)) && !(await page.evaluate(() => document.getElementById('main').inert)));
  await toggle.click();
  await page.locator('.mobile-menu__link', { hasText: 'تیم' }).click();
  await page.waitForTimeout(2200);
  record('mobile-menu', 'link click closes menu and scrolls to #team', (await toggle.getAttribute('aria-expanded')) === 'false' && (await page.evaluate(() => { const r = document.getElementById('team').getBoundingClientRect(); return r.top > -5 && r.top < 140; })));
  record('mobile-menu', 'body scroll unlocked after close', (await page.evaluate(() => document.body.style.overflow)) !== 'hidden');
  // touch swipe on carousel via synthetic pointer events (touch pointer type)
  await page.evaluate(() => document.querySelector('.carousel').scrollIntoView({ block: 'center', behavior: 'instant' }));
  const idx = () => page.locator('.carousel__track').evaluate((el) => el.style.getPropertyValue('--index'));
  await page.locator('.carousel__viewport').evaluate((el) => {
    const r = el.getBoundingClientRect(); const y = r.top + 120;
    const ev = (type, x) => el.dispatchEvent(new PointerEvent(type, { bubbles: true, pointerType: 'touch', pointerId: 7, clientX: x, clientY: y }));
    ev('pointerdown', r.left + 100); ev('pointerup', r.left + 260);
  });
  await page.evaluate(async () => { for (let y = 0; y < document.body.scrollHeight; y += 300) { window.scrollTo(0, y); await new Promise((r) => setTimeout(r, 60)); } });
  await page.evaluate(() => document.getElementById('process').scrollIntoView({ behavior: 'instant' }));
  await page.evaluate(async () => { const s = document.querySelectorAll('.process-step'); s[s.length - 1].scrollIntoView({ block: 'center', behavior: 'instant' }); });
  await page.waitForTimeout(1500);
  const rev = await page.evaluate(() => [...document.querySelectorAll('.process-step')].map((e) => `${e.dataset.reveal}/${getComputedStyle(e).opacity}`));
  record('process', 'mobile: all five steps reveal once scrolled into view', rev.length === 5 && rev.every((r) => r === 'visible/1'), rev.join(' '));
  await page.evaluate(() => document.querySelector('.carousel').scrollIntoView({ block: 'center', behavior: 'instant' }));
  record('carousel', 'touch swipe (pointerType=touch) advances in RTL', (await idx()) === '1', await idx());
  record('console', 'no console errors on mobile flow', errors.length === 0, errors.slice(0, 3).join(' | '));
  await ctx.close();
}

// ---------- 5. Reduced motion: everything visible, no hidden reveals ----------
{
  const { ctx, page } = await open(1440, 900, { reducedMotion: 'reduce' });
  const hidden = await page.evaluate(() => [...document.querySelectorAll('[data-reveal]')].filter((e) => e.dataset.reveal !== 'visible' || getComputedStyle(e).opacity !== '1').length);
  record('motion', 'prefers-reduced-motion: all reveal content visible', hidden === 0, `hidden=${hidden}`);
  const facets = await page.evaluate(() => [...document.querySelectorAll('.hv-facet')].every((e) => getComputedStyle(e).opacity === '1'));
  record('motion', 'prefers-reduced-motion: hero mark fully drawn', facets);
  await ctx.close();
}
// ---------- 6. No-JS content availability ----------
{
  const ctx = await browser.newContext({ viewport: { width: 1280, height: 900 }, javaScriptEnabled: false });
  const page = await ctx.newPage();
  await page.goto(url);
  const t = await page.evaluate(() => ({ h1: document.querySelector('h1')?.textContent?.length, faq: document.querySelectorAll('.accordion__item').length, proc: [...document.querySelectorAll('.process-step')].every((e) => getComputedStyle(e).opacity === '1'), team: document.querySelectorAll('.carousel__slide').length }));
  record('no-js', 'server HTML contains hero, FAQ, process, team without JS', t.h1 > 10 && t.faq === 7 && t.proc && t.team === 3, JSON.stringify(t));
  await ctx.close();
}

await browser.close();
server.close();
const failed = results.filter((r) => !r.pass);
writeFileSync(path.join(out, 'results.json'), JSON.stringify(results, null, 2));
console.log(`\n${results.length - failed.length}/${results.length} checks passed; ${failed.length} failed`);
process.exit(failed.length ? 1 : 0);
