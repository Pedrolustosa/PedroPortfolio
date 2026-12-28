import { renameSync, rmdirSync } from 'node:fs';
import { fileURLToPath } from 'node:url';

const site = fileURLToPath(new URL('../dist/pedro-portfolio/browser/', import.meta.url));

renameSync(`${site}404/index.html`, `${site}404.html`);
rmdirSync(`${site}404`);

console.log('404.html: published at the site root');
