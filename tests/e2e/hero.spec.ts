import { expect, test } from '@playwright/test';

test.use({ viewport: { width: 375, height: 667 } });

test('hero headline and primary CTA fit above the fold on a 667px phone', async ({ page }) => {
  await page.goto('/');
  await expect(page.getByRole('heading', { level: 1 })).toBeVisible();
  const box = await page.locator('#home').getByRole('link', { name: 'See projects' }).boundingBox();
  if (!box) throw new Error('CTA not found');
  expect(box.y + box.height).toBeLessThanOrEqual(667);
});

test('about and skills render profile content', async ({ page }) => {
  await page.goto('/');
  await expect(page.getByRole('heading', { level: 2, name: 'About me' })).toBeVisible();
  await expect(page.getByRole('heading', { level: 2, name: 'Skills' })).toBeVisible();
  await expect(page.locator('#skills li').first()).toBeVisible();
});

test('resume button is hidden until a resume URL is set', async ({ page }) => {
  await page.goto('/');
  await expect(page.getByRole('link', { name: 'Download resume' })).toHaveCount(0);
});
