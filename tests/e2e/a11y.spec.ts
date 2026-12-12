import AxeBuilder from '@axe-core/playwright';
import { expect, test } from '@playwright/test';

const TAGS = ['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa'];

async function scan(page: import('@playwright/test').Page) {
  const results = await new AxeBuilder({ page }).withTags(TAGS).analyze();
  return results.violations.map((v) => `${v.id}: ${v.nodes.map((n) => n.target.join(' ')).slice(0, 3).join(' | ')}`);
}

test.describe('accessibility (axe, WCAG 2.2 AA tags)', () => {
  test('home page has no detectable violations', async ({ page }) => {
    await page.goto('/');
    expect(await scan(page)).toEqual([]);
  });

  test('with FAQ items, a different service tab and a different team member shown', async ({ page }) => {
    await page.goto('/');
    await page.locator('.accordion__trigger').nth(2).click();
    await page.getByRole('tab').nth(1).click();
    await page.locator('.carousel__dot').nth(1).click();
    expect(await scan(page)).toEqual([]);
  });

  test('contact form in its error state', async ({ page }) => {
    await page.goto('/');
    await page.locator('form.contact-form').getByRole('button', { name: /بررسی پیام|آماده‌سازی/ }).click();
    expect(await scan(page)).toEqual([]);
  });

  test('mobile menu open', async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 800 });
    await page.goto('/');
    await page.locator('.site-header__toggle').click();
    expect(await scan(page)).toEqual([]);
  });

  test('keyboard: skip link is first and reaches main', async ({ page }) => {
    await page.goto('/');
    await page.keyboard.press('Tab');
    const skip = page.locator('.skip-link');
    await expect(skip).toBeFocused();
    await page.keyboard.press('Enter');
    await expect(page).toHaveURL(/#main$/);
  });
});
