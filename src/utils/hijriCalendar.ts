import type { HijriDateInfo, ShiaOccasion } from '../types';

export const HIJRI_MONTHS = [
  { en: 'Muharram', ar: 'محرم الحرام', ur: 'محرم الحرام' },
  { en: 'Safar', ar: 'صفر المظفر', ur: 'صفر المظفر' },
  { en: 'Rabi al-Awwal', ar: 'ربيع الأول', ur: 'ربیع الاول' },
  { en: 'Rabi al-Thani', ar: 'ربيع الثاني', ur: 'ربیع الثانی' },
  { en: 'Jumada al-Ula', ar: 'جمادى الأولى', ur: 'جمادی الاولیٰ' },
  { en: 'Jumada al-Thani', ar: 'جمادى الآخرة', ur: 'جمادی الثانیہ' },
  { en: 'Rajab', ar: 'رجب المرجب', ur: 'رجب المرجب' },
  { en: "Sha'ban", ar: 'شعبان المعظم', ur: 'شعبان المعظم' },
  { en: 'Ramadan', ar: 'رمضان المبارك', ur: 'رمضان المبارک' },
  { en: 'Shawwal', ar: 'شوال المكرم', ur: 'شوال المکرم' },
  { en: "Dhul Qa'dah", ar: 'ذو القعدة', ur: 'ذوالقعدہ' },
  { en: 'Dhul Hijjah', ar: 'ذو الحجة الحرام', ur: 'ذوالحجہ' },
];

const WEEKDAYS = [
  { en: 'Sunday', ar: 'الأحد', ur: 'اتوار' },
  { en: 'Monday', ar: 'الإثنين', ur: 'پیر' },
  { en: 'Tuesday', ar: 'الثلاثاء', ur: 'منگل' },
  { en: 'Wednesday', ar: 'الأربعاء', ur: 'بدھ' },
  { en: 'Thursday', ar: 'الخميس', ur: 'جمعرات' },
  { en: 'Friday', ar: 'الجمعة', ur: 'جمعہ' },
  { en: 'Saturday', ar: 'السبت', ur: 'ہفتہ' },
];

/**
 * Kuwaiti tabular Islamic calendar algorithm with manual sighting offset (-2..+2 days).
 */
export function gregorianToHijri(date: Date, offsetDays = 0): HijriDateInfo {
  const adjusted = new Date(date.getFullYear(), date.getMonth(), date.getDate() + offsetDays);
  let day = adjusted.getDate();
  let month = adjusted.getMonth();
  let year = adjusted.getFullYear();

  let m = month + 1;
  let y = year;
  if (m < 3) {
    y -= 1;
    m += 12;
  }

  let a = Math.floor(y / 100);
  let b = 2 - a + Math.floor(a / 4);
  if (y < 1583) b = 0;
  if (y === 1582) {
    if (m > 10) b = -10;
    if (m === 10) {
      b = 0;
      if (day > 4) b = -10;
    }
  }

  const jd = Math.floor(365.25 * (y + 4716)) + Math.floor(30.6001 * (m + 1)) + day + b - 1524;

  b = 0;
  if (jd > 2299160) {
    a = Math.floor((jd - 1867216.25) / 36524.25);
    b = 1 + a - Math.floor(a / 4);
  }
  const bb = jd + b + 1524;
  let cc = Math.floor((bb - 122.1) / 365.25);
  const dd = Math.floor(365.25 * cc);
  const ee = Math.floor((bb - dd) / 30.6001);
  day = bb - dd - Math.floor(30.6001 * ee);
  month = ee - 1;
  if (ee > 13) {
    cc += 1;
    month = ee - 13;
  }
  year = cc - 4716;

  const iyear = 10631 / 30;
  const epochastro = 1948084;
  const shift1 = 8.01 / 60;

  let z = jd - epochastro;
  const cyc = Math.floor(z / 10631);
  z = z - 10631 * cyc;
  const j = Math.floor((z - shift1) / iyear);
  const iy = 30 * cyc + j;
  z = z - Math.floor(j * iyear + shift1);
  let im = Math.floor((z + 28.5001) / 29.5);
  if (im === 13) im = 12;
  const id = Math.floor(z - Math.floor(29.5001 * im - 29));

  const safeMonth = Math.max(1, Math.min(12, im));
  const safeDay = Math.max(1, Math.min(30, id));
  const monthMeta = HIJRI_MONTHS[safeMonth - 1];
  const weekday = WEEKDAYS[date.getDay()];

  return {
    year: iy,
    month: safeMonth,
    day: safeDay,
    monthNameEn: monthMeta.en,
    monthNameAr: monthMeta.ar,
    monthNameUr: monthMeta.ur,
    weekdayEn: weekday.en,
    weekdayAr: weekday.ar,
    weekdayUr: weekday.ur,
  };
}

export const SHIA_OCCASIONS: ShiaOccasion[] = [
  {
    id: 'muharram-1',
    hijriMonth: 1,
    hijriDay: 1,
    titleEn: 'Islamic New Year & Beginning of Muharram',
    titleUr: 'یکم محرم الحرام — آغازِ سالِ ہجری و ایامِ عزا',
    titleAr: 'رأس السنة الهجرية وبداية شهر محرم الحرام',
    category: 'historical',
    summaryEn: 'Beginning of the lunar Hijri year and the sacred month of mourning for Imam Husayn (A.S.).',
    summaryUr: 'ہجری سال کا آغاز اور سید الشہداء امام حسین علیہ السلام کے ایامِ عزا کا آغاز۔',
    summaryAr: 'بداية العام الهجري وموسم أحزان أهل البيت عليهم السلام في كربلاء.',
  },
  {
    id: 'ashura-10',
    hijriMonth: 1,
    hijriDay: 10,
    titleEn: 'Day of Ashura — Martyrdom of Imam Husayn (A.S.)',
    titleUr: 'یومِ عاشورا — شہادتِ امام حسین علیہ السلام',
    titleAr: 'يوم عاشوراء — استشهاد الإمام الحسين عليه السلام',
    category: 'shahadat',
    summaryEn: 'Martyrdom of Imam Husayn ibn Ali (A.S.) and his 72 companions in Karbala (61 AH).',
    summaryUr: '۶۱ ہجری میں میدانِ کربلا میں امام حسین علیہ السلام اور آپ کے باوفا اصحاب کی شہادت۔',
    summaryAr: 'استشهاد الإمام الحسين بن علي عليه السلام وأصحابه في كربلاء سنة ٦١ هـ.',
  },
  {
    id: 'arbaeen-20',
    hijriMonth: 2,
    hijriDay: 20,
    titleEn: 'Arbaeen of Imam Husayn (A.S.)',
    titleUr: 'چہلم امام حسین علیہ السلام (اربعین)',
    titleAr: 'أربعين الإمام الحسين عليه السلام',
    category: 'amaal',
    summaryEn: '40th day commemoration of Ashura; recitation of Ziyarat Arbaeen is strongly emphasized.',
    summaryUr: 'شہدائے کربلا کا چہلم؛ اس دن زیارتِ اربعین کی تلاوت کی خاص تاکید آئی ہے۔',
    summaryAr: 'ذكرى أربعين الإمام الحسين عليه السلام وتستحب فيها زيارة الأربعين.',
  },
  {
    id: 'safar-28',
    hijriMonth: 2,
    hijriDay: 28,
    titleEn: 'Demise of Prophet Muhammad (S.A.W.W.) & Martyrdom of Imam Hasan (A.S.)',
    titleUr: 'وفاتِ پیغمبرِ اسلام (ص) و شہادتِ امام حسن مجتبیٰ (ع)',
    titleAr: 'وفاة النبي محمد (ص) واستشهاد الإمام الحسن المجتبى (ع)',
    category: 'shahadat',
    summaryEn: 'Anniversary of the passing of the Holy Prophet (S.A.W.W.) and martyrdom of Imam Hasan al-Mujtaba (A.S.).',
    summaryUr: 'رسولِ اکرم صلی اللہ علیہ وآلہ وسلم کی رحلت اور امام حسن مجتبیٰ علیہ السلام کی شہادت کا دن۔',
    summaryAr: 'ذكرى رحيل الرسول الأعظم (ص) واستشهاد سبطه الإمام الحسن المجتبى (ع).',
  },
  {
    id: 'rabi1-17',
    hijriMonth: 3,
    hijriDay: 17,
    titleEn: 'Wiladat of Prophet Muhammad (S.A.W.W.) & Imam Jafer al-Sadiq (A.S.)',
    titleUr: 'ولادتِ باسعادت رسولِ اکرم (ص) و امام جعفر صادق (ع)',
    titleAr: 'ولادة النبي محمد (ص) والإمام جعفر الصادق (ع)',
    category: 'wiladat',
    summaryEn: 'Auspicious birth anniversary of the Messenger of Allah (S.A.W.W.) and the 6th Imam (A.S.).',
    summaryUr: 'حضور اکرم صلی اللہ علیہ وآلہ وسلم اور چھٹے امام حضرت جعفر صادق علیہ السلام کی ولادتِ باسعادت۔',
    summaryAr: 'المولد النبوي الشريف ومولد الإمام جعفر الصادق عليه السلام.',
  },
  {
    id: 'jumada2-3',
    hijriMonth: 6,
    hijriDay: 3,
    titleEn: 'Martyrdom of Sayyida Fatima al-Zahra (S.A.) (Second Narration)',
    titleUr: 'شہادتِ حضرت فاطمہ زہرا سلام اللہ علیہا (روایتِ دوم)',
    titleAr: 'استشهاد السيدة فاطمة الزهراء عليها السلام',
    category: 'shahadat',
    summaryEn: 'Commemoration of the martyrdom of Sayyida Fatima al-Zahra (S.A.), Lady of Light.',
    summaryUr: 'خاتونِ جنت حضرت فاطمہ زہرا سلام اللہ علیہا کی شہادت کی برسی۔',
    summaryAr: 'ذكرى استشهاد سيدة نساء العالمين فاطمة الزهراء عليها السلام.',
  },
  {
    id: 'jumada2-20',
    hijriMonth: 6,
    hijriDay: 20,
    titleEn: 'Wiladat of Sayyida Fatima al-Zahra (S.A.)',
    titleUr: 'ولادتِ حضرت فاطمہ زہرا سلام اللہ علیہا',
    titleAr: 'ولادة السيدة فاطمة الزهراء عليها السلام',
    category: 'wiladat',
    summaryEn: 'Birth anniversary of Sayyida Fatima al-Zahra (S.A.).',
    summaryUr: 'سیدہ کونین حضرت فاطمہ زہرا سلام اللہ علیہا کا یومِ ولادت۔',
    summaryAr: 'ذكرى مولد الصديقة الطاهرة فاطمة الزهراء عليها السلام.',
  },
  {
    id: 'rajab-13',
    hijriMonth: 7,
    hijriDay: 13,
    titleEn: 'Wiladat of Imam Ali ibn Abi Talib (A.S.)',
    titleUr: 'ولادتِ امیرالمومنین امام علی علیہ السلام',
    titleAr: 'ولادة أمير المؤمنين الإمام علي بن أبي طالب (ع)',
    category: 'wiladat',
    summaryEn: 'Birth of Imam Ali (A.S.) inside the Holy Kaaba; also marks the beginning of Ayyam al-Beed.',
    summaryUr: 'خانہ کعبہ میں حضرت علی علیہ السلام کی ولادت اور ایامِ بیض کا آغاز۔',
    summaryAr: 'ولادة الإمام علي عليه السلام في جوف الكعبة المشرفة وبداية الأيام البيض.',
  },
  {
    id: 'rajab-27',
    hijriMonth: 7,
    hijriDay: 27,
    titleEn: 'Eid al-Mabath — Appointment of Prophet Muhammad (S.A.W.W.)',
    titleUr: 'عیدِ مبعث — بعثتِ رسولِ اکرم صلی اللہ علیہ وآلہ وسلم',
    titleAr: 'عيد المبعث النبوي الشريف',
    category: 'eid',
    summaryEn: 'Day the Holy Prophet (S.A.W.W.) received the first divine revelation and prophetic mission.',
    summaryUr: 'رسولِ اکرم صلی اللہ علیہ وآلہ وسلم کے اعلانِ نبوت کا بابرکت دن۔',
    summaryAr: 'اليوم الذي بُعث فيه النبي محمد صلى الله عليه وآله وسلم رحمة للعالمين.',
  },
  {
    id: 'shaban-3',
    hijriMonth: 8,
    hijriDay: 3,
    titleEn: 'Wiladat of Imam Husayn ibn Ali (A.S.)',
    titleUr: 'ولادتِ سید الشہداء امام حسین علیہ السلام',
    titleAr: 'ولادة الإمام الحسين بن علي عليه السلام',
    category: 'wiladat',
    summaryEn: 'Joyous birth anniversary of the 3rd Imam, Imam Husayn (A.S.).',
    summaryUr: 'تیسرے امام حضرت امام حسین علیہ السلام کی ولادتِ باسعادت۔',
    summaryAr: 'مولد سبط الرسول والإمام الثالث الحسين بن علي عليه السلام.',
  },
  {
    id: 'shaban-15',
    hijriMonth: 8,
    hijriDay: 15,
    titleEn: 'Wiladat of Imam al-Mahdi (A.J.T.F.) — Shab-e-Barat',
    titleUr: 'ولادتِ امام زمانہ (عج) — نیمہ شعبان',
    titleAr: 'ولادة الإمام المهدي (عج) — النصف من شعبان',
    category: 'wiladat',
    summaryEn: 'Birth of the 12th Imam, Imam Muhammad al-Mahdi (A.J.T.F.), and sacred night of supplication.',
    summaryUr: 'بارہویں امام حضرت مہدی موعود (عج) کا یومِ ولادت اور عبادت و دعا کی مقدس رات۔',
    summaryAr: 'مولد بقية الله في أرضه الإمام الحجة بن الحسن (عج) وليلة النصف من شعبان.',
  },
  {
    id: 'ramadan-1',
    hijriMonth: 9,
    hijriDay: 1,
    titleEn: 'First of Ramadan — Month of Allah',
    titleUr: 'یکم رمضان المبارک — ماہِ خدا کا آغاز',
    titleAr: 'غرة شهر رمضان المبارك',
    category: 'amaal',
    summaryEn: 'Beginning of the blessed month of fasting, Quran recitation, and nightly supplications.',
    summaryUr: 'روزوں، تلاوتِ قرآن اور دعاؤں کے بابرکت مہینے کا آغاز۔',
    summaryAr: 'بداية شهر الصيام وتلاوة القرآن وليالي الدعاء والمناجاة.',
  },
  {
    id: 'ramadan-19',
    hijriMonth: 9,
    hijriDay: 19,
    titleEn: 'First Night of Qadr & Strike of Imam Ali (A.S.)',
    titleUr: 'شبِ قدر اول و ضربتِ امام علی علیہ السلام',
    titleAr: 'ليلة القدر الأولى وجرح الإمام علي (ع)',
    category: 'shahadat',
    summaryEn: 'First possible Laylatul Qadr and anniversary of the fatal wound struck upon Imam Ali (A.S.) in Kufa.',
    summaryUr: 'پہلی شبِ قدر اور مسجدِ کوفہ میں امام علی علیہ السلام پر ضربت کا دن۔',
    summaryAr: 'أولى ليالي القدر وذكرى ضربة أمير المؤمنين عليه السلام في محراب الكوفة.',
  },
  {
    id: 'ramadan-21',
    hijriMonth: 9,
    hijriDay: 21,
    titleEn: 'Martyrdom of Imam Ali (A.S.) & Second Night of Qadr',
    titleUr: 'شہادتِ امام علی علیہ السلام و شبِ قدر دوم',
    titleAr: 'استشهاد الإمام علي (ع) وليلة القدر الثانية',
    category: 'shahadat',
    summaryEn: 'Martyrdom of Amir al-Muminin Imam Ali (A.S.) in 40 AH and second night of Qadr.',
    summaryUr: '۴۰ ہجری میں امیرالمومنین امام علی علیہ السلام کی شہادت اور دوسری شبِ قدر۔',
    summaryAr: 'استشهاد أمير المؤمنين عليه السلام سنة ٤٠ هـ وليلة القدر الحادية والعشرين.',
  },
  {
    id: 'ramadan-23',
    hijriMonth: 9,
    hijriDay: 23,
    titleEn: '23rd Night of Ramadan — Primary Laylatul Qadr',
    titleUr: 'تیئسویں شبِ رمضان — شبِ قدر',
    titleAr: 'ليلة الثالث والعشرين — ليلة القدر الكبرى',
    category: 'amaal',
    summaryEn: 'Strongly emphasized in Shia narrations as the principal Night of Decree (Laylatul Qadr).',
    summaryUr: 'شیعہ روایات میں اس رات کے شبِ قدر ہونے کا سب سے زیادہ امکان بیان ہوا ہے۔',
    summaryAr: 'أرجى الليالي أن تكون ليلة القدر وفق الروايات الشريفة.',
  },
  {
    id: 'shawwal-1',
    hijriMonth: 10,
    hijriDay: 1,
    titleEn: 'Eid al-Fitr',
    titleUr: 'عید الفطر',
    titleAr: 'عيد الفطر المبارك',
    category: 'eid',
    summaryEn: 'Festival marking the completion of Ramadan; Zakat al-Fitrah and Eid prayer.',
    summaryUr: 'رمضان المبارک کے اختتام پر شکرانے کی عید اور زکوٰۃِ فطرہ کی ادائیگی۔',
    summaryAr: 'عيد الفطر السعيد يوم الجوائز بعد إتمام صيام شهر رمضان.',
  },
  {
    id: 'dhulhijjah-10',
    hijriMonth: 12,
    hijriDay: 10,
    titleEn: 'Eid al-Adha',
    titleUr: 'عید الاضحیٰ',
    titleAr: 'عيد الأضحى المبارك',
    category: 'eid',
    summaryEn: 'Festival of Sacrifice commemorating the devotion of Prophet Ibrahim (A.S.).',
    summaryUr: 'حضرت ابراہیم علیہ السلام کی قربانی کی یاد میں عیدِ قربان۔',
    summaryAr: 'عيد الأضحى المبارك وذكرى فداء النبي إبراهيم عليه السلام.',
  },
  {
    id: 'dhulhijjah-18',
    hijriMonth: 12,
    hijriDay: 18,
    titleEn: 'Eid al-Ghadeer — Appointment of Imam Ali (A.S.)',
    titleUr: 'عیدِ غدیر خم — اعلانِ ولایتِ امام علی علیہ السلام',
    titleAr: 'عيد الغدير الأغر — يوم تنصيب الإمام علي (ع)',
    category: 'eid',
    summaryEn: 'Greatest Eid in Shia tradition, commemorating the Prophet’s proclamation at Ghadeer Khumm (10 AH).',
    summaryUr: '۱۰ ہجری میں غدیر خم کے مقام پر ولایتِ امیرالمومنین کے اعلان کا عظیم ترین دن۔',
    summaryAr: 'أعظم أعياد الأمة الإسلامية يوم إكمال الدين وإتمام النعمة في غدير خم.',
  },
  {
    id: 'dhulhijjah-24',
    hijriMonth: 12,
    hijriDay: 24,
    titleEn: 'Eid al-Mubahala',
    titleUr: 'عیدِ مباہلہ',
    titleAr: 'عيد المباهلة',
    category: 'eid',
    summaryEn: 'Day the Prophet (S.A.W.W.) brought Ali, Fatima, Hasan, and Husayn (A.S.) to Mubahala (Quran 3:61).',
    summaryUr: 'آیتِ مباہلہ کے نزول اور پنجتن پاک کی حقانیت کے اظہار کا دن۔',
    summaryAr: 'يوم المباهلة الذي خرج فيه النبي (ص) بأهل الكساء عليهم السلام.',
  },
];

/**
 * Returns the next N upcoming Shia occasions relative to a Hijri date
 */
export function getUpcomingOccasions(currentHijri: HijriDateInfo, count = 4): (ShiaOccasion & { daysAway: number })[] {
  const currentDayOfYear = (currentHijri.month - 1) * 29.53 + currentHijri.day;
  const yearLength = 354.37;

  return SHIA_OCCASIONS.map((occ) => {
    const occDayOfYear = (occ.hijriMonth - 1) * 29.53 + occ.hijriDay;
    let diff = Math.round(occDayOfYear - currentDayOfYear);
    if (diff < 0) diff += Math.round(yearLength);
    return { ...occ, daysAway: diff };
  })
    .sort((a, b) => a.daysAway - b.daysAway)
    .slice(0, count);
}
