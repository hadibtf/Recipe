import baseRecipe from '../../../estamboli.json';
import { useT } from '../../i18n/I18nContext';
import BlobCard from '../common/BlobCard';

const tunaPackageStep = 5;

export default function EstamboliSteps() {
  const { t, lang } = useT();
  const { format } = new Intl.NumberFormat(lang);

  return (
    <BlobCard>
      <h2 className="font-display font-semibold text-xl text-espresso-900 mb-4">
        {t('estamboli.stepsHeading')}
      </h2>
      <ol className="list-decimal rtl:list-[persian] space-y-4 ps-6 marker:font-bold marker:text-espresso-900">
        {baseRecipe.steps.map(({ order, durationMinutes, heat }) => (
          <li key={order} className="ps-1">
            <h3 className="font-body font-bold">{t(`estamboli.steps.${order}.title`)}</h3>
            <p className="mt-1 text-sm leading-relaxed text-espresso-900">
              {t(`estamboli.steps.${order}.instruction`)}
            </p>
            <div className="flex flex-wrap gap-x-3 text-xs font-semibold leading-relaxed text-espresso-900/80">
              {durationMinutes && order !== tunaPackageStep && (
                <time dateTime={`PT${durationMinutes}M`}>
                  {t('estamboli.minutes', { value: format(durationMinutes) })}
                </time>
              )}
              {heat && <span>{t(`estamboli.heat.${heat}`)}</span>}
            </div>
          </li>
        ))}
      </ol>
    </BlobCard>
  );
}
