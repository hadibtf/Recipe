# Recipe Calculator

A bilingual, mobile-first React application that calculates Pizza Dough, Crepe Batter, and Béchamel Sauce recipes in real time. It runs entirely in the browser with no backend, database, or authentication.

## Features

### Pizza Dough

- Calculate by round diameter, rectangle dimensions, or desired final dough weight.
- Adjust yeast from 0.5% to 3% for slow, standard, or same-day fermentation.
- See flour, water, salt, olive oil, yeast, and total dough weight in grams.
- Desired-weight mode reconciles ingredient rounding so the displayed ingredients add up to the requested total.

### Crepe Batter

- Calculate by egg count or desired crepe count.
- Switch between savory and sweet batter; sweet mode adds sugar and vanilla.
- See estimated crepe yield, batter per crepe, total batter, and a consistency tip.

### Béchamel Sauce

- Enter the desired finished sauce amount in milliliters.
- Scales milk, butter, flour, salt, black pepper, and nutmeg from a 1,000 ml base batch.
- Uses this base recipe: 1,000 ml milk, 80 g butter, 80 g flour, 8 g salt, 1 g black pepper, and 0.5 g nutmeg.
- Seasoning values are starting points and can be adjusted to taste.

### Interface

- English and Persian translations with automatic RTL layout.
- Direction-neutral EN/FA switch with a sliding selected-language highlight.
- Keyboard navigation, ARIA semantics, live result announcements, validation alerts, and reduced-motion support.
- Responsive phone, tablet, desktop, and short landscape layouts.
- Safe-area spacing for installed mobile apps and notched devices.
- Zoom is disabled only in standalone/installed PWA mode; normal browser zoom remains available.

## Tech Stack

| Technology | Purpose | Version |
|---|---|---|
| React | UI framework | ^19.2.7 |
| Vite | Build and development server | ^8.1.1 |
| React Router DOM | Client-side routing | ^7.18.1 |
| Tailwind CSS | Utility styling | ^3.4.19 |
| Lucide React | Icons | ^1.24.0 |
| Fredoka, Nunito Sans, Vazirmatn | English and Persian typography | ^5.x |
| oxlint | Linting | ^1.71.0 |
| WinSCP | FTPS deployment | Installed locally |

## Getting Started

```bash
git clone git@github.com:hadibtf/Recipe.git
cd Recipe
npm install
npm run dev
```

The development server runs at `http://localhost:3000` by default.

## Commands

```bash
npm run dev      # Start Vite on port 3000
npm run build    # Create the production build in dist/
npm run preview  # Preview the production build
npm run lint     # Run oxlint
npm run deploy   # Build and upload dist/ over FTPS
```

## Routes

The production app is hosted at `https://recipe.hadibtf.ir/`. Vite's `base` and React Router's `basename` follow `VITE_BASE_PATH`.

| URL | Screen |
|---|---|
| `/` | Recipe catalog |
| `/pizza` | Pizza Dough calculator |
| `/crepe` | Crepe Batter calculator |
| `/bechamel` | Béchamel Sauce calculator |

## Deployment

Run:

```bash
npm run deploy
```

The deployment script builds the app and synchronizes `dist/` to the configured FTPS directory using WinSCP. The production destination is the `recipe/` document root.
Copy `deploy.env.sample` to `deploy.env`, fill in local values, and keep `deploy.env` out of Git.
The app reads these values:

```text
FTP_SERVER
FTP_USER
FTP_PASSWORD
FTP_REMOTE_DIR
VITE_BASE_PATH
```

Use `VITE_BASE_PATH=/` for a root subdomain like `https://recipe.hadibtf.ir/`.
Use `VITE_BASE_PATH=/recipes/` for a subdirectory like `https://hadibtf.ir/recipes/`.
Set `WINSCP_PATH` in `deploy.env` only if `WinSCP.com` is installed in a nonstandard location.

## Architecture

Every calculator follows the same flow:

```text
Input component
  → screen-owned state
  → memoized calculation hook
  → pure formula module
  → animated result card
```

Formula modules contain no React imports or side effects. Input strings are parsed in hooks, while screen components own validation and UI state.

## Project Structure

```text
.
├── scripts/
│   └── deploy.mjs
├── src/
│   ├── components/
│   │   ├── Bechamel/
│   │   │   ├── BechamelResultCard.jsx
│   │   │   ├── BechamelScreen.jsx
│   │   │   └── SauceAmountInput.jsx
│   │   ├── Crepe/
│   │   ├── FoodList/
│   │   ├── Pizza/
│   │   └── common/
│   │       ├── BackButton.jsx
│   │       ├── BlobCard.jsx
│   │       ├── Button.jsx
│   │       ├── ImagePlaceholder.jsx
│   │       └── LanguageToggle.jsx
│   ├── data/
│   │   └── foods.js
│   ├── formulas/
│   │   ├── bechamelSauce.js
│   │   ├── crepeRecipe.js
│   │   └── pizzaDough.js
│   ├── hooks/
│   │   ├── useBechamelCalculator.js
│   │   ├── useCrepeCalculator.js
│   │   └── usePizzaCalculator.js
│   ├── i18n/
│   │   ├── I18nContext.jsx
│   │   └── translations.js
│   ├── App.jsx
│   ├── index.css
│   └── main.jsx
├── AGENTS.md
├── DOC.md
├── LICENSE
├── package.json
└── vite.config.js
```

See [DOC.md](./DOC.md) for the dependency and data-flow map and [AGENTS.md](./AGENTS.md) for implementation conventions.

## License

Licensed under the [MIT License](./LICENSE). Copyright © 2026 Hadi Bastanfar.
