// Configures the local test server from scratch: first-run wizard, test user,
// the three libraries with their thumbnails, a library scan, and a spread of
// played / in-progress / favourite states so every card variant shows up.
// Safe to run again: each step checks what already exists.
import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { loadEnv, rootDir } from './lib/env.mjs';
import { Jellyfin } from './lib/jellyfin.mjs';

const LIBRARIES = [
  { name: 'Film', type: 'movies', path: '/media/movies', image: 'film.png' },
  { name: 'Serie TV', type: 'tvshows', path: '/media/shows', image: 'serie-tv.png' }
];
const COLLECTIONS_VIEW = { name: 'Collezioni', image: 'collezioni.png' };

const PLAYED = ['Alien', 'Aliens', 'Blade Runner', 'The Matrix', 'Paddington', 'The Expanse'];
const FAVOURITES = ['Blade Runner 2049', 'Dark', 'Drive', 'Arcane'];
// Title -> fraction watched. Episodes are addressed as "Series|SxxEyy".
const IN_PROGRESS = {
  'Mad Max: Fury Road': 0.42,
  'Arrival': 0.78,
  'Dark|S01E03': 0.35,
  'Severance|S01E02': 0.6
};
// Episodes marked as played so that "Next Up" has something to offer.
const PLAYED_EPISODES = ['Dark|S01E01', 'Dark|S01E02', 'Severance|S01E01', 'Arcane|S01E01'];

const sleep = (ms) => new Promise((done) => setTimeout(done, ms));

async function runWizard(api, env) {
  await api.post('/Startup/Configuration', {
    UICulture: 'it',
    MetadataCountryCode: 'IT',
    PreferredMetadataLanguage: 'it'
  });
  await api.get('/Startup/User');
  await api.post('/Startup/User', { Name: env.user, Password: env.password });
  await api.post('/Startup/RemoteAccess', { EnableRemoteAccess: true });
  await api.post('/Startup/Complete');
  console.log('First-run wizard completed.');
}

async function ensureLibraries(api) {
  const existing = await api.get('/Library/VirtualFolders');
  const names = new Set(existing.map((folder) => folder.Name));
  for (const library of LIBRARIES) {
    if (names.has(library.name)) {
      continue;
    }
    await api.request('POST', '/Library/VirtualFolders', {
      query: { name: library.name, collectionType: library.type, refreshLibrary: false },
      body: {
        LibraryOptions: {
          Enabled: true,
          PathInfos: [{ Path: library.path }],
          PreferredMetadataLanguage: 'it',
          MetadataCountryCode: 'IT',
          EnableRealtimeMonitor: false,
          EnableChapterImageExtraction: false,
          EnableTrickplayImageExtraction: false,
          AutomaticallyAddToCollection: library.type === 'movies'
        }
      }
    });
    console.log(`Created library "${library.name}".`);
  }
}

async function scanAndWait(api) {
  await api.post('/Library/Refresh');
  await sleep(3000);
  const deadline = Date.now() + 20 * 60 * 1000;
  let lastLine = '';
  while (Date.now() < deadline) {
    const tasks = await api.get('/ScheduledTasks');
    const scan = tasks.find((task) => task.Key === 'RefreshLibrary');
    if (!scan || scan.State === 'Idle') {
      break;
    }
    const line = `Scanning libraries: ${Math.round(scan.CurrentProgressPercentage ?? 0)}%`;
    if (line !== lastLine) {
      console.log(line);
      lastLine = line;
    }
    await sleep(5000);
  }
}

async function items(api, query) {
  const result = await api.get('/Items', { userId: api.userId, Recursive: true, ...query });
  return result.Items;
}

async function setViewImages(api) {
  const views = (await api.get('/UserViews', { userId: api.userId })).Items;
  const wanted = [...LIBRARIES, COLLECTIONS_VIEW];
  for (const view of views) {
    const match = wanted.find((entry) => entry.name === view.Name)
      ?? (view.CollectionType === 'boxsets' ? COLLECTIONS_VIEW : null);
    if (!match) {
      continue;
    }
    const image = readFileSync(resolve(rootDir, 'assets', 'library', match.image)).toString('base64');
    await api.request('POST', `/Items/${view.Id}/Images/Primary`, { rawBody: image, contentType: 'image/png' });
    console.log(`Set the thumbnail of "${view.Name}".`);
  }
  return views;
}

async function applyStates(api) {
  // Metadata is fetched in Italian, so titles are matched on the original title as well.
  const movies = await items(api, { IncludeItemTypes: 'Movie', Fields: 'OriginalTitle' });
  const series = await items(api, { IncludeItemTypes: 'Series', Fields: 'OriginalTitle' });
  const episodes = await items(api, { IncludeItemTypes: 'Episode' });
  const top = [...movies, ...series];

  const findTop = (name) => top.find((item) => item.Name === name || item.OriginalTitle === name);
  const findEpisode = (key) => {
    const [show, code] = key.split('|');
    const [, season, number] = code.match(/S(\d+)E(\d+)/).map(Number);
    const parent = findTop(show);
    return parent && episodes.find((item) => item.SeriesId === parent.Id && item.ParentIndexNumber === season && item.IndexNumber === number);
  };
  const find = (key) => (key.includes('|') ? findEpisode(key) : findTop(key));
  const missing = [];

  for (const name of [...PLAYED, ...PLAYED_EPISODES]) {
    const item = find(name);
    if (item) {
      await api.post(`/UserPlayedItems/${item.Id}`, undefined, { userId: api.userId });
    } else {
      missing.push(name);
    }
  }
  for (const name of FAVOURITES) {
    const item = find(name);
    if (item) {
      await api.post(`/UserFavoriteItems/${item.Id}`, undefined, { userId: api.userId });
    } else {
      missing.push(name);
    }
  }
  for (const [name, fraction] of Object.entries(IN_PROGRESS)) {
    const item = find(name);
    if (item && item.RunTimeTicks) {
      await api.post(`/UserItems/${item.Id}/UserData`, {
        PlaybackPositionTicks: Math.round(item.RunTimeTicks * fraction),
        LastPlayedDate: new Date().toISOString()
      }, { userId: api.userId });
    } else {
      missing.push(name);
    }
  }
  if (missing.length) {
    console.warn(`Could not set a state for: ${missing.join(', ')}`);
  }
}

async function report(api, views) {
  const movies = await items(api, { IncludeItemTypes: 'Movie' });
  const series = await items(api, { IncludeItemTypes: 'Series' });
  const boxSets = await items(api, { IncludeItemTypes: 'BoxSet' });
  const withPoster = (list) => list.filter((item) => item.ImageTags && item.ImageTags.Primary).length;
  console.log('--- Summary');
  console.log(`Views: ${views.map((view) => view.Name).join(', ')}`);
  console.log(`Movies: ${movies.length} (${withPoster(movies)} with a poster)`);
  console.log(`Series: ${series.length} (${withPoster(series)} with a poster)`);
  console.log(`Collections: ${boxSets.length}${boxSets.length ? ` (${boxSets.map((item) => item.Name).join(', ')})` : ''}`);
}

const env = loadEnv();
const api = new Jellyfin(env.baseUrl);
const info = await api.waitUntilUp();
console.log(`Jellyfin ${info.Version} is up at ${env.baseUrl}.`);

if (!info.StartupWizardCompleted) {
  await runWizard(api, env);
}
await api.login(env.user, env.password);
await ensureLibraries(api);
await scanAndWait(api);
// A second pass lets the automatic collections pick up every movie.
await scanAndWait(api);
const views = await setViewImages(api);
await applyStates(api);
await report(api, views);
