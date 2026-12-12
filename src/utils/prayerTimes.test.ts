import test from 'node:test';
import assert from 'node:assert/strict';
import {
  calculateJafariPrayerTimes,
  DEFAULT_PRAYER_SETTINGS,
  formatMinutesToTime,
  getNextPrayerCountdown,
} from './prayerTimes';
import { gregorianToHijri, getUpcomingOccasions } from './hijriCalendar';

test('Jafari prayer times preserve chronological order in Najaf', () => {
  const date = new Date(2026, 2, 20); // Spring equinox
  const res = calculateJafariPrayerTimes(date, DEFAULT_PRAYER_SETTINGS);
  const { fajr, sunrise, dhuhr, asr, maghrib, isha } = res.times;

  assert.ok(fajr < sunrise, `Expected fajr (${fajr}) < sunrise (${sunrise})`);
  assert.ok(sunrise < dhuhr, `Expected sunrise (${sunrise}) < dhuhr (${dhuhr})`);
  assert.ok(dhuhr < asr, `Expected dhuhr (${dhuhr}) < asr (${asr})`);
  assert.ok(asr < maghrib, `Expected asr (${asr}) < maghrib (${maghrib})`);
  assert.ok(maghrib < isha, `Expected maghrib (${maghrib}) < isha (${isha})`);
  // Dhuhr near 12:00-12:20 local time in Najaf
  assert.ok(dhuhr >= 690 && dhuhr <= 750, `Unexpected dhuhr minutes: ${dhuhr}`);
});

test('Shia Maghrib is strictly later than Tehran/Qom angle-based sunset depression', () => {
  const date = new Date(2026, 5, 21); // Summer solstice
  const qomRes = calculateJafariPrayerTimes(date, {
    ...DEFAULT_PRAYER_SETTINGS,
    method: 'qom_leva',
  });
  const tehranRes = calculateJafariPrayerTimes(date, {
    ...DEFAULT_PRAYER_SETTINGS,
    method: 'tehran',
  });
  // Tehran uses 4.5 deg vs Qom 4.0 deg, so Tehran Maghrib should be >= Qom Maghrib
  assert.ok(tehranRes.times.maghrib >= qomRes.times.maghrib);
  // Tehran uses 17.7 deg Fajr vs Qom 16 deg, so Tehran Fajr should be earlier
  assert.ok(tehranRes.times.fajr <= qomRes.times.fajr);
});

test('High latitude summer in London never produces NaN', () => {
  const summer = new Date(2026, 5, 21);
  const res = calculateJafariPrayerTimes(summer, {
    ...DEFAULT_PRAYER_SETTINGS,
    cityId: 'london',
    latitude: 51.5074,
    longitude: -0.1278,
    timezoneOffset: 1,
  });

  for (const key of ['fajr', 'sunrise', 'dhuhr', 'asr', 'maghrib', 'isha'] as const) {
    assert.ok(Number.isFinite(res.times[key]), `Invalid minute for ${key}`);
    assert.ok(!res.formatted[key].includes('NaN'), `NaN in formatted ${key}`);
  }
});

test('Manual minute adjustments shift prayer times accurately', () => {
  const date = new Date(2026, 8, 15);
  const base = calculateJafariPrayerTimes(date, DEFAULT_PRAYER_SETTINGS);
  const adjusted = calculateJafariPrayerTimes(date, {
    ...DEFAULT_PRAYER_SETTINGS,
    adjustments: { ...DEFAULT_PRAYER_SETTINGS.adjustments, maghrib: 4, fajr: -3 },
  });
  assert.equal(adjusted.times.maghrib, (base.times.maghrib + 4) % 1440);
  assert.equal(adjusted.times.fajr, (base.times.fajr - 3 + 1440) % 1440);
});

test('Next prayer countdown rolls over to tomorrow Fajr after Isha', () => {
  const date = new Date(2026, 2, 20, 23, 50, 0);
  const today = calculateJafariPrayerTimes(date, DEFAULT_PRAYER_SETTINGS);
  const tomorrow = calculateJafariPrayerTimes(new Date(2026, 2, 21), DEFAULT_PRAYER_SETTINGS);
  const info = getNextPrayerCountdown(date, today, tomorrow);
  assert.equal(info.nextPrayer, 'fajr');
  assert.equal(info.isTomorrow, true);
  assert.ok(info.secondsRemaining > 0);
});

test('formatMinutesToTime handles 12h and 24h formats', () => {
  assert.equal(formatMinutesToTime(0, '12h'), '12:00 AM');
  assert.equal(formatMinutesToTime(735, '12h'), '12:15 PM');
  assert.equal(formatMinutesToTime(735, '24h'), '12:15');
});

test('Hijri converter returns valid date and applies manual offset', () => {
  const date = new Date(2026, 11, 12);
  const base = gregorianToHijri(date, 0);
  const shifted = gregorianToHijri(date, 1);

  assert.ok(base.year >= 1447 && base.year <= 1449);
  assert.ok(base.month >= 1 && base.month <= 12);
  assert.ok(base.day >= 1 && base.day <= 30);
  assert.notEqual(
    `${base.month}-${base.day}`,
    `${shifted.month}-${shifted.day}`
  );

  const upcoming = getUpcomingOccasions(base, 4);
  assert.equal(upcoming.length, 4);
  assert.ok(upcoming[0].daysAway <= upcoming[1].daysAway);
});
