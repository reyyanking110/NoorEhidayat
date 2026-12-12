import React from 'react';
import {
  Bell,
  BookOpen,
  CalendarDays,
  ChevronRight,
  Compass,
  HeartHandshake,
  MapPin,
  Sparkles,
} from 'lucide-react';
import type {
  HijriDateInfo,
  Language,
  MoreSubView,
  NavTab,
  NextPrayerInfo,
  PrayerName,
  PrayerSettings,
  PrayerTimesResult,
  ShiaOccasion,
} from '../types';
import type { Translations } from '../utils/i18n';
import type { VerifiedHadith } from '../data/hadith';
import { CITY_PRESETS, JAFARI_METHODS } from '../utils/prayerTimes';
import { HIJRI_MONTHS } from '../utils/hijriCalendar';

interface HomeDashboardProps {
  t: Translations;
  language: Language;
  now: Date;
  hijri: HijriDateInfo;
  prayerSettings: PrayerSettings;
  todayPrayers: PrayerTimesResult;
  nextPrayer: NextPrayerInfo;
  dailyHadith: VerifiedHadith;
  upcomingOccasions: (ShiaOccasion & { daysAway: number })[];
  onNavigateTab: (tab: NavTab) => void;
  onOpenMoreSubView: (view: MoreSubView) => void;
  onOpenZiyarat: () => void;
}

export const HomeDashboard: React.FC<HomeDashboardProps> = ({
  t,
  language,
  now,
  hijri,
  prayerSettings,
  todayPrayers,
  nextPrayer,
  dailyHadith,
  upcomingOccasions,
  onNavigateTab,
  onOpenMoreSubView,
  onOpenZiyarat,
}) => {
  const locale = language === 'ar' ? 'ar-SA' : language === 'ur' ? 'ur-PK' : 'en-US';
  const gregorianDateStr = new Intl.DateTimeFormat(locale, {
    weekday: 'long',
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  }).format(now);

  const hijriMonthName =
    language === 'ar' ? hijri.monthNameAr : language === 'ur' ? hijri.monthNameUr : hijri.monthNameEn;
  const hijriDateStr = `${hijri.day} ${hijriMonthName} ${hijri.year} ${t.hijriEra}`;

  const matchedCity = CITY_PRESETS.find((c) => c.id === prayerSettings.cityId);
  const displayCityName = matchedCity
    ? language === 'ar'
      ? matchedCity.nameAr
      : language === 'ur'
      ? matchedCity.nameUr
      : matchedCity.nameEn
    : prayerSettings.customCityName;

  const methodCfg = JAFARI_METHODS[prayerSettings.method];
  const displayMethodLabel = methodCfg
    ? language === 'ar'
      ? methodCfg.labelAr
      : language === 'ur'
      ? methodCfg.labelUr
      : methodCfg.labelEn
    : todayPrayers.methodLabel;

  const prayerOrder: PrayerName[] = ['fajr', 'sunrise', 'dhuhr', 'asr', 'maghrib', 'isha'];

  const quickItems = [
    {
      id: 'quran',
      title: t.nav.quran,
      desc: t.home.quranDesc,
      icon: BookOpen,
      onClick: () => onNavigateTab('quran'),
    },
    {
      id: 'duas',
      title: t.duas.duasTab,
      desc: t.home.duasDesc,
      icon: HeartHandshake,
      onClick: () => onNavigateTab('duas'),
    },
    {
      id: 'ziyarat',
      title: t.duas.ziyaratTab,
      desc: t.home.ziyaratDesc,
      icon: Sparkles,
      onClick: onOpenZiyarat,
    },
    {
      id: 'amaal',
      title: t.nav.amaal,
      desc: t.home.amaalDesc,
      icon: Compass,
      onClick: () => onNavigateTab('amaal'),
    },
  ];

  return (
    <div className="space-y-8">
      {/* Top Greeting & Date Overview */}
      <section className="rounded-2xl bg-[var(--bg-card)] border border-[var(--border-hairline)] p-6 sm:p-8">
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6">
          <div className="space-y-2.5">
            <p className="text-2xl sm:text-3xl text-[var(--accent-gold)] leading-relaxed">
              <span className="font-arabic">{t.greetingArabic}</span>
            </p>
            <h1 className="font-display text-2xl sm:text-3xl font-semibold tracking-tight text-[var(--text-primary)]">
              {t.appName}
            </h1>
            <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-sm text-[var(--text-secondary)]">
              <span>{hijriDateStr}</span>
              <span aria-hidden="true">·</span>
              <span>{gregorianDateStr}</span>
            </div>
            <button
              type="button"
              onClick={() => onOpenMoreSubView('prayer')}
              className="inline-flex items-center gap-1.5 text-xs font-medium text-[var(--accent-gold)] hover:underline pt-1 min-h-[36px]"
            >
              <MapPin className="w-3.5 h-3.5 shrink-0" />
              <span>{displayCityName}</span>
            </button>
          </div>

          {/* Focal Anchor: Next Prayer Countdown */}
          <div className="rounded-xl bg-[var(--bg-secondary)] border border-[var(--border-hairline)] px-6 py-5 min-w-[260px] flex flex-col justify-between">
            <div className="flex items-center justify-between gap-4 text-xs text-[var(--text-secondary)]">
              <span>{t.home.nextPrayer}</span>
              <span>
                {t.prayers[nextPrayer.nextPrayer]} ·{' '}
                <span dir="ltr" className="inline-block tabular-nums">
                  {nextPrayer.nextTimeFormatted}
                </span>
                {nextPrayer.isTomorrow ? ` (${t.home.tomorrow})` : ''}
              </span>
            </div>
            <div
              dir="ltr"
              className="mt-2 font-mono text-3xl sm:text-4xl font-semibold tabular-nums tracking-tight text-[var(--text-primary)] text-start rtl:text-end"
            >
              {nextPrayer.formattedCountdown}
            </div>
            <div className="mt-3 pt-3 border-t border-[var(--border-hairline)] flex items-center justify-between gap-3">
              <button
                type="button"
                onClick={() => onOpenMoreSubView('alarms')}
                className="inline-flex items-center gap-1.5 text-xs font-medium text-[var(--accent-gold)] hover:underline min-h-[36px]"
              >
                <Bell className="w-3.5 h-3.5 shrink-0" />
                <span>{t.home.manageAlarms}</span>
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Daily Fiqh-e-Jafariya Prayer Timings */}
      <section aria-labelledby="prayer-timings-heading" className="space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
          <h2 id="prayer-timings-heading" className="text-lg font-semibold text-[var(--text-primary)]">
            {t.home.dailyTimings}
          </h2>
          <button
            type="button"
            onClick={() => onOpenMoreSubView('prayer')}
            className="text-xs font-medium text-[var(--accent-gold)] hover:underline self-start sm:self-auto text-start"
          >
            {displayMethodLabel}
          </button>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
          {prayerOrder.map((name) => {
            const isNext = nextPrayer.nextPrayer === name && !nextPrayer.isTomorrow;
            return (
              <div
                key={name}
                className={`rounded-xl p-4 border transition-colors ${
                  isNext
                    ? 'bg-[var(--bg-elevated)] border-[var(--accent-gold)]'
                    : 'bg-[var(--bg-card)] border-[var(--border-hairline)]'
                }`}
              >
                <div className="text-xs text-[var(--text-secondary)] font-medium">
                  {t.prayers[name]}
                </div>
                <div
                  className={`mt-1.5 text-lg font-semibold tabular-nums ${
                    isNext ? 'text-[var(--accent-gold)]' : 'text-[var(--text-primary)]'
                  }`}
                >
                  <span dir="ltr" className="inline-block tabular-nums">
                    {todayPrayers.formatted[name]}
                  </span>
                </div>
              </div>
            );
          })}
        </div>
        <p className="text-xs text-[var(--text-muted)] leading-relaxed">
          {t.home.jafariNote}
        </p>
      </section>

      {/* Quick Access Library */}
      <section aria-labelledby="quick-access-heading" className="space-y-4">
        <h2 id="quick-access-heading" className="text-lg font-semibold text-[var(--text-primary)]">
          {t.home.quickAccess}
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
          {quickItems.map((item) => {
            const Icon = item.icon;
            return (
              <button
                key={item.id}
                type="button"
                onClick={item.onClick}
                className="text-start rounded-xl bg-[var(--bg-card)] border border-[var(--border-hairline)] hover:border-[var(--accent-gold)]/60 p-5 transition-colors flex flex-col justify-between gap-4 min-h-[112px] focus-visible:outline-2 focus-visible:outline-[var(--accent-gold)]"
              >
                <div className="flex items-center justify-between w-full">
                  <Icon className="w-5 h-5 text-[var(--accent-gold)]" />
                  <ChevronRight className="w-4 h-4 text-[var(--text-muted)] rtl:rotate-180" />
                </div>
                <div>
                  <div className="text-base font-semibold text-[var(--text-primary)]">
                    {item.title}
                  </div>
                  <div className="mt-1 text-xs text-[var(--text-secondary)]">
                    {item.desc}
                  </div>
                </div>
              </button>
            );
          })}
        </div>
      </section>

      {/* Two-Column Balance: Daily Hadith + Upcoming Shia Occasions */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-stretch">
        {/* Daily Verified Hadith */}
        <section
          aria-labelledby="daily-hadith-heading"
          className="rounded-2xl bg-[var(--bg-card)] border border-[var(--border-hairline)] p-6 flex flex-col justify-between"
        >
          <div className="space-y-4">
            <h2 id="daily-hadith-heading" className="text-sm font-semibold text-[var(--accent-gold)]">
              {t.home.dailyHadith}
            </h2>
            <p className="font-arabic text-2xl leading-[2.1] text-[var(--text-primary)]">
              {dailyHadith.arabic}
            </p>
            <p className="text-sm text-[var(--text-primary)] leading-relaxed">
              {language === 'ur' ? (
                <span className="font-urdu block text-base">{dailyHadith.urdu}</span>
              ) : (
                dailyHadith.english
              )}
            </p>
          </div>
          <div className="mt-5 pt-4 border-t border-[var(--border-hairline)] text-xs text-[var(--text-secondary)] flex flex-wrap items-center gap-x-2 gap-y-1">
            <span className="font-medium text-[var(--text-primary)]">
              {language === 'ar'
                ? dailyHadith.narratorAr
                : language === 'ur'
                ? dailyHadith.narratorUr
                : dailyHadith.narratorEn}
            </span>
            <span aria-hidden="true">·</span>
            <span>{dailyHadith.source}</span>
          </div>
        </section>

        {/* Upcoming Islamic Occasions */}
        <section
          aria-labelledby="occasions-heading"
          className="rounded-2xl bg-[var(--bg-card)] border border-[var(--border-hairline)] p-6 flex flex-col justify-between"
        >
          <div>
            <div className="flex items-center justify-between gap-4 mb-4">
              <h2 id="occasions-heading" className="text-sm font-semibold text-[var(--accent-gold)]">
                {t.home.upcomingOccasions}
              </h2>
              <button
                type="button"
                onClick={() => onOpenMoreSubView('calendar')}
                className="inline-flex items-center gap-1.5 text-xs font-medium text-[var(--text-secondary)] hover:text-[var(--accent-gold)]"
              >
                <CalendarDays className="w-3.5 h-3.5" />
                <span>{t.more.islamicCalendar}</span>
              </button>
            </div>
            <div className="divide-y divide-[var(--border-hairline)]">
              {upcomingOccasions.map((occ) => {
                const occMonth = HIJRI_MONTHS[occ.hijriMonth - 1];
                const occMonthLabel = occMonth
                  ? language === 'ar'
                    ? occMonth.ar
                    : language === 'ur'
                    ? occMonth.ur
                    : occMonth.en
                  : String(occ.hijriMonth);
                return (
                  <div key={occ.id} className="py-3 first:pt-0 last:pb-0">
                    <div className="flex items-baseline justify-between gap-3">
                      <div className="text-sm font-medium text-[var(--text-primary)]">
                        {language === 'ar'
                          ? occ.titleAr
                          : language === 'ur'
                          ? occ.titleUr
                          : occ.titleEn}
                      </div>
                      <div className="text-xs tabular-nums text-[var(--accent-gold)] whitespace-nowrap shrink-0">
                        {occ.daysAway === 0 ? t.home.today : `${occ.daysAway} ${t.home.daysAway}`}
                      </div>
                    </div>
                    <div className="mt-1 text-xs text-[var(--text-secondary)]">
                      {occ.hijriDay} {occMonthLabel} ·{' '}
                      {language === 'ar'
                        ? occ.summaryAr
                        : language === 'ur'
                        ? occ.summaryUr
                        : occ.summaryEn}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </section>
      </div>
    </div>
  );
};
