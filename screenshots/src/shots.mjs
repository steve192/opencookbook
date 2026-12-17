/**
 * What to photograph: the store shots in store order, then the kitchen tools. Each shot gets a
 * fresh browser page already signed in to the seeded account, and leaves it looking the way the
 * screenshot should.
 */

import path from 'node:path';
import {IMPORT_URL} from './sample-data.mjs';

// The few texts a shot has to find on screen, from the app's en.json and de.json.
const LABELS = {
  en: {choosePhoto: 'Choose a photo', cookFromPhoto: 'Cook from a photo (experimental)', startTimer: 'Start', longTimer: '45 minutes',
    tickedIngredient: 'chopped tomatoes'},
  de: {choosePhoto: 'Foto auswählen', cookFromPhoto: 'Kochen per Foto (experimentell)', startTimer: 'Start', longTimer: '45 Minuten',
    tickedIngredient: 'gehackte Tomaten'},
};

// What the vision model named on the ingredients photo, as the server matches it to the demo
// account's ingredients. None of the sample recipes uses the rest of what it named.
const RECOGNISED = {
  en: ['garlic', 'onion', 'potatoes', 'coriander'],
  de: ['Knoblauch', 'Zwiebel', 'Kartoffeln', 'Koriander'],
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
    open: async ({go}) => go('shopping'),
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

export const labelsFor = (lang) => LABELS[lang];
