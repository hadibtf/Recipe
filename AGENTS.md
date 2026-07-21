# AGENTS.md — Read This First Before Touching Anything

> **Purpose:** A single file that gives any AI agent (or new developer) everything they need to understand and work on this project without reading every source file. Read this, then act.

---

## 1. What This Project Is

**Pizza Recipe App** — a single-page React application that calculates ingredient recipes for baking. Two calculators exist:
- **Pizza Dough** — given a pizza size (round diameter, rectangle dimensions, or desired total dough weight) and yeast percentage, it computes exact grams of flour, water, salt, olive oil, and yeast using baker's percentages.
- **Crepe Batter** — given a number of eggs (or desired crepe count) and savory/sweet mode, it scales ingredients and estimates yield.
- **Béchamel Sauce** — given a desired finished sauce amount, it scales milk, butter, flour, salt, pepper, and nutmeg.

The app runs entirely client-side. No API calls, no database, no authentication. Pure frontend.

---

## 2. Tech Stack

| Layer             | Technology                          | Version   |
|-------------------|-------------------------------------|-----------|
| Runtime           | Node.js (dev only)                  | —         |
| Bundler           | Vite                                | ^8.1.1    |
| UI Framework      | React                               | ^19.2.7   |
| Routing           | React Router DOM                    | ^7.18.1   |
| Styling           | Tailwind CSS                        | ^3.4.19   |
| Icons             | Lucide React                        | ^1.24.0   |
| Fonts (via npm)   | Fredoka (display), Nunito Sans (body), Vazirmatn (Persian)| ^5.x |
| i18n              | Custom React Context (no library)   | —         |
| Linting           | oxlint                              | ^1.71.0   |
| CSS Processing    | PostCSS + Autoprefixer              | ^8.5.16 / ^10.5.2 |

---

## 3. How to Run

```bash
# Install dependencies (only needed first time)
npm install

# Start dev server (hot-reload, network accessible)
npm run dev

# Production build → dist/
npm run build

# Preview production build locally
npm run preview

# Lint
npm run lint

# Build and upload to the configured FTPS host
npm run deploy
```

---

## 4. Complete File Map

Every file in the project, its role, and whether you should modify it.

### Root Files

| File | Role | Modifiable? |
|------|------|-------------|
| `index.html` | HTML entry point — mount target, favicon, and viewport metadata | Rarely |
| `package.json` | Dependencies & scripts | Yes (add deps) |
| `package-lock.json` | Lockfile — auto-generated | Never directly |
| `vite.config.js` | Vite config — React plugin and `/recipes/` deployment base | Yes |
| `tailwind.config.cjs` | Custom theme tokens (colors, fonts, radii, shadows, animations) | Yes (add design tokens) |
| `postcss.config.cjs` | PostCSS pipeline (tailwind → autoprefixer) | Rarely |
| `.oxlintrc.json` | Linter rules (react hooks, export conventions) | Yes (adjust lint rules) |
| `.gitignore` | Git exclusion rules | Yes |
| `LICENSE` | MIT license | Only for licensing/ownership changes |
| `scripts/deploy.mjs` | Builds and uploads `dist/` over FTPS | Deployment configuration only |

### `public/` — Static Assets Served As-Is

| File | Role |
|------|------|
| `public/favicon.svg` | Browser tab icon |
| `public/icons.svg` | SVG icon sprite sheet (if used) |

### `src/` — All Application Code

| File | Role | Key Detail |
|------|------|------------|
| `src/main.jsx` | Mounts `<App />`, loads fonts/CSS, and applies standalone-only zoom restrictions | Do NOT remove font imports |
| `src/App.jsx` | `/recipes` router basename and 4 routes (`/`, `/pizza`, `/crepe`, `/bechamel`) | Add new recipe routes here |
| `src/index.css` | Tailwind layers, RTL fonts, focus/reduced-motion rules, and responsive landscape styles | Do not remove Tailwind directives |

### `src/i18n/` — Localization

| File | Role |
|------|------|
| `src/i18n/I18nContext.jsx` | Detects and persists English/Persian; updates document language and direction |
| `src/i18n/translations.js` | All translated interface strings for every recipe |

### `src/data/` — Static Catalog

| File | Role |
|------|------|
| `src/data/foods.js` | Array of recipe entries (`id`, `name`, `tagline`, `route`, `image`, `status`) | Add new recipe entries here |

### `src/formulas/` — Pure Math Functions (Zero Dependencies)

| File | Role |
|------|------|
| `src/formulas/pizzaDough.js` | Pizza dough math: area→dough→flour→ingredients using baker's percentages | ⚠️ Be careful — constants are calibrated |
| `src/formulas/crepeRecipe.js` | Crepe math: egg-based scaling, crepe count→egg conversion, consistency check | ⚠️ Be careful — ratios are calibrated |
| `src/formulas/bechamelSauce.js` | Béchamel math: desired sauce amount→scaled ingredients | ⚠️ Be careful — ratios are calibrated |

### `src/hooks/` — Calculation Hooks (Bridge UI State → Formulas)

| File | Role |
|------|------|
| `src/hooks/usePizzaCalculator.js` | Takes mode + measurements → calls pizza formulas → returns recipe object. Uses `useMemo`. | Pattern to follow for new recipes |
| `src/hooks/useCrepeCalculator.js` | Takes mode + egg/crepe count + sweet → calls crepe formulas → returns recipe object. Uses `useMemo`. | Pattern to follow for new recipes |
| `src/hooks/useBechamelCalculator.js` | Takes desired sauce amount → calls Béchamel formula → returns recipe object. Uses `useMemo`. | Pattern to follow for new recipes |

### `src/components/` — UI Components

#### Common (Shared)
| File | Role | Used By |
|------|------|---------|
| `src/components/common/BackButton.jsx` | Back navigation button with ArrowLeft icon | All recipe screens |
| `src/components/common/BlobCard.jsx` | Responsive blob-shaped card wrapper with `shadow-soft` | All result cards |
| `src/components/common/Button.jsx` | Primary/secondary button variants | Available, not currently used |
| `src/components/common/ImagePlaceholder.jsx` | Shows `<img>` if provided, else Wheat icon placeholder | Catalog and recipe screens |
| `src/components/common/LanguageToggle.jsx` | Direction-neutral EN/FA switch with sliding highlight | App |

#### FoodList (Landing Page)
| File | Role |
|------|------|
| `src/components/FoodList/FoodListScreen.jsx` | Landing page — maps over `foods[]`, renders `FoodCard` grid |
| `src/components/FoodList/FoodCard.jsx` | Single recipe card — click navigates to recipe route. Handles active/inactive states |

#### Pizza (Dough Calculator)
| File | Role |
|------|------|
| `src/components/Pizza/PizzaScreen.jsx` | Parent — owns ALL state, orchestrates child components, calls `usePizzaCalculator` |
| `src/components/Pizza/ShapeModeSelector.jsx` | Radio group: Round / Rectangle / desired dough weight |
| `src/components/Pizza/RoundInputForm.jsx` | Diameter (cm) number input |
| `src/components/Pizza/RectangleInputForm.jsx` | Length + Width (cm) number inputs |
| `src/components/Pizza/DoughWeightInputForm.jsx` | Desired total dough weight (g) number input |
| `src/components/Pizza/YeastSlider.jsx` | Range slider 0.5%–3% with dynamic caption |
| `src/components/Pizza/RecipeResultCard.jsx` | Result display — ingredient rows with colored dots + total. Animates on change (respects reduced motion) |

#### Crepe (Batter Calculator)
| File | Role |
|------|------|
| `src/components/Crepe/CrepeScreen.jsx` | Parent — owns ALL state, orchestrates child components, calls `useCrepeCalculator` |
| `src/components/Crepe/CrepeModeSelector.jsx` | Segmented toggle: By Eggs / By Desired Crepes |
| `src/components/Crepe/EggInputForm.jsx` | Egg count number input, shows "1 egg ≈ 4–5 crepes" |
| `src/components/Crepe/CrepeCountInputForm.jsx` | Desired crepe count number input |
| `src/components/Crepe/SweetToggle.jsx` | Segmented toggle: Savory / Sweet |
| `src/components/Crepe/CrepeResultCard.jsx` | Result display — ingredients with Lucide icons + yield (crepes, batter/ml) + consistency tip. Animates on change |

#### Béchamel (Sauce Calculator)
| File | Role |
|------|------|
| `src/components/Bechamel/BechamelScreen.jsx` | Parent screen — owns desired sauce amount state |
| `src/components/Bechamel/SauceAmountInput.jsx` | Desired finished sauce amount input in milliliters |
| `src/components/Bechamel/BechamelResultCard.jsx` | Scaled ingredients and sauce yield display |

### `references/` — Learning Aids (NOT Imported)

| File | Role |
|------|------|
| `references/pizzaDough.js` | Annotated copy of pizzaDough.js with `console.log` examples |
| `references/crepeRecipe.js` | Annotated copy of crepeRecipe.js with `console.log` examples + all internal exports |

These exist purely for human study. They are **never imported** by the application. If you modify `src/formulas/`, you may want to update the corresponding reference file for consistency, but it's optional.

### `src/assets/`
| File | Role |
|------|------|
| `hero.png` | Hero image asset |
| `react.svg` | React logo (boilerplate, may not be used) |
| `vite.svg` | Vite logo (boilerplate, may not be used) |

---

## 5. Architecture Pattern

```
User Input (components)
    │
    ▼
Screen State (useState in the feature screen)
    │
    ▼
Calculation Hook (feature-specific, memoized with useMemo)
    │  ── useMemo: only recalculates when inputs change
    ▼
Pure Formula Functions (src/formulas/*.js)
    │  ── Math only, no React, no side effects
    ▼
Result Object
    │
    ▼
Feature Result Card Component
    │  ── Renders the recipe, animates on change
    ▼
User Sees Recipe
```

**Key principle:** Formulas are pure. Hooks are thin wrappers that call formulas with UI state. Screens are orchestrators that own state and compose child components.

---

## 6. Key Conventions

### Component Patterns
- All components use **default exports** (`export default function ComponentName`)
- Props are destructured in the function signature
- Every component file contains exactly ONE component
- Components are organized by feature folder (Pizza/, Crepe/, Bechamel/, FoodList/, common/)

### State Management
- Each recipe screen is the **single owner of all state** for its feature
- State is lifted to the screen level, never shared between screens
- No global state, no context, no Redux
- Input values are stored as **strings** (from `<input>` elements), parsed to numbers in hooks

### Styling Conventions
- All styling via Tailwind utility classes — no separate CSS files
- Custom design tokens are defined in `tailwind.config.cjs`:
  - Colors: `cream-50`, `cream-100`, `orange-500`, `orange-700`, `espresso-900`
  - Fonts: `font-display` (Fredoka), `font-body` (Nunito Sans)
  - Border radius: `rounded-blob` (asymmetric organic shape)
  - Shadow: `shadow-soft` (orange-tinted)
  - Animations: `animate-rise`, `animate-cross-fade`
- Focus visible: All interactive elements use `focus-visible:ring-2 focus-visible:ring-orange-500`
- Numbers use `tabular-nums` for aligned digits
- Transition durations are kept tight: 150ms for colors, 180ms for animations
- Mobile layouts reserve space for the fixed language control and use smaller hero/card sizing
- Short-landscape layouts reduce vertical space; safe-area insets protect notched devices
- `LanguageToggle` keeps `dir="ltr"` so page-level RTL never reverses EN/FA positions

### Accessibility
- Radio groups use `role="radiogroup"` with `role="radio"` + `aria-checked` on children
- Cards acting as buttons have `role="button"`, `tabIndex`, keyboard handlers
- Error messages use `role="alert"`
- Results use `aria-live="polite"` for screen reader announcements
- `prefers-reduced-motion` is checked in animated components — animations are skipped if user prefers reduced motion
- CSS `@media (prefers-reduced-motion: reduce)` disables all transitions/animations globally

### Validation
- Input validation is a pure function: `validateInput(rawValue)` → returns `null` (valid) or error string
- Validation lives in the screen component, passed as `error` prop to input components

---

## 7. Formula Constants — Do Not Change Lightly

### Pizza Dough Constants
```
DOUGH_G_PER_CM2 = 0.554    // Grams of dough needed per cm² of pizza area
FLOUR_RATIO      = 0.607   // Flour is 60.7% of total dough weight
Baker's % (flour = 100%):
  Water:    60%
  Salt:     1.6%
  Olive Oil: 1.6%
  Yeast:    1.6% (default, adjustable via slider 0.5%–3%)
```

### Crepe Batter Constants (per 1 egg)
```
Flour:  60g
Milk:   180ml
Butter: 15g
Salt:   0.5g
Sugar:  5g  (optional — only when sweet mode)
Vanilla: 0.5g (optional — only when sweet mode)
Yield:  ~4.5 crepes per egg
Batter: ~60ml per crepe
```

### Béchamel Sauce Constants (per 1000ml desired sauce)
```
Milk:         1000ml
Butter:       80g
Flour:        80g
Salt:         8g
Black Pepper: 1g
Nutmeg:       0.5g
```

These numbers represent real baking ratios. Changing them changes the recipe output. Only modify if you know the baking science behind the change.

---

## 8. How to Add a New Recipe (Step-by-Step)

Follow the exact pattern established by Pizza, Crepe, and Béchamel:

1. **`src/data/foods.js`** — Add a new entry to the `foods` array:
   ```js
   { id: 'newrecipe', name: 'New Recipe', tagline: '...', route: '/newrecipe', image: null, status: 'active' }
   ```

2. **`src/formulas/newRecipe.js`** — Create pure math functions with your constants and exported recipe calculator functions. No React imports. No side effects. Just math.

3. **`src/hooks/useNewRecipeCalculator.js`** — Create a hook that:
   - Takes input params as a single object
   - Uses `useMemo` (import from React)
   - Imports formula functions from `../formulas/newRecipe.js`
   - Returns the recipe object (or `null` if inputs are invalid)

4. **`src/components/NewRecipe/`** — Create a folder with:
   - `NewRecipeScreen.jsx` — Parent screen (owns state, orchestrates children, calls hook)
   - Input form components as needed (mode selector, number inputs, toggles, sliders)
   - `NewRecipeResultCard.jsx` — Result display (wrap in BlobCard, animate on change)

5. **`src/App.jsx`** — Add:
   - Import: `import NewRecipeScreen from './components/NewRecipe/NewRecipeScreen'`
   - Route: `<Route path="/newrecipe" element={<NewRecipeScreen />} />`

---

## 9. What NOT to Do

- ❌ Don't import from `references/` — those files are for humans, not the app
- ❌ Don't add state management libraries — the useState-per-screen pattern is intentional
- ❌ Don't move formula logic into components or hooks — keep formulas pure and separate
- ❌ Don't remove font imports from `main.jsx` — they're the design system foundation
- ❌ Don't change `DOUGH_G_PER_CM2`, `FLOUR_RATIO`, or `BAKERS` constants without understanding baker's percentages
- ❌ Don't create CSS files — use Tailwind utility classes exclusively
- ❌ Don't skip accessibility attributes — `role`, `aria-*`, `tabIndex`, keyboard handlers are required
- ❌ Don't remove `useMemo` from hooks — it prevents infinite re-render loops
- ❌ Don't use class components — this project uses functional components exclusively
- ❌ Don't remove the `/recipes/` Vite base or `/recipes` router basename unless the deployment location also changes
- ❌ Don't disable zoom in normal browser mode — the restriction is intentionally standalone/PWA-only

---

## 10. Quick Debugging Checklist

| Symptom | Likely Cause | Check |
|---------|-------------|-------|
| Recipe doesn't update | Input is empty string or NaN | `parseFloat('')` returns `NaN` — hooks return `null` for invalid inputs |
| Animation doesn't play | User has reduced motion preference | `prefersReducedMotion.current` flag |
| Component not rendering | Route not added in App.jsx | Check `src/App.jsx` Routes |
| Tailwind class not working | Class not in content paths | `tailwind.config.cjs` content: `"./src/**/*.{js,ts,jsx,tsx}"` |
| Font not loading | Font import missing | Check `src/main.jsx` for `@fontsource/*` imports |
| Lint error | React hooks rules violated | Hooks must be at top level, not in conditions/loops |
| Build fails | Missing dependency | Run `npm install` |
| Production page is blank | Hosting path differs from asset/router base | Align Vite `base`, Router `basename`, and upload directory |
| Language toggle reverses in Persian | Toggle inherited page RTL | Keep `dir="ltr"` on `LanguageToggle` |

---

## 11. Current Project Status (Static Snapshot)

- **Active Recipes:** Pizza Dough, Crepe Batter, Béchamel Sauce (3 total)
- **Routes:** `/` (food list), `/pizza`, `/crepe`, `/bechamel` (4 total)
- **Common Components:** BackButton, BlobCard, Button, ImagePlaceholder, LanguageToggle (5 total)
- **Shared Hooks:** usePizzaCalculator, useCrepeCalculator, useBechamelCalculator (3 total)
- **Formula Modules:** pizzaDough.js, crepeRecipe.js, bechamelSauce.js (3 total)
- **Images:** Placeholder only — `food.image` is `null` for all entries (real photos pending)
- **Testing:** No test framework configured yet
- **Languages:** English and Persian with RTL support
- **Responsive behavior:** Mobile-first, desktop two-column recipes, short-landscape optimization, and safe-area positioning
- **PWA behavior:** Zoom disabled only in standalone mode
- **Deployment:** `npm run deploy` builds and uploads over FTPS to `public_html/recipes`
- **Production base:** `/recipes/`
- **License:** MIT
