import { Sprout } from 'lucide-react';
import type { PageId } from '../types';
import type { TranslationBundle } from '../data/translations';

interface FooterProps {
  onNavigate: (page: PageId) => void;
  navLabels: TranslationBundle['nav'];
  t: TranslationBundle['footer'];
}

export function Footer({ onNavigate, navLabels, t }: FooterProps) {
  const handleLink = (page: PageId) => {
    onNavigate(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="border-t border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950/60 transition-colors duration-200">
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-12">
          <div className="md:col-span-5 space-y-3">
            <div className="flex items-center gap-2.5">
              <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-green-600 text-white dark:bg-green-500 dark:text-slate-950">
                <Sprout className="h-4.5 w-4.5" aria-hidden="true" />
              </span>
              <span className="font-display text-lg font-bold tracking-tight text-slate-900 dark:text-slate-50">
                AgriCare AI
              </span>
            </div>
            <p className="max-w-md text-sm leading-relaxed text-slate-600 dark:text-slate-400">
              {t.mission}
            </p>
          </div>

          <div className="md:col-span-3 space-y-3">
            <h2 className="font-display text-sm font-semibold text-slate-900 dark:text-slate-100">
              {t.quickLinksTitle}
            </h2>
            <ul className="space-y-2 text-sm text-slate-600 dark:text-slate-400">
              <li>
                <button
                  type="button"
                  onClick={() => handleLink('home')}
                  className="hover:text-green-600 dark:hover:text-green-400 transition-colors"
                >
                  {navLabels.home}
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => handleLink('diagnosis')}
                  className="hover:text-green-600 dark:hover:text-green-400 transition-colors"
                >
                  {navLabels.diagnosis}
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => handleLink('tracker')}
                  className="hover:text-green-600 dark:hover:text-green-400 transition-colors"
                >
                  {navLabels.tracker}
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => handleLink('contact')}
                  className="hover:text-green-600 dark:hover:text-green-400 transition-colors"
                >
                  {navLabels.contact}
                </button>
              </li>
            </ul>
          </div>

          <div className="md:col-span-4 space-y-3">
            <h2 className="font-display text-sm font-semibold text-slate-900 dark:text-slate-100">
              {t.supportTitle}
            </h2>
            <ul className="space-y-2 text-sm text-slate-600 dark:text-slate-400">
              <li>{t.hotline}</li>
              <li>{t.email}</li>
              <li>{t.hours}</li>
              <li>{t.office}</li>
            </ul>
          </div>
        </div>

        <div className="mt-10 border-t border-slate-200 dark:border-slate-800 pt-6 text-xs text-slate-500 dark:text-slate-400">
          {t.copyright}
        </div>
      </div>
    </footer>
  );
}
