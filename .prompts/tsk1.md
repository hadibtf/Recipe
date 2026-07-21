## Plan: Add Persian (فارسی) & English Dual Language Support

### Overview
This touches nearly every component. ~80+ unique text strings need translation. Persian is RTL, so CSS/font changes are also needed. I'll use a **custom i18n Context** (no external library — keeps dependencies light) with **localStorage persistence**.

---

### Files to CREATE (4 new files)

| # | File | Purpose |
|---|------|---------|
| 1 | `src/i18n/translations.js` | All ~80 text strings in `en` and `fa`, organized by feature section (common, foodList, pizza, crepe, foods catalog) |
| 2 | `src/i18n/I18nContext.jsx` | React Context + Provider: `{ lang, setLang, t(key) }`. On mount: reads localStorage, falls back to browser language detection. `t()` returns translated string. |
| 3 | `src/components/common/LanguageToggle.jsx` | Segmented toggle button (EN | FA). Pinned top-right in all screens. |
| 4 | `src/index.css` additions | RTL-aware styles: font-family switch when `dir="rtl"`, text alignment overrides where needed. |

### Files to MODIFY (all components with user-visible strings)

| # | File | Changes |
|---|------|---------|
| 5 | `package.json` | Add `@fontsource/vazirmatn` dependency (Persian font — Fredoka/Nunito don't support Arabic script) |
| 6 | `src/main.jsx` | Import `@fontsource/vazirmatn` font CSS |
| 7 | `src/App.jsx` | Wrap app in `<I18nProvider>`, add `<LanguageToggle />`, manage `dir="rtl"` on `<html>` |
| 8 | `src/data/foods.js` | Add `nameFa` and `taglineFa` fields to each food entry |
| 9 | `src/components/FoodList/FoodListScreen.jsx` | Replace hardcoded "What are we making today?" / "Pick something..." → `t('foodList.heading')`, etc. |
| 10 | `src/components/FoodList/FoodCard.jsx` | Use translated food name/tagline + "Coming soon" badge |
| 11 | `src/components/common/BackButton.jsx` | "Back" → `t('common.back')` |
| 12 | `src/components/Pizza/PizzaScreen.jsx` | Title "Pizza Dough", tagline "A soft, golden classic", validation error → all translated |
| 13 | `src/components/Pizza/ShapeModeSelector.jsx` | "Round", "Rectangle", "I know my flour weight" + aria-label → translated |
| 14 | `src/components/Pizza/RoundInputForm.jsx` | "Diameter (cm)", placeholder, error → translated |
| 15 | `src/components/Pizza/RectangleInputForm.jsx` | "Length", "Width", placeholders, error → translated |
| 16 | `src/components/Pizza/FlourInputForm.jsx` | "Flour weight (g)", placeholder, error → translated |
| 17 | `src/components/Pizza/YeastSlider.jsx` | "Yeast", slider captions (Slow/Standard/Fast rise) → translated |
| 18 | `src/components/Pizza/RecipeResultCard.jsx` | "Your Recipe", ingredient names (Flour/Water/Salt/Olive Oil/Yeast), "Total", empty state messages, aria-label → translated |
| 19 | `src/components/Crepe/CrepeScreen.jsx` | Title "Crepe Batter", tagline, validation error → translated |
| 20 | `src/components/Crepe/CrepeModeSelector.jsx` | "By Eggs", "By Desired Crepes", aria-label → translated |
| 21 | `src/components/Crepe/EggInputForm.jsx` | "Number of Eggs", placeholder, "1 egg makes ~4–5 crepes", "eggs" unit, error → translated |
| 22 | `src/components/Crepe/CrepeCountInputForm.jsx` | "Desired Crepes", placeholder, "We'll calculate...", "crepes" unit, error → translated |
| 23 | `src/components/Crepe/SweetToggle.jsx` | "Savory", "Sweet", aria-label → translated |
| 24 | `src/components/Crepe/CrepeResultCard.jsx` | "Your Recipe", ingredient names (Flour/Milk/Eggs/Butter/Sugar/Vanilla/Salt), yield labels, consistency tip, empty state, aria-label → translated |
| 25 | `src/index.css` | RTL font-family rules, text-direction overrides |
| 26 | `AGENTS.md` | Add i18n section to file map + conventions |
| 27 | `DOC.md` | Add i18n files to dependency graph |

---

### Architecture Decisions

**Translation approach:** Custom React Context (no i18next dependency — app is small enough). A `useT()` hook returns translated strings by key path like `t('pizza.recipeResult.yourRecipe')`.

**Language detection:** On first visit, auto-detect from `navigator.language`. Subsequent visits read from `localStorage`. Toggle button overrides both.

**RTL handling:** Persian mode sets `document.documentElement.dir = 'rtl'`. Tailwind's flex/grid auto-flip with `dir`. CSS uses `[dir="rtl"]` selectors for font family and any text-alignment overrides.

**Persian font:** Add `Vazirmatn` (via `@fontsource/vazirmatn` npm package) — the gold standard open-source Persian font. Applied via CSS only when `dir="rtl"`:
```css
[dir="rtl"] body {
  font-family: 'Vazirmatn', 'Nunito Sans', sans-serif;
}
[dir="rtl"] .font-display {
  font-family: 'Vazirmatn', 'Fredoka', sans-serif;
}
```

**Dynamic/template strings:** For strings with variables (e.g., "Need 3 egg(s) for ~14 crepes (requested 15)"), the translations file uses template markers like `"Need {{eggs}} egg(s) for ~{{yield}} crepes (requested {{requested}})"` and a `t()` variant handles interpolation.

**Food data:** Each food entry gets `nameFa` and `taglineFa` fields. The `t()` function or a helper picks the right language's value when rendering.

---

### Key Questions Answered
- **All user-visible text translated:** Yes — headings, buttons, labels, placeholders, errors, ingredient names, captions, empty states, aria-labels, consistency tips, food names, taglines, "Coming soon" badge. Everything.
- **Language persisted:** Yes — `localStorage` with browser-language auto-detection on first visit.
- **RTL fully supported:** Yes — `dir` attribute, Persian font, CSS overrides.

---

Should I proceed with this plan? Any adjustments you'd like before I implement?