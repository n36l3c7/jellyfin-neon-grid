// Rewrites the logo data block of jellyfin-neon.css from the images in
// assets/logo/embedded/, so the theme keeps working as a single file.
//
//   node scripts/embed-logo.mjs
import { readFileSync, writeFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { rootDir } from './lib/env.mjs';

const START = '/* logo-data:start */';
const END = '/* logo-data:end */';

const cssFile = resolve(rootDir, 'jellyfin-neon.css');
const dataUri = (name) => {
  const bytes = readFileSync(resolve(rootDir, 'assets/logo/embedded', name));
  return `url("data:image/png;base64,${bytes.toString('base64')}")`;
};

const css = readFileSync(cssFile, 'utf8');
const start = css.indexOf(START);
const end = css.indexOf(END);
if (start === -1 || end === -1 || end < start) {
  throw new Error(`Could not find the "${START}" ... "${END}" block in ${cssFile}.`);
}

const block = [
  START,
  'html {',
  `  --neon-logo: ${dataUri('wordmark.png')};`,
  `  --neon-logo-icon: ${dataUri('icon.png')};`,
  '}',
  '',
  END,
].join('\n');

writeFileSync(cssFile, css.slice(0, start) + block + css.slice(end + END.length));
console.log(`Embedded the logo into ${cssFile}.`);
