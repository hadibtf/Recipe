import { useNavigate } from 'react-router-dom';
import { useT } from '../../i18n/I18nContext';
import ImagePlaceholder from '../common/ImagePlaceholder';

export default function FoodCard({ food }) {
  const navigate = useNavigate();
  const { t, lang } = useT();
  const isActive = food.status === 'active';

  const handleClick = () => {
    if (isActive && food.route) {
      navigate(food.route);
    }
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      handleClick();
    }
  };

  const foodName = t(`foods.${food.id}.name`);
  const foodTagline = t(`foods.${food.id}.tagline`);

  return (
    <div
      role={isActive ? 'button' : 'presentation'}
      tabIndex={isActive ? 0 : -1}
      onClick={handleClick}
      onKeyDown={handleKeyDown}
      className={`
        rounded-blob bg-cream-100 shadow-soft overflow-hidden
        flex flex-col
        ${isActive
          ? 'cursor-pointer hover:scale-[1.02] transition-transform duration-150'
          : 'opacity-60 cursor-not-allowed'
        }
      `}
      aria-disabled={!isActive}
    >
      <ImagePlaceholder
        src={food.image}
        alt={foodName}
        className="w-full h-40"
      />

      <div className="p-4 flex flex-col gap-1">
        <h2 className="font-display font-semibold text-xl text-espresso-900">
          {foodName}
        </h2>
        <p className="font-body text-sm text-espresso-900/70">
          {foodTagline}
        </p>
        {!isActive && (
          <span className="mt-1 inline-block self-start px-2.5 py-0.5 rounded-full
                           bg-orange-500/20 text-orange-700 font-body text-xs font-semibold">
            {t('common.comingSoon')}
          </span>
        )}
      </div>
    </div>
  );
}