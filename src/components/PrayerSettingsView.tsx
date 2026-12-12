import React, { useState } from 'react';
import { ArrowLeft, Compass, MapPin, RotateCcw } from 'lucide-react';
import type {
  JafariMethodId,
  Language,
  PrayerName,
  PrayerSettings,
  PrayerTimesResult,
} from '../types';
import {
  CITY_PRESETS,
  DEFAULT_PRAYER_SETTINGS,
  JAFARI_METHODS,
  resolveTimezoneOffsetHours,
} from '../utils/prayerTimes';
import type { Translations } from '../utils/i18n';

interface PrayerSettingsViewProps {
  t: Translations;
  language: Language;
  settings: PrayerSettings;
  todayPrayers: PrayerTimesResult;
  onUpdateSettings: (next: PrayerSettings) => void;
  onBack: () => void;
}

export const PrayerSettingsView: React.FC<PrayerSettingsViewProps> = ({
  t,
  language,
  settings,
  todayPrayers,
  onUpdateSettings,
  onBack,
}) => {
  const [gpsStatus, setGpsStatus] = useState<string | null>(null);
  const [gpsLoading, setGpsLoading] = useState(false);

  const handleCitySelect = (cityId: string) => {
    const city = CITY_PRESETS.find((c) => c.id === cityId);
    if (!city) return;
    const tzOffset = resolveTimezoneOffsetHours(new Date(), city, city.timezoneOffset);
    const cityName =
      language === 'ar' ? city.nameAr : language === 'ur' ? city.nameUr : city.nameEn;
    onUpdateSettings({
      ...settings,
      cityId: city.id,
      customCityName: cityName,
      latitude: city.latitude,
      longitude: city.longitude,
      timezoneOffset: tzOffset,
      useGps: false,
    });
    setGpsStatus(null);
  };

  const handleDetectGps = () => {
    if (!navigator.geolocation) {
      setGpsStatus('Geolocation is not supported by this browser.');
      return;
    }
    setGpsLoading(true);
    setGpsStatus(null);
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        const tzOffset = -new Date().getTimezoneOffset() / 60;
        onUpdateSettings({
          ...settings,
          cityId: 'custom_gps',
          customCityName: `GPS (${pos.coords.latitude.toFixed(2)}°, ${pos.coords.longitude.toFixed(2)}°)`,
          latitude: pos.coords.latitude,
          longitude: pos.coords.longitude,
          timezoneOffset: tzOffset,
          useGps: true,
        });
        setGpsLoading(false);
        setGpsStatus('Location updated from device GPS.');
      },
      (err) => {
        setGpsLoading(false);
        setGpsStatus(`GPS unavailable (${err.message}). Select a city below.`);
      },
      { enableHighAccuracy: false, timeout: 8000 }
    );
  };

  const prayerKeys: PrayerName[] = ['fajr', 'sunrise', 'dhuhr', 'asr', 'maghrib', 'isha'];
  const matchedCity = CITY_PRESETS.find((c) => c.id === settings.cityId);
  const displayCityName = matchedCity
    ? language === 'ar'
      ? matchedCity.nameAr
      : language === 'ur'
      ? matchedCity.nameUr
      : matchedCity.nameEn
    : settings.customCityName;

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between gap-4">
        <button
          type="button"
          onClick={onBack}
          className="inline-flex items-center gap-2 text-sm font-medium text-[var(--text-secondary)] hover:text-[var(--text-primary)] min-h-[44px]"
        >
          <ArrowLeft className="w-4 h-4 rtl:rotate-180" />
          <span>{t.more.back}</span>
        </button>
      </div>

      <div>
        <h1 className="text-2xl font-semibold text-[var(--text-primary)]">
          {t.more.prayerSettings}
        </h1>
        <p className="mt-1 text-sm text-[var(--text-secondary)]">
          {todayPrayers.maghribNote}
        </p>
      </div>

      {/* Live Preview Strip */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
        {prayerKeys.map((p) => (
          <div
            key={p}
            className="rounded-xl bg-[var(--bg-card)] border border-[var(--border-hairline)] p-3.5"
          >
            <div className="text-xs text-[var(--text-secondary)]">{t.prayers[p]}</div>
            <div className="mt-1 text-base font-semibold tabular-nums text-[var(--text-primary)]">
              <span dir="ltr" className="inline-block tabular-nums">
                {todayPrayers.formatted[p]}
              </span>
            </div>
          </div>
        ))}
      </div>

      {/* Location & GPS */}
      <section className="rounded-2xl bg-[var(--bg-card)] border border-[var(--border-hairline)] p-6 space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
          <div>
            <h2 className="text-base font-semibold text-[var(--text-primary)]">
              {t.settings.location}
            </h2>
            <p className="text-xs text-[var(--text-secondary)] mt-0.5">
              {displayCityName} ·{' '}
              <span dir="ltr" className="inline-block tabular-nums">
                {settings.latitude.toFixed(3)}°, {settings.longitude.toFixed(3)}° (UTC
                {settings.timezoneOffset >= 0 ? `+${settings.timezoneOffset}` : settings.timezoneOffset})
              </span>
            </p>
          </div>
          <button
            type="button"
            onClick={handleDetectGps}
            disabled={gpsLoading}
            className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-[var(--accent-gold)] text-[#07111F] text-xs font-semibold hover:opacity-90 disabled:opacity-60 min-h-[44px]"
          >
            <Compass className="w-4 h-4 shrink-0" />
            <span>{gpsLoading ? 'Locating...' : t.settings.detectGps}</span>
          </button>
        </div>

        {gpsStatus && (
          <p className="text-xs text-[var(--accent-gold)]">{gpsStatus}</p>
        )}

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
          <label className="block space-y-1.5">
            <span className="text-xs font-medium text-[var(--text-secondary)]">
              {t.settings.selectCity}
            </span>
            <div className="relative">
              <MapPin className="w-4 h-4 text-[var(--text-muted)] absolute top-1/2 -translate-y-1/2 start-3 pointer-events-none" />
              <select
                value={settings.cityId}
                onChange={(e) => handleCitySelect(e.target.value)}
                className="w-full min-h-[44px] ps-9 pe-3 rounded-xl bg-[var(--bg-secondary)] border border-[var(--border-hairline)] text-sm text-[var(--text-primary)]"
              >
                {settings.cityId === 'custom_gps' && (
                  <option value="custom_gps">{settings.customCityName}</option>
                )}
                {CITY_PRESETS.map((city) => (
                  <option key={city.id} value={city.id}>
                    {language === 'ar'
                      ? city.nameAr
                      : language === 'ur'
                      ? city.nameUr
                      : `${city.nameEn}, ${city.countryEn}`}
                  </option>
                ))}
              </select>
            </div>
          </label>

          <div className="space-y-1.5">
            <span className="text-xs font-medium text-[var(--text-secondary)] block">
              {t.settings.timeFormat}
            </span>
            <div className="grid grid-cols-2 gap-2 p-1 rounded-xl bg-[var(--bg-secondary)] border border-[var(--border-hairline)]">
              {(['12h', '24h'] as const).map((fmt) => (
                <button
                  key={fmt}
                  type="button"
                  onClick={() => onUpdateSettings({ ...settings, timeFormat: fmt })}
                  className={`min-h-[36px] rounded-lg text-xs font-semibold transition-colors ${
                    settings.timeFormat === fmt
                      ? 'bg-[var(--accent-gold)] text-[#07111F]'
                      : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                  }`}
                >
                  {fmt === '12h' ? t.settings.hour12 : t.settings.hour24}
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Jafari Calculation Method */}
      <section className="rounded-2xl bg-[var(--bg-card)] border border-[var(--border-hairline)] p-6 space-y-4">
        <h2 className="text-base font-semibold text-[var(--text-primary)]">
          {t.settings.calculationMethod}
        </h2>
        <div className="space-y-2.5">
          {(Object.keys(JAFARI_METHODS) as JafariMethodId[]).map((methodId) => {
            const m = JAFARI_METHODS[methodId];
            const selected = settings.method === methodId;
            return (
              <button
                key={methodId}
                type="button"
                onClick={() => onUpdateSettings({ ...settings, method: methodId })}
                className={`w-full text-start p-4 rounded-xl border transition-colors ${
                  selected
                    ? 'bg-[var(--bg-elevated)] border-[var(--accent-gold)]'
                    : 'bg-[var(--bg-secondary)] border-[var(--border-hairline)] hover:border-[var(--accent-gold)]/40'
                }`}
              >
                <div className="text-sm font-semibold text-[var(--text-primary)]">
                  {language === 'ar' ? m.labelAr : language === 'ur' ? m.labelUr : m.labelEn}
                </div>
                <div className="mt-1 text-xs text-[var(--text-secondary)]">{m.noteEn}</div>
              </button>
            );
          })}
        </div>
        <p className="text-xs text-[var(--text-muted)] leading-relaxed">
          {t.home.jafariNote}
        </p>
      </section>

      {/* Manual Adjustments */}
      <section className="rounded-2xl bg-[var(--bg-card)] border border-[var(--border-hairline)] p-6 space-y-4">
        <div className="flex items-center justify-between gap-4">
          <h2 className="text-base font-semibold text-[var(--text-primary)]">
            {t.settings.manualAdjustments}
          </h2>
          <button
            type="button"
            onClick={() =>
              onUpdateSettings({
                ...settings,
                adjustments: { ...DEFAULT_PRAYER_SETTINGS.adjustments },
              })
            }
            className="inline-flex items-center gap-1.5 text-xs font-medium text-[var(--accent-gold)] hover:underline min-h-[36px]"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>{t.settings.reset}</span>
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
          {prayerKeys.map((p) => {
            const val = settings.adjustments[p];
            return (
              <div
                key={p}
                className="flex items-center justify-between rounded-xl bg-[var(--bg-secondary)] border border-[var(--border-hairline)] px-4 py-3"
              >
                <span className="text-sm font-medium text-[var(--text-primary)]">
                  {t.prayers[p]}
                </span>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    aria-label={`Decrease ${p} adjustment`}
                    onClick={() =>
                      onUpdateSettings({
                        ...settings,
                        adjustments: { ...settings.adjustments, [p]: Math.max(-30, val - 1) },
                      })
                    }
                    className="w-9 h-9 rounded-lg bg-[var(--bg-card)] border border-[var(--border-hairline)] text-sm font-semibold hover:border-[var(--accent-gold)]"
                  >
                    −
                  </button>
                  <span className="w-14 text-center text-xs font-mono tabular-nums text-[var(--text-primary)]">
                    {val > 0 ? `+${val}` : val} {t.settings.minutesUnit}
                  </span>
                  <button
                    type="button"
                    aria-label={`Increase ${p} adjustment`}
                    onClick={() =>
                      onUpdateSettings({
                        ...settings,
                        adjustments: { ...settings.adjustments, [p]: Math.min(30, val + 1) },
                      })
                    }
                    className="w-9 h-9 rounded-lg bg-[var(--bg-card)] border border-[var(--border-hairline)] text-sm font-semibold hover:border-[var(--accent-gold)]"
                  >
                    +
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
};
