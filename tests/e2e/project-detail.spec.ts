import { test, expect } from '@playwright/test';

test('a project card links to its case study page', async ({ page }) => {
  await page.goto('/');
  const link = page.locator('#projects a', { hasText: 'Read the case study' }).first();
  await link.click();
  await expect(page).toHaveURL(/\/projects\/[a-z0-9-]+\/$/);
  await expect(page.getByRole('heading', { level: 1 })).toBeVisible();
  await expect(page.getByRole('link', { name: 'Back to projects' })).toBeVisible();
});

test('case study header links return to the projects section', async ({ page }) => {
  await page.goto('/projects/claude-adoption/');
  await page.getByRole('link', { name: 'Back to projects' }).click();
  await expect(page).toHaveURL(/\/#projects$/);
});

test('unknown routes show the 404 page', async ({ page }) => {
  const response = await page.goto('/no-such-page/');
  expect(response?.status()).toBe(404);
  await expect(page.getByRole('heading', { name: 'Page not found' })).toBeVisible();
});
