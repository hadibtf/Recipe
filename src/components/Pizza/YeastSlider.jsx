import { useT } from '../../i18n/I18nContext';

function getYeastCaption(value, t) {
  if (value < 1.0) return t('pizza.yeastSlider.captions.slow');
  if (value <= 1.8) return t('pizza.yeastSlider.captions.standard');
  return t('pizza.yeastSlider.captions.fast');
}

export default function YeastSlider({ yeastPct, onChange }) {
  const { t } = useT();
  const caption = getYeastCaption(yeastPct, t);

  return (
    <div className="flex flex-col gap-2">
      <div className="flex items-center justify-between">
        <label
          htmlFor="yeast-slider"
          className="font-body font-semibold text-sm text-espresso-900"
        >
          {t('pizza.yeastSlider.label')}
        </label>
        <span className="font-body font-bold text-lg tabular-nums text-espresso-900">
          {yeastPct.toFixed(1)}%
        </span>
      </div>
      <input
        id="yeast-slider"
        type="range"
        min="0.5"
        max="3"
        step="0.1"
        value={yeastPct}
        onChange={(e) => onChange(parseFloat(e.target.value))}
        className="
          w-full h-2 rounded-full appearance-none bg-cream-100
          accent-orange-500
          cursor-pointer
        "
      />
      <div className="flex justify-between text-xs font-body text-espresso-900/60">
        <span>0.5%</span>
        <span>3%</span>
      </div>
      <p className="font-body text-sm text-espresso-900/70 italic">
        {caption}
      </p>
    </div>
  );
}