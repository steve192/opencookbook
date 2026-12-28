# Store screenshots

Takes the Google Play and landing page screenshots of CookPal automatically, in English, German and French,
and records the animation at the top of the project README.
It starts the published app images with an empty database, fills a demo account with sample recipes,
a week plan and a shopping list, and photographs the web app in a phone-sized browser, and the kitchen
tools in a desktop-sized one too.

The only requirement is Docker (with Compose). Nothing else has to be installed or checked out.

```sh
./run.sh
```

Screenshots are written to `out/<language>/<device>/` in dark mode, at 1080 x 2160 from the phone and
2240 x 1400 from the desktop (1120 x 700 css px):

| # | Screen | What is shown |
|---|---|---|
| 01 | Recipe list | The favourites, two collections and the recipes in none of them |
| 02 | Ingredient scan | "What should I cook?" after a photo of ingredients, opened from the add menu, with the recognised ones chosen |
| 03 | Recipe detail | Shakshuka with times, diet and ingredients |
| 04 | Week plan | The current week, including leftovers and a meal without a recipe |
| 05 | Shopping list | Items sorted into aisles, with icons |
| 06 | Guided cooking | A step with highlighted ingredients, one ticked, a running timer and one ready to start |
| 07 | Recipe scanning | A cookbook page with one corner being dragged into place, magnifier showing |
| 08 | Recipe import | The import screen with a recipe link typed in, not yet imported |
| 09 | Nutrition | Shakshuka with its nutrition sheet open |
| 10 | Week suggestion | The week the planner proposes for next week, before it is accepted |
| 11 | Recipe note | Banana bread scrolled to its note |
| 12 | Shopping suggestions | The shopping list scrolled to what is bought every week and is due again |
| 13 | Household | A household of two: the demo user and a second member |
| 14 to 21 | Kitchen tools | Each tool with its default inputs; on the desktop the result floats beside the questions |

The store listing uses the first seven. The others are for the landing page; only the kitchen tools are
also taken on the desktop.

## Options

```sh
./run.sh --tag v1.21.1                    # both images at this tag (default: latest)
./run.sh --apiserver-tag main --frontend-tag v1.18.3
./run.sh --lang de --only weekplan,shopping-list
./run.sh --tag local --no-pull            # images built locally: nothing is pulled
./run.sh --landing-out ../../opencookbook-frontend/landing   # see "Screenshots for the landing page"
./run.sh --readme                         # see "Pictures for the README"
./run.sh --keep                           # leave the apps running for the next run; stop with ./run.sh down
```

The images are `ghcr.io/steve192/opencookbook-apiserver` and `ghcr.io/steve192/opencookbook-frontend`,
pulled on every run so that `latest` is always the newest release; `--no-pull` skips that, for images
that only exist locally. Everything runs in the Compose
project `cookpal-screenshots`. Its database lives in memory, and no port is opened on the host. When
the run ends, it is removed again unless `--keep` is given.

If a shot fails, the screen at that moment is saved as `*.failed.png` next to where the shot would have gone.

## Screenshots for the landing page

Besides the store screenshots, every shot is written as a WebP (quality 90, 720 px wide from the phone, 1680 px from the desktop) to
`out/landing/src/assets/screenshots/<language>/<device>/<name>.webp`, and a 1200 x 630 social preview banner (the app
icon, the name, a tagline and three screenshots) to `out/landing/public/og-<language>.png`. `out/landing` is
cleared at the start of every run. The banner needs the `recipe-list`, `recipe-detail` and `weekplan` shots, so
a run that leaves them out with `--only` does not render it.

`out/landing` is laid out like the landing project. `--landing-out` copies it over the landing project as it is:

```sh
./run.sh --tag local --no-pull --landing-out ../../opencookbook-frontend/landing
```

The directory must be the landing project (it has an `astro.config.mjs`); anything else is refused
before the run starts.

## Pictures for the README

The English run also records `readme-demo`: a walk through the app on the phone. It scrolls the recipe list,
opens a recipe, swipes through its photos down to the nutrition, cooks two steps, puts the recipe on the
shopping list, ticks a few items off and ends on the week plan. It is written as an animated
WebP to `out/readme/demo.webp`, next to four of the English phone shots in README size (`recipe-detail`,
`weekplan`, `shopping-list`, `guided-cooking`). `--readme` copies them into this project's `assets` folder,
where the README shows them:

```sh
./run.sh --readme --lang en --only recipe-detail,weekplan,shopping-list,guided-cooking,readme-demo
```

The walk itself is `README_DEMO` in `src/shots.mjs`. Taps and swipes are real touch gestures, so lists keep
moving after the finger lifts, and a dot shows where the finger is, like Android's "Show taps". The pauses in
between set the pace. The browser sends a frame whenever the
screen changes; `src/recording.mjs` turns them into the animation at their original timing.

## Changing things

- Screens and how they are set up: `src/shots.mjs`. The few button texts a shot clicks are in
  `LABELS` there and have to follow the app's language files.
- Recipes, collections, favourites, notes, week plan, shopping list and the scanned page: `src/sample-data.mjs`. A recipe can have
  several photos; the bolognese has three, for the README animation to swipe through.
- Screen sizes, more devices (such as tablets), and light or dark mode: `DEVICES` and `COLOR_SCHEME` in
  `src/take-screenshots.mjs`. Which devices a shot is taken on: its `devices` in `src/shots.mjs`.

The web app is served below `/app`, so every page the shots open is `http://frontend/app/...`. The household
is only created when the household shot runs, because with one the week plan, the shopping list and the
recipe list grow switchers that the other shots should not show. That is why it is the last store shot; the tool screens show no switchers.

Changes are picked up on the next `./run.sh`, which rebuilds the runner image from this folder.

A feature that only some versions have is simply missing from the screenshots of the others, as
leftovers in the week plan are until they are released.

Both scans need the ML subsystem, which is left out. Their shots answer it inside the browser:
the recipe scan its page edge detection, the ingredient scan the instance's offer of it and the
job, with the demo account's ingredients the vision model named on that photo.

## Licensing

Everything in the screenshots can be used in store listings without asking anybody:

- The food photos and the wooden table are CC0 on Wikimedia Commons. `assets/photos/CREDITS.md`
  lists each source. To change them, edit `src/photos.json` and run `./run.sh fetch-photos`. The
  script refuses anything Commons does not list as CC0 or public domain.
- The recipe texts, the week plan and the shopping list were written for this tool.
- The scanned cookbook page is rendered by the browser from the text in `src/sample-data.mjs`
  (`src/scan-photo.mjs`). It is set in EB Garamond from Google Fonts (SIL Open Font License, which
  allows text set in it to be used in images). Without network access it falls back to a serif font.
