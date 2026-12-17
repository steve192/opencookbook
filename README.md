<h1 align="center">CookPal</h1>
<p align="center">Your personal recipe book, with a week plan and a shopping list.</p>

<p align="center">
  <img alt="CookPal in use: scrolling through recipes, opening one with its photos and nutrition, cooking it step by step, putting it on the shopping list and ticking items off, then the week plan" src="assets/demo.webp" width="300"/>
</p>

The recipes you love from around the web, grandma's recipe cards and the family classics that only live in someone's head: CookPal keeps them all in one place. Plan your week with them, get the shopping list that goes with it, and cook step by step.

CookPal is free and open source. Use it on [cookpal.io](https://cookpal.io) or host it on your own server.

[<img alt="Get it on Google Play" width=240 src="https://play.google.com/intl/en_us/badges/static/images/badges/en_badge_web_generic.png"/>](https://play.google.com/store/apps/details?id=com.sterul.opencookbook)

## What CookPal does

**Collect your recipes.** Paste a link and CookPal takes over the ingredients, steps and pictures. On Android, CookPal is in the share menu of every app, so a recipe page, an Instagram post or a recipe text is one tap away. Write down your own recipes too, sort them into groups and find them again with the search.

**Digitize your cookbooks (experimental).** Take a photo of a cookbook page, and CookPal reads the recipe for you to check and save.

**Cook with what you have (experimental).** Take a photo of your fridge or pantry, and CookPal suggests recipes from your own collection that go with it.

**Plan your week.** Put recipes on the days and meals you want, including leftovers and meals without a recipe. Or let CookPal suggest a whole week from your recipes, with the diet, calories and effort you choose.

**Shop with one list.** Add a week or a single recipe to your shopping list, sorted by supermarket aisle. The list works offline in the shop, and you can hand it over to the Bring! app.

**Cook step by step.** Guided cooking shows the step you are on, the ingredients it needs and its timers. Servings scale to the number of people at the table, and the screen stays on.

**Share the kitchen.** A household shares one recipe book, week plan and shopping list. A single recipe can be shared by link, and anyone can read it without an account.

**Know what's in it.** CookPal estimates calories and nutrients per serving from the ingredients.

**Handy kitchen tools.** Pizza and bread dough, yeast and oven conversions, food for a party, coffee and tea, and what is in season.

<p align="center">
  <img alt="A recipe with its ingredients" src="assets/recipe-detail.webp" width="180"/>
  <img alt="The week plan" src="assets/weekplan.webp" width="180"/>
  <img alt="The shopping list, sorted by aisle" src="assets/shopping-list.webp" width="180"/>
  <img alt="Guided cooking with a running timer" src="assets/guided-cooking.webp" width="180"/>
</p>

## Get the app

- **On the web:** sign up for free on [cookpal.io](https://cookpal.io). The web app can be added to the home screen of an iPhone, an iPad or an Android phone, and installed on the desktop.
- **On Android:** from [Google Play](https://play.google.com/store/apps/details?id=com.sterul.opencookbook), or as an APK from the [releases](https://github.com/steve192/opencookbook-frontend/releases/latest).

Your recipes, week plan and shopping list stay readable offline.

## Host it yourself

CookPal runs with Docker Compose. You need a server with Docker, and for public use a domain with a reverse proxy for HTTPS.

```
git clone https://github.com/steve192/opencookbook
cd opencookbook/compose
```

Edit `.env`: change `DB_PASSWORD` and set `INSTANCE_URL` to the public address of your installation. Every other setting is explained right there. Then start CookPal:

```
docker compose up -d
```

Open `/admin` straight away: whoever gets there first becomes the administrator. The admin panel takes you through the rest of the setup.

The [self-hosting guide](https://cookpal.io/self-hosting/) covers the reverse proxy, mail, the legal texts, updates and backups. The Android app connects to your server once you enter its address in the login settings.

Reading recipes and ingredients from photos needs a separate service. It is still an experiment and not available for self-hosting yet, so these two features are only on cookpal.io for now.

## How it is built

| Repository | What it is |
|---|---|
| [opencookbook](https://github.com/steve192/opencookbook) | This one: the Docker Compose setup, and the tool that takes the screenshots for the store, the website and this README |
| [opencookbook-frontend](https://github.com/steve192/opencookbook-frontend) <br/> <img src="https://shields.io/github/v/release/steve192/opencookbook-frontend?display_name=tag&sort=semver&label=frontend&logo=github"/> | The app for Android and the web, built with React Native, and the cookpal.io website |
| [opencookbook-apiserver](https://github.com/steve192/opencookbook-apiserver) <br/> <img src="https://shields.io/github/v/release/steve192/opencookbook-apiserver?display_name=tag&sort=semver&label=apiserver&logo=github"/> | The server, built with Spring Boot, including the admin panel. Its API is documented on [cookpal.io/api-docs](https://cookpal.io/api-docs) |
| [opencookbook-proxy](https://github.com/steve192/opencookbook-proxy) <br/> <img src="https://shields.io/github/v/release/steve192/opencookbook-proxy?display_name=tag&sort=semver&label=proxy&logo=github"/> | The nginx proxy in front of the app and the server |
| [recipe-scrapers-webservice](https://github.com/steve192/recipe-scrapers-webservice) | The service that reads recipes from websites |
| [cookpal-home-assistant](https://github.com/steve192/cookpal-home-assistant) | Your CookPal shopping lists as Home Assistant to-do lists |

Found a bug or have an idea? [Open an issue](https://github.com/steve192/opencookbook/issues).

## Why CookPal exists

I like to cook in my free time, and I like a meal to taste the same every time I cook it. So I cook from recipes with exact ingredients and instructions: family recipes, and recipes from all kinds of cooking sites.

My problem was always getting them into one place, without having to visit lots of different sites.

On the other hand, I am a software developer who likes to try new technologies from time to time. This time my goal was to build a scalable cloud native application. That is how CookPal, first called OpenCookbook, came into being.
