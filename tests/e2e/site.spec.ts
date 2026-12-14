import { expect, test, type Page } from '@playwright/test';

const SECTION_IDS = ['top', 'technologies', 'services', 'projects', 'process', 'team', 'faq', 'contact'] as const;
const isMobile = (page: Page) => (page.viewportSize()?.width ?? 1440) < 1024;

test.describe('structure and metadata', () => {
  test('renders in Persian RTL with a single H1 and no console errors', async ({ page }) => {
    const errors: string[] = [];
    page.on('console', (m) => m.type() === 'error' && errors.push(m.text()));
    page.on('pageerror', (e) => errors.push(e.message));
    await page.goto('/');
    await expect(page.locator('html')).toHaveAttribute('lang', 'fa');
    await expect(page.locator('html')).toHaveAttribute('dir', 'rtl');
    await expect(page.locator('h1')).toHaveCount(1);
    await expect(page.locator('h1')).toContainText('محصولی');
    expect(errors).toEqual([]);
  });

  test('contains header, all eight sections (hero included) and footer, each labelled', async ({ page }) => {
    await page.goto('/');
    await expect(page.locator('header.site-header')).toBeVisible();
    await expect(page.locator('footer.site-footer')).toBeAttached();
    for (const id of SECTION_IDS) {
      const section = page.locator(`section#${id}`);
      await expect(section, id).toBeAttached();
      const labelledBy = await section.getAttribute('aria-labelledby');
      await expect(page.locator(`#${labelledBy}`), `${id} heading`).toBeAttached();
    }
  });

  test('every in-page and internal link resolves', async ({ page, request }) => {
    await page.goto('/');
    const hrefs = await page.$$eval('a[href]', (as) => as.map((a) => a.getAttribute('href') ?? ''));
    for (const href of hrefs.filter((h) => h.startsWith('#') && h.length > 1)) {
      expect(await page.locator(`[id="${href.slice(1)}"]`).count(), href).toBe(1);
    }
    for (const href of new Set(hrefs.filter((h) => h.startsWith('/')))) {
      expect((await request.get(href)).ok(), href).toBe(true);
    }
  });

  test('has Persian title, description, Open Graph and valid JSON-LD', async ({ page }) => {
    await page.goto('/');
    await expect(page).toHaveTitle(/POLYX/);
    await expect(page.locator('meta[name="description"]')).toHaveAttribute('content', /نرم‌افزار/);
    await expect(page.locator('meta[property="og:title"]')).toHaveCount(1);
    await expect(page.locator('meta[property="og:image"]')).toHaveCount(1);
    await expect(page.locator('meta[name="twitter:card"]')).toHaveAttribute('content', 'summary_large_image');
    const blocks = await page.$$eval('script[type="application/ld+json"]', (s) => s.map((x) => x.textContent ?? ''));
    const types = blocks.flatMap((b) => JSON.parse(b)).map((n: { '@type': string }) => n['@type']);
    expect(types).toEqual(expect.arrayContaining(['Organization', 'WebSite']));
  });

  test('serves robots.txt and sitemap.xml', async ({ request }) => {
    const robots = await request.get('/robots.txt');
    expect(robots.ok()).toBe(true);
    expect(await robots.text()).toContain('User-Agent: *');
    expect((await request.get('/sitemap.xml')).ok()).toBe(true);
  });
});

test.describe('navigation', () => {
  test('desktop: inline nav scrolls to sections and tracks the active one', async ({ page }) => {
    test.skip(isMobile(page), 'desktop-only');
    await page.goto('/');
    await expect(page.locator('.site-header__toggle')).toBeHidden();
    await page.getByRole('navigation', { name: 'ناوبری اصلی' }).getByRole('link', { name: 'خدمات' }).click();
    await expect(page.locator('.site-nav__link[aria-current="location"]')).toHaveText('خدمات');
    // In-page navigation is smooth, so poll until the scroll settles.
    await expect
      .poll(() => page.locator('#services').evaluate((el) => el.getBoundingClientRect().top))
      .toBeGreaterThanOrEqual(-2);
    await expect
      .poll(() => page.locator('#services').evaluate((el) => el.getBoundingClientRect().top))
      .toBeLessThan(120);
    await expect(page.locator('.site-header')).toHaveAttribute('data-scrolled', 'true');
  });

  test('mobile: menu opens, closes with Escape and navigates', async ({ page }) => {
    test.skip(!isMobile(page), 'mobile-only');
    await page.goto('/');
    const toggle = page.locator('.site-header__toggle');
    await expect(page.locator('.site-nav')).toBeHidden();
    await toggle.click();
    await expect(toggle).toHaveAttribute('aria-expanded', 'true');
    await expect(page.locator('.mobile-menu__link').first()).toBeVisible();
    await page.keyboard.press('Escape');
    await expect(toggle).toHaveAttribute('aria-expanded', 'false');
    await expect(toggle).toBeFocused();
    await toggle.click();
    await page.locator('.mobile-menu__link', { hasText: 'تیم' }).click();
    await expect(toggle).toHaveAttribute('aria-expanded', 'false');
    await expect.poll(() => page.locator('#team').evaluate((el) => Math.round(el.getBoundingClientRect().top))).toBeLessThan(140);
  });
});

test.describe('interactions', () => {
  test('FAQ expands and collapses with mouse and keyboard', async ({ page }) => {
    await page.goto('/');
    const triggers = page.locator('.accordion__trigger');
    await expect(triggers.nth(0)).toHaveAttribute('aria-expanded', 'true');
    await triggers.nth(1).click();
    await expect(triggers.nth(1)).toHaveAttribute('aria-expanded', 'true');
    await triggers.nth(0).click();
    await expect(triggers.nth(0)).toHaveAttribute('aria-expanded', 'false');
    await triggers.nth(0).focus();
    await page.keyboard.press('ArrowDown');
    await expect(triggers.nth(1)).toBeFocused();
    await page.keyboard.press('Enter');
    await expect(triggers.nth(1)).toHaveAttribute('aria-expanded', 'false');
  });

  test('services tabs switch panels by click and arrow keys', async ({ page }) => {
    await page.goto('/');
    const tabs = page.getByRole('tab');
    await expect(tabs.nth(0)).toHaveAttribute('aria-selected', 'true');
    await tabs.nth(1).click();
    await expect(page.getByRole('tabpanel')).toHaveCount(1);
    await page.keyboard.press('ArrowDown');
    await expect(tabs.nth(2)).toHaveAttribute('aria-selected', 'true');
  });

  test('team carousel: controls, RTL keys, pager and swipe; no auto-rotation', async ({ page }) => {
    await page.goto('/');
    const index = () => page.locator('.carousel__track').evaluate((el) => (el as HTMLElement).style.getPropertyValue('--index'));
    await page.locator('#team').scrollIntoViewIfNeeded();
    await page.getByRole('button', { name: 'عضو بعدی' }).click();
    await expect.poll(index).toBe('1');
    await page.getByRole('button', { name: 'عضو قبلی' }).click();
    await expect.poll(index).toBe('0');
    await page.getByRole('button', { name: 'عضو بعدی' }).focus();
    await page.keyboard.press('ArrowLeft'); // RTL: visually "next"
    await expect.poll(index).toBe('1');
    await page.keyboard.press('ArrowRight');
    await expect.poll(index).toBe('0');
    await page.locator('.carousel__dot').nth(2).click();
    await expect.poll(index).toBe('2');
    await expect(page.locator('.carousel__slide[inert]')).toHaveCount(2);
    await page.waitForTimeout(2000);
    expect(await index()).toBe('2');
    // swipe toward the right reveals the next slide in RTL
    await page.locator('.carousel__dot').nth(0).click();
    await page.locator('.carousel__viewport').evaluate((el) => {
      const r = el.getBoundingClientRect();
      const fire = (type: string, x: number) =>
        el.dispatchEvent(new PointerEvent(type, { bubbles: true, pointerType: 'touch', pointerId: 3, clientX: x, clientY: r.top + 100 }));
      fire('pointerdown', r.left + 100);
      fire('pointerup', r.left + 260);
    });
    await expect.poll(index).toBe('1');
  });
});

test.describe('contact form (no backend, no email configured)', () => {
  test('validates, never fakes success, and keeps the typed content', async ({ page }) => {
    await page.goto('/');
    const form = page.locator('form.contact-form');
    await form.scrollIntoViewIfNeeded();
    await form.getByRole('button', { name: /بررسی پیام|آماده‌سازی/ }).click();
    await expect(form.locator('.field__error')).toHaveCount(4);
    await expect(form.locator('[name="fullName"]')).toBeFocused();

    await form.locator('[name="fullName"]').fill('علی رضایی');
    await form.locator('[name="email"]').fill('ali@example.com');
    await form.locator('[name="projectType"]').selectOption('ai-ml');
    await form.locator('[name="description"]').fill('می‌خواهیم یک پلتفرم مدیریت سفارش با گزارش‌های هوشمند بسازیم.');
    await form.getByRole('button', { name: /بررسی پیام|آماده‌سازی/ }).click();

    const status = form.getByRole('status');
    await expect(status).toContainText('پیکربندی نشده');
    await expect(status).not.toContainText('موفق');
    await expect(form.locator('[name="fullName"]')).toHaveValue('علی رضایی');
    await expect(page.locator('.contact__email-missing')).toBeVisible();
    await expect(page.locator('a[href^="mailto:"]')).toHaveCount(0);
    await expect(page.locator('.social-list')).toHaveCount(0);
  });
});

test.describe('motion preferences', () => {
  test('all content is visible with prefers-reduced-motion', async ({ browser }) => {
    const ctx = await browser.newContext({ reducedMotion: 'reduce' });
    const page = await ctx.newPage();
    await page.goto('/');
    const hidden = await page.evaluate(() => [...document.querySelectorAll('[data-reveal]')].filter((e) => (e as HTMLElement).dataset.reveal !== 'visible').length);
    expect(hidden).toBe(0);
    await ctx.close();
  });
});
