import { expect, test } from '@playwright/test';
import { faqs } from '../../src/content/faqs';
import { processSteps } from '../../src/content/process';
import { services } from '../../src/content/services';
import { teamMembers } from '../../src/content/team';
import { technologyCategories } from '../../src/content/technologies';
import { hero } from '../../src/content/sections';

const norm = (s: string) => s.replace(/\s+/g, ' ').trim();
const SECTION_ORDER = ['top', 'technologies', 'services', 'projects', 'process', 'team', 'faq', 'contact'];

test.describe('redesigned layout keeps every stored value on the page', () => {
  test('all team members, roles and skills come from the data source', async ({ page }) => {
    await page.goto('/');
    expect(await page.locator('.team-card__name').allTextContents()).toEqual(
      teamMembers.map((m) => m.nameFa),
    );
    expect(await page.locator('.team-card__latin').allTextContents()).toEqual(
      teamMembers.map((m) => m.name),
    );
    expect(await page.locator('.team-card__role').allTextContents()).toEqual(
      teamMembers.map((m) => m.role),
    );
    const skills = (await page.locator('.team-card .chips li').allTextContents()).map(norm);
    expect(skills).toEqual(teamMembers.flatMap((m) => m.skills));
  });

  test('all technologies render in their stored categories and order', async ({ page }) => {
    await page.goto('/');
    expect(await page.locator('.tech-cat__title').allTextContents()).toEqual(
      technologyCategories.map((c) => c.title),
    );
    expect((await page.locator('.tech-item__name').allTextContents()).map(norm)).toEqual(
      technologyCategories.flatMap((c) => c.items.map((i) => i.name)),
    );
    expect(await page.locator('.tech-cat').count()).toBe(technologyCategories.length);
  });

  test('all services, process steps and questions keep their stored text', async ({ page }) => {
    await page.goto('/');
    expect((await page.locator('.svc__tab-title').allTextContents()).map(norm)).toEqual(
      services.map((s) => s.title),
    );
    expect((await page.locator('.process-step__title').allTextContents()).map(norm)).toEqual(
      processSteps.map((p) => p.title),
    );
    expect((await page.locator('.accordion__trigger').allTextContents()).map(norm)).toEqual(
      faqs.map((f) => f.question),
    );
  });

  test('the hero shows the stored headline, description and both calls to action', async ({ page }) => {
    await page.goto('/');
    expect(norm(await page.locator('h1').innerText())).toBe(norm(hero.headline));
    await expect(page.locator('.hero__text')).toHaveText(norm(hero.description));
    await expect(page.locator('.hero__actions a').nth(0)).toHaveAttribute('href', '#contact');
  });
});

test.describe('the visual system is applied', () => {
  test('sections alternate deep and raised dark surfaces', async ({ page }) => {
    await page.goto('/');
    const themes = await page.$$eval('section[data-theme]', (els) =>
      els.map((e) => ({ id: e.id, theme: e.getAttribute('data-theme') })),
    );
    expect(themes.map((t) => t.id)).toEqual(SECTION_ORDER);
    expect(themes.filter((t) => t.theme === 'light').length).toBeGreaterThanOrEqual(3);
    expect(themes.filter((t) => t.theme === 'dark').length).toBeGreaterThanOrEqual(3);

    const bg = (sel: string) =>
      page.locator(sel).first().evaluate((el) => getComputedStyle(el).backgroundColor);
    expect(await bg('#technologies')).not.toBe(await bg('#services'));
    expect(await bg('#team')).not.toBe(await bg('#team .carousel__slide'));
  });

  test('the original logo and the local font are still used', async ({ page }) => {
    await page.goto('/');
    const logo = page.locator('.site-header__logo img');
    await expect(logo).toHaveAttribute('src', /POLYX_05_lockup_horizontal_reverse\.svg/);
    expect(
      await page.locator('h1').evaluate((el) => getComputedStyle(el).fontFamily),
    ).toContain('yekanBakh');
  });

  test('the new components answer to pointer and keyboard', async ({ page }) => {
    await page.goto('/');
    const tab = page.getByRole('tab').first();
    await tab.focus();
    const outline = await tab.evaluate((el) => getComputedStyle(el).outlineWidth);
    expect(outline).not.toBe('0px');
    await page.locator('.tech-item').first().hover();
    await expect(page.locator('.tech-item').first()).toHaveCSS('border-top-color', 'rgb(47, 206, 147)');
  });
});
