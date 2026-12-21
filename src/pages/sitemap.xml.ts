import type { APIContext } from 'astro';
import { getCollection } from 'astro:content';
import { isPublished } from '../lib/projects';

// Lists the indexable pages. /resume is excluded on purpose: it is marked noindex.
export async function GET(context: APIContext) {
  const site = context.site ?? new URL('http://localhost:4321');
  const base = import.meta.env.BASE_URL;
  const projects = (await getCollection('projects')).filter(isPublished);

  const paths = [base, ...projects.map((p) => `${base}projects/${p.id}/`)];
  const urls = paths.map((path) => `  <url><loc>${new URL(path, site).href}</loc></url>`);

  const xml = [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
    ...urls,
    '</urlset>',
    '',
  ].join('\n');

  return new Response(xml, { headers: { 'Content-Type': 'application/xml; charset=utf-8' } });
}
