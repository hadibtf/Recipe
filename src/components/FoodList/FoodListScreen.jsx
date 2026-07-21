import { foods } from '../../data/foods';
import FoodCard from './FoodCard';
import { useT } from '../../i18n/I18nContext';

export default function FoodListScreen() {
  const { t } = useT();

  return (
    <main className="max-w-5xl mx-auto px-3 pt-20 pb-8 sm:px-4 sm:py-12 lg:py-16">
      <header className="mb-8 sm:mb-12 text-center">
        <h1 className="font-display font-semibold text-3xl sm:text-4xl lg:text-5xl text-espresso-900 mb-3">
          {t('foodList.heading')}
        </h1>
        <p className="font-body text-lg text-espresso-900/60">
          {t('foodList.subtitle')}
        </p>
      </header>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
        {foods.map((food) => (
          <FoodCard key={food.id} food={food} />
        ))}
      </div>
    </main>
  );
}
