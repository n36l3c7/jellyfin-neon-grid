// Installs a stylesheet as the server custom CSS, or removes it.
//
//   node scripts/apply-theme.mjs                 applies jellyfin-neon.css
//   node scripts/apply-theme.mjs path/to/file    applies another file
//   node scripts/apply-theme.mjs --clear         removes the custom CSS
import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { loadEnv, rootDir } from './lib/env.mjs';
import { Jellyfin } from './lib/jellyfin.mjs';

const argument = process.argv[2];
const clear = argument === '--clear';
const file = resolve(rootDir, clear || !argument ? 'jellyfin-neon.css' : argument);
const css = clear ? '' : readFileSync(file, 'utf8');

const env = loadEnv();
const api = new Jellyfin(env.baseUrl);
await api.waitUntilUp(20000);
await api.login(env.user, env.password);
await api.post('/System/Configuration/Branding', { CustomCss: css, LoginDisclaimer: '', SplashscreenEnabled: false });

const applied = await api.get('/Branding/Configuration');
const length = (applied.CustomCss ?? '').length;
if (length !== css.length) {
  throw new Error(`The server stored ${length} characters of custom CSS, expected ${css.length}.`);
}
console.log(clear ? 'Custom CSS removed.' : `Applied ${file} (${css.length} characters).`);
