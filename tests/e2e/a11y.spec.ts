import { test, expect } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';

// WCAG 2.1 AA rules on the home page, the 404 page and one case study.
const pages = ['/', '/404', '/projects/claude-adoption/'];

for (const path of pages) {
  test(`no axe WCAG AA violations on ${path}`, async ({ page }) => {
    await page.goto(path);
    const results = await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa']).analyze();
    const summary = results.violations.map((v) => `${v.id}: ${v.help}`);
    expect(summary).toEqual([]);
  });
}
