import estamboliTranslations from './estamboliTranslations';

const translations = {
  en: {
    common: {
      back: 'Back',
      comingSoon: 'Coming soon',
    },
    foodList: {
      heading: 'What are we making today?',
      subtitle: 'Pick something to see the formula.',
    },
    foods: {
      pizza: {
        name: 'Pizza Dough',
        tagline: 'A soft, golden classic',
      },
      crepe: {
        name: 'Crepe Batter',
        tagline: 'Light, lacy, and endlessly versatile',
      },
      bechamel: {
        name: 'Béchamel Sauce',
        tagline: 'Smooth, creamy, and perfectly balanced',
      },
      estamboli: estamboliTranslations.en.catalog,
    },
    estamboli: estamboliTranslations.en,
    pizza: {
      title: 'Pizza Dough',
      tagline: 'A soft, golden classic',
      shapeMode: {
        round: 'Round',
        rectangle: 'Rectangle',
        doughWeight: 'By desired dough weight',
        ariaLabel: 'Input mode',
      },
      roundInput: {
        label: 'Diameter (cm)',
        placeholder: 'e.g. 30',
      },
      rectangleInput: {
        lengthLabel: 'Length (cm)',
        lengthPlaceholder: 'e.g. 30',
        widthLabel: 'Width (cm)',
        widthPlaceholder: 'e.g. 40',
      },
      doughWeightInput: {
        label: 'Desired dough weight (g)',
        placeholder: 'e.g. 500',
      },
      yeastSlider: {
        label: 'Yeast',
        captions: {
          slow: 'Slow rise — great for the fridge',
          standard: 'Standard rise',
          fast: 'Fast rise — same day',
        },
      },
      recipeResult: {
        heading: 'Your Recipe',
        ingredients: {
          flour: 'Flour',
          water: 'Water',
          salt: 'Salt',
          oliveOil: 'Olive Oil',
          yeast: 'Yeast',
        },
        total: 'Total',
        emptyTitle: 'Add a size to see your recipe',
        emptySubtitle: 'Your ingredient breakdown will appear here',
        ariaLabel: 'Recipe result',
      },
      validation: {
        error: 'Enter a number greater than 0',
      },
    },
    crepe: {
      title: 'Crepe Batter',
      tagline: 'Light, lacy, and endlessly versatile',
      modeSelector: {
        byEggs: 'By Eggs',
        byCrepes: 'By Desired Crepes',
        ariaLabel: 'Input mode',
      },
      eggInput: {
        label: 'Number of Eggs',
        placeholder: 'e.g. 2',
        unit: 'eggs',
        hint: '1 egg makes ~4–5 crepes',
      },
      crepeCountInput: {
        label: 'Desired Crepes',
        placeholder: 'e.g. 8',
        unit: 'crepes',
        hint: "We'll calculate how many eggs you need",
      },
      sweetToggle: {
        savory: 'Savory',
        sweet: 'Sweet',
        ariaLabel: 'Crepe type',
      },
      recipeResult: {
        heading: 'Your Recipe',
        noteTemplate: 'Need {{eggs}} egg(s) for ~{{yield}} crepes (requested {{requested}})',
        ingredients: {
          flour: 'Flour',
          milk: 'Milk',
          eggs: 'Eggs',
          butter: 'Butter',
          sugar: 'Sugar',
          vanilla: 'Vanilla',
          salt: 'Salt',
        },
        yield: {
          estimatedCrepes: 'Estimated crepes',
          batterPerCrepe: 'Batter per crepe',
          totalBatter: 'Total batter',
        },
        consistencyTip: 'Batter should be thinner than pancake batter — should easily swirl to coat pan',
        emptyTitle: 'Choose eggs or crepe count to see your recipe',
        emptySubtitle: 'Your ingredient breakdown will appear here',
        ariaLabel: 'Crepe recipe result',
      },
      validation: {
        error: 'Enter a number greater than 0',
      },
    },
    bechamel: {
      title: 'Béchamel Sauce',
      tagline: 'Smooth, creamy, and perfectly balanced',
      amountInput: {
        label: 'Desired sauce amount',
        placeholder: 'e.g. 1000',
        unit: 'ml',
        hint: 'Enter the amount of finished sauce you want',
      },
      result: {
        heading: 'Your Recipe',
        ingredients: {
          milk: 'Milk',
          butter: 'Butter',
          flour: 'Flour',
          salt: 'Salt',
          blackPepper: 'Black Pepper',
          nutmeg: 'Nutmeg',
        },
        yield: 'Sauce yield',
        seasoningTip: 'Seasonings are a starting point — taste and adjust near the end of cooking.',
        emptyTitle: 'Enter a sauce amount to see your recipe',
        emptySubtitle: 'Your ingredient breakdown will appear here',
        ariaLabel: 'Béchamel sauce recipe result',
      },
      validation: {
        error: 'Enter a number greater than 0',
      },
    },
  },

  fa: {
    common: {
      back: 'بازگشت',
      comingSoon: 'به‌زودی',
    },
    foodList: {
      heading: 'امروز چی درست کنیم؟',
      subtitle: 'یکی رو انتخاب کن تا فرمولش رو ببینی.',
    },
    foods: {
      pizza: {
        name: 'خمیر پیتزا',
        tagline: 'یک کلاسیک نرم و طلایی',
      },
      crepe: {
        name: 'خمیر کرپ',
        tagline: 'سبک، توری و همه‌کاره',
      },
      bechamel: {
        name: 'سس بشامل',
        tagline: 'نرم، خامه‌ای و متعادل',
      },
      estamboli: estamboliTranslations.fa.catalog,
    },
    estamboli: estamboliTranslations.fa,
    pizza: {
      title: 'خمیر پیتزا',
      tagline: 'یک کلاسیک نرم و طلایی',
      shapeMode: {
        round: 'گرد',
        rectangle: 'مستطیل',
        doughWeight: 'بر اساس وزن خمیر دلخواه',
        ariaLabel: 'حالت ورودی',
      },
      roundInput: {
        label: 'قطر (سانتی‌متر)',
        placeholder: 'مثال: ۳۰',
      },
      rectangleInput: {
        lengthLabel: 'طول (سانتی‌متر)',
        lengthPlaceholder: 'مثال: ۳۰',
        widthLabel: 'عرض (سانتی‌متر)',
        widthPlaceholder: 'مثال: ۴۰',
      },
      doughWeightInput: {
        label: 'وزن خمیر دلخواه (گرم)',
        placeholder: 'مثال: ۵۰۰',
      },
      yeastSlider: {
        label: 'خمیرمایه',
        captions: {
          slow: 'وُر اومدن آروم — عالی برای یخچال',
          standard: 'وُر اومدن معمولی',
          fast: 'وُر اومدن سریع — همون روز',
        },
      },
      recipeResult: {
        heading: 'دستور تهیه',
        ingredients: {
          flour: 'آرد',
          water: 'آب',
          salt: 'نمک',
          oliveOil: 'روغن زیتون',
          yeast: 'خمیرمایه',
        },
        total: 'مجموع',
        emptyTitle: 'اندازه رو وارد کن تا دستور رو ببینی',
        emptySubtitle: 'جزئیات مواد اولیه اینجا نمایش داده می‌شه',
        ariaLabel: 'نتیجه دستور',
      },
      validation: {
        error: 'یک عدد بزرگتر از ۰ وارد کن',
      },
    },
    crepe: {
      title: 'خمیر کرپ',
      tagline: 'سبک، توری و همه‌کاره',
      modeSelector: {
        byEggs: 'بر اساس تخم‌مرغ',
        byCrepes: 'بر اساس تعداد کرپ',
        ariaLabel: 'حالت ورودی',
      },
      eggInput: {
        label: 'تعداد تخم‌مرغ',
        placeholder: 'مثال: ۲',
        unit: 'عدد تخم‌مرغ',
        hint: 'هر ۱ تخم‌مرغ ≈ ۴–۵ کرپ',
      },
      crepeCountInput: {
        label: 'تعداد کرپ مورد نظر',
        placeholder: 'مثال: ۸',
        unit: 'عدد کرپ',
        hint: 'ما تعداد تخم‌مرغ مورد نیاز رو محاسبه می‌کنیم',
      },
      sweetToggle: {
        savory: 'شور',
        sweet: 'شیرین',
        ariaLabel: 'نوع کرپ',
      },
      recipeResult: {
        heading: 'دستور تهیه',
        noteTemplate: 'نیاز به {{eggs}} عدد تخم‌مرغ برای ~{{yield}} کرپ (درخواستی: {{requested}})',
        ingredients: {
          flour: 'آرد',
          milk: 'شیر',
          eggs: 'تخم‌مرغ',
          butter: 'کره',
          sugar: 'شکر',
          vanilla: 'وانیل',
          salt: 'نمک',
        },
        yield: {
          estimatedCrepes: 'تعداد تقریبی کرپ',
          batterPerCrepe: 'خمیر به ازای هر کرپ',
          totalBatter: 'حجم کل خمیر',
        },
        consistencyTip: 'خمیر باید رقیق‌تر از خمیر پنکیک باشه — باید راحت توی تابه پخش بشه',
        emptyTitle: 'تعداد تخم‌مرغ یا کرپ رو انتخاب کن تا دستور رو ببینی',
        emptySubtitle: 'جزئیات مواد اولیه اینجا نمایش داده می‌شه',
        ariaLabel: 'نتیجه دستور کرپ',
      },
      validation: {
        error: 'یک عدد بزرگتر از ۰ وارد کن',
      },
    },
    bechamel: {
      title: 'سس بشامل',
      tagline: 'نرم، خامه‌ای و متعادل',
      amountInput: {
        label: 'مقدار سس دلخواه',
        placeholder: 'مثال: ۱۰۰۰',
        unit: 'میلی‌لیتر',
        hint: 'مقدار سس نهایی مورد نظرت رو وارد کن',
      },
      result: {
        heading: 'دستور تهیه',
        ingredients: {
          milk: 'شیر',
          butter: 'کره',
          flour: 'آرد',
          salt: 'نمک',
          blackPepper: 'فلفل سیاه',
          nutmeg: 'جوز هندی',
        },
        yield: 'مقدار سس',
        seasoningTip: 'مقدار ادویه‌ها پیشنهادی است؛ در پایان پخت بچش و تنظیم کن.',
        emptyTitle: 'مقدار سس رو وارد کن تا دستور رو ببینی',
        emptySubtitle: 'جزئیات مواد اولیه اینجا نمایش داده می‌شه',
        ariaLabel: 'نتیجه دستور سس بشامل',
      },
      validation: {
        error: 'یک عدد بزرگتر از ۰ وارد کن',
      },
    },
  },
};

export default translations;
