# Recipe Calculator — Architecture and File Relationships

This document describes the current application structure, routes, calculator flows, localization, responsive behavior, and deployment path.

## Entry and Routing

```text
index.html
  └─ src/main.jsx
      ├─ loads Fredoka, Nunito Sans, and Vazirmatn
      ├─ loads src/index.css
      ├─ detects standalone/PWA display mode
      │   └─ disables zoom only while installed/standalone
      └─ renders src/App.jsx
          └─ I18nProvider
              └─ BrowserRouter basename follows Vite BASE_URL
                  ├─ LanguageToggle
                  └─ Routes
                      ├─ /          → FoodListScreen
                      ├─ /pizza     → PizzaScreen
                      ├─ /crepe     → CrepeScreen
                      └─ /bechamel  → BechamelScreen
```

Vite's `base` is configured by `VITE_BASE_PATH`. Production uses `/` because `recipe.hadibtf.ir` serves the app from its domain root.

## Route Map

| Browser URL | React route | Component | Purpose |
|---|---|---|---|
| `/` | `/` | `FoodListScreen.jsx` | Recipe catalog |
| `/pizza` | `/pizza` | `PizzaScreen.jsx` | Pizza dough calculator |
| `/crepe` | `/crepe` | `CrepeScreen.jsx` | Crepe batter calculator |
| `/bechamel` | `/bechamel` | `BechamelScreen.jsx` | Béchamel sauce calculator |

## Shared Calculator Pattern

```text
User input
  → useState in the feature screen
  → validation in the feature screen
  → useMemo in the calculation hook
  → pure math in src/formulas/
  → recipe result object
  → accessible animated result card
```

Screens own all feature state. Hooks parse UI strings and memoize calculations. Formula modules have no React dependencies or side effects.

## Pizza Dough Flow

```text
PizzaScreen
  ├─ ShapeModeSelector
  │   ├─ round
  │   ├─ rectangle
  │   └─ desired dough weight
  ├─ RoundInputForm / RectangleInputForm / DoughWeightInputForm
  ├─ YeastSlider
  └─ usePizzaCalculator
      └─ pizzaDough.js
          ├─ geometry → area → dough → flour
          ├─ desired total → baker-factor conversion
          └─ flour → water, salt, olive oil, yeast, total
              └─ RecipeResultCard
```

Pizza constants:

| Value | Meaning |
|---|---|
| `0.554 g/cm²` | Dough density used for geometric modes |
| `0.607` | Calibrated flour fraction for geometric modes |
| `60%` | Water relative to flour |
| `1.6%` | Salt relative to flour |
| `1.6%` | Olive oil relative to flour |
| `0.5%–3%` | User-adjustable yeast relative to flour |

For desired dough weight, `recipeFromDoughWeight` divides the requested total by the complete baker factor. After rounding, it adjusts flour by the rounding difference so all displayed ingredients sum exactly to the displayed requested total.

## Crepe Batter Flow

```text
CrepeScreen
  ├─ CrepeModeSelector: eggs / desired crepes
  ├─ SweetToggle: savory / sweet
  ├─ EggInputForm / CrepeCountInputForm
  └─ useCrepeCalculator
      └─ crepeRecipe.js
          ├─ recipeForEggs
          ├─ recipeForCrepeCount
          └─ yield and consistency calculations
              └─ CrepeResultCard
```

Base quantities per egg are 60 g flour, 180 ml milk, 15 g butter, and 0.5 g salt. Sweet mode adds 5 g sugar and 0.5 g vanilla. Yield is estimated at 4.5 crepes per egg and 60 ml batter per crepe.

## Béchamel Sauce Flow

```text
BechamelScreen
  ├─ SauceAmountInput
  └─ useBechamelCalculator
      └─ bechamelSauce.js
          └─ recipeForSauceAmount(desiredMl)
              └─ BechamelResultCard
```

The formula scales linearly from a nominal 1,000 ml finished-sauce batch:

| Ingredient | Base amount |
|---|---:|
| Milk | 1,000 ml |
| Butter | 80 g |
| Flour | 80 g |
| Salt | 8 g |
| Black pepper | 1 g |
| Nutmeg | 0.5 g |

Ingredient values are rounded to one decimal place. The displayed yield is the rounded desired milliliter amount. Seasonings are intentionally described as adjustable starting points.

## Catalog and Localization

`src/data/foods.js` contains active catalog entries for `pizza`, `crepe`, and `bechamel`. `FoodListScreen` maps them to keyboard-accessible `FoodCard` components.

`I18nProvider` manages English and Persian, persists the language in `localStorage`, and updates the root document `lang` and `dir`. `translations.js` contains all user-facing feature strings. Persian uses Vazirmatn and RTL page direction.

`LanguageToggle` sets its own `dir="ltr"`, keeping EN physically left and FA physically right even when the document is RTL. Its orange selection shape moves using a transform instead of relying on reversed flex order.

## Shared Components

| Component | Consumers | Responsibility |
|---|---|---|
| `BackButton.jsx` | All recipe screens | Route navigation |
| `BlobCard.jsx` | All result cards | Responsive blob card, padding, and shadow |
| `Button.jsx` | Available shared component | Primary and secondary button styles |
| `ImagePlaceholder.jsx` | Catalog and recipe screens | Image or Wheat placeholder |
| `LanguageToggle.jsx` | `App.jsx` | English/Persian selection |

## Responsive and Accessibility Behavior

- Recipe screens use one column below `lg` and input/result columns at `lg` and above.
- Mobile content reserves top space for the fixed language control.
- Hero placeholders and card padding shrink on small screens.
- Pizza modes use a compact two-column mobile grid; desired dough weight spans both columns.
- A short landscape media query reduces header height and places the image beside its text.
- Safe-area environment values position the fixed language selector on notched devices.
- The body prevents accidental horizontal overflow and supports a minimum 320 px layout width.
- Radio groups expose `role="radiogroup"`, `role="radio"`, and `aria-checked`.
- Validation errors use `role="alert"`; results use `aria-live="polite"`.
- Keyboard navigation and focus-visible rings are retained.
- Reduced-motion preferences suppress transitions and result animations.

## PWA/Standalone Viewport Behavior

`index.html` provides a normal zoomable viewport with `viewport-fit=cover`. At startup, `main.jsx` checks `display-mode: standalone` and the iOS standalone flag. Only in that mode does it add `maximum-scale=1` and `user-scalable=no`.

## Production and Deployment

```text
npm run deploy
  ├─ npm run build
  │   └─ Vite writes dist/ with asset URLs from VITE_BASE_PATH
  └─ scripts/deploy.mjs
      └─ synchronizes dist/ over WinSCP FTPS to FTP_REMOTE_DIR
```

The deploy script uses WinSCP and reads `FTP_SERVER`, `FTP_USER`, `FTP_PASSWORD`, `FTP_REMOTE_DIR`, and `VITE_BASE_PATH` from `deploy.env` or the current shell environment. Production uses the `recipe/` document root and `/` asset base. `deploy.env` contains local credentials and must not be committed; `deploy.env.sample` is the safe template.

When changing the deployment path, update `VITE_BASE_PATH`. Use `/` for a root subdomain and `/recipes/` for a subdirectory deployment.

The hosting server must also serve `index.html` as the fallback for client-side routes.

## Key Import Tree

```text
src/main.jsx
└─ src/App.jsx
   ├─ i18n/I18nContext.jsx
   │  └─ i18n/translations.js
   ├─ components/common/LanguageToggle.jsx
   ├─ components/FoodList/FoodListScreen.jsx
   │  └─ data/foods.js
   ├─ components/Pizza/PizzaScreen.jsx
   │  ├─ hooks/usePizzaCalculator.js
   │  │  └─ formulas/pizzaDough.js
   │  └─ components/Pizza/*
   ├─ components/Crepe/CrepeScreen.jsx
   │  ├─ hooks/useCrepeCalculator.js
   │  │  └─ formulas/crepeRecipe.js
   │  └─ components/Crepe/*
   └─ components/Bechamel/BechamelScreen.jsx
      ├─ hooks/useBechamelCalculator.js
      │  └─ formulas/bechamelSauce.js
      └─ components/Bechamel/*
```

## Current Snapshot

- Active recipes: 3
- Application routes: 4
- Formula modules: 3
- Calculation hooks: 3
- Languages: English and Persian
- Backend/API calls: none
- Test framework: not configured
- Deployment: WinSCP FTPS to `recipe/`
- License: MIT
