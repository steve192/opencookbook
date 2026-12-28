/**
 * What to photograph: the store shots in store order, then the kitchen tools. Each shot gets a
 * fresh browser page already signed in to the seeded account, and leaves it looking the way the
 * screenshot should.
 */

import path from 'node:path';
import {flick, touch} from './recording.mjs';
import {IMPORT_URL, recipeTitle, regularsIn, shoppingIn} from './sample-data.mjs';

// The few texts a shot has to find on screen, from the app's language files.
const LABELS = {
  en: {choosePhoto: 'Choose a photo', cookFromPhoto: 'Cook from a photo (experimental)', startTimer: 'Start', longTimer: '45 minutes',
    tickedIngredient: 'chopped tomatoes', weekplanTab: 'Week plan', shoppingTab: 'Shopping', next: 'Next',
    addToList: 'Add to shopping list', addItems: /^Add \d+ items?$/},
  de: {choosePhoto: 'Foto auswählen', cookFromPhoto: 'Kochen per Foto (experimentell)', startTimer: 'Start', longTimer: '45 Minuten',
    tickedIngredient: 'gehackte Tomaten', weekplanTab: 'Wochenplan', shoppingTab: 'Einkaufen', next: 'Weiter',
    addToList: 'Auf die Einkaufsliste', addItems: /^\d+ Artikel hinzufügen$/},
  fr: {choosePhoto: 'Choisir une photo', cookFromPhoto: 'Cuisiner à partir d’une photo (expérimental)', startTimer: 'Démarrer', longTimer: '45 minutes',
    tickedIngredient: 'tomates concassées', weekplanTab: 'Plan de la semaine', shoppingTab: 'Courses', next: 'Suivant',
    addToList: 'Ajouter à la liste de courses', addItems: /^Ajouter \d+ articles?$/},
};

// What the vision model named on the ingredients photo, as the server matches it to the demo
// account's ingredients. None of the sample recipes uses the rest of what it named.
const RECOGNISED = {
  en: ['garlic', 'onion', 'potatoes', 'coriander'],
  de: ['Knoblauch', 'Zwiebel', 'Kartoffeln', 'Koriander'],
  fr: ['ail', 'oignon', 'pommes de terre', 'coriandre'],
};

/**
 * The first of the matches that is on screen. Pagers keep their other pages mounted beside the
 * shown one, so the same text is often there several times.
 */
const onScreen = async (page, locator) => {
  const width = page.viewportSize().width;
  for (const candidate of await locator.all()) {
    const box = await candidate.boundingBox();
    if (box && box.x >= 0 && box.x + box.width <= width) {
      return candidate;
    }
  }
  throw new Error(`Nothing on screen matches ${locator}`);
};

const STORE_SHOTS = [
  {
    name: 'recipe-list',
    open: async ({go}) => go('myRecipes'),
  },
  {
    name: 'ingredient-scan',
    open: async ({page, go, settle, lang, labels, photosDir}) => {
      // Reading the photo needs the ML subsystem. The server is told to offer it, and the job is
      // answered here: queued first, then done with the demo account's own ingredients.
      await page.route('**/api/v1/instance', async (route) => {
        const response = await route.fetch();
        await route.fulfill({response, json: {...await response.json(), ingredientScanEnabled: true}});
      });
      await page.route('**/api/v1/ml/ingredient-scan', (route) => route.fulfill({
        json: {id: 'ingredients', jobType: 'ingredient_scan', status: 'QUEUED', queuePosition: 0},
      }));
      await page.route('**/api/v1/ml/jobs/*', async (route) => {
        if (route.request().method() !== 'GET') {
          return route.fulfill({status: 204});
        }
        const own = await route.fetch({url: route.request().url().replace(/\/ml\/jobs\/.*$/, '/ingredients')});
        const ingredients = (await own.json()).filter((ingredient) => RECOGNISED[lang].includes(ingredient.name));
        await route.fulfill({json: {id: 'ingredients', jobType: 'ingredient_scan', status: 'COMPLETED', ingredients}});
      });

      // Through the add menu's own way in, which asks for the photo straight away.
      await go('myRecipes');
      await page.getByTestId('add-menu').click();
      const chooser = page.waitForEvent('filechooser');
      await page.getByText(labels.cookFromPhoto, {exact: true}).click();
      await (await chooser).setFiles(path.join(photosDir, 'ingredients.jpg'));
      await page.getByText(RECOGNISED[lang][0], {exact: true}).waitFor();
      await settle(page);
    },
  },
  {
    name: 'recipe-detail',
    open: async ({go, recipeIds}) => go(`recipe?recipeId=${recipeIds.shakshuka}`),
  },
  {
    name: 'weekplan',
    open: async ({go}) => go('weekly'),
  },
  {
    name: 'shopping-list',
    open: async ({page, go, lang}) => {
      await go('shopping');
      // The list syncs after the page has settled, and its tiles grow in.
      await page.getByText(shoppingIn(lang)[0].name, {exact: true}).filter({visible: true}).first().waitFor();
      await page.waitForTimeout(800);
    },
  },
  {
    name: 'guided-cooking',
    open: async ({page, go, recipeIds, labels}) => {
      await go(`cook?recipeId=${recipeIds.bolognese}&scaledServings=4&initialStep=3`);
      await (await onScreen(page, page.getByText(labels.tickedIngredient, {exact: true}))).click();
      const timer = await onScreen(page, page.getByText(labels.longTimer, {exact: true}));
      await timer.locator('xpath=..').getByText(labels.startTimer, {exact: true}).click();
      // Long enough that the countdown has visibly moved.
      await page.waitForTimeout(3200);
    },
  },
  {
    name: 'recipe-scan',
    open: async ({page, go, labels, scanPhoto}) => {
      // Page detection needs the ML subsystem. Answered here instead, a little off at one
      // corner, which is the one being dragged into place in the screenshot.
      const [topLeft, topRight, bottomRight, bottomLeft] = scanPhoto.corners;
      const detected = [topLeft, [topRight[0] - 0.07, topRight[1] + 0.06], bottomRight, bottomLeft];
      await page.route('**/api/v1/ml/page-edges', (route) => route.fulfill({
        json: {corners: detected, confidence: 0.8, detected: true},
      }));

      await go('scanRecipe');
      const chooser = page.waitForEvent('filechooser');
      await page.getByText(labels.choosePhoto, {exact: true}).click();
      await (await chooser).setFiles(scanPhoto.file);
      await page.waitForLoadState('networkidle');
      await page.waitForTimeout(1000);

      // The corner handles, in crop order. Two opposite ones say where the photo is drawn.
      const handles = await page.$$eval('div', (divs) => divs
          .filter((div) => getComputedStyle(div).cursor === 'pointer' &&
            div.offsetWidth === 48 && div.offsetHeight === 48)
          .map((div) => {
            const box = div.getBoundingClientRect();
            return [box.left + box.width / 2, box.top + box.height / 2];
          }));
      if (handles.length !== 4) {
        throw new Error(`Expected four crop handles, found ${handles.length}`);
      }
      const scale = [0, 1].map((axis) =>
        (handles[2][axis] - handles[0][axis]) / (detected[2][axis] - detected[0][axis]));
      const origin = [0, 1].map((axis) => handles[0][axis] - detected[0][axis] * scale[axis]);
      const toScreen = ([x, y]) => [origin[0] + x * scale[0], origin[1] + y * scale[1]];

      // Held down most of the way to the real corner, so the magnifier is showing.
      const [fromX, fromY] = handles[1];
      const [toX, toY] = toScreen(topRight);
      await page.mouse.move(fromX, fromY);
      await page.mouse.down();
      await page.mouse.move(fromX + (toX - fromX) * 0.8, fromY + (toY - fromY) * 0.8, {steps: 12});
      await page.waitForTimeout(400);
    },
  },
  {
    name: 'recipe-import',
    // The link is only typed in; importing it would need the internet.
    open: async ({page, go}) => {
      // Which sites are supported comes from the scraper service, which is left out.
      await page.route('**/api/v1/recipes/import/available-hosts', (route) => route.fulfill({json: []}));
      await go('import');
      const field = page.getByRole('textbox');
      await field.fill(IMPORT_URL);
      // Blurred, so the label has floated up and the field is no longer focused.
      await field.blur();
      await page.waitForTimeout(600);
    },
  },
  {
    name: 'nutrition',
    open: async ({page, go, settle, recipeIds}) => {
      await go(`recipe?recipeId=${recipeIds.shakshuka}`);
      await page.getByTestId('nutrition-row').click();
      await page.getByTestId('nutrition-sheet').waitFor();
      await settle(page);
    },
  },
  {
    // The week the planner proposes after "Plan my week", seeded through the API instead of
    // answered in the wizard, whose questions would not change what the draft shows.
    name: 'week-suggestion',
    open: async ({page, go, draftId}) => {
      await go(`planDraft?draftId=${draftId}`);
      // The screen jumps down while it loads; scrolled back until it has stayed at the top.
      const scrollToTop = () => page.evaluate(() => {
        const scrolled = [...document.querySelectorAll('*')].filter((element) => element.scrollTop > 0);
        scrolled.forEach((element) => element.scrollTop = 0);
        return scrolled.length > 0;
      });
      for (let stable = 0; stable < 4;) {
        await page.waitForTimeout(400);
        stable = await scrollToTop() ? 0 : stable + 1;
      }
    },
  },
  {
    name: 'recipe-note',
    open: async ({page, go, recipeIds}) => {
      await go(`recipe?recipeId=${recipeIds.bananaBread}`);
      await page.getByTestId('recipe-note').evaluate((note) => note.scrollIntoView({block: 'center'}));
      await page.waitForTimeout(400);
    },
  },
  {
    name: 'shopping-suggestions',
    open: async ({page, go, lang}) => {
      await go('shopping');
      const [regular] = regularsIn(lang);
      await page.getByText(regular, {exact: true}).filter({visible: true}).first().scrollIntoViewIfNeeded();
      await page.waitForTimeout(800);
    },
  },
  {
    name: 'household',
    open: async ({go, createHousehold}) => go(`household?householdId=${await createHousehold()}`),
  },
];

// The kitchen tools, by their path in the app, for their landing pages, with inputs a link can carry.
const TOOLS = [
  {slug: 'pizza-dough'}, {slug: 'bread'}, {slug: 'yeast-converter'},
  {slug: 'oven-converter'}, {slug: 'party-planner'}, {slug: 'seasonal-calendar'}, {slug: 'coffee'}, {slug: 'tea'},
];

// Each shot names the devices it is taken on. The tools are taken on a desktop too, where the result
// floats beside the questions.
export const SHOTS = [
  ...STORE_SHOTS.map((shot) => ({...shot, devices: ['phone']})),
  ...TOOLS.map(({slug, inputs}) => ({
    name: `tool-${slug}`,
    devices: ['phone', 'desktop'],
    open: async ({page, go}) => {
      const query = inputs ? '?i=' + encodeURIComponent(JSON.stringify(inputs)) : '';
      await go(`tools/${slug}${query}`);
      // The seasonal calendar loads its months and recipes after the page; slow on the first call.
      await page.waitForFunction(() => !document.querySelector('[role="progressbar"]'));
      await page.waitForTimeout(400);
    },
  })),
];

/**
 * The animation at the top of the project README: the recipe list, one recipe with its photos and
 * nutrition, cooking it, putting it on the shopping list and ticking items off, then the week plan.
 * Paced like a person using the app.
 */
export const README_DEMO = {
  name: 'readme-demo',
  lang: 'en',
  device: 'phone',
  // Opens the recipe once beforehand, so its photos are cached and do not load in front of the camera.
  prepare: async ({go, recipeIds}) => {
    await go(`recipe?recipeId=${recipeIds.bolognese}`);
    await go('myRecipes');
  },
  play: async ({page, cdp, recipeIds, lang, labels}) => {
    const {width, height} = page.viewportSize();
    const centre = width / 2;
    const pause = (ms) => page.waitForTimeout(ms);
    const tap = (locator) => touch(page, cdp, locator.filter({visible: true}).first());
    const swipeUp = (distance, ms = 220) =>
      flick(page, cdp, [centre, height * 0.75], [centre, height * 0.75 - distance], ms);
    const swipeDown = (distance, ms = 220) =>
      flick(page, cdp, [centre, height * 0.3], [centre, height * 0.3 + distance], ms);
    const swipeLeft = (y) => flick(page, cdp, [width * 0.85, y], [width * 0.2, y], 220);
    // Scrolls on until the target sits in the upper part of the screen, or the page ends with it in view.
    const scrollTo = async (locator) => {
      const target = locator.filter({visible: true}).first();
      let lastTop;
      for (let swipe = 0; swipe < 12; swipe++) {
        const box = await target.boundingBox();
        const bottom = box && box.y + box.height;
        if (box && (bottom < height * 0.7 || (box.y === lastTop && bottom < height))) {
          return;
        }
        lastTop = box?.y;
        await swipeUp(280, 260);
        await pause(500);
      }
      throw new Error(`Scrolled to the end without reaching ${locator}`);
    };
    const back = () => tap(page.getByRole('button', {name: 'Back', exact: true}));

    await pause(1500);
    await swipeUp(300, 180);
    await pause(1400);
    await swipeUp(260, 200);
    await pause(1200);
    await swipeDown(500, 200);
    await pause(1500);

    await tap(page.getByText(recipeTitle('bolognese', lang), {exact: true}));
    await page.getByTestId('guided-cooking-button').waitFor();
    await pause(1500);
    for (let photo = 1; photo < 3; photo++) {
      await swipeLeft(height * 0.2);
      await pause(900);
    }
    await scrollTo(page.getByTestId('nutrition-row'));
    await pause(1800);

    await tap(page.getByTestId('guided-cooking-button'));
    await pause(2000);
    for (let step = 1; step < 3; step++) {
      await tap(page.getByRole('button', {name: labels.next}));
      await pause(1800);
    }
    await back();
    await pause(1200);

    await scrollTo(page.getByRole('button', {name: labels.addToList}));
    await pause(700);
    await tap(page.getByRole('button', {name: labels.addToList}));
    await pause(2000);
    await tap(page.getByRole('button', {name: labels.addItems}));
    await pause(1500);
    await back();
    await pause(900);

    await tap(page.getByText(labels.shoppingTab, {exact: true}));
    await pause(1800);
    // In the order of their aisles, top to bottom.
    for (const item of ['onion', 'ground beef', 'spaghetti']) {
      const tile = page.getByLabel(new RegExp(`^${item}\\b`, 'i'));
      await scrollTo(tile);
      await tap(tile);
      await pause(900);
    }
    await pause(900);

    await tap(page.getByText(labels.weekplanTab, {exact: true}));
    await pause(2000);
    await swipeUp(220, 260);
    await pause(1600);
    await swipeUp(220, 260);
    await pause(1600);
    await swipeDown(300, 260);
    await pause(2500);
  },
};

export const labelsFor = (lang) => LABELS[lang];
