// Loads the local test settings from .env, creating the file with a random
// password on first use. The file is never committed.
import { randomBytes } from 'node:crypto';
import { existsSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

export const rootDir = resolve(dirname(fileURLToPath(import.meta.url)), '..', '..');
export const localDir = resolve(rootDir, '.local');

const envFile = resolve(rootDir, '.env');

function parse(text) {
  const values = {};
  for (const line of text.split(/\r?\n/)) {
    const match = line.match(/^\s*([A-Z0-9_]+)\s*=\s*(.*)\s*$/);
    if (match) {
      values[match[1]] = match[2];
    }
  }
  return values;
}

export function loadEnv() {
  if (!existsSync(envFile)) {
    const password = randomBytes(12).toString('base64url');
    writeFileSync(
      envFile,
      `JELLYFIN_URL=http://127.0.0.1:8097\nJELLYFIN_USER=tester\nJELLYFIN_PASSWORD=${password}\n`
    );
    console.log('Created .env with a random password for the local test user.');
  }
  const values = { ...parse(readFileSync(envFile, 'utf8')), ...process.env };
  for (const key of ['JELLYFIN_URL', 'JELLYFIN_USER', 'JELLYFIN_PASSWORD']) {
    if (!values[key]) {
      throw new Error(`Missing ${key} in .env`);
    }
  }
  return {
    baseUrl: values.JELLYFIN_URL.replace(/\/+$/, ''),
    user: values.JELLYFIN_USER,
    password: values.JELLYFIN_PASSWORD
  };
}
