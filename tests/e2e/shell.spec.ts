import { test, expect } from '@playwright/test';

test.beforeEach(async ({ page }) => {
  await page.goto('/');
});

test('no horizontal scroll', async ({ page }) => {
  const overflow = await page.evaluate(
    () => document.documentElement.scrollWidth - window.innerWidth,
  );
  expect(overflow).toBeLessThanOrEqual(0);
});

test('mobile menu opens, closes on Escape and on link click', async ({ page, isMobile }) => {
  test.skip(!isMobile, 'mobile only');
  const toggle = page.getByRole('button', { name: /menu/i });
  const nav = page.locator('#site-nav');

  await expect(nav).toBeHidden();
  await toggle.click();
  await expect(toggle).toHaveAttribute('aria-expanded', 'true');
  await expect(nav).toBeVisible();

  await page.keyboard.press('Escape');
  await expect(nav).toBeHidden();

  await toggle.click();
  await nav.getByRole('link', { name: 'About' }).click();
  await expect(nav).toBeHidden();
});

test('desktop shows inline nav and no menu button', async ({ page, isMobile }) => {
  test.skip(isMobile, 'desktop only');
  await expect(page.locator('#site-nav')).toBeVisible();
  await expect(page.locator('#menu-toggle')).toBeHidden();
});

test('tap targets are at least 44px', async ({ page }) => {
  const targets = page.locator('#theme-toggle, #menu-toggle:visible, #site-nav a:visible');
  const boxes = await targets.evaluateAll((els) =>
    els.map((el) => {
      const r = el.getBoundingClientRect();
      return { w: r.width, h: r.height };
    }),
  );
  for (const b of boxes) expect(b.h).toBeGreaterThanOrEqual(44);
  const icons = await page
    .locator('#theme-toggle, #menu-toggle:visible')
    .evaluateAll((els) => els.map((el) => el.getBoundingClientRect().width));
  for (const w of icons) expect(w).toBeGreaterThanOrEqual(44);
});

test('theme is light by default; toggle switches and persists', async ({ page }) => {
  const html = page.locator('html');
  await expect(html).toHaveAttribute('data-theme', 'light');
  await page.locator('#theme-toggle').click();
  await expect(html).toHaveAttribute('data-theme', 'dark');
  await page.reload();
  await expect(html).toHaveAttribute('data-theme', 'dark');
});

test('skip link moves focus to main content', async ({ page }) => {
  await page.keyboard.press('Tab');
  await expect(page.getByRole('link', { name: 'Skip to content' })).toBeFocused();
  await page.keyboard.press('Enter');
  await expect(page.locator('#main')).toBeFocused();
});

test('header links return to the home page from a case study', async ({ page, isMobile }) => {
  await page.goto('/projects/claude-adoption/');
  if (isMobile) await page.getByRole('button', { name: /menu/i }).click();
  await page.locator('#site-nav').getByRole('link', { name: 'About' }).click();
  await expect(page).toHaveURL(/\/#about$/);
});
