// Asserts that every built HTML page has a title, a meta description and a canonical link.
// Run after `npm run build`. Fails with a list of pages that are missing any of them.
import { readdir, readFile } from 'node:fs/promises';
import path from 'node:path';

const dist = path.resolve('dist');

async function htmlFiles(dir) {
  const out = [];
  for (const entry of await readdir(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) out.push(...(await htmlFiles(full)));
    else if (entry.name.endsWith('.html')) out.push(full);
  }
  return out;
}

const problems = [];
const files = await htmlFiles(dist);
if (files.length === 0) {
  console.error('No built HTML pages found in dist/. Run npm run build first.');
  process.exit(1);
}

for (const file of files) {
  const html = await readFile(file, 'utf8');
  const page = path.relative(dist, file);
  const title = /<title>([^<]+)<\/title>/.exec(html)?.[1]?.trim();
  const description = /<meta name="description" content="([^"]+)"/.exec(html)?.[1];
  const canonical = /<link rel="canonical" href="([^"]+)"/.exec(html)?.[1];

  if (!title) problems.push(`${page}: missing <title>`);
  if (!description) problems.push(`${page}: missing meta description`);
  // Pages marked noindex (404) have no canonical link on purpose.
  const noindex = /<meta name="robots" content="noindex"/.test(html);
  if (!canonical && !noindex) problems.push(`${page}: missing canonical link`);
  if (canonical && !/^https?:\/\//.test(canonical)) {
    problems.push(`${page}: canonical is not absolute (${canonical})`);
  }
}

if (problems.length > 0) {
  console.error(`SEO check failed:\n- ${problems.join('\n- ')}`);
  process.exit(1);
}
console.log(`SEO check passed for ${files.length} page(s).`);
