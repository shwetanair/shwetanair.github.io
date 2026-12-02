import { expect, test } from '@playwright/test';

test.beforeEach(async ({ page }) => {
  await page.goto('/');
});

test('projects section renders at least one card', async ({ page }) => {
  await expect(page.locator('#projects article').first()).toBeVisible();
});

test('cards stack in one column on mobile and sit in a grid on desktop', async ({
  page,
  isMobile,
}) => {
  const cards = page.locator('#projects article');
  test.skip((await cards.count()) < 2, 'needs at least two projects');
  const a = await cards.nth(0).boundingBox();
  const b = await cards.nth(1).boundingBox();
  if (!a || !b) throw new Error('card not found');
  if (isMobile) expect(b.y).toBeGreaterThan(a.y);
  else expect(Math.abs(b.y - a.y)).toBeLessThan(2);
});

test('project links are at least 44px tall', async ({ page }) => {
  const heights = await page
    .locator('#projects article a')
    .evaluateAll((els) => els.map((el) => el.getBoundingClientRect().height));
  for (const h of heights) expect(h).toBeGreaterThanOrEqual(44);
});
