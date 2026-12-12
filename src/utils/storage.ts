import type {
  AppPreferences,
  AyahBookmark,
  CustomAudioRecord,
  LastReadPosition,
  PrayerAlarmMap,
  PrayerSettings,
  SurahData,
  SurahMeta,
  TasbeehStoredState,
} from '../types';
import { DEFAULT_PRAYER_SETTINGS } from './prayerTimes';

const DB_NAME = 'noor_e_hidayat_db';
const DB_VERSION = 1;

const KEYS = {
  PREFS: 'noor_prefs_v1',
  PRAYER_SETTINGS: 'noor_prayer_v1',
  ALARMS: 'noor_alarms_v1',
  QURAN_BOOKMARKS: 'noor_quran_bookmarks_v1',
  DUA_BOOKMARKS: 'noor_dua_bookmarks_v1',
  LAST_READ: 'noor_last_read_v1',
  AMAAL_CHECKLIST: 'noor_amaal_done_v1',
  TASBEEH: 'noor_tasbeeh_v1',
};

export const DEFAULT_PREFERENCES: AppPreferences = {
  language: 'en',
  theme: 'dark',
  hijriOffset: 0,
  arabicFontSize: 28,
  translationFontSize: 15,
  showTransliteration: true,
  showUrduTranslation: true,
  showEnglishTranslation: true,
  reciterId: 'ar.parhizgar',
};

export const DEFAULT_ALARMS: PrayerAlarmMap = {
  fajr: { enabled: true, audioId: 'hijaz-dawn', notificationEnabled: true },
  dhuhr: { enabled: true, audioId: 'najaf-chime', notificationEnabled: true },
  asr: { enabled: false, audioId: 'soft-reminder', notificationEnabled: false },
  maghrib: { enabled: true, audioId: 'hijaz-dawn', notificationEnabled: true },
  isha: { enabled: false, audioId: 'soft-reminder', notificationEnabled: false },
};

function readLS<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key);
    if (!raw) return fallback;
    return { ...fallback, ...JSON.parse(raw) };
  } catch {
    return fallback;
  }
}

function readLSArray<T>(key: string, fallback: T[]): T[] {
  try {
    const raw = localStorage.getItem(key);
    if (!raw) return fallback;
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : fallback;
  } catch {
    return fallback;
  }
}

function writeLS(key: string, value: unknown): void {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // ignore quota errors
  }
}

export const localStore = {
  getPreferences: (): AppPreferences => readLS(KEYS.PREFS, DEFAULT_PREFERENCES),
  savePreferences: (prefs: AppPreferences) => writeLS(KEYS.PREFS, prefs),

  getPrayerSettings: (): PrayerSettings => {
    const saved = readLS<PrayerSettings>(KEYS.PRAYER_SETTINGS, DEFAULT_PRAYER_SETTINGS);
    return {
      ...DEFAULT_PRAYER_SETTINGS,
      ...saved,
      adjustments: { ...DEFAULT_PRAYER_SETTINGS.adjustments, ...(saved.adjustments || {}) },
    };
  },
  savePrayerSettings: (settings: PrayerSettings) => writeLS(KEYS.PRAYER_SETTINGS, settings),

  getAlarms: (): PrayerAlarmMap => {
    const saved = readLS<PrayerAlarmMap>(KEYS.ALARMS, DEFAULT_ALARMS);
    return {
      fajr: { ...DEFAULT_ALARMS.fajr, ...(saved.fajr || {}) },
      dhuhr: { ...DEFAULT_ALARMS.dhuhr, ...(saved.dhuhr || {}) },
      asr: { ...DEFAULT_ALARMS.asr, ...(saved.asr || {}) },
      maghrib: { ...DEFAULT_ALARMS.maghrib, ...(saved.maghrib || {}) },
      isha: { ...DEFAULT_ALARMS.isha, ...(saved.isha || {}) },
    };
  },
  saveAlarms: (alarms: PrayerAlarmMap) => writeLS(KEYS.ALARMS, alarms),

  getQuranBookmarks: (): AyahBookmark[] => readLSArray<AyahBookmark>(KEYS.QURAN_BOOKMARKS, []),
  saveQuranBookmarks: (items: AyahBookmark[]) => writeLS(KEYS.QURAN_BOOKMARKS, items),

  getDuaBookmarks: (): string[] => readLSArray<string>(KEYS.DUA_BOOKMARKS, []),
  saveDuaBookmarks: (ids: string[]) => writeLS(KEYS.DUA_BOOKMARKS, ids),

  getLastRead: (): LastReadPosition | null => {
    try {
      const raw = localStorage.getItem(KEYS.LAST_READ);
      return raw ? (JSON.parse(raw) as LastReadPosition) : null;
    } catch {
      return null;
    }
  },
  saveLastRead: (pos: LastReadPosition) => writeLS(KEYS.LAST_READ, pos),

  getCompletedAmaal: (): string[] => readLSArray<string>(KEYS.AMAAL_CHECKLIST, []),
  saveCompletedAmaal: (ids: string[]) => writeLS(KEYS.AMAAL_CHECKLIST, ids),

  getTasbeehState: (): TasbeehStoredState =>
    readLS<TasbeehStoredState>(KEYS.TASBEEH, {
      activePresetId: 'tasbeeh-fatimah',
      counts: {},
      customTargets: {},
    }),
  saveTasbeehState: (state: TasbeehStoredState) => writeLS(KEYS.TASBEEH, state),
};

function openIDB(): Promise<IDBDatabase> {
  return new Promise((resolve, reject) => {
    if (typeof indexedDB === 'undefined') {
      reject(new Error('IndexedDB unavailable'));
      return;
    }
    const req = indexedDB.open(DB_NAME, DB_VERSION);
    req.onupgradeneeded = () => {
      const db = req.result;
      if (!db.objectStoreNames.contains('datasets')) {
        db.createObjectStore('datasets');
      }
      if (!db.objectStoreNames.contains('custom_audio')) {
        db.createObjectStore('custom_audio', { keyPath: 'id' });
      }
    };
    req.onsuccess = () => resolve(req.result);
    req.onerror = () => reject(req.error);
  });
}

export async function idbGetDataset<T>(key: string): Promise<T | null> {
  try {
    const db = await openIDB();
    return await new Promise((resolve, reject) => {
      const tx = db.transaction('datasets', 'readonly');
      const req = tx.objectStore('datasets').get(key);
      req.onsuccess = () => resolve((req.result as T) ?? null);
      req.onerror = () => reject(req.error);
    });
  } catch {
    return null;
  }
}

export async function idbSetDataset(key: string, value: unknown): Promise<void> {
  try {
    const db = await openIDB();
    await new Promise<void>((resolve, reject) => {
      const tx = db.transaction('datasets', 'readwrite');
      const req = tx.objectStore('datasets').put(value, key);
      req.onsuccess = () => resolve();
      req.onerror = () => reject(req.error);
    });
  } catch {
    // ignore storage errors in restricted contexts
  }
}

export async function idbClearDatasets(): Promise<void> {
  try {
    const db = await openIDB();
    await new Promise<void>((resolve, reject) => {
      const tx = db.transaction('datasets', 'readwrite');
      const req = tx.objectStore('datasets').clear();
      req.onsuccess = () => resolve();
      req.onerror = () => reject(req.error);
    });
  } catch {
    // ignore
  }
}

export async function idbSaveCustomAudio(record: CustomAudioRecord): Promise<void> {
  const db = await openIDB();
  await new Promise<void>((resolve, reject) => {
    const tx = db.transaction('custom_audio', 'readwrite');
    const req = tx.objectStore('custom_audio').put(record);
    req.onsuccess = () => resolve();
    req.onerror = () => reject(req.error);
  });
}

export async function idbListCustomAudio(): Promise<CustomAudioRecord[]> {
  try {
    const db = await openIDB();
    return await new Promise((resolve, reject) => {
      const tx = db.transaction('custom_audio', 'readonly');
      const req = tx.objectStore('custom_audio').getAll();
      req.onsuccess = () => resolve((req.result as CustomAudioRecord[]) ?? []);
      req.onerror = () => reject(req.error);
    });
  } catch {
    return [];
  }
}

export async function idbDeleteCustomAudio(id: string): Promise<void> {
  try {
    const db = await openIDB();
    await new Promise<void>((resolve, reject) => {
      const tx = db.transaction('custom_audio', 'readwrite');
      const req = tx.objectStore('custom_audio').delete(id);
      req.onsuccess = () => resolve();
      req.onerror = () => reject(req.error);
    });
  } catch {
    // ignore
  }
}

export interface QuranDatasetBundle {
  meta: SurahMeta[];
  ar: SurahData[];
  en: SurahData[];
  ur: SurahData[];
}

export async function loadQuranMeta(): Promise<SurahMeta[]> {
  const cached = await idbGetDataset<SurahMeta[]>('quran-meta');
  if (cached && cached.length === 114) return cached;
  const res = await fetch('/data/quran-meta.json');
  if (!res.ok) throw new Error('Failed to load Surah index');
  const data = (await res.json()) as SurahMeta[];
  await idbSetDataset('quran-meta', data);
  return data;
}

export async function loadFullQuranBundle(): Promise<QuranDatasetBundle> {
  const [cachedMeta, cachedAr, cachedEn, cachedUr] = await Promise.all([
    idbGetDataset<SurahMeta[]>('quran-meta'),
    idbGetDataset<SurahData[]>('quran-ar'),
    idbGetDataset<SurahData[]>('quran-en'),
    idbGetDataset<SurahData[]>('quran-ur'),
  ]);

  if (cachedMeta && cachedAr && cachedEn && cachedUr) {
    return { meta: cachedMeta, ar: cachedAr, en: cachedEn, ur: cachedUr };
  }

  const [metaRes, arRes, enRes, urRes] = await Promise.all([
    fetch('/data/quran-meta.json'),
    fetch('/data/quran-ar.json'),
    fetch('/data/quran-en.json'),
    fetch('/data/quran-ur.json'),
  ]);

  if (!metaRes.ok || !arRes.ok || !enRes.ok || !urRes.ok) {
    throw new Error('Failed to load verified Quran dataset');
  }

  const [meta, ar, en, ur] = await Promise.all([
    metaRes.json() as Promise<SurahMeta[]>,
    arRes.json() as Promise<SurahData[]>,
    enRes.json() as Promise<SurahData[]>,
    urRes.json() as Promise<SurahData[]>,
  ]);

  await Promise.all([
    idbSetDataset('quran-meta', meta),
    idbSetDataset('quran-ar', ar),
    idbSetDataset('quran-en', en),
    idbSetDataset('quran-ur', ur),
  ]);

  return { meta, ar, en, ur };
}

export async function checkOfflineCacheStatus(): Promise<{
  quranCached: boolean;
  customAudioCount: number;
}> {
  const [ar, en, ur, audio] = await Promise.all([
    idbGetDataset<SurahData[]>('quran-ar'),
    idbGetDataset<SurahData[]>('quran-en'),
    idbGetDataset<SurahData[]>('quran-ur'),
    idbListCustomAudio(),
  ]);
  return {
    quranCached: Boolean(ar && en && ur),
    customAudioCount: audio.length,
  };
}
