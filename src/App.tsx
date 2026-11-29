import { useEffect, useState } from 'react';
import { MotionConfig } from 'motion/react';
import { DishDetailModal } from './components/DishDetailModal';
import { Footer } from './components/Footer';
import { HeroSection } from './components/HeroSection';
import { MenuSection } from './components/MenuSection';
import { Navbar } from './components/Navbar';
import { PhilosophySection } from './components/PhilosophySection';
import { VisitSection } from './components/VisitSection';
import { MENU_ITEMS } from './data/menuData';
import { TRANSLATIONS } from './i18n/translations';
import type { Language, MenuItem } from './utils/menuLogic';

export default function App() {
  const [language, setLanguage] = useState<Language>('en');
  const [selectedDish, setSelectedDish] = useState<MenuItem | null>(null);

  useEffect(() => {
    document.documentElement.lang = language;
    document.title = TRANSLATIONS[language].documentTitle;

    const canonicalUrl = `${window.location.origin}${window.location.pathname}`;
    const canonicalLink = document.querySelector<HTMLLinkElement>('link[rel="canonical"]');
    if (canonicalLink) {
      canonicalLink.href = canonicalUrl;
    }
    const ogUrlMeta = document.querySelector<HTMLMetaElement>('meta[property="og:url"]');
    if (ogUrlMeta) {
      ogUrlMeta.content = canonicalUrl;
    }
  }, [language]);

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const navigateDish = (delta: -1 | 1) => {
    if (!selectedDish) return;
    const currentIndex = MENU_ITEMS.findIndex(
      (dish) => dish.id === selectedDish.id,
    );
    if (currentIndex === -1) return;
    const nextIndex =
      (currentIndex + delta + MENU_ITEMS.length) % MENU_ITEMS.length;
    setSelectedDish(MENU_ITEMS[nextIndex]);
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-[#F8F7F4] text-[#141413]">
        <Navbar
          language={language}
          onLanguageChange={setLanguage}
          onVisitClick={() => scrollToSection('visit')}
        />

        <main>
          <HeroSection
            language={language}
            onExploreMenu={() => scrollToSection('menu')}
          />

          <PhilosophySection language={language} />

          <MenuSection
            language={language}
            items={MENU_ITEMS}
            onSelectDish={setSelectedDish}
          />

          <VisitSection language={language} />
        </main>

        <Footer language={language} />

        <DishDetailModal
          language={language}
          item={selectedDish}
          onClose={() => setSelectedDish(null)}
          onPrev={() => navigateDish(-1)}
          onNext={() => navigateDish(1)}
        />
      </div>
    </MotionConfig>
  );
}
