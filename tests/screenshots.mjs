// Screenshot suite for the local test server.
//
//   node tests/screenshots.mjs --label before
//   node tests/screenshots.mjs --label after --only detail --configs modern-desktop,tv
//
// Images are written to .local/screenshots/<label>/<config>/ and are reviewed
// by eye: the suite reports pages it could not capture, it does not compare pixels.
import { mkdirSync, rmSync } from 'node:fs';
import { resolve } from 'node:path';
import { chromium } from 'playwright';
import { loadEnv, localDir } from '../scripts/lib/env.mjs';
import { Jellyfin } from '../scripts/lib/jellyfin.mjs';

const DESKTOP = { width: 1920, height: 1080 };
const PHONE = { width: 390, height: 844 };

// The web client reads its layout from the "layout" key in localStorage.
const CONFIGS = [
  { id: 'modern-desktop', layout: 'desktop', viewport: DESKTOP, pointer: true },
  { id: 'legacy-desktop', layout: 'desktop-legacy', viewport: DESKTOP, pointer: true, legacy: true },
  { id: 'modern-mobile', layout: 'mobile', viewport: PHONE, touch: true },
  { id: 'legacy-mobile', layout: 'mobile-legacy', viewport: PHONE, touch: true, legacy: true },
  { id: 'tv', layout: 'tv', viewport: DESKTOP, legacy: true }
];

function parseArgs(argv) {
  const options = { label: 'current', only: null, configs: null };
  for (let index = 0; index < argv.length; index++) {
    const name = argv[index].replace(/^--/, '');
    if (name in options) {
      options[name] = argv[++index];
    }
  }
  return options;
}

async function settle(page, extraMs = 2000) {
  await page.waitForLoadState('networkidle', { timeout: 15000 }).catch(() => {});
  await page.waitForTimeout(extraMs);
}

async function open(page, baseUrl, route, selector) {
  await page.goto(`${baseUrl}/web/#${route}`);
  if (selector) {
    // The legacy layout keeps earlier pages in the DOM, hidden, so only visible matches count.
    await page.locator(selector).filter({ visible: true }).first().waitFor({ timeout: 30000 });
  }
  await settle(page);
}

async function clickFirstVisible(page, selectors) {
  for (const selector of selectors) {
    const target = page.locator(selector).filter({ visible: true }).first();
    if (await target.count()) {
      // Some controls sit under a transparent layer on touch layouts; fall back to a synthetic click.
      await target.click({ timeout: 5000 }).catch(() => target.dispatchEvent('click'));
      return true;
    }
  }
  return false;
}

// Dialogs trap the pointer, so each one is dismissed before the next shot.
async function closeDialogs(page) {
  for (let attempt = 0; attempt < 4; attempt++) {
    if (!(await page.locator('.dialogContainer, .MuiPopover-root:not(.MuiModal-hidden)').count())) {
      return;
    }
    const cancelled = await clickFirstVisible(page, ['.dialogContainer .button-cancel', '.dialogContainer .btnCancel']);
    if (!cancelled) {
      await page.keyboard.press('Escape');
    }
    await page.waitForTimeout(700);
    if (await page.locator('.dialogContainer').count()) {
      await page.goBack().catch(() => {});
      await page.waitForTimeout(900);
    }
  }
}

// Each shot: name, optional filter on the configuration, and a function that
// brings the page to the state to capture. Returning false skips the shot.
function buildShots(baseUrl, ids, config) {
  const detail = (id) => `/details?id=${id}&serverId=${ids.server}`;
  // Opens the context menu of the movie detail page and, optionally, one of its entries.
  const detailMenu = async (page, entry) => {
    await open(page, baseUrl, detail(ids.movie), '.itemName, .detailPagePrimaryContainer');
    if (!(await clickFirstVisible(page, ['.btnMoreCommands']))) {
      return false;
    }
    await page.waitForTimeout(900);
    if (entry) {
      if (!(await clickFirstVisible(page, [`.actionSheetMenuItem[data-id="${entry}"]`]))) {
        return false;
      }
      await page.waitForTimeout(1800);
    }
    return true;
  };
  const movies = `/movies?topParentId=${ids.movieLibrary}&collectionType=movies`;
  // The legacy and TV layouts open the collections library as a plain list.
  const collections = config.legacy
    ? `/list?parentId=${ids.collectionLibrary}&serverId=${ids.server}`
    : `/boxsets?topParentId=${ids.collectionLibrary}&collectionType=boxsets`;
  return [
    { name: 'home', full: true, run: (page) => open(page, baseUrl, '/home', '.card') },
    {
      name: 'home-drawer',
      // The TV layout has no drawer.
      when: () => config.id !== 'tv',
      run: async (page) => {
        await open(page, baseUrl, '/home', '.card');
        const opened = await clickFirstVisible(page, ['.mainDrawerButton', 'button[aria-label="menu"]', '.MuiToolbar-root button']);
        await page.waitForTimeout(800);
        return opened;
      },
      // An open drawer covers the page and would block every later shot.
      after: async (page) => {
        await page.reload();
        await settle(page);
      }
    },
    { name: 'library-movies', run: (page) => open(page, baseUrl, movies, '.card') },
    {
      name: 'library-movies-hover',
      when: (config) => config.pointer,
      run: async (page) => {
        await open(page, baseUrl, movies, '.card');
        await page.locator('.itemsContainer .card').filter({ visible: true }).nth(2).hover();
        await page.waitForTimeout(900);
      }
    },
    {
      name: 'card-menu',
      when: (config) => config.pointer,
      run: async (page) => {
        await open(page, baseUrl, movies, '.card');
        const card = page.locator('.itemsContainer .card').filter({ visible: true }).nth(2);
        await card.hover();
        const opened = await clickFirstVisible(page, ['.card:hover [data-action="menu"]', '.card:hover .cardOverlayButton:last-child']);
        await page.waitForTimeout(900);
        return opened;
      }
    },
    {
      name: 'library-sort-menu',
      run: async (page) => {
        await open(page, baseUrl, movies, '.card');
        const opened = await clickFirstVisible(page, ['.btnSort', 'button[title*="Ordina"]', 'button[aria-label*="Ordina"]']);
        await page.waitForTimeout(900);
        return opened;
      }
    },
    { name: 'library-shows', run: (page) => open(page, baseUrl, `/tv?topParentId=${ids.showLibrary}&collectionType=tvshows`, '.card') },
    { name: 'library-collections', run: (page) => open(page, baseUrl, collections, '.card') },
    { name: 'detail-movie', full: true, run: (page) => open(page, baseUrl, detail(ids.movie), '.itemName, .detailPagePrimaryContainer') },
    { name: 'detail-series', full: true, run: (page) => open(page, baseUrl, detail(ids.series), '.itemName, .detailPagePrimaryContainer') },
    { name: 'detail-season', full: true, run: (page) => open(page, baseUrl, detail(ids.season), '.listItem, .card') },
    { name: 'detail-collection', full: true, run: (page) => open(page, baseUrl, detail(ids.collection), '.itemName, .detailPagePrimaryContainer') },
    {
      name: 'library-filter',
      run: async (page) => {
        await open(page, baseUrl, movies, '.card');
        const opened = await clickFirstVisible(page, ['.btnFilter', 'button[title="Filtro"]']);
        await page.waitForTimeout(1200);
        return opened;
      },
      after: closeDialogs
    },
    { name: 'detail-menu', run: (page) => detailMenu(page), after: closeDialogs },
    { name: 'dialog-confirm', run: (page) => detailMenu(page, 'delete'), after: closeDialogs },
    { name: 'dialog-editor', run: (page) => detailMenu(page, 'edit'), after: closeDialogs },
    { name: 'search', run: (page) => open(page, baseUrl, '/search?query=alien', '.card') },
    { name: 'settings-menu', run: (page) => open(page, baseUrl, '/mypreferencesmenu', '#myPreferencesMenuPage') },
    { name: 'settings-display', full: true, run: (page) => open(page, baseUrl, `/mypreferencesdisplay?userId=${ids.user}`, 'select, [role="combobox"]') },
    { name: 'dashboard', run: (page) => open(page, baseUrl, '/dashboard', '.MuiPaper-root, .dashboardSection, .paperList') },
    { name: 'dashboard-users', run: (page) => open(page, baseUrl, '/dashboard/users', '.card, .MuiCard-root, .MuiPaper-root') },
    {
      name: 'player-osd',
      run: async (page) => {
        await open(page, baseUrl, detail(ids.movie), '.itemName, .detailPagePrimaryContainer');
        const started = await clickFirstVisible(page, ['.btnPlay', '.btnResume', 'button[title="Riproduci"]', 'button[title="Riprendi"]']);
        if (!started) {
          return false;
        }
        await page.waitForSelector('video', { timeout: 30000 });
        await page.waitForTimeout(3000);
        if (config.touch) {
          // Touch layouts toggle the controls on a tap. Wait until they have hidden
          // themselves, so that a single tap is known to bring them back.
          await page.waitForTimeout(4000);
          const visible = await page.locator('.videoOsdBottom-maincontrols:not(.hide)').count();
          if (!visible) {
            await page.touchscreen.tap(config.viewport.width / 2, config.viewport.height / 3);
          }
        } else {
          await page.mouse.move(400, 400);
          await page.mouse.move(500, 500);
        }
        await page.waitForTimeout(600);
        return true;
      },
      after: async (page) => {
        await page.keyboard.press('Escape').catch(() => {});
        await page.goBack().catch(() => {});
        await page.waitForTimeout(1500);
      }
    }
  ];
}

async function resolveIds(env) {
  const api = new Jellyfin(env.baseUrl);
  const info = await api.waitUntilUp(20000);
  await api.login(env.user, env.password);
  const find = async (query) => (await api.get('/Items', { userId: api.userId, Recursive: true, Limit: 1, ...query })).Items[0];
  const views = (await api.get('/UserViews', { userId: api.userId })).Items;
  const view = (type) => views.find((entry) => entry.CollectionType === type);
  const movie = await find({ IncludeItemTypes: 'Movie', SearchTerm: 'Blade Runner 2049' });
  const series = await find({ IncludeItemTypes: 'Series', SearchTerm: 'Dark' });
  const season = series && (await api.get(`/Shows/${series.Id}/Seasons`, { userId: api.userId })).Items[0];
  const collection = await find({ IncludeItemTypes: 'BoxSet', SearchTerm: 'Alien' });
  const ids = {
    server: info.Id,
    user: api.userId,
    movieLibrary: view('movies')?.Id,
    showLibrary: view('tvshows')?.Id,
    collectionLibrary: view('boxsets')?.Id,
    movie: movie?.Id,
    series: series?.Id,
    season: season?.Id,
    collection: collection?.Id
  };
  const missing = Object.entries(ids).filter(([, value]) => !value).map(([key]) => key);
  if (missing.length) {
    throw new Error(`The test library is incomplete (missing: ${missing.join(', ')}). Run "npm run server:setup" first.`);
  }
  return ids;
}

async function signIn(browser, env, statePath) {
  const context = await browser.newContext({ viewport: DESKTOP, locale: 'it-IT' });
  const page = await context.newPage();
  await page.goto(`${env.baseUrl}/web/`);
  await page.waitForSelector('#txtManualName', { state: 'visible', timeout: 40000 });
  await page.fill('#txtManualName', env.user);
  await page.fill('#txtManualPassword', env.password);
  await page.click('#loginPage button[type=submit]:visible');
  await page.waitForURL(/#\/home/, { timeout: 30000 });
  await settle(page);
  await context.storageState({ path: statePath });
  await context.close();
}

function contextOptions(config) {
  return {
    viewport: config.viewport,
    locale: 'it-IT',
    hasTouch: Boolean(config.touch),
    isMobile: Boolean(config.touch)
  };
}

const options = parseArgs(process.argv.slice(2));
const env = loadEnv();
const outputRoot = resolve(localDir, 'screenshots', options.label);
const statePath = resolve(localDir, 'browser-state.json');
const selectedConfigs = CONFIGS.filter((config) => !options.configs || options.configs.split(',').includes(config.id));

const ids = await resolveIds(env);
const browser = await chromium.launch();
const problems = [];
let captured = 0;

try {
  await signIn(browser, env, statePath);

  for (const config of selectedConfigs) {
    const directory = resolve(outputRoot, config.id);
    if (!options.only) {
      rmSync(directory, { recursive: true, force: true });
    }
    mkdirSync(directory, { recursive: true });
    const setLayout = (value) => localStorage.setItem('layout', value);

    // The login page is captured in a context without a session.
    if (!options.only || 'login'.includes(options.only)) {
      const guest = await browser.newContext(contextOptions(config));
      await guest.addInitScript(setLayout, config.layout);
      const page = await guest.newPage();
      try {
        await page.goto(`${env.baseUrl}/web/`);
        await page.waitForSelector('#loginPage', { state: 'visible', timeout: 40000 });
        await settle(page);
        await page.screenshot({ path: resolve(directory, '00-login.png') });
        captured++;
      } catch (error) {
        problems.push(`${config.id}/login: ${error.message.split('\n')[0]}`);
      }
      await guest.close();
    }

    const context = await browser.newContext({ ...contextOptions(config), storageState: statePath });
    await context.addInitScript(setLayout, config.layout);
    const page = await context.newPage();
    const shots = buildShots(env.baseUrl, ids, config);
    for (const [index, shot] of shots.entries()) {
      if (options.only && !shot.name.includes(options.only)) {
        continue;
      }
      if (shot.when && !shot.when(config)) {
        continue;
      }
      const file = resolve(directory, `${String(index + 1).padStart(2, '0')}-${shot.name}.png`);
      try {
        const result = await shot.run(page);
        if (result === false) {
          problems.push(`${config.id}/${shot.name}: control not found, skipped`);
        } else {
          await page.screenshot({ path: file });
          captured++;
          if (shot.full) {
            // Long pages get a second frame one viewport further down. A full-page
            // capture is avoided because it stretches the layout and skips lazy images.
            await page.mouse.wheel(0, config.viewport.height * 0.9);
            await settle(page, 1500);
            await page.screenshot({ path: file.replace(/\.png$/, '-scrolled.png') });
            captured++;
          }
        }
      } catch (error) {
        problems.push(`${config.id}/${shot.name}: ${error.message.split('\n')[0]}`);
      }
      if (shot.after) {
        await shot.after(page);
      }
      await page.keyboard.press('Escape').catch(() => {});
    }
    await context.close();
    console.log(`${config.id}: done`);
  }
} finally {
  await browser.close();
}

console.log(`Captured ${captured} screenshots in ${outputRoot}`);
if (problems.length) {
  console.log(`Not captured (${problems.length}):`);
  for (const problem of problems) {
    console.log(`  - ${problem}`);
  }
  process.exitCode = 1;
}
