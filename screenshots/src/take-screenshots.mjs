/**
 * Seeds a demo account per language and takes the store screenshots of the web app. Runs in the
 * runner container that run.sh starts, which sets COOKPAL_WEB_URL and COOKPAL_API_URL and passes
 * on --lang en,de,fr and --only recipe-list,weekplan.
 */
import fs from 'node:fs/promises';
import os from 'node:os';
import path from 'node:path';
import {parseArgs} from 'node:util';
import {fileURLToPath} from 'node:url';
import {chromium} from 'playwright';
import sharp from 'sharp';
import {renderBanner} from './banner.mjs';
import {LANGUAGES} from './sample-data.mjs';
import {renderScanPhoto} from './scan-photo.mjs';
import {seed} from './seed.mjs';
import {showTouches, startRecording} from './recording.mjs';
import {labelsFor, README_DEMO, SHOTS} from './shots.mjs';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
if (!process.env.COOKPAL_WEB_URL || !process.env.COOKPAL_API_URL) {
  console.error('COOKPAL_WEB_URL and COOKPAL_API_URL are not set. Start the screenshots with run.sh.');
  process.exit(1);
}
const WEB_URL = process.env.COOKPAL_WEB_URL.replace(/\/$/, '');
const API_URL = process.env.COOKPAL_API_URL.replace(/\/$/, '');
const PHOTOS_DIR = path.join(root, 'assets', 'photos');
const OUT_DIR = path.join(root, 'out');

// The phone is as wide as most current phones (393 css px), exported at 1080 x 2160: 1:2 is as tall
// as Google Play accepts, since neither side may be more than twice the other. The desktop is wide
// enough for the screens that put two columns side by side. landingWidth is the WebP's width.
const DEVICES = [
  {name: 'phone', landingWidth: 720,
    context: {viewport: {width: 393, height: 786}, deviceScaleFactor: 1080 / 393, isMobile: true, hasTouch: true}},
  {name: 'desktop', landingWidth: 1680,
    context: {viewport: {width: 1120, height: 700}, deviceScaleFactor: 2}},
];

const LOCALES = {en: 'en-US', de: 'de-DE', fr: 'fr-FR'};

// The landing page gets every shot as a WebP file, named without its number, and the banner. They
// are laid out like the landing project, so that run.sh can copy them over as they are.
const LANDING_OUT = path.join(OUT_DIR, 'landing');
const landingShotDir = (lang, device) => path.join(LANDING_OUT, 'src', 'assets', 'screenshots', lang, device);
const LANDING_QUALITY = 90;

// The screenshots of the social preview banner, left to right.
const BANNER_DEVICE = 'phone';
const BANNER_SHOTS = ['recipe-list', 'recipe-detail', 'weekplan'];

// The project README shows the walk-through and a row of these, from the phone.
const README_OUT = path.join(OUT_DIR, 'readme');
const README_STILLS = ['recipe-detail', 'weekplan', 'shopping-list', 'guided-cooking'];
const README_WIDTH = 360;
const README_QUALITY = 70;

// The web app is served below /app; the root belongs to the landing page.
const APP_URL = `${WEB_URL}/app`;

// The app follows the system theme unless told otherwise in its settings.
const COLOR_SCHEME = 'dark';

const {values: args} = parseArgs({options: {
  lang: {type: 'string', default: LANGUAGES.join(',')},
  only: {type: 'string'},
}});
const languages = args.lang.split(',');
const wanted = (name) => !args.only || args.only.split(',').includes(name);
const shots = SHOTS.filter((shot) => wanted(shot.name));
const recordsDemo = wanted(README_DEMO.name) && languages.includes(README_DEMO.lang);
if (shots.length === 0 && !recordsDemo) {
  const names = [...SHOTS, README_DEMO].map((shot) => shot.name).join(', ');
  throw new Error(`Nothing to take for --only ${args.only} --lang ${args.lang}; there are ${names}`);
}

// The banner needs three particular shots, which a run with --only may leave out.
const takesBanner = BANNER_SHOTS.every((name) => shots.some((shot) => shot.name === name));

const shotFile = (dir, name) => path.join(dir, `${String(SHOTS.findIndex((shot) => shot.name === name) + 1).padStart(2, '0')}-${name}.png`);

const reachable = async (url) => fetch(url).then(() => true, () => false);
for (const [what, url] of [['web app', WEB_URL], ['apiserver', `${API_URL}/api/v1/instance`]]) {
  if (!await reachable(url)) {
    console.error(`The ${what} is not reachable at ${url}. Start the screenshots with run.sh.`);
    process.exit(1);
  }
}

// Waits for what a screen fetches, and for the pictures it shows to be drawn. The app shows a placeholder until a
// photo has arrived, which a slow computer may take a while for.
const settle = async (page) => {
  await page.waitForLoadState('networkidle');
  await page.waitForFunction(() => [...document.images].every((image) =>
    image.complete && !image.src.includes('placeholder')));
  await page.waitForTimeout(800);
};

/** A fresh browser page signed in to the demo account, as the web app remembers a sign in. */
const openApp = async (device, lang, account) => {
  const context = await browser.newContext({
    ...device.context, locale: LOCALES[lang], colorScheme: COLOR_SCHEME,
  });
  // Only once, so a refreshed token is kept.
  await context.addInitScript(({token, refreshToken, apiUrl}) => {
    if (!localStorage.getItem('authToken')) {
      localStorage.setItem('authToken', token);
      localStorage.setItem('refreshToken', refreshToken);
      localStorage.setItem('backendUrl', apiUrl);
    }
  }, {token: account.token, refreshToken: account.refreshToken, apiUrl: API_URL});
  const page = await context.newPage();
  const go = async (route) => {
    await page.goto(`${APP_URL}/${route}`);
    await settle(page);
  };
  return {context, page, go};
};

const recordDemo = async (lang, account) => {
  const device = DEVICES.find((candidate) => candidate.name === README_DEMO.device);
  const {context, page, go} = await openApp(device, lang, account);
  const file = path.join(README_OUT, 'demo.webp');
  await showTouches(context);
  try {
    await README_DEMO.prepare({go, ...account});
    const cdp = await context.newCDPSession(page);
    const stop = await startRecording(page, cdp);
    await README_DEMO.play({page, cdp, lang, labels: labelsFor(lang), ...account});
    const {frames, seconds} = await stop({file, outWidth: README_WIDTH, quality: README_QUALITY});
    console.log(`[${lang}] ${path.relative(root, file)}: ${frames} frames, ${seconds.toFixed(1)} s`);
  } catch (error) {
    await page.screenshot({path: file.replace(/\.webp$/, '.failed.png')}).catch(() => undefined);
    throw new Error(`Recording "${README_DEMO.name}" failed: ${error.message}`, {cause: error});
  } finally {
    await context.close();
  }
};

// Clears what an earlier run left, so that only this run's pictures get copied.
await fs.rm(LANDING_OUT, {recursive: true, force: true});
await fs.rm(README_OUT, {recursive: true, force: true});
await fs.mkdir(README_OUT, {recursive: true});

// In Docker the app is served from plain http addresses that are not localhost; Chromium would
// hold back what it reserves for secure pages, such as crypto.randomUUID. The full Chromium build,
// as the default headless shell ignores the flag.
const browser = await chromium.launch({
  channel: 'chromium',
  args: [`--unsafely-treat-insecure-origin-as-secure=${WEB_URL},${API_URL}`],
});
try {
  for (const lang of languages) {
    console.log(`[${lang}] seeding demo account`);
    const account = await seed({apiUrl: API_URL, lang, photosDir: PHOTOS_DIR});
    const scanPhoto = await renderScanPhoto(browser, lang, PHOTOS_DIR, path.join(os.tmpdir(), `scan-${lang}.jpg`));

    for (const device of DEVICES) {
      const deviceShots = shots.filter((shot) => shot.devices.includes(device.name));
      if (deviceShots.length === 0) {
        continue;
      }
      const dir = path.join(OUT_DIR, lang, device.name);
      await fs.mkdir(dir, {recursive: true});
      await fs.mkdir(landingShotDir(lang, device.name), {recursive: true});

      for (const [index, shot] of deviceShots.entries()) {
        const {context, page, go} = await openApp(device, lang, account);

        const file = shotFile(dir, shot.name);
        try {
          await shot.open({page, go, settle, lang, labels: labelsFor(lang), photosDir: PHOTOS_DIR, scanPhoto, ...account});
          await page.screenshot({path: file});
          await sharp(file).resize({width: device.landingWidth}).webp({quality: LANDING_QUALITY})
              .toFile(path.join(landingShotDir(lang, device.name), `${shot.name}.webp`));
          if (lang === README_DEMO.lang && device.name === README_DEMO.device && README_STILLS.includes(shot.name)) {
            await sharp(file).resize({width: README_WIDTH}).webp({quality: README_QUALITY})
                .toFile(path.join(README_OUT, `${shot.name}.webp`));
          }
          console.log(`[${lang}] ${index + 1}/${deviceShots.length} ${path.relative(root, file)}`);
        } catch (error) {
          await page.screenshot({path: file.replace(/\.png$/, '.failed.png')}).catch(() => undefined);
          throw new Error(`Shot "${shot.name}" (${lang}, ${device.name}) failed: ${error.message}`, {cause: error});
        } finally {
          await context.close();
        }
      }
    }

    if (recordsDemo && lang === README_DEMO.lang) {
      await recordDemo(lang, account);
    }

    if (takesBanner) {
      const phoneDir = path.join(OUT_DIR, lang, BANNER_DEVICE);
      const screenshotFiles = BANNER_SHOTS.map((name) => shotFile(phoneDir, name));
      const outFile = path.join(LANDING_OUT, 'public', `og-${lang}.png`);
      await fs.mkdir(path.dirname(outFile), {recursive: true});
      await renderBanner(browser, {lang, iconUrl: `${APP_URL}/icons/maskable-512.png`, screenshotFiles, outFile});
      console.log(`[${lang}] ${path.relative(root, outFile)}`);
    } else {
      console.log(`[${lang}] no banner: it needs ${BANNER_SHOTS.join(', ')}`);
    }
  }
} finally {
  await browser.close();
}
