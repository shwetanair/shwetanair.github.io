// Renders public/og-image.png (1200x630) from the profile name and headline.
// Run by hand when the profile changes: node scripts/og-image.mjs
import { readFile } from 'node:fs/promises';
import { chromium } from '@playwright/test';

const profile = await readFile('src/content/profile/main.md', 'utf8');
const field = (key) => new RegExp(`^${key}: '?(.+?)'?$`, 'm').exec(profile)?.[1] ?? '';
const name = field('name');
const role = field('role');
const headline = field('headline');

const html = `<!doctype html><html><head><meta charset="utf-8"><style>
  body { margin: 0; width: 1200px; height: 630px; box-sizing: border-box; padding: 88px;
    font-family: Inter, system-ui, sans-serif; background: #f6f1ec; color: #2b211c;
    display: flex; flex-direction: column; justify-content: space-between; }
  .bar { width: 96px; height: 10px; background: #c24e1d; border-radius: 6px; }
  h1 { font-size: 84px; line-height: 1.05; margin: 0; font-weight: 700; }
  .role { color: #c24e1d; font-size: 36px; font-weight: 600; margin: 0 0 24px; }
  .headline { font-size: 32px; line-height: 1.35; margin: 0; max-width: 980px; color: #5b4d45; }
</style></head><body>
  <div class="bar"></div>
  <div>
    <p class="role">${role}</p>
    <h1>${name}</h1>
  </div>
  <p class="headline">${headline}</p>
</body></html>`;

const browser = await chromium.launch();
try {
  const page = await browser.newPage({ viewport: { width: 1200, height: 630 } });
  await page.setContent(html, { waitUntil: 'load' });
  await page.screenshot({ path: 'public/og-image.png', type: 'png' });
  console.log('Wrote public/og-image.png');
} finally {
  await browser.close();
}
