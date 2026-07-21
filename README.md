# 🍕 Pizza Recipe App

**A single-page React application that calculates ingredient recipes for baking — pizza dough and crepe batter.** Enter your measurements, get exact grams in real time.

---

## ✨ Features

### Pizza Dough Calculator
- **Three input modes:** Round pizza (diameter), Rectangle pizza (length × width), or desired total dough weight
- **Béchamel scaling:** Enter the desired finished sauce amount to calculate milk, roux, and seasonings
- **Yeast slider** (0.5%–3%) with live caption — slow rise, standard rise, or same-day fast rise
- **Baker's percentage math** — flour is 100%, water 60%, salt 1.6%, olive oil 1.6%, yeast adjustable
- **Live recipe result** — flour, water, salt, olive oil, yeast in grams + total dough weight

### Crepe Batter Calculator
- **Two input modes:** By number of eggs, or by desired crepe count (auto-converts)
- **Savory / Sweet toggle** — sweet mode adds sugar + vanilla to the recipe
- **Yield estimation** — estimated crepes, batter per crepe (ml), total batter volume
- **Consistency tip** — tells you if batter is too thick or thin at the current ratio

### General
- 🎨 **Food-themed design system** — cream/warm colors, organic blob shapes, soft shadows
- ♿ **Accessible** — full keyboard navigation, ARIA roles, screen reader announcements, `prefers-reduced-motion` support
- 📱 **Responsive** — mobile-first, two-pane layout on desktop
- ⚡ **Instant updates** — recipes recalculate live as you type, with subtle rise animations
- 📦 **Zero backend** — everything runs in the browser, no API calls, no database

---

## 🛠 Tech Stack

| Technology        | Purpose               | Version   |
|-------------------|-----------------------|-----------|
| React             | UI framework          | ^19.2.7   |
| Vite              | Build tool / dev server | ^8.1.1  |
| React Router DOM  | Client-side routing   | ^7.18.1   |
| Tailwind CSS      | Utility-first styling | ^3.4.19   |
| Lucide React      | Icon library          | ^1.24.0   |
| PostCSS + Autoprefixer | CSS processing     | ^8.5.16   |
| oxlint            | Linting               | ^1.71.0   |
| Fredoka + Nunito Sans | Typography        | ^5.x      |

---

## 🚀 Getting Started

```bash
# Clone the repository
git clone <repo-url>
cd pizza-recipe-app

# Install dependencies
npm install

# Start dev server (with hot reload)
npm run dev

# Open in browser — usually http://localhost:3000
```

### Other commands

```bash
npm run build     # Production build → dist/
npm run preview   # Preview the production build locally
npm run lint      # Run oxlint
```

---

## 📁 Project Structure

```
pizza-recipe-app/
├── index.html                   # HTML entry point with <div id="root">
├── package.json                 # Dependencies & scripts
├── vite.config.js               # Vite configuration
├── tailwind.config.cjs          # Custom theme tokens (colors, fonts, shadows, animations)
├── postcss.config.cjs           # PostCSS pipeline
├── .oxlintrc.json               # Linter rules
├── .gitignore
├── DOC.md                       # 📖 File relationship map & architecture diagrams
├── AGENTS.md                    # 🤖 AI agent onboarding guide
├── README.md                    # 📘 This file
│
├── public/
│   ├── favicon.svg              # Browser tab icon
│   └── icons.svg                # Icon sprite sheet
│
├── references/                  # 📚 Learning aids (NOT imported by the app)
│   ├── pizzaDough.js            # Annotated formula with console.log examples
│   └── crepeRecipe.js           # Annotated formula with console.log examples
│
└── src/
    ├── main.jsx                 # React entry — mounts <App />, loads fonts & CSS
    ├── App.jsx                  # Router — 3 routes: /, /pizza, /crepe
    ├── index.css                # Tailwind directives + body styles + focus ring + reduced motion
    │
    ├── data/
    │   └── foods.js             # Recipe catalog (id, name, tagline, route, image, status)
    │
    ├── formulas/                # 🧮 Pure math — no React, no side effects
    │   ├── pizzaDough.js        # Area→dough→flour→ingredients (baker's percentages)
    │   └── crepeRecipe.js       # Egg-based scaling + consistency checks
    │
    ├── hooks/                   # 🔗 Bridge: UI state → formula functions
    │   ├── usePizzaCalculator.js # Memoized pizza recipe calculation
    │   └── useCrepeCalculator.js # Memoized crepe recipe calculation
    │
    ├── components/
    │   ├── common/              # 🔄 Shared components
    │   │   ├── BackButton.jsx
    │   │   ├── BlobCard.jsx
    │   │   ├── Button.jsx
    │   │   └── ImagePlaceholder.jsx
    │   │
    │   ├── FoodList/            # 🏠 Landing page
    │   │   ├── FoodListScreen.jsx
    │   │   └── FoodCard.jsx
    │   │
    │   ├── Pizza/                # 🍕 Dough calculator
    │   │   ├── PizzaScreen.jsx        # Parent — owns all state
    │   │   ├── ShapeModeSelector.jsx  # Round / Rectangle / Dough weight
    │   │   ├── RoundInputForm.jsx     # Diameter input
    │   │   ├── RectangleInputForm.jsx # Length + Width inputs
    │   │   ├── DoughWeightInputForm.jsx # Desired dough weight input
    │   │   ├── YeastSlider.jsx        # 0.5%–3% slider
    │   │   └── RecipeResultCard.jsx   # Result display (animated)
    │   │
    │   └── Crepe/                # 🥞 Batter calculator
    │       ├── CrepeScreen.jsx        # Parent — owns all state
    │       ├── CrepeModeSelector.jsx  # By Eggs / By Desired Crepes
    │       ├── EggInputForm.jsx       # Egg count input
    │       ├── CrepeCountInputForm.jsx # Crepe count input
    │       ├── SweetToggle.jsx        # Savory / Sweet toggle
    │       └── CrepeResultCard.jsx    # Result display (animated)
    │
    └── assets/
        ├── hero.png
        ├── react.svg
        └── vite.svg
```

---

## 🧠 How It Works — Data Flow

```
User Input (forms/toggles/sliders)
    │
    ▼
Screen State (useState in PizzaScreen / CrepeScreen)
    │  ← Values stored as strings from <input> elements
    ▼
Calculation Hook (usePizzaCalculator / useCrepeCalculator)
    │  ← Parses strings to numbers, validates, uses useMemo
    ▼
Pure Formula Functions (src/formulas/*.js)
    │  ← Math only: geometry, baker's percentages, scaling
    ▼
Result Object (ingredients + yield data)
    │
    ▼
Result Card Component (RecipeResultCard / CrepeResultCard)
    │  ← Renders ingredient rows, animates on change
    ▼
User Sees Recipe
```

Every feature follows this 4-layer pattern: **Component → Hook → Formula → Display.**  
Formulas have zero dependencies (no React imports) — they're pure arithmetic.  
Hooks are thin wrappers that `useMemo`-ize formula calls based on UI state.

---

## 🔢 The Math

### Pizza Dough

| Constant       | Value   | Meaning                                  |
|----------------|---------|------------------------------------------|
| `DOUGH_G_PER_CM²` | 0.554 | Grams of dough per square centimeter     |
| `FLOUR_RATIO`     | 0.607 | Flour is 60.7% of total dough weight     |

**Baker's percentages** (relative to flour = 100%):

| Ingredient | Percentage | Example (500g flour) |
|------------|------------|----------------------|
| Water      | 60%        | 300g                 |
| Salt       | 1.6%       | 8g                   |
| Olive Oil  | 1.6%       | 8g                   |
| Yeast      | 1.6% (adjustable 0.5%–3%) | 8g        |

**Example:** 30cm round pizza → 706.86 cm² → 391.6g dough → 237.7g flour → recipe: 238g flour, 143g water, 4g salt, 4g oil, 4g yeast = 393g total.

### Crepe Batter (per 1 egg)

| Ingredient | Per Egg | 2 Eggs  | 3 Eggs  |
|------------|---------|---------|---------|
| Flour      | 60g     | 120g    | 180g    |
| Milk       | 180ml   | 360ml   | 540ml   |
| Butter     | 15g     | 30g     | 45g     |
| Salt       | 0.5g    | 1g      | 1.5g    |
| Sugar      | 5g (sweet only) | 10g | 15g |
| Vanilla    | 0.5g (sweet only) | 1g | 1.5g |

- Yield: ~4.5 crepes per egg, ~60ml batter per crepe
- Consistency: ideal ratio is ~3:1 milk-to-flour by weight

---

## 🎨 Design System

Custom tokens defined in `tailwind.config.cjs`:

| Category   | Token           | Value                                               |
|------------|-----------------|-----------------------------------------------------|
| **Colors** | `cream-50`      | `#FFF9F2` (background)                              |
|            | `cream-100`     | `#FFF1DE` (card backgrounds)                        |
|            | `orange-500`    | `#F1873D` (primary accent)                          |
|            | `orange-700`    | `#C9631E` (hover/active states)                     |
|            | `espresso-900`  | `#4A3226` (text color)                              |
| **Fonts**  | `font-display`  | Fredoka (500, 600) — headings                       |
|            | `font-body`     | Nunito Sans (400, 600, 700) — body text             |
| **Radius** | `rounded-blob`  | `2.5rem 2rem 3rem 2rem / 2rem 3rem 2rem 2.5rem` — asymmetric organic shape |
| **Shadow** | `shadow-soft`   | `0 12px 28px -10px rgba(241, 135, 61, 0.25)` — orange-tinted |
| **Animations** | `animate-rise` | 180ms scale-up + fade-in                           |
|            | `animate-cross-fade` | 150ms opacity transition                      |

---

## ♿ Accessibility

- All radio groups use `role="radiogroup"` with `role="radio"` + `aria-checked`
- Cards acting as buttons have `role="button"`, `tabIndex={0}`, Enter/Space keyboard handlers
- Error messages use `role="alert"`
- Result cards use `aria-live="polite"` for screen reader announcements
- `prefers-reduced-motion` is checked in animated components — animations are skipped globally if the user prefers reduced motion
- All interactive elements have `focus-visible:ring-2 focus-visible:ring-orange-500`

---

## 📚 For AI Agents & Developers

Two companion docs are provided:

- **[AGENTS.md](./AGENTS.md)** — Read this first if you're an AI agent (or new developer). Contains: file map, architecture pattern, conventions, do's & don'ts, formula constants, debugging checklist, and how to add new recipes.
- **[DOC.md](./DOC.md)** — Visual dependency graph showing how every file connects. Includes ASCII diagrams, data flow traces for each feature, and a full import tree.

---

## 🔧 Adding a New Recipe

Follow the 5-step pattern:

1. **`src/data/foods.js`** — Add entry to `foods` array
2. **`src/formulas/newRecipe.js`** — Create pure math functions
3. **`src/hooks/useNewRecipeCalculator.js`** — Create memoized hook bridging UI state → formulas
4. **`src/components/NewRecipe/`** — Create folder with `NewRecipeScreen.jsx`, input components, and `NewRecipeResultCard.jsx`
5. **`src/App.jsx`** — Import screen + add `<Route>`

Detailed instructions in [AGENTS.md](./AGENTS.md), Section 8.

---

## 📄 License

Private project — not yet licensed.

---

**Happy baking!** 🍕🥞
