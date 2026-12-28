import { readFileSync, writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';

import { SITE_ORIGIN } from '../src/app/core/site.ts';

const output = fileURLToPath(new URL('../dist/pedro-portfolio/', import.meta.url));
const { routes } = JSON.parse(readFileSync(`${output}prerendered-routes.json`, 'utf8'));
const paths = Object.keys(routes)
  .filter((path) => path !== '/404')
  .sort();

if (paths.length === 0) {
  throw new Error('generate-sitemap: the build has no prerendered routes.');
}

const urls = paths
  .map((path) => `  <url>\n    <loc>${SITE_ORIGIN}${path}</loc>\n  </url>`)
  .join('\n');

writeFileSync(
  `${output}browser/sitemap.xml`,
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`,
);

console.log(`sitemap.xml: ${paths.length} URLs`);
