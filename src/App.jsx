import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { I18nProvider } from './i18n/I18nContext';
import LanguageToggle from './components/common/LanguageToggle';
import FoodListScreen from './components/FoodList/FoodListScreen';
import PizzaScreen from './components/Pizza/PizzaScreen';
import CrepeScreen from './components/Crepe/CrepeScreen';
import BechamelScreen from './components/Bechamel/BechamelScreen';
import EstamboliScreen from './components/Estamboli/EstamboliScreen';

export default function App() {
  const basename = import.meta.env.BASE_URL === '/' ? '/' : import.meta.env.BASE_URL.replace(/\/$/, '');

  return (
    <I18nProvider>
      <BrowserRouter basename={basename}>
        {/* Language toggle — fixed, always visible */}
        <div className="fixed top-[max(0.75rem,env(safe-area-inset-top))] right-[max(0.75rem,env(safe-area-inset-right))] z-50">
          <LanguageToggle />
        </div>

        <div className="min-h-screen bg-cream-50">
          <Routes>
            <Route path="/" element={<FoodListScreen />} />
            <Route path="/pizza" element={<PizzaScreen />} />
            <Route path="/crepe" element={<CrepeScreen />} />
            <Route path="/bechamel" element={<BechamelScreen />} />
            <Route path="/estamboli" element={<EstamboliScreen />} />
          </Routes>
        </div>
      </BrowserRouter>
    </I18nProvider>
  );
}
