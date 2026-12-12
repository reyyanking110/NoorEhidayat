import React, { useEffect, useState } from 'react';
import { ArrowLeft, CheckCircle2, Database, Download, Trash2 } from 'lucide-react';
import type { AppPreferences, Language, ThemeMode } from '../types';
import type { Translations } from '../utils/i18n';
import {
  checkOfflineCacheStatus,
  idbClearDatasets,
  loadFullQuranBundle,
} from '../utils/storage';
import { usePWAInstall } from '../hooks/usePWAInstall';

interface SettingsViewProps {
  t: Translations;
  prefs: AppPreferences;
  onUpdatePrefs: (next: AppPreferences) => void;
  onOpenPrayerSettings: () => void;
  onOpenAlarms: () => void;
  onBack: () => void;
}

export const SettingsView: React.FC<SettingsViewProps> = ({
  t,
  prefs,
  onUpdatePrefs,
  onOpenPrayerSettings,
  onOpenAlarms,
  onBack,
}) => {
  const [cacheStatus, setCacheStatus] = useState<{ quranCached: boolean; customAudioCount: number }>({
    quranCached: false,
    customAudioCount: 0,
  });
  const [cachingBusy, setCachingBusy] = useState(false);
  const [cacheMessage, setCacheMessage] = useState<string | null>(null);
  const { isInstallable, isInstalled, install } = usePWAInstall();

  const refreshStatus = () => {
    void checkOfflineCacheStatus().then(setCacheStatus);
  };

  useEffect(() => {
    refreshStatus();
  }, []);

  const handleCacheQuran = async () => {
    setCachingBusy(true);
    setCacheMessage(null);
    try {
      await loadFullQuranBundle();
      refreshStatus();
      setCacheMessage('All 114 Surahs (Arabic, Urdu & English) cached in IndexedDB.');
    } catch {
      setCacheMessage('Failed to cache Quran data. Please retry.');
    } finally {
      setCachingBusy(false);
    }
  };

  const handleClearCache = async () => {
    await idbClearDatasets();
    refreshStatus();
    setCacheMessage('Cached datasets cleared from IndexedDB.');
  };

  return (
    <div className="space-y-6">
      <button
        type="button"
        onClick={onBack}
        className="inline-flex items-center gap-2 text-sm font-medium text-[var(--text-secondary)] hover:text-[var(--text-primary)] min-h-[44px]"
      >
        <ArrowLeft className="w-4 h-4 rtl:rotate-180" />
        <span>{t.more.back}</span>
      </button>

      <h1 className="text-2xl font-semibold text-[var(--text-primary)]">
        {t.more.appSettings}
      </h1>

      {/* Language & Theme */}
      <section className="rounded-2xl bg-[var(--bg-card)] border border-[var(--border-hairline)] p-6 space-y-5">
        <div className="space-y-2">
          <h2 className="text-sm font-semibold text-[var(--text-primary)]">
            {t.settings.language}
          </h2>
          <div className="grid grid-cols-3 gap-2">
            {(
              [
                { id: 'en', label: 'English' },
                { id: 'ur', label: 'اردو' },
                { id: 'ar', label: 'العربية' },
              ] as { id: Language; label: string }[]
            ).map((lang) => (
              <button
                key={lang.id}
                type="button"
                onClick={() => onUpdatePrefs({ ...prefs, language: lang.id })}
                className={`min-h-[44px] rounded-xl text-sm font-semibold border transition-colors ${
                  prefs.language === lang.id
                    ? 'bg-[var(--accent-gold)] text-[#07111F] border-[var(--accent-gold)]'
                    : 'bg-[var(--bg-secondary)] text-[var(--text-primary)] border-[var(--border-hairline)]'
                }`}
              >
                {lang.label}
              </button>
            ))}
          </div>
        </div>

        <div className="space-y-2 pt-3 border-t border-[var(--border-hairline)]">
          <h2 className="text-sm font-semibold text-[var(--text-primary)]">
            {t.settings.theme}
          </h2>
          <div className="grid grid-cols-2 gap-2">
            {(
              [
                { id: 'dark', label: t.settings.darkNavy },
                { id: 'light', label: t.settings.warmIvory },
              ] as { id: ThemeMode; label: string }[]
            ).map((themeOpt) => (
              <button
                key={themeOpt.id}
                type="button"
                onClick={() => onUpdatePrefs({ ...prefs, theme: themeOpt.id })}
                className={`min-h-[44px] rounded-xl text-xs font-semibold border transition-colors ${
                  prefs.theme === themeOpt.id
                    ? 'bg-[var(--accent-gold)] text-[#07111F] border-[var(--accent-gold)]'
                    : 'bg-[var(--bg-secondary)] text-[var(--text-primary)] border-[var(--border-hairline)]'
                }`}
              >
                {themeOpt.label}
              </button>
            ))}
          </div>
        </div>

        {/* Typography Sizes */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-3 border-t border-[var(--border-hairline)]">
          <div className="flex items-center justify-between rounded-xl bg-[var(--bg-secondary)] border border-[var(--border-hairline)] px-4 py-3">
            <span className="text-xs font-medium text-[var(--text-secondary)]">
              {t.quran.fontSize}
            </span>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() =>
                  onUpdatePrefs({
                    ...prefs,
                    arabicFontSize: Math.max(20, prefs.arabicFontSize - 2),
                  })
                }
                className="w-8 h-8 rounded-lg bg-[var(--bg-card)] border border-[var(--border-hairline)] text-xs font-semibold"
              >
                −
              </button>
              <span className="w-8 text-center text-xs tabular-nums">{prefs.arabicFontSize}</span>
              <button
                type="button"
                onClick={() =>
                  onUpdatePrefs({
                    ...prefs,
                    arabicFontSize: Math.min(44, prefs.arabicFontSize + 2),
                  })
                }
                className="w-8 h-8 rounded-lg bg-[var(--bg-card)] border border-[var(--border-hairline)] text-xs font-semibold"
              >
                +
              </button>
            </div>
          </div>

          <div className="flex items-center justify-between rounded-xl bg-[var(--bg-secondary)] border border-[var(--border-hairline)] px-4 py-3">
            <span className="text-xs font-medium text-[var(--text-secondary)]">
              {t.settings.translationSize}
            </span>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() =>
                  onUpdatePrefs({
                    ...prefs,
                    translationFontSize: Math.max(13, prefs.translationFontSize - 1),
                  })
                }
                className="w-8 h-8 rounded-lg bg-[var(--bg-card)] border border-[var(--border-hairline)] text-xs font-semibold"
              >
                −
              </button>
              <span className="w-8 text-center text-xs tabular-nums">
                {prefs.translationFontSize}
              </span>
              <button
                type="button"
                onClick={() =>
                  onUpdatePrefs({
                    ...prefs,
                    translationFontSize: Math.min(22, prefs.translationFontSize + 1),
                  })
                }
                className="w-8 h-8 rounded-lg bg-[var(--bg-card)] border border-[var(--border-hairline)] text-xs font-semibold"
              >
                +
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Quick Shortcuts to Prayer & Azaan */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        <button
          type="button"
          onClick={onOpenPrayerSettings}
          className="text-start rounded-xl bg-[var(--bg-card)] border border-[var(--border-hairline)] hover:border-[var(--accent-gold)]/60 p-4"
        >
          <div className="text-sm font-semibold text-[var(--text-primary)]">
            {t.more.prayerSettings}
          </div>
          <div className="text-xs text-[var(--text-secondary)] mt-1">
            {t.more.prayerSettingsDesc}
          </div>
        </button>
        <button
          type="button"
          onClick={onOpenAlarms}
          className="text-start rounded-xl bg-[var(--bg-card)] border border-[var(--border-hairline)] hover:border-[var(--accent-gold)]/60 p-4"
        >
          <div className="text-sm font-semibold text-[var(--text-primary)]">
            {t.more.azaanAlarms}
          </div>
          <div className="text-xs text-[var(--text-secondary)] mt-1">
            {t.more.azaanAlarmsDesc}
          </div>
        </button>
      </div>

      {/* Offline Storage Manager */}
      <section className="rounded-2xl bg-[var(--bg-card)] border border-[var(--border-hairline)] p-6 space-y-4">
        <div className="flex items-start gap-3">
          <Database className="w-5 h-5 text-[var(--accent-gold)] shrink-0 mt-0.5" />
          <div>
            <h2 className="text-base font-semibold text-[var(--text-primary)]">
              {t.settings.offlineTitle}
            </h2>
            <p className="text-xs text-[var(--text-secondary)] mt-1">
              {cacheStatus.quranCached ? t.settings.offlineCached : t.settings.offlineNotCached}
            </p>
            {cacheStatus.quranCached && (
              <div className="mt-2 inline-flex items-center gap-1.5 text-xs text-[var(--accent-gold)]">
                <CheckCircle2 className="w-3.5 h-3.5" />
                <span>
                  {t.settings.offlineIndexedSummary} {cacheStatus.customAudioCount}
                </span>
              </div>
            )}
          </div>
        </div>

        <div className="flex flex-wrap gap-3">
          <button
            type="button"
            disabled={cachingBusy}
            onClick={() => void handleCacheQuran()}
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[var(--accent-gold)] text-[#07111F] text-xs font-semibold min-h-[44px] disabled:opacity-60"
          >
            <Download className="w-4 h-4" />
            <span>{cachingBusy ? t.settings.cachingBusy : t.settings.downloadOffline}</span>
          </button>

          {cacheStatus.quranCached && (
            <button
              type="button"
              onClick={() => void handleClearCache()}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-secondary)] text-xs font-medium text-[var(--text-secondary)] hover:text-red-400 min-h-[44px]"
            >
              <Trash2 className="w-4 h-4" />
              <span>{t.settings.clearCache}</span>
            </button>
          )}

          {!isInstalled && isInstallable && (
            <button
              type="button"
              onClick={() => void install()}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl border border-[var(--accent-gold)] text-xs font-semibold text-[var(--accent-gold)] min-h-[44px]"
            >
              <Download className="w-4 h-4" />
              <span>{t.settings.installApp}</span>
            </button>
          )}
        </div>
        {cacheMessage && <p className="text-xs text-[var(--accent-gold)]">{cacheMessage}</p>}
      </section>

      {/* About & Sources */}
      <section className="rounded-2xl bg-[var(--bg-card)] border border-[var(--border-hairline)] p-6 space-y-4">
        <div>
          <h2 className="text-base font-semibold text-[var(--text-primary)]">
            {t.settings.aboutTitle}
          </h2>
          <p className="mt-1 text-xs text-[var(--text-secondary)] leading-relaxed">
            Noor-e-Hidayat (Package ID: com.noorehidayat.app) is a dedicated Shia Ithna Ashari Islamic companion built as a Progressive Web App and ready for Capacitor Android APK packaging.
          </p>
        </div>

        <div className="pt-3 border-t border-[var(--border-hairline)] space-y-1.5">
          <h3 className="text-sm font-semibold text-[var(--text-primary)]">
            {t.settings.sourcesTitle}
          </h3>
          <ul className="text-xs text-[var(--text-secondary)] space-y-1 list-disc list-inside">
            <li>Holy Quran Arabic: Verified Uthmani Tanzil dataset via AlQuran Cloud.</li>
            <li>English Translation: Sayyid Ali Quli Qarai (The Qur’an with a Phrase-by-Phrase English Translation).</li>
            <li>Urdu Translation: Allama Syed Zeeshan Haider Jawadi (Anwar al-Qur’an).</li>
            <li>Quran Audio: Qari Shahriar Parhizgar, Mahmoud Khalil Al-Husary, Mishary Alafasy, Abdul Basit (Islamic Network CDN).</li>
            <li>Duas, Ziyarat & Amaal: Mafatih al-Jinan (Shaykh Abbas Qummi), Al-Sahifa al-Sajjadiyyah, Kamil al-Ziyarat, Nahj al-Balagha, Al-Kafi.</li>
            <li>Prayer Calculations: Astronomical solar algorithms using Leva Research Institute (Qom) & Tehran University Fiqh-e-Jafariya parameters.</li>
          </ul>
        </div>
      </section>
    </div>
  );
};
