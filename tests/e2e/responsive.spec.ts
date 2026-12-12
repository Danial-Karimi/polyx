import { expect, test } from '@playwright/test';

const WIDTHS = [320, 360, 375, 390, 430, 768, 1024, 1280, 1440, 1920];

test.describe('responsive layout', () => {
  for (const width of WIDTHS) {
    test(`${width}px: no horizontal overflow, nothing clipped off-screen, targets >= 24px`, async ({ page }) => {
      await page.setViewportSize({ width, height: width < 768 ? 800 : 900 });
      await page.goto('/');
      await page.evaluate(() => document.fonts.ready);
      const m = await page.evaluate(() => ({ scroll: document.documentElement.scrollWidth, client: document.documentElement.clientWidth }));
      expect(m.scroll).toBeLessThanOrEqual(m.client);

      const small = await page.evaluate(() =>
        [...document.querySelectorAll<HTMLElement>('a[href], button, input, select, textarea, [role="tab"]')]
          .filter((el) => !el.closest('[hidden]') && !el.classList.contains('sr-only') && !el.classList.contains('skip-link'))
          .map((el) => ({ r: el.getBoundingClientRect(), t: (el.textContent ?? '').trim().slice(0, 20) }))
          .filter(({ r }) => r.width > 0 && r.height > 0 && (r.width < 24 || r.height < 24))
          .map(({ t }) => t),
      );
      expect(small).toEqual([]);
    });
  }

  test('desktop hides the hamburger; narrow screens hide the inline nav', async ({ page }) => {
    await page.setViewportSize({ width: 1280, height: 800 });
    await page.goto('/');
    await expect(page.locator('.site-header__toggle')).toBeHidden();
    await expect(page.locator('.site-nav')).toBeVisible();
    await page.setViewportSize({ width: 768, height: 800 });
    await expect(page.locator('.site-header__toggle')).toBeVisible();
    await expect(page.locator('.site-nav')).toBeHidden();
  });

  test('process is a horizontal timeline on desktop and a vertical one on mobile', async ({ page }) => {
    await page.setViewportSize({ width: 1440, height: 900 });
    await page.goto('/');
    const rows = (sel: string) => page.locator(sel).evaluateAll((els) => new Set(els.map((e) => Math.round(e.getBoundingClientRect().top))).size);
    expect(await rows('.process-step')).toBe(1);
    await page.setViewportSize({ width: 390, height: 800 });
    expect(await rows('.process-step')).toBe(5);
  });
});
