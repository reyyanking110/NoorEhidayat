import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import type {
  AppPreferences,
  AyahBookmark,
  LastReadPosition,
  MoreSubView,
  NavTab,
  PrayerAlarmMap,
  PrayerName,
  PrayerSettings,
  TasbeehStoredState,
} from './types';
import { localStore } from './utils/storage';
import { getTranslations, isRTL } from './utils/i18n';
import { calculateJafariPrayerTimes, getNextPrayerCountdown } from './utils/prayerTimes';
import { getUpcomingOccasions, gregorianToHijri } from './utils/hijriCalendar';
import { getDailyHadith } from './data/hadith';
import { playAlarmAudio, triggerPrayerNotification } from './services/audioAlarmService';
import { NavigationShell } from './components/NavigationShell';
import { HomeDashboard } from './components/HomeDashboard';
import { QuranModule } from './components/QuranModule';
import { DuasModule } from './components/DuasModule';
import { TasbeehModule } from './components/TasbeehModule';
import { BookmarksView } from './components/BookmarksView';
import { OwnerDetailsView } from './components/OwnerDetailsView';
import { AmaalModule } from './components/AmaalModule';
import { MoreHub } from './components/MoreHub';
import { PrayerSettingsView } from './components/PrayerSettingsView';
import { AlarmsView } from './components/AlarmsView';
import { KnowledgeView } from './components/KnowledgeView';
import { CalendarView } from './components/CalendarView';
import { SettingsView } from './components/SettingsView';

export default function App() {
  const [activeTab, setActiveTab] = useState<NavTab>('home');
  const [moreView, setMoreView] = useState<MoreSubView>('menu');

  const [quranTarget, setQuranTarget] = useState<{
    surahNumber: number;
    ayahNumber: number;
    nonce: number;
  } | null>(null);
  const [duaTargetItemId, setDuaTargetItemId] = useState<string | null>(null);

  const [prefs, setPrefs] = useState<AppPreferences>(() => localStore.getPreferences());
  const [prayerSettings, setPrayerSettings] = useState<PrayerSettings>(() =>
    localStore.getPrayerSettings()
  );
  const [alarms, setAlarms] = useState<PrayerAlarmMap>(() => localStore.getAlarms());
  const [quranBookmarks, setQuranBookmarks] = useState<AyahBookmark[]>(() =>
    localStore.getQuranBookmarks()
  );
  const [duaBookmarks, setDuaBookmarks] = useState<string[]>(() => localStore.getDuaBookmarks());
  const [lastRead, setLastRead] = useState<LastReadPosition | null>(() =>
    localStore.getLastRead()
  );
  const [completedAmaal, setCompletedAmaal] = useState<string[]>(() =>
    localStore.getCompletedAmaal()
  );
  const [tasbeehState, setTasbeehState] = useState<TasbeehStoredState>(() =>
    localStore.getTasbeehState()
  );

  const [now, setNow] = useState<Date>(() => new Date());
  const lastTriggeredRef = useRef<string | null>(null);

  const t = useMemo(() => getTranslations(prefs.language), [prefs.language]);

  // Sync HTML dir, lang, and .dark class
  useEffect(() => {
    const root = document.documentElement;
    root.dir = isRTL(prefs.language) ? 'rtl' : 'ltr';
    root.lang = prefs.language;
    if (prefs.theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    localStore.savePreferences(prefs);
  }, [prefs]);

  useEffect(() => {
    localStore.savePrayerSettings(prayerSettings);
  }, [prayerSettings]);

  useEffect(() => {
    localStore.saveAlarms(alarms);
  }, [alarms]);

  useEffect(() => {
    localStore.saveTasbeehState(tasbeehState);
  }, [tasbeehState]);

  // Live clock tick every second for countdown & active prayer alarm monitoring
  useEffect(() => {
    const timer = window.setInterval(() => {
      setNow(new Date());
    }, 1000);
    return () => window.clearInterval(timer);
  }, []);

  const todayPrayers = useMemo(
    () => calculateJafariPrayerTimes(now, prayerSettings),
    [now.getFullYear(), now.getMonth(), now.getDate(), prayerSettings]
  );

  const tomorrowPrayers = useMemo(() => {
    const tomorrow = new Date(now.getFullYear(), now.getMonth(), now.getDate() + 1);
    return calculateJafariPrayerTimes(tomorrow, prayerSettings);
  }, [now.getFullYear(), now.getMonth(), now.getDate(), prayerSettings]);

  const nextPrayer = useMemo(
    () => getNextPrayerCountdown(now, todayPrayers, tomorrowPrayers),
    [now, todayPrayers, tomorrowPrayers]
  );

  const hijri = useMemo(
    () => gregorianToHijri(now, prefs.hijriOffset),
    [now.getFullYear(), now.getMonth(), now.getDate(), prefs.hijriOffset]
  );

  const dailyHadith = useMemo(() => getDailyHadith(now), [now.getDate(), now.getMonth()]);
  const upcomingOccasions = useMemo(() => getUpcomingOccasions(hijri, 4), [hijri]);

  // Check if current minute matches an enabled prayer alarm
  useEffect(() => {
    const currentMinute = now.getHours() * 60 + now.getMinutes();
    const dayKey = `${now.getFullYear()}-${now.getMonth()}-${now.getDate()}`;
    const alarmPrayers: Exclude<PrayerName, 'sunrise'>[] = [
      'fajr',
      'dhuhr',
      'asr',
      'maghrib',
      'isha',
    ];

    for (const p of alarmPrayers) {
      const cfg = alarms[p];
      if (!cfg.enabled) continue;
      if (todayPrayers.times[p] === currentMinute && now.getSeconds() < 2) {
        const triggerKey = `${dayKey}:${p}:${currentMinute}`;
        if (lastTriggeredRef.current !== triggerKey) {
          lastTriggeredRef.current = triggerKey;
          void playAlarmAudio(cfg.audioId).catch(() => {});
          if (cfg.notificationEnabled) {
            void triggerPrayerNotification(
              `${t.appName} — ${t.prayers[p]}`,
              `${t.prayers[p]} (${todayPrayers.formatted[p]}) — ${prayerSettings.customCityName}`
            );
          }
        }
      }
    }
  }, [now, alarms, todayPrayers, prayerSettings.customCityName, t]);

  const handleToggleQuranBookmark = (item: AyahBookmark) => {
    setQuranBookmarks((prev) => {
      const exists = prev.some((b) => b.id === item.id);
      const next = exists ? prev.filter((b) => b.id !== item.id) : [item, ...prev];
      localStore.saveQuranBookmarks(next);
      return next;
    });
  };

  const handleSaveLastRead = (pos: LastReadPosition) => {
    setLastRead(pos);
    localStore.saveLastRead(pos);
  };

  const handleToggleDuaBookmark = (id: string) => {
    setDuaBookmarks((prev) => {
      const next = prev.includes(id) ? prev.filter((x) => x !== id) : [id, ...prev];
      localStore.saveDuaBookmarks(next);
      return next;
    });
  };

  const handleToggleAmaal = (id: string) => {
    setCompletedAmaal((prev) => {
      const next = prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id];
      localStore.saveCompletedAmaal(next);
      return next;
    });
  };

  const handleSelectTab = (tab: NavTab) => {
    setActiveTab(tab);
    if (tab === 'more') setMoreView('menu');
  };

  const handleOpenMoreSubView = (view: MoreSubView) => {
    setActiveTab('more');
    setMoreView(view);
  };

  const handleClearQuranTarget = useCallback(() => setQuranTarget(null), []);
  const handleClearDuaItem = useCallback(() => setDuaTargetItemId(null), []);

  const handleUpdateTasbeehState: React.Dispatch<React.SetStateAction<TasbeehStoredState>> =
    useCallback((updater) => {
      setTasbeehState((prev) => {
        const next = typeof updater === 'function' ? updater(prev) : updater;
        localStore.saveTasbeehState(next);
        return next;
      });
    }, []);

  const handleOpenQuranAyah = (surahNumber: number, ayahNumber: number) => {
    setQuranTarget({ surahNumber, ayahNumber, nonce: Date.now() });
    setActiveTab('quran');
  };

  const handleOpenDuaItem = (id: string, library: 'dua' | 'ziyarat') => {
    setDuaTargetItemId(id);
    setActiveTab(library === 'ziyarat' ? 'ziyarat' : 'duas');
  };

  return (
    <NavigationShell
      activeTab={activeTab}
      onSelectTab={handleSelectTab}
      t={t}
      language={prefs.language}
      theme={prefs.theme}
      onToggleTheme={() =>
        setPrefs((p) => ({ ...p, theme: p.theme === 'dark' ? 'light' : 'dark' }))
      }
    >
      {activeTab === 'home' && (
        <HomeDashboard
          t={t}
          language={prefs.language}
          now={now}
          hijri={hijri}
          prayerSettings={prayerSettings}
          todayPrayers={todayPrayers}
          nextPrayer={nextPrayer}
          dailyHadith={dailyHadith}
          upcomingOccasions={upcomingOccasions}
          onNavigateTab={handleSelectTab}
          onOpenMoreSubView={handleOpenMoreSubView}
          onOpenZiyarat={() => handleSelectTab('ziyarat')}
        />
      )}

      {activeTab === 'quran' && (
        <QuranModule
          t={t}
          language={prefs.language}
          prefs={prefs}
          onUpdatePrefs={setPrefs}
          bookmarks={quranBookmarks}
          onToggleBookmark={handleToggleQuranBookmark}
          lastRead={lastRead}
          onSaveLastRead={handleSaveLastRead}
          initialTarget={quranTarget}
          onClearInitialTarget={handleClearQuranTarget}
        />
      )}

      {(activeTab === 'duas' || activeTab === 'ziyarat') && (
        <DuasModule
          t={t}
          language={prefs.language}
          prefs={prefs}
          onUpdatePrefs={setPrefs}
          duaBookmarks={duaBookmarks}
          onToggleDuaBookmark={handleToggleDuaBookmark}
          initialLibrary={activeTab === 'ziyarat' ? 'ziyarat' : 'dua'}
          initialItemId={duaTargetItemId}
          onClearInitialItem={handleClearDuaItem}
        />
      )}

      {activeTab === 'tasbeeh' && (
        <TasbeehModule
          t={t}
          language={prefs.language}
          prefs={prefs}
          tasbeehState={tasbeehState}
          onUpdateTasbeehState={handleUpdateTasbeehState}
        />
      )}

      {activeTab === 'prayer' && (
        <PrayerSettingsView
          t={t}
          language={prefs.language}
          settings={prayerSettings}
          todayPrayers={todayPrayers}
          onUpdateSettings={setPrayerSettings}
          onBack={() => handleSelectTab('home')}
        />
      )}

      {activeTab === 'bookmarks' && (
        <BookmarksView
          t={t}
          language={prefs.language}
          quranBookmarks={quranBookmarks}
          duaBookmarks={duaBookmarks}
          lastRead={lastRead}
          onOpenQuranAyah={handleOpenQuranAyah}
          onRemoveQuranBookmark={handleToggleQuranBookmark}
          onOpenDuaOrZiyarat={handleOpenDuaItem}
          onRemoveDuaBookmark={handleToggleDuaBookmark}
        />
      )}

      {activeTab === 'settings' && (
        <SettingsView
          t={t}
          prefs={prefs}
          onUpdatePrefs={setPrefs}
          onOpenPrayerSettings={() => handleSelectTab('prayer')}
          onOpenAlarms={() => handleOpenMoreSubView('alarms')}
          onBack={() => handleSelectTab('home')}
        />
      )}

      {activeTab === 'owner' && <OwnerDetailsView t={t} />}

      {activeTab === 'amaal' && (
        <AmaalModule
          t={t}
          language={prefs.language}
          completedIds={completedAmaal}
          onToggleCompleted={handleToggleAmaal}
        />
      )}

      {activeTab === 'more' && moreView === 'menu' && (
        <MoreHub t={t} onSelectSubView={setMoreView} />
      )}

      {activeTab === 'more' && moreView === 'prayer' && (
        <PrayerSettingsView
          t={t}
          language={prefs.language}
          settings={prayerSettings}
          todayPrayers={todayPrayers}
          onUpdateSettings={setPrayerSettings}
          onBack={() => setMoreView('menu')}
        />
      )}

      {activeTab === 'more' && moreView === 'alarms' && (
        <AlarmsView
          t={t}
          language={prefs.language}
          alarms={alarms}
          onUpdateAlarms={setAlarms}
          onBack={() => setMoreView('menu')}
        />
      )}

      {activeTab === 'more' && moreView === 'knowledge' && (
        <KnowledgeView
          t={t}
          language={prefs.language}
          onBack={() => setMoreView('menu')}
        />
      )}

      {activeTab === 'more' && moreView === 'calendar' && (
        <CalendarView
          t={t}
          language={prefs.language}
          hijriOffset={prefs.hijriOffset}
          onChangeHijriOffset={(offset) => setPrefs((p) => ({ ...p, hijriOffset: offset }))}
          onBack={() => setMoreView('menu')}
        />
      )}

      {activeTab === 'more' && moreView === 'settings' && (
        <SettingsView
          t={t}
          prefs={prefs}
          onUpdatePrefs={setPrefs}
          onOpenPrayerSettings={() => setMoreView('prayer')}
          onOpenAlarms={() => setMoreView('alarms')}
          onBack={() => setMoreView('menu')}
        />
      )}
    </NavigationShell>
  );
}
