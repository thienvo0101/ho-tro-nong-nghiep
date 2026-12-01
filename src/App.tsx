import { useEffect, useState } from 'react';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { HomePage } from './pages/HomePage';
import { DiagnosisPage } from './pages/DiagnosisPage';
import { TrackerPage } from './pages/TrackerPage';
import { ContactPage } from './pages/ContactPage';
import { TRANSLATIONS } from './data/translations';
import type { Language, PageId, Theme } from './types';

const THEME_STORAGE_KEY = 'agricare_theme_v1';
const LANG_STORAGE_KEY = 'agricare_lang_v1';

export default function App() {
  const [currentPage, setCurrentPage] = useState<PageId>('home');

  const [language, setLanguage] = useState<Language>(() => {
    try {
      const saved = localStorage.getItem(LANG_STORAGE_KEY);
      return saved === 'en' ? 'en' : 'vi';
    } catch {
      return 'vi';
    }
  });

  const [theme, setTheme] = useState<Theme>(() => {
    try {
      const saved = localStorage.getItem(THEME_STORAGE_KEY);
      if (saved === 'dark' || saved === 'light') return saved;
    } catch {
      // ignore storage errors
    }
    return 'light';
  });

  useEffect(() => {
    const root = document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    try {
      localStorage.setItem(THEME_STORAGE_KEY, theme);
    } catch {
      // ignore storage errors
    }
  }, [theme]);

  useEffect(() => {
    document.documentElement.lang = language;
    try {
      localStorage.setItem(LANG_STORAGE_KEY, language);
    } catch {
      // ignore storage errors
    }
  }, [language]);

  const t = TRANSLATIONS[language];

  const handleToggleTheme = () => {
    setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));
  };

  return (
    <div className="min-h-screen flex flex-col bg-white text-slate-900 dark:bg-slate-900 dark:text-slate-100 transition-colors duration-200">
      <Navbar
        currentPage={currentPage}
        onNavigate={setCurrentPage}
        language={language}
        onToggleLanguage={setLanguage}
        theme={theme}
        onToggleTheme={handleToggleTheme}
        t={t.nav}
      />

      <main className="flex-1">
        {currentPage === 'home' && (
          <HomePage onNavigate={setCurrentPage} t={t.home} />
        )}
        {currentPage === 'diagnosis' && (
          <DiagnosisPage
            language={language}
            t={t.diagnosis}
            onNavigate={setCurrentPage}
          />
        )}
        {currentPage === 'tracker' && (
          <TrackerPage language={language} t={t.tracker} />
        )}
        {currentPage === 'contact' && <ContactPage t={t.contact} />}
      </main>

      <Footer
        onNavigate={setCurrentPage}
        navLabels={t.nav}
        t={t.footer}
      />
    </div>
  );
}
