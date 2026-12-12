export type Language = 'en' | 'ur' | 'ar';
export type ThemeMode = 'dark' | 'light';
export type NavTab =
  | 'home'
  | 'quran'
  | 'duas'
  | 'ziyarat'
  | 'tasbeeh'
  | 'prayer'
  | 'bookmarks'
  | 'settings'
  | 'owner'
  | 'amaal'
  | 'more';

export type MoreSubView =
  | 'menu'
  | 'prayer'
  | 'alarms'
  | 'knowledge'
  | 'calendar'
  | 'settings';

export type JafariMethodId = 'qom_leva' | 'tehran' | 'karachi_jafari';

export type PrayerName = 'fajr' | 'sunrise' | 'dhuhr' | 'asr' | 'maghrib' | 'isha';

export interface CityPreset {
  id: string;
  nameEn: string;
  nameUr: string;
  nameAr: string;
  countryEn: string;
  latitude: number;
  longitude: number;
  timezoneOffset: number; // hours from UTC, e.g. 3 for Najaf, 5 for Karachi, 0 for London
  timeZoneId?: string;
}

export interface PrayerAdjustments {
  fajr: number;
  sunrise: number;
  dhuhr: number;
  asr: number;
  maghrib: number;
  isha: number;
}

export type PrayerAlarmMode = 'full_azaan' | 'notification_only';

export interface PrayerAlarmSetting {
  enabled: boolean;
  audioId: string; // 'najaf-azaan' | 'hijaz-dawn' | 'najaf-chime' | 'soft-reminder' | 'custom:<id>'
  notificationEnabled: boolean;
  mode?: PrayerAlarmMode;
}

export interface PrayerAlarmPreferences {
  volume: number; // 0..100
  fajrIndependentTone: boolean;
}

export type PrayerAlarmMap = Record<Exclude<PrayerName, 'sunrise'>, PrayerAlarmSetting>;

export interface PrayerSettings {
  cityId: string;
  customCityName: string;
  latitude: number;
  longitude: number;
  timezoneOffset: number;
  useGps: boolean;
  method: JafariMethodId;
  adjustments: PrayerAdjustments;
  highLatitudeRule: 'angle_based' | 'middle_of_night';
  timeFormat: '12h' | '24h';
}

export interface PrayerTimesResult {
  date: Date;
  times: Record<PrayerName, number>; // minutes from local midnight [0..1440)
  formatted: Record<PrayerName, string>;
  methodLabel: string;
  maghribNote: string;
}

export interface NextPrayerInfo {
  nextPrayer: PrayerName;
  secondsRemaining: number;
  formattedCountdown: string;
  nextTimeFormatted: string;
  isTomorrow: boolean;
}

export interface HijriDateInfo {
  year: number;
  month: number; // 1..12
  day: number; // 1..30
  monthNameEn: string;
  monthNameAr: string;
  monthNameUr: string;
  weekdayEn: string;
  weekdayAr: string;
  weekdayUr: string;
}

export interface ShiaOccasion {
  id: string;
  hijriMonth: number;
  hijriDay: number;
  titleEn: string;
  titleUr: string;
  titleAr: string;
  category: 'eid' | 'wiladat' | 'shahadat' | 'amaal' | 'historical';
  summaryEn: string;
  summaryUr: string;
  summaryAr: string;
}

export interface SurahMeta {
  number: number;
  name: string;
  englishName: string;
  englishNameTranslation: string;
  revelationType: 'Meccan' | 'Medinan';
  numberOfAyahs: number;
  firstAyahGlobal: number;
  juzStart: number;
}

export interface AyahEntry {
  g: number; // global ayah number 1..6236
  n: number; // numberInSurah
  t: string; // text
  j: number; // juz
  p: number; // page
  s?: boolean; // sajda
}

export interface SurahData {
  n: number;
  a: AyahEntry[];
}

export interface AyahBookmark {
  id: string; // `${surah}:${ayah}`
  surahNumber: number;
  ayahNumber: number;
  surahNameEn: string;
  surahNameAr: string;
  arabicPreview: string;
  createdAt: number;
}

export interface LastReadPosition {
  surahNumber: number;
  ayahNumber: number;
  surahNameEn: string;
  surahNameAr: string;
  updatedAt: number;
}

export interface AudioTrackInfo {
  id: string;
  reciterName: string;
  audioUrl: string;
  hasSyncedTimings?: boolean;
  syncNoteEn?: string;
  syncNoteUr?: string;
  syncNoteAr?: string;
}

export interface DuaVerse {
  arabic: string;
  transliteration: string;
  english: string;
  urdu: string;
  startSeconds?: number;
}

export interface DuaItem {
  id: string;
  library: 'dua' | 'ziyarat';
  category: string;
  titleEn: string;
  titleUr: string;
  titleAr: string;
  subtitleEn: string;
  subtitleUr: string;
  subtitleAr: string;
  recommendedTimeEn: string;
  recommendedTimeUr: string;
  recommendedTimeAr: string;
  sourceRef: string;
  verses: DuaVerse[];
  isCompleteText: boolean;
  completenessNoteEn?: string;
  audioTracks?: AudioTrackInfo[];
  audioUnavailableNoteEn?: string;
}

export interface TasbeehStage {
  arabic: string;
  transliteration: string;
  english: string;
  urdu: string;
  count: number;
  startSeconds?: number;
}

export interface TasbeehPreset {
  id: string;
  titleEn: string;
  titleUr: string;
  titleAr: string;
  subtitleEn: string;
  subtitleUr: string;
  subtitleAr: string;
  virtueEn: string;
  virtueUr: string;
  virtueAr: string;
  sourceRef: string;
  defaultTarget: number;
  stages: TasbeehStage[];
  audioTracks?: AudioTrackInfo[];
  audioUnavailableNoteEn?: string;
}

export type TasbeehBeadMode = 33 | 34 | 99 | 100;

export interface TasbeehStoredState {
  activePresetId: string;
  counts: Record<string, number>;
  customTargets: Record<string, number>;
  soundEnabled?: boolean;
  vibrationEnabled?: boolean;
  isPaused?: boolean;
  beadMode?: TasbeehBeadMode;
  fatimahRingView?: 'stage' | 'full100';
}

export type AmaalCategory =
  | 'daily'
  | 'thursday_night'
  | 'friday'
  | 'monthly'
  | 'rajab'
  | 'shaban'
  | 'shaban_15'
  | 'ramadan'
  | 'laylatul_qadr'
  | 'eid_fitr'
  | 'eid_adha'
  | 'muharram'
  | 'ashura'
  | 'arbaeen'
  | 'special';

export interface AmaalItem {
  id: string;
  category: AmaalCategory;
  titleEn: string;
  titleUr: string;
  titleAr: string;
  descriptionEn: string;
  descriptionUr: string;
  descriptionAr: string;
  instructionsEn: string[];
  instructionsUr: string[];
  instructionsAr: string[];
  arabicText: string;
  transliteration?: string;
  translationEn: string;
  translationUr: string;
  sourceRef: string;
  audioTracks?: AudioTrackInfo[];
  audioUnavailableNoteEn?: string;
}

export interface KnowledgeSection {
  id: string;
  category: 'beliefs' | 'practices' | 'terminology' | 'history' | 'infallibles';
  titleEn: string;
  titleUr: string;
  titleAr: string;
  summaryEn: string;
  summaryUr: string;
  summaryAr: string;
  points: {
    headingEn: string;
    headingUr: string;
    headingAr: string;
    bodyEn: string;
    bodyUr: string;
    bodyAr: string;
  }[];
  scholarlyNoteEn?: string;
  scholarlyNoteUr?: string;
  scholarlyNoteAr?: string;
  sourceRef: string;
}

export interface AppPreferences {
  language: Language;
  theme: ThemeMode;
  hijriOffset: number; // -2 to +2
  arabicFontSize: number; // px, e.g. 24..42
  translationFontSize: number; // px, e.g. 14..22
  showTransliteration: boolean;
  showUrduTranslation: boolean;
  showEnglishTranslation: boolean;
  reciterId: string;
}

export interface CustomAudioRecord {
  id: string;
  name: string;
  mimeType: string;
  size: number;
  createdAt: number;
  data: ArrayBuffer;
}
