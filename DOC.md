# DOC.md — Pizza Recipe App: File Relationships & Architecture

This document maps how every file in this project connects to every other file.  
Read this to understand the full dependency graph without tracing imports manually.

---

## 1. Entry Point Chain

```
index.html
  └─ <div id="root">                          ← React mount target
  └─ <script type="module" src="/src/main.jsx">
       │
       └─ src/main.jsx
            ├─ imports @fontsource/fredoka/*   ← Font loading (500, 600 weights)
            ├─ imports @fontsource/nunito-sans/* ← Font loading (400, 600, 700 weights)
            ├─ imports ./index.css              ← Tailwind base + custom layers
            ├─ imports ./App.jsx                ← Root component
            └─ createRoot(document.getElementById('root')).render(<App />)
                 │
                 └─ src/App.jsx
                      ├─ imports react-router-dom (BrowserRouter, Routes, Route)
                      ├─ imports FoodListScreen from ./components/FoodList/FoodListScreen
                      ├─ imports PizzaScreen    from ./components/Pizza/PizzaScreen
                      ├─ imports CrepeScreen    from ./components/Crepe/CrepeScreen
                      │
                      └─ Renders:
                           <BrowserRouter>
                             <Routes>
                               "/"       → <FoodListScreen />
                               "/pizza"  → <PizzaScreen />
                               "/crepe"  → <CrepeScreen />
                             </Routes>
                           </BrowserRouter>
```

---

## 2. Route → Screen Mapping

| Route      | Screen Component                    | What It Does                          |
|------------|-------------------------------------|---------------------------------------|
| `/`        | `src/components/FoodList/FoodListScreen.jsx` | Landing page — grid of recipe cards   |
| `/pizza`   | `src/components/Pizza/PizzaScreen.jsx`       | Pizza dough calculator                |
| `/crepe`   | `src/components/Crepe/CrepeScreen.jsx`       | Crepe batter calculator               |

---

## 3. Pizza Dough Feature — Full Data Flow

```
                      ┌─────────────────────────────────────┐
                      │         src/App.jsx                  │
                      │   Route "/pizza" → <PizzaScreen />   │
                      └──────────────┬──────────────────────┘
                                     │
                                     ▼
                      src/components/Pizza/PizzaScreen.jsx
                      ┌──────────────────────────────────────┐
                      │ STATE:                                │
                      │   mode:      'round'|'rectangle'|'doughWeight'
                      │   diameter:  string                   │
                      │   length:    string                   │
                      │   width:     string                   │
                      │   doughWeight:string                  │
                      │   yeastPct:  number (default 1.6)     │
                      │                                       │
                      │ IMPORTS & USES:                       │
                      │   ├─ BackButton (common)              │
                      │   ├─ ImagePlaceholder (common)        │
                      │   ├─ ShapeModeSelector                │
                      │   ├─ RoundInputForm                   │
                      │   ├─ RectangleInputForm               │
                      │   ├─ DoughWeightInputForm             │
                      │   ├─ YeastSlider                      │
                      │   ├─ RecipeResultCard                 │
                      │   └─ usePizzaCalculator hook ─────────┼──────┐
                      └──────────────────────────────────────┘      │
                                                                    │
    PizzaScreen Child Components (all in src/components/Pizza/):    │
    ┌─────────────────────────────────────────────────────────┐     │
    │ ShapeModeSelector.jsx                                   │     │
    │   Props: mode, onChange                                 │     │
    │   Renders 3 radio buttons: Round | Rectangle | Flour    │     │
    │                                                         │     │
    │ RoundInputForm.jsx                                      │     │
    │   Props: diameter, onChange, error                      │     │
    │   Single number input for diameter (cm)                 │     │
    │                                                         │     │
    │ RectangleInputForm.jsx                                  │     │
    │   Props: length, width, onChangeLength, onChangeWidth,  │     │
    │          error                                          │     │
    │   Two number inputs: length + width (cm)                │     │
    │                                                         │     │
    │ DoughWeightInputForm.jsx                                │     │
    │   Props: doughWeight, onChange, error                   │     │
    │   Single number input for desired dough weight (g)      │     │
    │                                                         │     │
    │ YeastSlider.jsx                                         │     │
    │   Props: yeastPct, onChange                             │     │
    │   Range slider 0.5%–3%, with caption text               │     │
    │                                                         │     │
    │ RecipeResultCard.jsx                                    │     │
    │   Props: recipe (object from hook)                      │     │
    │   Renders ingredient rows + total, animated on change   │     │
    │   Uses: BlobCard (common)                               │     │
    └─────────────────────────────────────────────────────────┘     │
                                                                    │
                                                                    ▼
                      src/hooks/usePizzaCalculator.js
                      ┌──────────────────────────────────────┐
                      │ Input: { mode, diameter, length,      │
                      │          width, doughWeight, yeastPct }│
                      │                                       │
                      │ Logic:                                │
                      │   mode='round':     flourFromDough(   │
                      │                      doughFromRoundPizza(diameter))│
                      │   mode='rectangle': flourFromDough(   │
                      │                      doughFromRectanglePizza(l,w))│
                      │   mode='doughWeight': recipe from the │
                      │                      desired total     │
                      │   Then: recipeFromFlour(flour, yeast%)│
                      │                                       │
                      │ Uses useMemo for memoization          │
                      │                                       │
                      │ Imports from:                         │
                      │   ../formulas/pizzaDough.js ──────────┼──────┐
                      └──────────────────────────────────────┘      │
                                                                    │
                                                                    ▼
                      src/formulas/pizzaDough.js
                      ┌──────────────────────────────────────┐
                      │ CONSTANTS:                            │
                      │   DOUGH_G_PER_CM2 = 0.554             │
                      │   FLOUR_RATIO      = 0.607            │
                      │   BAKERS = {                          │
                      │     water:    0.60   (60%)            │
                      │     salt:     0.016  (1.6%)           │
                      │     oliveOil: 0.016  (1.6%)           │
                      │     yeast:    0.016  (1.6% default)   │
                      │   }                                   │
                      │                                       │
                      │ INTERNAL (pure math):                  │
                      │   circleArea(diameter)                │
                      │   rectArea(length, width)             │
                      │   areaToDough(area)                   │
                      │   doughToFlour(dough)                 │
                      │   flourToTotalDough(flour, yeast)     │
                      │                                       │
                      │ EXPORTED (rounded wrappers):           │
                      │   doughFromArea(areaCm2)              │
                      │   doughFromRoundPizza(diameterCm)     │
                      │   doughFromRectanglePizza(l, w)       │
                      │   flourFromDough(doughGrams)          │
                      │   recipeFromFlour(flourGrams, yeast%) │
                      └──────────────────────────────────────┘

  DATA PATH (Round pizza example):
    30 cm diameter
    → circleArea(30) = π × 15² = 706.86 cm²
    → areaToDough(706.86) = 706.86 × 0.554 = 391.6g dough
    → doughToFlour(391.6) = 391.6 × 0.607 = 237.7g flour
    → recipeFromFlour(237.7, 0.016):
        flour: 238g, water: 143g, salt: 4g, oliveOil: 4g, yeast: 4g
        totalDough: 393g
```

---

## 4. Crepe Batter Feature — Full Data Flow

```
                      ┌─────────────────────────────────────┐
                      │         src/App.jsx                  │
                      │   Route "/crepe" → <CrepeScreen />   │
                      └──────────────┬──────────────────────┘
                                     │
                                     ▼
                      src/components/Crepe/CrepeScreen.jsx
                      ┌──────────────────────────────────────┐
                      │ STATE:                                │
                      │   mode:          'eggs'|'crepes'      │
                      │   eggCount:      string               │
                      │   desiredCrepes: string               │
                      │   sweet:         boolean              │
                      │                                       │
                      │ IMPORTS & USES:                       │
                      │   ├─ BackButton (common)              │
                      │   ├─ ImagePlaceholder (common)        │
                      │   ├─ CrepeModeSelector                │
                      │   ├─ EggInputForm                     │
                      │   ├─ CrepeCountInputForm              │
                      │   ├─ SweetToggle                      │
                      │   ├─ CrepeResultCard                  │
                      │   └─ useCrepeCalculator hook ─────────┼──────┐
                      └──────────────────────────────────────┘      │
                                                                    │
    CrepeScreen Child Components (all in src/components/Crepe/):    │
    ┌─────────────────────────────────────────────────────────┐     │
    │ CrepeModeSelector.jsx                                   │     │
    │   Props: mode, onChange                                 │     │
    │   Segmented toggle: By Eggs | By Desired Crepes         │     │
    │                                                         │     │
    │ EggInputForm.jsx                                        │     │
    │   Props: eggCount, onChange, error                      │     │
    │   Number input for eggs, shows "1 egg ≈ 4–5 crepes"     │     │
    │                                                         │     │
    │ CrepeCountInputForm.jsx                                 │     │
    │   Props: desiredCrepes, onChange, error                 │     │
    │   Number input for desired crepe count                  │     │
    │                                                         │     │
    │ SweetToggle.jsx                                         │     │
    │   Props: sweet, onChange                                │     │
    │   Segmented toggle: Savory | Sweet                      │     │
    │                                                         │     │
    │ CrepeResultCard.jsx                                     │     │
    │   Props: recipe (object from hook)                      │     │
    │   Renders: ingredients (with Lucide icons), yield info, │     │
    │   consistency tip, animated on change                   │     │
    │   Uses: BlobCard (common)                               │     │
    └─────────────────────────────────────────────────────────┘     │
                                                                    │
                                                                    ▼
                      src/hooks/useCrepeCalculator.js
                      ┌──────────────────────────────────────┐
                      │ Input: { mode, eggCount,             │
                      │          desiredCrepes, sweet }       │
                      │                                       │
                      │ Logic:                                │
                      │   mode='eggs':   recipeForEggs(       │
                      │                   eggs, {sweet})      │
                      │   mode='crepes': recipeForCrepeCount( │
                      │                   count, {sweet})     │
                      │                                       │
                      │ Uses useMemo for memoization          │
                      │                                       │
                      │ Imports from:                         │
                      │   ../formulas/crepeRecipe.js ─────────┼──────┐
                      └──────────────────────────────────────┘      │
                                                                    │
                                                                    ▼
                      src/formulas/crepeRecipe.js
                      ┌──────────────────────────────────────┐
                      │ CONSTANTS (per 1 egg):                │
                      │   BASE = {                            │
                      │     egg:    1                         │
                      │     flour:  60g                       │
                      │     milk:   180ml                     │
                      │     butter: 15g                       │
                      │     salt:   0.5g                      │
                      │     sugar:  5g    (optional)          │
                      │     vanilla:0.5g  (optional)          │
                      │   }                                   │
                      │   CREPES_PER_BATCH = 4.5              │
                      │   BATTER_PER_CREPE  = 60ml            │
                      │                                       │
                      │ INTERNAL:                             │
                      │   scaleByEggs(eggCount)               │
                      │   totalBatterVolume(eggs)             │
                      │   eggsToCrepes(eggs)                  │
                      │   crepesToEggs(desiredCrepes)         │
                      │                                       │
                      │ EXPORTED:                             │
                      │   recipeForEggs(eggs, {sweet})        │
                      │   recipeForCrepeCount(count, options) │
                      │   checkConsistency(flour, milk)       │
                      └──────────────────────────────────────┘
```

---

## 5. Shared / Common Components

All in `src/components/common/` — used by multiple screens.

| Component             | Used By                                      | What It Does                                    |
|-----------------------|----------------------------------------------|-------------------------------------------------|
| `BackButton.jsx`      | `PizzaScreen`, `CrepeScreen`                 | Styled back nav button, uses `useNavigate()`    |
| `BlobCard.jsx`        | `RecipeResultCard`, `CrepeResultCard`         | Rounded blob-shaped card with soft shadow       |
| `Button.jsx`          | *Available but not currently used in screens* | Primary/secondary button variants               |
| `ImagePlaceholder.jsx`| `FoodCard`, `PizzaScreen`, `CrepeScreen`      | Shows image or a Wheat icon placeholder         |

### Dependency: Lucide React Icons
- `BackButton` → `ArrowLeft`
- `ImagePlaceholder` → `Wheat`
- `CrepeResultCard` → `Wheat`, `Droplet`, `Egg`, `CookingPot`

---

## 6. Data Layer

### `src/data/foods.js`
Defines the recipe catalog. Each entry has:
- `id` — unique key
- `name` — display name
- `tagline` — short description
- `route` — React Router path
- `image` — `null` for now (placeholder ready)
- `status` — `'active'` or inactive (inactive shows "Coming soon" badge)

Consumed ONLY by `FoodListScreen.jsx` → passed to `FoodCard.jsx`.

---

## 7. Config Files — What Each Does

| File                  | Role                                                             |
|-----------------------|------------------------------------------------------------------|
| `package.json`        | Project metadata, scripts, dependencies                          |
| `vite.config.js`      | Vite bundler config — registers `@vitejs/plugin-react`           |
| `tailwind.config.cjs` | Tailwind theme: custom colors (`cream`, `orange`, `espresso`), fonts (`Fredoka`, `Nunito Sans`), `rounded-blob`, `shadow-soft`, animations (`rise`, `cross-fade`) |
| `postcss.config.cjs`  | PostCSS pipeline: `tailwindcss` → `autoprefixer`                 |
| `.oxlintrc.json`      | Linter config: `react/rules-of-hooks` (error), `react/only-export-components` (warn) |
| `.gitignore`          | Excludes `node_modules`, `dist`, editor configs, logs            |

### CSS Entry: `src/index.css`
- `@tailwind base/components/utilities` — standard Tailwind directives
- `@layer base` — body defaults (`bg-cream-50`, `text-espresso-900`, `font-body`), custom focus ring, reduced-motion respect
- `@layer utilities` — `.tabular-nums` utility class

---

## 8. References Directory

`references/` contains **annotated, self-contained copies** of the formula files.  
These are NOT imported by the app. They exist as learning aids — they include `console.log` examples showing sample outputs.

| Reference File              | Corresponding Source File         | Difference                          |
|-----------------------------|-----------------------------------|-------------------------------------|
| `references/pizzaDough.js`  | `src/formulas/pizzaDough.js`      | Has `console.log` examples at bottom (23cm, 30cm, 30×40cm, 500g flour recipes) |
| `references/crepeRecipe.js` | `src/formulas/crepeRecipe.js`     | Has `console.log` examples + re-exports all internal functions for exploration |

---

## 9. Complete Import Dependency Graph

```
index.html
  └── src/main.jsx
        ├── @fontsource/fredoka/500.css
        ├── @fontsource/fredoka/600.css
        ├── @fontsource/nunito-sans/400.css
        ├── @fontsource/nunito-sans/600.css
        ├── @fontsource/nunito-sans/700.css
        ├── src/index.css
        │     └── tailwind.config.cjs (via @tailwind directives)
        │           └── postcss.config.cjs (build pipeline)
        └── src/App.jsx
              ├── react-router-dom
              ├── src/components/FoodList/FoodListScreen.jsx
              │     ├── src/data/foods.js
              │     └── src/components/FoodList/FoodCard.jsx
              │           └── src/components/common/ImagePlaceholder.jsx
              │                 └── lucide-react (Wheat)
              ├── src/components/Pizza/PizzaScreen.jsx
              │     ├── src/components/common/BackButton.jsx
              │     │     └── lucide-react (ArrowLeft)
              │     ├── src/components/common/ImagePlaceholder.jsx
              │     ├── src/components/Pizza/ShapeModeSelector.jsx
              │     ├── src/components/Pizza/RoundInputForm.jsx
              │     ├── src/components/Pizza/RectangleInputForm.jsx
              │     ├── src/components/Pizza/DoughWeightInputForm.jsx
              │     ├── src/components/Pizza/YeastSlider.jsx
              │     ├── src/components/Pizza/RecipeResultCard.jsx
              │     │     └── src/components/common/BlobCard.jsx
              │     └── src/hooks/usePizzaCalculator.js
              │           └── src/formulas/pizzaDough.js
              └── src/components/Crepe/CrepeScreen.jsx
                    ├── src/components/common/BackButton.jsx
                    ├── src/components/common/ImagePlaceholder.jsx
                    ├── src/components/Crepe/CrepeModeSelector.jsx
                    ├── src/components/Crepe/EggInputForm.jsx
                    ├── src/components/Crepe/CrepeCountInputForm.jsx
                    ├── src/components/Crepe/SweetToggle.jsx
                    ├── src/components/Crepe/CrepeResultCard.jsx
                    │     ├── src/components/common/BlobCard.jsx
                    │     └── lucide-react (Wheat, Droplet, Egg, CookingPot)
                    └── src/hooks/useCrepeCalculator.js
                          └── src/formulas/crepeRecipe.js
```

---

## 10. Summary: Architectural Layers

```
┌─────────────────────────────────────┐
│  Layer 4: UI Components (src/components/)  │  ← React components, Tailwind styling
├─────────────────────────────────────┤
│  Layer 3: State + Calculation Hooks │  ← usePizzaCalculator, useCrepeCalculator
│            (src/hooks/)             │     React state → pure formula calls
├─────────────────────────────────────┤
│  Layer 2: Pure Formula Functions    │  ← Math only, zero dependencies
│            (src/formulas/)          │     Constants + arithmetic
├─────────────────────────────────────┤
│  Layer 1: Data (src/data/)          │  ← Static recipe catalog
└─────────────────────────────────────┘

External: Config files (.cjs, .json) — build, styling, linting infrastructure
References: references/ — annotated formula copies for human study (not imported)
