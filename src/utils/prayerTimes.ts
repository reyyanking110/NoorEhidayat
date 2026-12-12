import type {
  CityPreset,
  JafariMethodId,
  NextPrayerInfo,
  PrayerName,
  PrayerSettings,
  PrayerTimesResult,
} from '../types';

export const CITY_PRESETS: CityPreset[] = [
  {
    id: 'najaf',
    nameEn: 'Najaf al-Ashraf',
    nameUr: 'نجف اشرف',
    nameAr: 'النجف الأشرف',
    countryEn: 'Iraq',
    latitude: 32.0002,
    longitude: 44.336,
    timezoneOffset: 3,
    timeZoneId: 'Asia/Baghdad',
  },
  {
    id: 'karbala',
    nameEn: 'Karbala al-Muqaddasa',
    nameUr: 'کربلائے معلیٰ',
    nameAr: 'كربلاء المقدسة',
    countryEn: 'Iraq',
    latitude: 32.616,
    longitude: 44.0249,
    timezoneOffset: 3,
    timeZoneId: 'Asia/Baghdad',
  },
  {
    id: 'qom',
    nameEn: 'Qom al-Muqaddasa',
    nameUr: 'قم المقدسہ',
    nameAr: 'قم المقدسة',
    countryEn: 'Iran',
    latitude: 34.6416,
    longitude: 50.8746,
    timezoneOffset: 3.5,
    timeZoneId: 'Asia/Tehran',
  },
  {
    id: 'mashhad',
    nameEn: 'Mashhad al-Muqaddasa',
    nameUr: 'مشہد مقدس',
    nameAr: 'مشهد المقدسة',
    countryEn: 'Iran',
    latitude: 36.2605,
    longitude: 59.6168,
    timezoneOffset: 3.5,
    timeZoneId: 'Asia/Tehran',
  },
  {
    id: 'karachi',
    nameEn: 'Karachi',
    nameUr: 'کراچی',
    nameAr: 'كراتشي',
    countryEn: 'Pakistan',
    latitude: 24.8607,
    longitude: 67.0011,
    timezoneOffset: 5,
    timeZoneId: 'Asia/Karachi',
  },
  {
    id: 'lahore',
    nameEn: 'Lahore',
    nameUr: 'لاہور',
    nameAr: 'لاهور',
    countryEn: 'Pakistan',
    latitude: 31.5204,
    longitude: 74.3587,
    timezoneOffset: 5,
    timeZoneId: 'Asia/Karachi',
  },
  {
    id: 'lucknow',
    nameEn: 'Lucknow',
    nameUr: 'لکھنؤ',
    nameAr: 'لكناؤ',
    countryEn: 'India',
    latitude: 26.8467,
    longitude: 80.9462,
    timezoneOffset: 5.5,
    timeZoneId: 'Asia/Kolkata',
  },
  {
    id: 'mumbai',
    nameEn: 'Mumbai',
    nameUr: 'ممبئی',
    nameAr: 'مومباي',
    countryEn: 'India',
    latitude: 19.076,
    longitude: 72.8777,
    timezoneOffset: 5.5,
    timeZoneId: 'Asia/Kolkata',
  },
  {
    id: 'london',
    nameEn: 'London',
    nameUr: 'لندن',
    nameAr: 'لندن',
    countryEn: 'United Kingdom',
    latitude: 51.5074,
    longitude: -0.1278,
    timezoneOffset: 0,
    timeZoneId: 'Europe/London',
  },
  {
    id: 'dearborn',
    nameEn: 'Dearborn, MI',
    nameUr: 'ڈیئربورن',
    nameAr: 'ديربورن',
    countryEn: 'United States',
    latitude: 42.3223,
    longitude: -83.1763,
    timezoneOffset: -5,
    timeZoneId: 'America/Detroit',
  },
  {
    id: 'toronto',
    nameEn: 'Toronto',
    nameUr: 'ٹورنٹو',
    nameAr: 'تورنتو',
    countryEn: 'Canada',
    latitude: 43.6532,
    longitude: -79.3832,
    timezoneOffset: -5,
    timeZoneId: 'America/Toronto',
  },
  {
    id: 'sydney',
    nameEn: 'Sydney',
    nameUr: 'سڈنی',
    nameAr: 'سيدني',
    countryEn: 'Australia',
    latitude: -33.8688,
    longitude: 151.2093,
    timezoneOffset: 10,
    timeZoneId: 'Australia/Sydney',
  },
];

export interface JafariMethodConfig {
  id: JafariMethodId;
  labelEn: string;
  labelUr: string;
  labelAr: string;
  fajrAngle: number;
  maghribAngle: number;
  ishaAngle: number;
  noteEn: string;
}

export const JAFARI_METHODS: Record<JafariMethodId, JafariMethodConfig> = {
  qom_leva: {
    id: 'qom_leva',
    labelEn: 'Shia Ithna-Ashari (Leva Research Institute, Qom)',
    labelUr: 'شیعہ اثنا عشری (مؤسسہ لوا، قم)',
    labelAr: 'الشيعة الإثنا عشرية (معهد لواء، قم)',
    fajrAngle: 16,
    maghribAngle: 4,
    ishaAngle: 14,
    noteEn: 'Fajr 16°, Maghrib 4° below horizon (disappearance of eastern redness), Isha 14°.',
  },
  tehran: {
    id: 'tehran',
    labelEn: 'Institute of Geophysics, University of Tehran',
    labelUr: 'انسٹی ٹیوٹ آف جیو فزکس، تہران یونیورسٹی',
    labelAr: 'معهد الجيوفيزياء، جامعة طهران',
    fajrAngle: 17.7,
    maghribAngle: 4.5,
    ishaAngle: 14,
    noteEn: 'Fajr 17.7°, Maghrib 4.5° below horizon, Isha 14°.',
  },
  karachi_jafari: {
    id: 'karachi_jafari',
    labelEn: 'Fiqh-e-Jafariya (South Asia Standard)',
    labelUr: 'فقہ جعفریہ (جنوبی ایشیا معیار)',
    labelAr: 'الفقه الجعفري (معيار جنوب آسيا)',
    fajrAngle: 16,
    maghribAngle: 4,
    ishaAngle: 14,
    noteEn: 'Fajr 16°, Maghrib 4° below horizon (~15–18 min after sunset), Isha 14°.',
  },
};

export const DEFAULT_PRAYER_SETTINGS: PrayerSettings = {
  cityId: 'najaf',
  customCityName: 'Najaf al-Ashraf',
  latitude: 32.0002,
  longitude: 44.336,
  timezoneOffset: 3,
  useGps: false,
  method: 'qom_leva',
  adjustments: {
    fajr: 0,
    sunrise: 0,
    dhuhr: 0,
    asr: 0,
    maghrib: 0,
    isha: 0,
  },
  highLatitudeRule: 'angle_based',
  timeFormat: '12h',
};

const DEG_TO_RAD = Math.PI / 180;
const RAD_TO_DEG = 180 / Math.PI;

function sinD(d: number): number {
  return Math.sin(d * DEG_TO_RAD);
}
function cosD(d: number): number {
  return Math.cos(d * DEG_TO_RAD);
}
function tanD(d: number): number {
  return Math.tan(d * DEG_TO_RAD);
}
function arcsinD(x: number): number {
  return Math.asin(Math.max(-1, Math.min(1, x))) * RAD_TO_DEG;
}
function arccosD(x: number): number {
  return Math.acos(Math.max(-1, Math.min(1, x))) * RAD_TO_DEG;
}
function arctan2D(y: number, x: number): number {
  return Math.atan2(y, x) * RAD_TO_DEG;
}
function arccotD(x: number): number {
  return Math.atan(1 / x) * RAD_TO_DEG;
}

function fixAngle(a: number): number {
  const res = a % 360;
  return res < 0 ? res + 360 : res;
}

function fixHour(h: number): number {
  const res = h % 24;
  return res < 0 ? res + 24 : res;
}

/**
 * Julian Day at 0h UT for given Gregorian year, month (1-12), day
 */
export function julianDay(year: number, month: number, day: number): number {
  let y = year;
  let m = month;
  if (m <= 2) {
    y -= 1;
    m += 12;
  }
  const A = Math.floor(y / 100);
  const B = 2 - A + Math.floor(A / 4);
  return Math.floor(365.25 * (y + 4716)) + Math.floor(30.6001 * (m + 1)) + day + B - 1524.5;
}

/**
 * Sun declination (deg) and Equation of Time (hours) for a Julian day
 */
function sunPosition(jd: number): { declination: number; eqTimeHours: number } {
  const D = jd - 2451545.0;
  const g = fixAngle(357.529 + 0.98560028 * D);
  const q = fixAngle(280.459 + 0.98564736 * D);
  const L = fixAngle(q + 1.915 * sinD(g) + 0.02 * sinD(2 * g));
  const e = 23.439 - 0.00000036 * D;
  const RA = fixAngle(arctan2D(cosD(e) * sinD(L), cosD(L))) / 15;
  const declination = arcsinD(sinD(e) * sinD(L));
  let eqTimeHours = q / 15 - RA;
  if (eqTimeHours > 12) eqTimeHours -= 24;
  if (eqTimeHours < -12) eqTimeHours += 24;
  return { declination, eqTimeHours };
}

/**
 * Hour angle in hours for solar depression angle (positive = below horizon)
 */
function sunAngleTime(
  jd: number,
  latitude: number,
  angleDeg: number,
  direction: 'ccw' | 'cw'
): number | null {
  const { declination, eqTimeHours } = sunPosition(jd);
  const noon = fixHour(12 - eqTimeHours);
  const numerator = -sinD(angleDeg) - sinD(latitude) * sinD(declination);
  const denominator = cosD(latitude) * cosD(declination);
  if (Math.abs(denominator) < 1e-9) return null;
  const cosT = numerator / denominator;
  if (cosT < -1 || cosT > 1) return null;
  const t = arccosD(cosT) / 15;
  return noon + (direction === 'ccw' ? -t : t);
}

/**
 * Asr hour angle in hours (Shia Jafari: shadow factor = 1)
 */
function asrTime(jd: number, latitude: number, shadowFactor = 1): number {
  const { declination, eqTimeHours } = sunPosition(jd);
  const noon = fixHour(12 - eqTimeHours);
  const angle = -arccotD(shadowFactor + tanD(Math.abs(latitude - declination)));
  const numerator = -sinD(angle) - sinD(latitude) * sinD(declination);
  const denominator = cosD(latitude) * cosD(declination);
  const cosT = Math.max(-1, Math.min(1, numerator / denominator));
  const t = arccosD(cosT) / 15;
  return noon + t;
}

export function formatMinutesToTime(totalMinutes: number, format: '12h' | '24h'): string {
  const wrapped = ((Math.round(totalMinutes) % 1440) + 1440) % 1440;
  const h24 = Math.floor(wrapped / 60);
  const mins = wrapped % 60;
  const mStr = mins.toString().padStart(2, '0');
  if (format === '24h') {
    return `${h24.toString().padStart(2, '0')}:${mStr}`;
  }
  const period = h24 >= 12 ? 'PM' : 'AM';
  const h12 = h24 % 12 === 0 ? 12 : h24 % 12;
  return `${h12}:${mStr} ${period}`;
}

/**
 * Resolve IANA timezone offset (hours) for a given Date if available, else fallback to preset offset.
 */
export function resolveTimezoneOffsetHours(date: Date, preset?: CityPreset, fallback = 0): number {
  if (preset?.timeZoneId && typeof Intl !== 'undefined') {
    try {
      const parts = new Intl.DateTimeFormat('en-US', {
        timeZone: preset.timeZoneId,
        timeZoneName: 'shortOffset',
      }).formatToParts(date);
      const tzPart = parts.find((p) => p.type === 'timeZoneName')?.value ?? '';
      const match = tzPart.match(/GMT([+-]\d{1,2})(?::(\d{2}))?/);
      if (match) {
        const hrs = parseInt(match[1], 10);
        const mins = match[2] ? parseInt(match[2], 10) : 0;
        return hrs >= 0 ? hrs + mins / 60 : hrs - mins / 60;
      }
      if (tzPart === 'GMT' || tzPart === 'UTC') return 0;
    } catch {
      // ignore fallback
    }
  }
  return fallback;
}

export function calculateJafariPrayerTimes(
  date: Date,
  settings: PrayerSettings
): PrayerTimesResult {
  const year = date.getFullYear();
  const month = date.getMonth() + 1;
  const day = date.getDate();

  const method = JAFARI_METHODS[settings.method] ?? JAFARI_METHODS.qom_leva;

  // Base Julian day adjusted by longitude for solar noon iteration
  const jdBase = julianDay(year, month, day) - settings.longitude / (15 * 24);

  const solarNoonRaw = (() => {
    const { eqTimeHours } = sunPosition(jdBase + 0.5);
    return fixHour(12 - eqTimeHours);
  })();

  const sunriseAngle = 0.833;
  let sunriseH = sunAngleTime(jdBase + 6 / 24, settings.latitude, sunriseAngle, 'ccw');
  let sunsetH = sunAngleTime(jdBase + 18 / 24, settings.latitude, sunriseAngle, 'cw');

  if (sunriseH === null || sunsetH === null) {
    // Polar fallback
    sunriseH = 6;
    sunsetH = 18;
  }

  const nightHours = fixHour(sunriseH + 24 - sunsetH);

  let fajrH = sunAngleTime(jdBase + 5 / 24, settings.latitude, method.fajrAngle, 'ccw');
  if (fajrH === null || (settings.highLatitudeRule === 'angle_based' && fixHour(sunriseH - fajrH) > (method.fajrAngle / 60) * nightHours)) {
    const portion = settings.highLatitudeRule === 'middle_of_night' ? 0.5 : method.fajrAngle / 60;
    fajrH = sunriseH - portion * nightHours;
  }

  let maghribH = sunAngleTime(jdBase + 18 / 24, settings.latitude, method.maghribAngle, 'cw');
  if (maghribH === null) {
    maghribH = sunsetH + 15 / 60;
  }

  let ishaH = sunAngleTime(jdBase + 19.5 / 24, settings.latitude, method.ishaAngle, 'cw');
  if (ishaH === null || (settings.highLatitudeRule === 'angle_based' && fixHour(ishaH - sunsetH) > (method.ishaAngle / 60) * nightHours)) {
    const portion = settings.highLatitudeRule === 'middle_of_night' ? 0.5 : method.ishaAngle / 60;
    ishaH = sunsetH + portion * nightHours;
  }

  const asrH = asrTime(jdBase + 15 / 24, settings.latitude, 1);

  const tzAdjustHours = settings.timezoneOffset - settings.longitude / 15;
  const toMinutes = (hours: number, adj: number): number => {
    const raw = (hours + tzAdjustHours) * 60 + adj;
    return ((Math.round(raw) % 1440) + 1440) % 1440;
  };

  const times: Record<PrayerName, number> = {
    fajr: toMinutes(fajrH, settings.adjustments.fajr),
    sunrise: toMinutes(sunriseH, settings.adjustments.sunrise),
    dhuhr: toMinutes(solarNoonRaw, settings.adjustments.dhuhr),
    asr: toMinutes(asrH, settings.adjustments.asr),
    maghrib: toMinutes(maghribH, settings.adjustments.maghrib),
    isha: toMinutes(ishaH, settings.adjustments.isha),
  };

  const formatted: Record<PrayerName, string> = {
    fajr: formatMinutesToTime(times.fajr, settings.timeFormat),
    sunrise: formatMinutesToTime(times.sunrise, settings.timeFormat),
    dhuhr: formatMinutesToTime(times.dhuhr, settings.timeFormat),
    asr: formatMinutesToTime(times.asr, settings.timeFormat),
    maghrib: formatMinutesToTime(times.maghrib, settings.timeFormat),
    isha: formatMinutesToTime(times.isha, settings.timeFormat),
  };

  return {
    date,
    times,
    formatted,
    methodLabel: method.labelEn,
    maghribNote: method.noteEn,
  };
}

export function getNextPrayerCountdown(
  now: Date,
  todayResult: PrayerTimesResult,
  tomorrowResult: PrayerTimesResult
): NextPrayerInfo {
  const nowSeconds =
    now.getHours() * 3600 + now.getMinutes() * 60 + now.getSeconds();

  const order: PrayerName[] = ['fajr', 'sunrise', 'dhuhr', 'asr', 'maghrib', 'isha'];
  for (const name of order) {
    const prayerSeconds = todayResult.times[name] * 60;
    if (prayerSeconds > nowSeconds) {
      const diff = prayerSeconds - nowSeconds;
      return {
        nextPrayer: name,
        secondsRemaining: diff,
        formattedCountdown: formatDurationSeconds(diff),
        nextTimeFormatted: todayResult.formatted[name],
        isTomorrow: false,
      };
    }
  }

  const fajrTomorrowSeconds = tomorrowResult.times.fajr * 60 + 86400;
  const diff = Math.max(0, fajrTomorrowSeconds - nowSeconds);
  return {
    nextPrayer: 'fajr',
    secondsRemaining: diff,
    formattedCountdown: formatDurationSeconds(diff),
    nextTimeFormatted: tomorrowResult.formatted.fajr,
    isTomorrow: true,
  };
}

export function formatDurationSeconds(totalSeconds: number): string {
  const s = Math.max(0, Math.floor(totalSeconds));
  const hrs = Math.floor(s / 3600);
  const mins = Math.floor((s % 3600) / 60);
  const secs = s % 60;
  return `${hrs.toString().padStart(2, '0')}:${mins
    .toString()
    .padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
}
