/* global fetch */
// Production smoke test: node scripts/smoke.mjs https://example.com/repo/
// Checks the home page renders with its title and canonical link, and that unknown
// paths return a 404 from the custom not-found page.
const target = process.argv[2];
if (!target) {
  console.error('Usage: node scripts/smoke.mjs <site URL with trailing slash>');
  process.exit(1);
}

const base = new URL(target);
const failures = [];

const home = await fetch(base, { redirect: 'follow' });
const homeHtml = await home.text();
if (home.status !== 200) failures.push(`home page returned ${home.status}`);
if (!/<title>[^<]+<\/title>/.test(homeHtml)) failures.push('home page has no <title>');
if (!/<link rel="canonical" href="https?:\/\/[^"]+"/.test(homeHtml)) {
  failures.push('home page has no absolute canonical link');
}

const missing = await fetch(new URL('does-not-exist-smoke-check/', base), { redirect: 'follow' });
if (missing.status !== 404) failures.push(`unknown path returned ${missing.status}, expected 404`);

if (failures.length > 0) {
  console.error(`Smoke test failed for ${target}:\n- ${failures.join('\n- ')}`);
  process.exit(1);
}
console.log(`Smoke test passed for ${target}`);
