// Renders /resume/ from dist/ to dist/resume.pdf. Run after `astro build`.
/* global document */
import { createServer } from 'node:http';
import { readFile } from 'node:fs/promises';
import { extname, join, resolve } from 'node:path';
import { chromium } from '@playwright/test';
import config from '../astro.config.mjs';

const DIST = resolve('dist');
const OUT = join(DIST, 'resume.pdf');
const MAX_PAGES = Number(process.env.RESUME_MAX_PAGES || 2);
const BASE = (config.base || '/').replace(/\/$/, '');
const TYPES = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css',
  '.js': 'text/javascript',
  '.svg': 'image/svg+xml',
  '.json': 'application/json',
  '.png': 'image/png',
  '.woff2': 'font/woff2',
  '.txt': 'text/plain',
};

function serve() {
  const server = createServer(async (req, res) => {
    try {
      let path = decodeURIComponent(new URL(req.url, 'http://localhost').pathname);
      if (BASE && path.startsWith(BASE)) path = path.slice(BASE.length) || '/';
      let file = resolve(join(DIST, path));
      if (!file.startsWith(DIST)) throw new Error('outside dist');
      if (!extname(file)) file = join(file, 'index.html');
      const body = await readFile(file);
      res.writeHead(200, { 'Content-Type': TYPES[extname(file)] || 'application/octet-stream' });
      res.end(body);
    } catch {
      res.writeHead(404);
      res.end('Not found');
    }
  });
  return new Promise((ok) => server.listen(0, '127.0.0.1', () => ok(server)));
}

async function launch() {
  try {
    return await chromium.launch({ channel: 'chrome' }); // system Chrome (preinstalled on GitHub runners)
  } catch {
    return await chromium.launch(); // Playwright's bundled Chromium
  }
}

async function main() {
  let browser;
  try {
    browser = await launch();
  } catch (error) {
    if (process.env.CI) throw error;
    console.warn('resume-pdf: no browser found, skipping dist/resume.pdf.');
    console.warn('Run `npx playwright install chromium` to enable it.');
    return;
  }

  const server = await serve();
  try {
    const { port } = server.address();
    const page = await browser.newPage({ viewport: { width: 701, height: 1000 } });
    await page.goto(`http://127.0.0.1:${port}${BASE}/resume/`, { waitUntil: 'networkidle' });
    await page.evaluate(() => document.fonts.ready);
    await page.emulateMedia({ media: 'print' });

    const contentHeight = await page.evaluate(() => document.documentElement.scrollHeight);
    const pages = Math.ceil(contentHeight / 960); // about 10in of usable height per page
    if (pages > MAX_PAGES) {
      console.warn(
        `resume-pdf: estimated ${pages} pages (target ${MAX_PAGES} or fewer). Trim content.`,
      );
    }

    await page.pdf({
      path: OUT,
      format: 'Letter',
      printBackground: true,
      margin: { top: '0.5in', bottom: '0.5in', left: '0.6in', right: '0.6in' },
    });
    console.log(`resume-pdf: wrote ${OUT} (about ${pages} page${pages === 1 ? '' : 's'})`);
  } finally {
    server.close();
    await browser.close();
  }
}

await main();
