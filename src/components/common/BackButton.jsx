import { ArrowLeft } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { useT } from '../../i18n/I18nContext';

export default function BackButton({ to = '/', label }) {
  const navigate = useNavigate();
  const { t } = useT();

  return (
    <button
      type="button"
      onClick={() => navigate(to)}
      className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full
                 bg-cream-100 text-espresso-900 font-body font-semibold text-sm
                 hover:bg-orange-500 hover:text-white
                 focus-visible:ring-2 focus-visible:ring-orange-500 focus-visible:ring-offset-2
                 transition-colors duration-150"
      aria-label={label || t('common.back')}
    >
      <ArrowLeft className="w-4 h-4" />
      <span>{label || t('common.back')}</span>
    </button>
  );
}