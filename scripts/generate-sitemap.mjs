import { readFileSync, writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';

const root = fileURLToPath(new URL('..', import.meta.url));
const read = (path) => readFileSync(root + path, 'utf8');

const siteUrl = read('src/app/core/site.ts').match(/SITE_ORIGIN = '([^']+)'/)?.[1];
const slugs = [...read('src/app/core/data/projects.data.ts').matchAll(/^\s*slug: '([^']+)'/gm)].map(
  (match) => match[1],
);

if (!siteUrl || slugs.length === 0) {
  throw new Error('generate-sitemap: could not read SITE_ORIGIN or project slugs.');
}

const urls = ['/', ...slugs.map((slug) => `/projects/${slug}`)]
  .map((path) => `  <url>\n    <loc>${siteUrl}${path}</loc>\n  </url>`)
  .join('\n');

writeFileSync(
  root + 'public/sitemap.xml',
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`,
);

console.log(`sitemap.xml: ${slugs.length + 1} URLs`);
