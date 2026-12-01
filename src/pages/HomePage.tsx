import { useState } from 'react';
import {
  ArrowRight,
  CalendarClock,
  Camera,
  Droplets,
  HelpCircle,
  ScanSearch,
  Sprout,
} from 'lucide-react';
import type { PageId } from '../types';
import type { TranslationBundle } from '../data/translations';

interface HomePageProps {
  onNavigate: (page: PageId) => void;
  t: TranslationBundle['home'];
}

export function HomePage({ onNavigate, t }: HomePageProps) {
  const [tipFilter, setTipFilter] = useState<'all' | 'rainy' | 'dry' | 'soil'>('all');
  const [heroImgFailed, setHeroImgFailed] = useState(false);
  const [orchardImgFailed, setOrchardImgFailed] = useState(false);

  const visibleTips =
    tipFilter === 'all'
      ? t.tips
      : t.tips.filter((tip) => tip.season === tipFilter);

  const capabilityIcons = [ScanSearch, CalendarClock, HelpCircle];

  const handleNavigate = (page: PageId) => {
    onNavigate(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="animate-page-enter">
      {/* Hero Section */}
      <section className="mx-auto max-w-6xl px-4 pt-8 pb-12 sm:px-6 lg:px-8 lg:pt-12 lg:pb-16">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-stretch">
          <div className="flex flex-col justify-between lg:col-span-6 py-2">
            <div className="space-y-5">
              <p className="text-sm font-medium text-green-700 dark:text-green-400">
                {t.heroEyebrow}
              </p>
              <h1
                style={{ textWrap: 'balance' }}
                className="font-display text-3xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-4xl lg:text-[2.75rem] lg:leading-[1.12]"
              >
                {t.heroTitle}
              </h1>
              <p className="max-w-xl text-base leading-relaxed text-slate-600 dark:text-slate-300">
                {t.heroSubtitle}
              </p>
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-3.5">
              <button
                type="button"
                onClick={() => handleNavigate('diagnosis')}
                className="inline-flex min-h-11 items-center gap-2 rounded-lg bg-green-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-green-700 dark:bg-green-500 dark:text-slate-950 dark:hover:bg-green-400 transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-green-600"
              >
                <Camera className="h-4 w-4" aria-hidden="true" />
                <span>{t.ctaScan}</span>
              </button>

              <button
                type="button"
                onClick={() => handleNavigate('tracker')}
                className="inline-flex min-h-11 items-center gap-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 px-5 py-2.5 text-sm font-semibold text-slate-800 dark:text-slate-100 hover:bg-slate-50 dark:hover:bg-slate-700 transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-green-600"
              >
                <CalendarClock className="h-4 w-4 text-green-600 dark:text-green-400" aria-hidden="true" />
                <span>{t.ctaTrack}</span>
              </button>
            </div>
          </div>

          <div className="lg:col-span-6">
            <figure className="relative h-64 sm:h-80 lg:h-full min-h-[300px] overflow-hidden rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-100 dark:bg-slate-800">
              {!heroImgFailed ? (
                <img
                  src="/src/assets/images/hero_agricare_field_1796101548808.jpg"
                  alt={t.heroImageCaption}
                  referrerPolicy="no-referrer"
                  onError={() => setHeroImgFailed(true)}
                  className="h-full w-full object-cover"
                />
              ) : (
                <div className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-green-50 to-slate-100 dark:from-slate-800 dark:to-slate-900 p-6 text-center">
                  <Sprout className="h-12 w-12 text-green-600 dark:text-green-400 mb-3" />
                  <p className="text-sm font-medium text-slate-700 dark:text-slate-200">
                    {t.heroImageCaption}
                  </p>
                </div>
              )}
              <div className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-slate-950/80 via-slate-950/35 to-transparent p-4 sm:p-5">
                <figcaption className="text-xs sm:text-sm font-medium text-white/95">
                  {t.heroImageCaption}
                </figcaption>
              </div>
            </figure>
          </div>
        </div>

        {/* Full-width 4-column quantitative strip below hero split */}
        <div className="mt-8 grid grid-cols-2 gap-4 border-y border-slate-200 dark:border-slate-800 py-6 sm:grid-cols-4">
          {t.metricsStrip.map((metric) => (
            <div key={metric.label} className="space-y-1">
              <div className="font-mono-tabular text-2xl font-bold text-slate-900 dark:text-white">
                {metric.value}
              </div>
              <div className="text-xs sm:text-sm text-slate-600 dark:text-slate-400">
                {metric.label}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Core Capabilities Section */}
      <section className="bg-slate-50 dark:bg-slate-950/50 border-y border-slate-200/80 dark:border-slate-800 py-14">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl space-y-2">
            <h2 className="font-display text-2xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-3xl">
              {t.capabilitiesTitle}
            </h2>
            <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300">
              {t.capabilitiesSubtitle}
            </p>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-3">
            {t.capabilities.map((cap, idx) => {
              const Icon = capabilityIcons[idx] ?? Sprout;
              return (
                <article
                  key={cap.index}
                  className="group flex flex-col justify-between rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-800/90 p-6 transition-transform duration-150 hover:-translate-y-0.5"
                >
                  <div className="space-y-3.5">
                    <div className="flex items-center justify-between">
                      <span className="font-mono-tabular text-sm font-semibold text-green-700 dark:text-green-400">
                        {cap.index}
                      </span>
                      <Icon
                        className="h-5 w-5 text-green-600 dark:text-green-400"
                        aria-hidden="true"
                      />
                    </div>
                    <h3 className="font-display text-lg font-semibold text-slate-900 dark:text-white">
                      {cap.title}
                    </h3>
                    <p className="text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                      {cap.description}
                    </p>
                  </div>

                  <div className="mt-6 pt-4 border-t border-slate-100 dark:border-slate-700/70">
                    <button
                      type="button"
                      onClick={() => handleNavigate(cap.targetPage)}
                      className="inline-flex items-center gap-1.5 text-sm font-semibold text-green-700 hover:text-green-800 dark:text-green-400 dark:hover:text-green-300 transition-colors whitespace-nowrap shrink-0"
                    >
                      <span>{cap.actionLabel}</span>
                      <ArrowRight
                        className="h-4 w-4 transition-transform duration-150 group-hover:translate-x-0.5"
                        aria-hidden="true"
                      />
                    </button>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* Precision Orchard Spotlight */}
      <section className="mx-auto max-w-6xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-6">
            <div className="aspect-[4/3] overflow-hidden rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-100 dark:bg-slate-800">
              {!orchardImgFailed ? (
                <img
                  src="/src/assets/images/feature_orchard_care_1796101549610.jpg"
                  alt={t.orchardImageAlt}
                  referrerPolicy="no-referrer"
                  onError={() => setOrchardImgFailed(true)}
                  className="h-full w-full object-cover"
                />
              ) : (
                <div className="flex h-full w-full flex-col items-center justify-center p-6 text-center">
                  <Droplets className="h-10 w-10 text-green-600 dark:text-green-400 mb-2" />
                  <p className="text-sm text-slate-600 dark:text-slate-300">{t.orchardImageAlt}</p>
                </div>
              )}
            </div>
          </div>

          <div className="lg:col-span-6 space-y-4">
            <h2
              style={{ textWrap: 'balance' }}
              className="font-display text-2xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-3xl"
            >
              {t.orchardTitle}
            </h2>
            <p className="text-base leading-relaxed text-slate-600 dark:text-slate-300">
              {t.orchardBody}
            </p>
            <div className="pt-2">
              <button
                type="button"
                onClick={() => handleNavigate('tracker')}
                className="inline-flex min-h-11 items-center gap-2 rounded-lg bg-slate-900 dark:bg-slate-100 px-4 py-2.5 text-sm font-semibold text-white dark:text-slate-900 hover:bg-slate-800 dark:hover:bg-white transition-colors whitespace-nowrap shrink-0"
              >
                <span>{t.ctaTrack}</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Interactive Seasonal Quick Crop Tips */}
      <section className="border-t border-slate-200 dark:border-slate-800 py-14">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
            <div className="space-y-1.5">
              <h2 className="font-display text-2xl font-bold tracking-tight text-slate-900 dark:text-white">
                {t.tipsTitle}
              </h2>
              <p className="text-sm text-slate-600 dark:text-slate-300">
                {t.tipsSubtitle}
              </p>
            </div>

            {/* Interactive Segmented Filter Bar */}
            <div
              role="tablist"
              aria-label={t.tipsTitle}
              className="inline-flex flex-wrap items-center gap-1 rounded-lg bg-slate-100 dark:bg-slate-800 p-1"
            >
              {t.tipFilters.map((filter) => {
                const active = tipFilter === filter.id;
                return (
                  <button
                    key={filter.id}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setTipFilter(filter.id)}
                    className={`rounded-md px-3 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
                      active
                        ? 'bg-white text-slate-900 shadow-xs dark:bg-slate-900 dark:text-green-400'
                        : 'text-slate-600 hover:text-slate-900 dark:text-slate-300 dark:hover:text-white'
                    }`}
                  >
                    {filter.label}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-2">
            {visibleTips.map((tip) => (
              <article
                key={tip.id}
                className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-800/80 p-6 space-y-3"
              >
                <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500 dark:text-slate-400">
                  <span className="font-semibold text-green-700 dark:text-green-400">
                    {tip.seasonLabel}
                  </span>
                  <span aria-hidden="true">·</span>
                  <span>{tip.cropTag}</span>
                  <span aria-hidden="true">·</span>
                  <span>{tip.actionWindow}</span>
                </div>
                <h3 className="font-display text-lg font-semibold text-slate-900 dark:text-white">
                  {tip.title}
                </h3>
                <p className="text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                  {tip.detail}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
