import { createHash } from 'node:crypto';
import { globSync, readFileSync, writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';

const root = fileURLToPath(new URL('..', import.meta.url));
const site = `${root}dist/pedro-portfolio/browser/`;
const configPath = `${root}vercel.json`;
const isCheckOnly = process.argv.includes('--check');

const SCRIPT_TAG = /<script\b([^>]*)>([\s\S]*?)<\/script(?:\s+[^>]*)?\s*>/gi;
const isExecutableInline = (attributes) => !/\bsrc=|application\/(ld\+)?json/.test(attributes);
const hashOf = (code) =>
  `'sha256-${createHash('sha256').update(code.replaceAll('\r\n', '\n')).digest('base64')}'`;

const pages = globSync('**/*.html', { cwd: site });
const hashes = pages.flatMap((page) =>
  [...readFileSync(site + page, 'utf8').matchAll(SCRIPT_TAG)]
    .filter(([, attributes]) => isExecutableInline(attributes))
    .map(([, , code]) => hashOf(code)),
);

if (hashes.length === 0) {
  throw new Error('sync-csp-hashes: no inline scripts found. Run the build first.');
}

const scriptSource = ["script-src 'self'", ...[...new Set(hashes)].sort()].join(' ');
const currentConfig = readFileSync(configPath, 'utf8');
const syncedConfig = currentConfig.replace(/script-src [^;"]*/, scriptSource);

if (!syncedConfig.includes(scriptSource)) {
  throw new Error('sync-csp-hashes: vercel.json has no script-src directive.');
}

if (syncedConfig === currentConfig) {
  console.log(`vercel.json: CSP hashes match ${pages.length} pages`);
} else if (isCheckOnly) {
  throw new Error('sync-csp-hashes: CSP hashes are outdated. Run "npm run csp:sync".');
} else {
  writeFileSync(configPath, syncedConfig);
  console.log('vercel.json: CSP hashes updated');
}
