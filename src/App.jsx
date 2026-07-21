import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { I18nProvider } from './i18n/I18nContext';
import LanguageToggle from './components/common/LanguageToggle';
import FoodListScreen from './components/FoodList/FoodListScreen';
import PizzaScreen from './components/Pizza/PizzaScreen';
import CrepeScreen from './components/Crepe/CrepeScreen';

export default function App() {
  return (
    <I18nProvider>
      <BrowserRouter basename="/recipes">
        {/* Language toggle — fixed, always visible */}
        <div className="fixed top-4 right-4 z-50">
          <LanguageToggle />
        </div>

        <div className="min-h-screen bg-cream-50">
          <Routes>
            <Route path="/" element={<FoodListScreen />} />
            <Route path="/pizza" element={<PizzaScreen />} />
            <Route path="/crepe" element={<CrepeScreen />} />
          </Routes>
        </div>
      </BrowserRouter>
    </I18nProvider>
  );
}
