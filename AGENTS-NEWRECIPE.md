# AGENTS-NEWRECIPE.md - Adding A New Recipe

Use this guide when the task is: "add a new recipe" or "add a new calculator" to this app.
It is intentionally shorter than `AGENTS.md`; read this first, then inspect only the nearby example files you need.

## Current Pattern

This is a client-side React/Vite recipe calculator app. Each recipe has:

- One entry in `src/data/foods.js`
- One route in `src/App.jsx`
- One pure formula file in `src/formulas/`
- One calculation hook in `src/hooks/`
- One feature folder in `src/components/<RecipeName>/`
- English and Persian strings in `src/i18n/translations.js`
- Optional image in `public/imgs/`, referenced from `src/data/foods.js`

Do not add APIs, databases, backend routes, global state libraries, or CSS files.

## Files To Touch

For a new recipe named "Pancake", use names like:

- `src/formulas/pancakeRecipe.js`
- `src/hooks/usePancakeCalculator.js`
- `src/components/Pancake/PancakeScreen.jsx`
- `src/components/Pancake/PancakeResultCard.jsx`
- `src/components/Pancake/<InputName>.jsx`
- `src/data/foods.js`
- `src/App.jsx`
- `src/i18n/translations.js`
- `public/imgs/pancake.jpg` if an image exists

## Data Entry

Update `src/data/foods.js`.

Add the image path to `recipeImages`:

```js
export const recipeImages = {
  pizza: '/imgs/pizza-dough.jpg',
  crepe: '/imgs/crepe-batter.jpg',
  bechamel: '/imgs/bechamel.jpg',
  pancake: '/imgs/pancake.jpg',
};
```

Add the food card entry:

```js
{
  id: 'pancake',
  name: 'Pancakes',
  tagline: 'Fluffy, golden, and simple',
  route: '/pancake',
  image: recipeImages.pancake,
  status: 'active',
}
```

Use a lowercase stable `id`. The `id` must match translation keys under `foods.<id>` and the recipe section key.

## Route

Update `src/App.jsx`:

```jsx
import PancakeScreen from './components/Pancake/PancakeScreen';

// inside <Routes>
<Route path="/pancake" element={<PancakeScreen />} />
```

Keep the existing `BrowserRouter basename={basename}` logic unchanged.

## Formula Rules

Formula files must be pure math:

- No React imports
- No DOM access
- No localStorage
- No translation calls
- No side effects
- Export named functions
- Round user-facing ingredient values consistently

Example shape:

```js
const BASE_SERVINGS = 4;

const BASE_INGREDIENTS = {
  flour: 200,
  milk: 250,
  eggs: 2,
};

const roundIngredient = (value) => Math.round(value * 10) / 10;

export function recipeForServings(servings) {
  const scale = servings / BASE_SERVINGS;

  return {
    ingredients: Object.fromEntries(
      Object.entries(BASE_INGREDIENTS).map(([ingredient, amount]) => [
        ingredient,
        roundIngredient(amount * scale),
      ])
    ),
    servings: Math.round(servings),
  };
}
```

## Hook Rules

Hooks are thin wrappers around formulas. Inputs from fields are strings, then parsed inside the hook.

```js
import { useMemo } from 'react';
import { recipeForServings } from '../formulas/pancakeRecipe';

export function usePancakeCalculator(servings) {
  return useMemo(() => {
    const parsedServings = parseFloat(servings);
    if (isNaN(parsedServings) || parsedServings <= 0) return null;
    return recipeForServings(parsedServings);
  }, [servings]);
}
```

Use `useMemo`; do not recalculate directly in render for calculator output.

## Screen Layout

Follow the current recipe screen layout:

```jsx
<main className="recipe-main max-w-5xl mx-auto px-3 pt-20 pb-6 sm:px-4 sm:py-10">
  <div className="mb-6 sm:mb-8">
    <BackButton to="/" label={t('common.back')} />
  </div>

  <div className="lg:grid lg:grid-cols-2 lg:gap-10 lg:items-start">
    <div className="flex min-w-0 flex-col gap-4 sm:gap-6">
      <div className="recipe-header flex flex-col sm:flex-row sm:items-start gap-3 sm:gap-6">
        <ImagePlaceholder
          src={recipeImages.pancake}
          alt={t('pancake.title')}
          className="recipe-hero w-full h-32 sm:w-36 sm:h-36 md:w-44 md:h-44 flex-shrink-0"
        />
        <div className="flex flex-col gap-1">
          <h1 className="font-display font-semibold text-3xl sm:text-4xl text-espresso-900">
            {t('pancake.title')}
          </h1>
          <p className="font-body text-lg text-espresso-900/60">
            {t('pancake.tagline')}
          </p>
        </div>
      </div>

      {/* Inputs go here */}
    </div>

    <div className="mt-6 lg:mt-0 lg:sticky lg:top-6">
      <PancakeResultCard recipe={recipe} />
    </div>
  </div>
</main>
```

Use `BackButton`, `ImagePlaceholder`, and `BlobCard`. Keep the two-column desktop layout and mobile-first spacing.

## Input Components

Input components should:

- Be controlled from the screen state
- Store raw input values as strings
- Use `type="number"`, `min="1"`, `step="any"` when numeric
- Use `inputMode="decimal"` for decimal-friendly mobile keyboards
- Show translated labels/placeholders/hints
- Show validation messages with `role="alert"`
- Use existing Tailwind styling patterns from current input components

Do not own calculator state inside input components. The feature screen owns state.

## Result Card

Wrap results in `BlobCard`.

Result cards should:

- Return an empty state when `recipe` is `null`
- Use `aria-live="polite"`
- Use `aria-label` from translations
- Render ingredients as rows
- Use `tabular-nums` for numeric values
- Respect reduced motion if adding animation
- Keep units explicit (`g`, `ml`, `pcs`, etc.)

Use existing result cards as the model:

- `src/components/Bechamel/BechamelResultCard.jsx` for simple scaling recipes
- `src/components/Pizza/RecipeResultCard.jsx` for total/ingredient breakdowns
- `src/components/Crepe/CrepeResultCard.jsx` for modes, yield notes, and tips

## Translations

Update both `en` and `fa` in `src/i18n/translations.js`.

Required sections:

```js
foods: {
  pancake: {
    name: 'Pancakes',
    tagline: 'Fluffy, golden, and simple',
  },
},
pancake: {
  title: 'Pancakes',
  tagline: 'Fluffy, golden, and simple',
  // inputs, modes, result labels, validation strings
}
```

Persian support matters. Do not add English-only UI text.

## Image Guidelines

Images used by cards and recipe pages should be square.

- Preferred size: `1024x1024` or larger
- Current generated images are `1254x1254`
- Aspect ratio: `1:1`
- Put files in `public/imgs/`
- Use simple ASCII filenames for URLs, for example `bechamel.jpg`, not `béchamel.jpg`
- Keep the main food centered because cards use `object-cover` and crop wide on the landing page

## UI Guidelines

Stay consistent with the existing visual system:

- Tailwind utilities only
- No new CSS files
- Use `font-display` for headings
- Use `font-body` for normal text
- Use `rounded-blob`, `bg-cream-100`, `shadow-soft`, `text-espresso-900`
- Use `focus-visible:ring-2 focus-visible:ring-orange-500` or the established input focus styles
- Keep controls accessible with labels, roles, and aria text where relevant
- For segmented controls, follow Pizza/Crepe selector patterns
- For binary options, follow `SweetToggle`
- For numeric controls with ranges, follow `YeastSlider`

The app supports Persian RTL. Do not override `dir`, except for controls that must stay visually direction-neutral like `LanguageToggle`.

## Validation

Validation belongs in the screen, not the formula.

Use this pattern for simple positive-number inputs:

```js
function validateInput(rawValue) {
  if (rawValue === '' || rawValue === null || rawValue === undefined) return null;
  const num = parseFloat(rawValue);
  if (isNaN(num) || num <= 0) return 'Enter a number greater than 0';
  return null;
}
```

Then translate the displayed error:

```js
const error = value !== '' ? validateInput(value) : null;
const translatedError = error ? t('pancake.validation.error') : null;
```

## Verification

After implementation, run:

```bash
npm run build
npm run lint
```

Build must pass.

Lint may currently report existing issues in `references/` and a few unused variables. Do not fix unrelated lint warnings unless the user asks for cleanup.

## Do Not Do

- Do not modify recipe constants for existing recipes
- Do not import from `references/`
- Do not move formula logic into components
- Do not create global state
- Do not add a backend
- Do not hardcode English labels in JSX
- Do not add recipe images outside `public/imgs/`
- Do not change deployment files unless the recipe requires new public assets
- Do not remove the current favicon, font, base path, or RTL setup
