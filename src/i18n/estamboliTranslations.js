import baseRecipe from '../../estamboli.json';

const estamboliTranslations = {
  en: {
    catalog: {
      name: 'Estamboli with Tuna',
      tagline: 'Golden potato rice with tomato and tuna',
    },
    servings: 'Servings',
    invalidServings: 'Enter a positive whole number of servings.',
    emptyResult: 'Enter the number of servings to see your ingredients.',
    ingredientsHeading: 'Ingredients',
    groups: { rice: 'Rice and potatoes', tuna: 'Tuna mixture' },
    ingredients: {
      rice: 'Rice',
      potato: 'Potato',
      water: 'Water',
      tuna: 'Canned tuna',
      onion: 'Onion',
      rice_oil: 'Cooking oil',
      tuna_oil: 'Cooking oil',
      tomato_paste: 'Tomato paste',
      lemon_juice: 'Lemon juice',
      rice_turmeric: 'Turmeric',
      tuna_turmeric: 'Turmeric',
      black_pepper: 'Black pepper',
      salt: 'Salt',
    },
    units: { g: 'g', ml: 'ml' },
    yield: 'Estimated cooked weight',
    preparationTime: 'Prep time',
    cookingTime: 'Cook time',
    minutes: '{{value}} min',
    stepsHeading: 'Cooking steps',
    heat: { medium: 'Medium heat', low: 'Low heat' },
    steps: {
      1: {
        title: 'Prepare the rice',
        instruction: 'Rinse the rice, soak it for 30 minutes, then drain.',
      },
      2: {
        title: 'Prepare the potato',
        instruction: 'Peel the potato and cut it into 1.5 cm cubes.',
      },
      3: {
        title: 'Cook the rice and potatoes',
        instruction: 'Put the rice, potato, water, oil, salt, and turmeric in a pot. Cook over medium heat until the water is nearly absorbed.',
      },
      4: {
        title: 'Steam the rice',
        instruction: 'Cover the pot with a cloth-wrapped lid and let the rice steam over low heat.',
      },
      5: {
        title: 'Prepare the canned tuna',
        instruction: 'Follow the package directions for heating the tuna before opening the can.',
      },
      6: {
        title: 'Sauté the onion',
        instruction: 'Chop the onion and sauté it in oil over medium heat until golden.',
      },
      7: {
        title: 'Add the tomato paste and spices',
        instruction: 'Add the tomato paste, turmeric, and black pepper to the onion and sauté.',
      },
      8: {
        title: 'Add the tuna',
        instruction: 'Add the tuna and lemon juice, stir, and sauté briefly.',
      },
      9: {
        title: 'Serve',
        instruction: 'Serve the potato rice alongside the tuna and onion mixture.',
      },
    },
  },
  fa: {
    catalog: {
      name: baseRecipe.name,
      tagline: 'کتهٔ طلایی سیب‌زمینی با رب گوجه و تن ماهی',
    },
    servings: 'تعداد نفرات',
    invalidServings: 'تعداد نفرات را به صورت عدد صحیح مثبت وارد کنید.',
    emptyResult: 'تعداد نفرات را وارد کنید تا مقدار مواد اولیه را ببینید.',
    ingredientsHeading: 'مواد اولیه',
    groups: { rice: 'کتهٔ سیب‌زمینی', tuna: 'مخلوط تن ماهی' },
    ingredients: Object.fromEntries(baseRecipe.ingredients.map(({ id, name }) => [id, name])),
    units: { g: 'گرم', ml: 'میلی‌لیتر' },
    yield: 'وزن تقریبی پس از پخت',
    preparationTime: 'زمان آماده‌سازی',
    cookingTime: 'زمان پخت',
    minutes: '{{value}} دقیقه',
    stepsHeading: 'مراحل پخت',
    heat: { medium: 'حرارت متوسط', low: 'حرارت ملایم' },
    steps: Object.fromEntries(baseRecipe.steps.map(({ order, title, instruction }) => [
      order,
      { title, instruction },
    ])),
  },
};

export default estamboliTranslations;
