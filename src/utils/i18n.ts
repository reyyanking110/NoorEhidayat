import type { Language, PrayerName } from '../types';

export interface Translations {
  appName: string;
  appSubtitle: string;
  greetingArabic: string;
  greetingSub: string;
  hijriEra: string;
  nav: {
    home: string;
    quran: string;
    duas: string;
    ziyarat: string;
    tasbeeh: string;
    prayer: string;
    bookmarks: string;
    settings: string;
    owner: string;
    amaal: string;
    more: string;
    primaryGroup: string;
    companionGroup: string;
    openMenu: string;
    closeMenu: string;
  };
  prayers: Record<PrayerName, string>;
  home: {
    nextPrayer: string;
    tomorrow: string;
    dailyTimings: string;
    quickAccess: string;
    quranDesc: string;
    duasDesc: string;
    ziyaratDesc: string;
    amaalDesc: string;
    dailyHadith: string;
    upcomingOccasions: string;
    daysAway: string;
    today: string;
    jafariNote: string;
    manageAlarms: string;
  };
  quran: {
    title: string;
    subtitle: string;
    searchPlaceholder: string;
    searchAyahPlaceholder: string;
    allSurahs: string;
    bookmarks: string;
    resumeReading: string;
    ayahs: string;
    meccan: string;
    medinan: string;
    backToSurahs: string;
    goToAyah: string;
    urduLabel: string;
    englishLabel: string;
    fontSize: string;
    playSurah: string;
    pauseAudio: string;
    reciter: string;
    noBookmarks: string;
    noResults: string;
    loading: string;
    sourceAttribution: string;
    ayahSingle: string;
    ayahSearchTab: string;
    allFilter: string;
    juzLabel: string;
    pageLabel: string;
  };
  duas: {
    title: string;
    duasTab: string;
    ziyaratTab: string;
    bookmarksOnly: string;
    searchPlaceholder: string;
    transliteration: string;
    english: string;
    urdu: string;
    source: string;
    recommendedTime: string;
    noResults: string;
    backToList: string;
    save: string;
    saved: string;
    sectionsLabel: string;
  };
  amaal: {
    title: string;
    subtitle: string;
    searchPlaceholder: string;
    categories: {
      all: string;
      daily: string;
      friday: string;
      monthly: string;
      ramadan: string;
      laylatul_qadr: string;
      muharram: string;
      arbaeen: string;
      special: string;
    };
    instructions: string;
    arabicSupplication: string;
    markCompleted: string;
    completed: string;
    source: string;
  };
  more: {
    title: string;
    prayerSettings: string;
    prayerSettingsDesc: string;
    azaanAlarms: string;
    azaanAlarmsDesc: string;
    islamicKnowledge: string;
    islamicKnowledgeDesc: string;
    islamicCalendar: string;
    islamicCalendarDesc: string;
    appSettings: string;
    appSettingsDesc: string;
    back: string;
  };
  settings: {
    language: string;
    theme: string;
    darkNavy: string;
    warmIvory: string;
    location: string;
    detectGps: string;
    selectCity: string;
    calculationMethod: string;
    manualAdjustments: string;
    minutesUnit: string;
    timeFormat: string;
    hijriOffset: string;
    daysUnit: string;
    offlineTitle: string;
    offlineCached: string;
    offlineNotCached: string;
    downloadOffline: string;
    clearCache: string;
    aboutTitle: string;
    sourcesTitle: string;
    installApp: string;
    translationSize: string;
    offlineIndexedSummary: string;
    cachingBusy: string;
    reset: string;
    hour12: string;
    hour24: string;
  };
  calendar: {
    occasionsTitle: string;
    filters: {
      all: string;
      wiladat: string;
      shahadat: string;
      eid: string;
      amaal: string;
    };
    weekdaysShort: string[];
  };
  knowledge: {
    searchPlaceholder: string;
    tabs: {
      all: string;
      beliefs: string;
      practices: string;
      infallibles: string;
      terminology: string;
      history: string;
    };
    sourceLabel: string;
  };
  alarms: {
    title: string;
    subtitle: string;
    enableAlarm: string;
    notificationToggle: string;
    audioTone: string;
    previewAudio: string;
    stopAudio: string;
    testNotification: string;
    requestPermission: string;
    permissionGranted: string;
    permissionDenied: string;
    permissionDefault: string;
    uploadCustom: string;
    customAudioHelp: string;
    architectureTitle: string;
    architectureWeb: string;
    architectureAndroid: string;
  };
  audio: {
    recitationHeading: string;
    play: string;
    pause: string;
    replay: string;
    stop: string;
    repeatOn: string;
    repeatOff: string;
    reciter: string;
    loading: string;
    unavailableTitle: string;
    unavailableDefault: string;
    errorLoad: string;
    retry: string;
    syncedActive: string;
    progressLabel: string;
  };
  tasbeeh: {
    title: string;
    subtitle: string;
    tapToCount: string;
    reset: string;
    targetLabel: string;
    cyclesCompleted: string;
    stageLabel: string;
    cycleDone: string;
    virtueLabel: string;
    sourceLabel: string;
    presetsHeading: string;
    recitationAndText: string;
  };
  bookmarks: {
    title: string;
    subtitle: string;
    continueReading: string;
    quranHeading: string;
    duasHeading: string;
    ziyaratHeading: string;
    emptyTitle: string;
    emptyBody: string;
    openReader: string;
    remove: string;
  };
  owner: {
    kicker: string;
    aboutHeading: string;
    craftHeading: string;
    duaTitle: string;
    duaMessage: string;
  };
}

const EN: Translations = {
  appName: 'Noor-e-Hidayat',
  appSubtitle: 'Shia Ithna Ashari Companion',
  greetingArabic: 'السَّلَامُ عَلَيْكُمْ وَرَحْمَةُ اللَّهِ',
  greetingSub: 'Peace and blessings upon you',
  hijriEra: 'AH',
  nav: {
    home: 'Home',
    quran: 'Holy Quran',
    duas: 'Duas',
    ziyarat: 'Ziyarat',
    tasbeeh: 'Tasbeeh',
    prayer: 'Prayer Times',
    bookmarks: 'Bookmarks',
    settings: 'Settings',
    owner: 'Owner Details',
    amaal: 'Amaal',
    more: 'More Tools',
    primaryGroup: 'Main Navigation',
    companionGroup: 'Worship & Calendar',
    openMenu: 'Open navigation menu',
    closeMenu: 'Close navigation menu',
  },
  prayers: {
    fajr: 'Fajr',
    sunrise: 'Sunrise',
    dhuhr: 'Dhuhr',
    asr: 'Asr',
    maghrib: 'Maghrib',
    isha: 'Isha',
  },
  home: {
    nextPrayer: 'Next Prayer',
    tomorrow: 'Tomorrow',
    dailyTimings: 'Fiqh-e-Jafariya Prayer Timings',
    quickAccess: 'Essential Library',
    quranDesc: 'All 114 Surahs · Urdu & English',
    duasDesc: 'Kumayl, Tawassul, Sahifa Sajjadiya',
    ziyaratDesc: 'Ashura, Waritha, Aal-e-Yasin',
    amaalDesc: 'Daily, Friday, Ramadan & Muharram',
    dailyHadith: 'Daily Reflection from Ahlul Bayt (A.S.)',
    upcomingOccasions: 'Upcoming Islamic Occasions',
    daysAway: 'days away',
    today: 'Today',
    jafariNote: 'Calculated astronomically according to Shia Ithna Ashari conventions. Local scholarly horizons may vary by a few minutes.',
    manageAlarms: 'Prayer Settings & Azaan',
  },
  quran: {
    title: 'The Holy Quran',
    subtitle: 'Verified Uthmani script with Shia Urdu (Jawadi) & English (Qarai) translations',
    searchPlaceholder: 'Search Surah by name or number...',
    searchAyahPlaceholder: 'Search verses inside cached Quran...',
    allSurahs: 'All 114 Surahs',
    bookmarks: 'Bookmarks',
    resumeReading: 'Continue Reading',
    ayahs: 'Ayahs',
    meccan: 'Meccan',
    medinan: 'Medinan',
    backToSurahs: 'Surah Index',
    goToAyah: 'Jump to Ayah',
    urduLabel: 'Urdu (Jawadi)',
    englishLabel: 'English (Ali Quli Qarai)',
    fontSize: 'Arabic Size',
    playSurah: 'Play Recitation',
    pauseAudio: 'Pause',
    reciter: 'Reciter',
    noBookmarks: 'No Quran verses bookmarked yet. Tap the bookmark icon on any Ayah while reading.',
    noResults: 'No matching Surahs or verses found.',
    loading: 'Loading verified Quran text...',
    sourceAttribution: 'Arabic: Uthmani Tanzil text · English: Ali Quli Qarai · Urdu: Allama Zeeshan Haider Jawadi.',
    ayahSingle: 'Ayah',
    ayahSearchTab: 'Ayah Search',
    allFilter: 'All',
    juzLabel: 'Juz',
    pageLabel: 'Page',
  },
  duas: {
    title: 'Duas & Ziyarat',
    duasTab: 'Duas Library',
    ziyaratTab: 'Ziyarat',
    bookmarksOnly: 'Saved',
    searchPlaceholder: 'Search Duas or Ziyarat...',
    transliteration: 'Transliteration',
    english: 'English',
    urdu: 'Urdu',
    source: 'Source',
    recommendedTime: 'Recommended',
    noResults: 'No matching supplications found.',
    backToList: 'All Supplications',
    save: 'Save',
    saved: 'Saved',
    sectionsLabel: 'sections',
  },
  amaal: {
    title: 'Amaal & Devotions',
    subtitle: 'Structured acts of worship from Mafatih al-Jinan',
    searchPlaceholder: 'Filter Amaal...',
    categories: {
      all: 'All',
      daily: 'Daily',
      friday: 'Friday',
      monthly: 'Monthly',
      ramadan: 'Ramadan',
      laylatul_qadr: 'Laylatul Qadr',
      muharram: 'Muharram',
      arbaeen: 'Arbaeen',
      special: 'Special',
    },
    instructions: 'Recommended Steps',
    arabicSupplication: 'Supplication & Zikr',
    markCompleted: 'Mark Done Today',
    completed: 'Completed',
    source: 'Reference',
  },
  more: {
    title: 'Companion Tools & Knowledge',
    prayerSettings: 'Prayer Timings & Calculation',
    prayerSettingsDesc: 'Location, GPS, Fiqh-e-Jafariya angles & minute offsets',
    azaanAlarms: 'Azaan & Prayer Alarms',
    azaanAlarmsDesc: 'Per-prayer alarm toggles, audio chimes & notifications',
    islamicKnowledge: 'Shia Islamic Knowledge',
    islamicKnowledgeDesc: 'Usool-e-Deen, Furoo-e-Deen, Wuzu, Namaz & Ahlul Bayt (A.S.)',
    islamicCalendar: 'Hijri & Shia Occasions Calendar',
    islamicCalendarDesc: 'Monthly lunar calendar, manual sighting offset & anniversaries',
    appSettings: 'Settings, Offline & About',
    appSettingsDesc: 'Language (EN/UR/AR), theme, offline cache & sources',
    back: 'Back to More',
  },
  settings: {
    language: 'Application Language',
    theme: 'Appearance Theme',
    darkNavy: 'Deep Navy (Night)',
    warmIvory: 'Warm Ivory (Day)',
    location: 'Location & Coordinates',
    detectGps: 'Use Device GPS',
    selectCity: 'Select City',
    calculationMethod: 'Fiqh-e-Jafariya Convention',
    manualAdjustments: 'Manual Minute Adjustments',
    minutesUnit: 'min',
    timeFormat: 'Clock Format',
    hijriOffset: 'Hijri Sighting Adjustment',
    daysUnit: 'days',
    offlineTitle: 'Offline Storage (IndexedDB)',
    offlineCached: 'Complete Holy Quran (114 Surahs) & Duas cached locally for offline reading.',
    offlineNotCached: 'Download the full Holy Quran dataset to IndexedDB for instant offline access.',
    downloadOffline: 'Cache Full Quran Offline',
    clearCache: 'Clear Cached Datasets',
    aboutTitle: 'About Noor-e-Hidayat',
    sourcesTitle: 'Verified Sources & Authenticity',
    installApp: 'Install App',
    translationSize: 'Translation Size',
    offlineIndexedSummary: 'Offline Quran Indexed · Custom Audio Files:',
    cachingBusy: 'Caching...',
    reset: 'Reset',
    hour12: '12-Hour (AM/PM)',
    hour24: '24-Hour',
  },
  calendar: {
    occasionsTitle: 'Key Shia Ithna Ashari Occasions',
    filters: {
      all: 'All',
      wiladat: 'Wiladat',
      shahadat: 'Shahadat',
      eid: 'Eid',
      amaal: 'Amaal',
    },
    weekdaysShort: ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'],
  },
  knowledge: {
    searchPlaceholder: 'Search topics...',
    tabs: {
      all: 'All Topics',
      beliefs: 'Usool-e-Deen',
      practices: 'Fiqh & Ibadat',
      infallibles: '14 Infallibles',
      terminology: 'Terminology',
      history: 'History',
    },
    sourceLabel: 'Source',
  },
  alarms: {
    title: 'Azaan & Prayer Alarms',
    subtitle: 'Configure individual prayer alerts and acoustic chimes',
    enableAlarm: 'Alarm',
    notificationToggle: 'Notification',
    audioTone: 'Audio Selection',
    previewAudio: 'Preview',
    stopAudio: 'Stop',
    testNotification: 'Send Test Notification',
    requestPermission: 'Enable Browser Notifications',
    permissionGranted: 'Notifications Allowed',
    permissionDenied: 'Notifications Blocked in Browser',
    permissionDefault: 'Permission Not Requested',
    uploadCustom: 'Import Custom Azaan Audio (.mp3 / .wav)',
    customAudioHelp: 'To honor copyright, built-in chimes are original royalty-free acoustic tones. You may import your own Shia Muazzin Azaan recording locally into IndexedDB.',
    architectureTitle: 'Web vs. Native Android Alarm Capabilities',
    architectureWeb: 'Prayer reminders are checked only while this page is running. Background tabs may be suspended, and audio playback may be blocked by the browser.',
    architectureAndroid: 'Android background scheduling is not implemented. Installing or packaging this web app does not currently guarantee alarms when the app is closed or the screen is locked.',
  },
  audio: {
    recitationHeading: 'Authentic Arabic Recitation',
    play: 'Play',
    pause: 'Pause',
    replay: 'Replay',
    stop: 'Stop',
    repeatOn: 'Repeat On',
    repeatOff: 'Repeat',
    reciter: 'Reciter',
    loading: 'Loading recitation...',
    unavailableTitle: 'Audio recitation unavailable',
    unavailableDefault: 'No verified recording is attached for this selection. You can recite directly from the Arabic text below.',
    errorLoad: 'Unable to play this recording right now. Check your connection and try again.',
    retry: 'Retry',
    syncedActive: 'Synced Arabic text active',
    progressLabel: 'Audio playback progress',
  },
  tasbeeh: {
    title: 'Tasbeeh & Dhikr',
    subtitle: 'Digital Tasbeeh counter with Tasbeeh Fatimah al-Zahra (S.A.), Salawat & verified recitations',
    tapToCount: 'Count',
    reset: 'Reset',
    targetLabel: 'Target',
    cyclesCompleted: 'Completed cycles',
    stageLabel: 'Current Dhikr',
    cycleDone: 'Cycle completed — MashaAllah',
    virtueLabel: 'Virtue & Tradition',
    sourceLabel: 'Reference',
    presetsHeading: 'Select Tasbeeh',
    recitationAndText: 'Arabic Text & Recitation',
  },
  bookmarks: {
    title: 'Saved Bookmarks',
    subtitle: 'Quick access to your bookmarked Quran Ayahs, Duas, and Ziyarat',
    continueReading: 'Continue Reading',
    quranHeading: 'Holy Quran Bookmarks',
    duasHeading: 'Saved Duas',
    ziyaratHeading: 'Saved Ziyarat',
    emptyTitle: 'No bookmarks saved yet',
    emptyBody: 'Bookmark any Quran verse, Dua, or Ziyarat while reading and it will appear here for instant access.',
    openReader: 'Open',
    remove: 'Remove',
  },
  owner: {
    kicker: 'Creator & Vision',
    aboutHeading: 'About the Founder',
    craftHeading: 'About Noor-e-Hidayat',
    duaTitle: 'Remember the Owner in Your Duas',
    duaMessage:
      'If you benefit from Noor-e-Hidayat, please remember its creator, Reyyan Abbas, in your precious duas. May Allah accept our efforts and grant us the ability to spread authentic Islamic knowledge.',
  },
};

const UR: Translations = {
  appName: 'نورِ ہدایت',
  appSubtitle: 'شیعہ اثنا عشری اسلامی رفیق',
  greetingArabic: 'السَّلَامُ عَلَيْكُمْ وَرَحْمَةُ اللَّهِ',
  greetingSub: 'آپ پر اللہ کی سلامتی اور رحمت ہو',
  hijriEra: 'ھ',
  nav: {
    home: 'ہوم',
    quran: 'قرآنِ مجید',
    duas: 'دعائیں',
    ziyarat: 'زیارات',
    tasbeeh: 'تسبیح',
    prayer: 'اوقاتِ نماز',
    bookmarks: 'بک مارکس',
    settings: 'ترتیبات',
    owner: 'تعارفِ بانی',
    amaal: 'اعمال',
    more: 'مزید سہولیات',
    primaryGroup: 'مرکزی مینو',
    companionGroup: 'عبادات اور تقویم',
    openMenu: 'نیویگیشن مینو کھولیں',
    closeMenu: 'نیویگیشن مینو بند کریں',
  },
  prayers: {
    fajr: 'فجر',
    sunrise: 'طلوعِ آفتاب',
    dhuhr: 'ظہر',
    asr: 'عصر',
    maghrib: 'مغرب',
    isha: 'عشاء',
  },
  home: {
    nextPrayer: 'اگلی نماز',
    tomorrow: 'کل',
    dailyTimings: 'فقہ جعفریہ اوقاتِ نماز',
    quickAccess: 'فوری رسائی',
    quranDesc: 'مکمل ۱۱۴ سورتیں · اردو و انگریزی',
    duasDesc: 'کمیل، توسل، صحیفہ سجادیہ',
    ziyaratDesc: 'زیارتِ عاشورا، وارثہ، آلِ یٰسین',
    amaalDesc: 'روزمرہ، جمعہ، رمضان و محرم',
    dailyHadith: 'آج کا قولِ معصومین علیہم السلام',
    upcomingOccasions: 'آئندہ اسلامی ایام و مناسبات',
    daysAway: 'دن باقی',
    today: 'آج',
    jafariNote: 'فقہ جعفریہ کے فلکیاتی اصولوں کے مطابق حساب شدہ۔ مقامی افق اور علما کی رائے میں چند منٹ کا فرق ممکن ہے۔',
    manageAlarms: 'اوقات و اذان کی ترتیبات',
  },
  quran: {
    title: 'القرآن الکریم',
    subtitle: 'مستند رسم عثمانی بمع اردو (علامہ جوادی) و انگریزی (علی قلی قرائی) ترجمہ',
    searchPlaceholder: 'سورہ کا نام یا نمبر تلاش کریں...',
    searchAyahPlaceholder: 'محفوظ شدہ قرآن میں آیات تلاش کریں...',
    allSurahs: 'تمام ۱۱۴ سورتیں',
    bookmarks: 'بک مارکس',
    resumeReading: 'تلاوت جاری رکھیں',
    ayahs: 'آیات',
    meccan: 'مکی',
    medinan: 'مدنی',
    backToSurahs: 'سورتوں کی فہرست',
    goToAyah: 'آیت پر جائیں',
    urduLabel: 'اردو ترجمہ (علامہ ذیشان حیدر جوادی)',
    englishLabel: 'انگریزی ترجمہ (علی قلی قرائی)',
    fontSize: 'عربی خط کا سائز',
    playSurah: 'تلاوت سنیں',
    pauseAudio: 'روکیں',
    reciter: 'قاری',
    noBookmarks: 'ابھی تک کوئی آیت محفوظ نہیں کی گئی۔ تلاوت کے دوران بک مارک پر کلک کریں۔',
    noResults: 'کوئی سورت یا آیت نہیں ملی۔',
    loading: 'مستند قرآنی متن لوڈ ہو رہا ہے...',
    sourceAttribution: 'عربی: رسم عثمانی · اردو: علامہ ذیشان حیدر جوادی · انگریزی: علی قلی قرائی۔',
    ayahSingle: 'آیت',
    ayahSearchTab: 'آیات تلاش کریں',
    allFilter: 'سب',
    juzLabel: 'پارہ',
    pageLabel: 'صفحہ',
  },
  duas: {
    title: 'دعائیں اور زیارات',
    duasTab: 'ادعیہ و مناجات',
    ziyaratTab: 'زیارات',
    bookmarksOnly: 'محفوظ شدہ',
    searchPlaceholder: 'دعا یا زیارت تلاش کریں...',
    transliteration: 'تلفظ (رومن)',
    english: 'انگریزی',
    urdu: 'اردو',
    source: 'حوالہ',
    recommendedTime: 'فضیلت کا وقت',
    noResults: 'کوئی دعا یا زیارت نہیں ملی۔',
    backToList: 'تمام دعائیں',
    save: 'محفوظ کریں',
    saved: 'محفوظ شدہ',
    sectionsLabel: 'حصے',
  },
  amaal: {
    title: 'اعمال و عبادات',
    subtitle: 'مفاتیح الجنان سے مستند اعمال',
    searchPlaceholder: 'اعمال تلاش کریں...',
    categories: {
      all: 'سب',
      daily: 'روزانہ',
      friday: 'جمعہ',
      monthly: 'ماہانہ',
      ramadan: 'رمضان',
      laylatul_qadr: 'شبِ قدر',
      muharram: 'محرم',
      arbaeen: 'اربعین',
      special: 'خصوصی',
    },
    instructions: 'طریقہ کار',
    arabicSupplication: 'دعا اور ذکر',
    markCompleted: 'آج مکمل کریں',
    completed: 'مکمل شدہ',
    source: 'مستند حوالہ',
  },
  more: {
    title: 'مزید سہولیات اور دینی معلومات',
    prayerSettings: 'اوقاتِ نماز اور حساب کا طریقہ',
    prayerSettingsDesc: 'شہر، جی پی ایس، فقہ جعفریہ زاویے اور منٹوں کی ترمیم',
    azaanAlarms: 'اذان اور نماز الارم',
    azaanAlarmsDesc: 'ہر نماز کا علیحدہ الارم، آواز اور اطلاعات',
    islamicKnowledge: 'شیعہ دینی معلومات',
    islamicKnowledgeDesc: 'اصولِ دین، فروعِ دین، وضو، غسل، نماز اور چہاردہ معصومین',
    islamicCalendar: 'ہجری اور شیعہ مناسبات کیلنڈر',
    islamicCalendarDesc: 'قمری تاریخ کی تبدیلی اور ولادت و شہادت کی تاریخیں',
    appSettings: 'ترتیبات، آف لائن اور تعارف',
    appSettingsDesc: 'زبان، تھیم، آف لائن قرآن کیش اور مستند ذرائع',
    back: 'واپس',
  },
  settings: {
    language: 'ایپ کی زبان',
    theme: 'ظاہری تھیم',
    darkNavy: 'گہرا نیلا (شب)',
    warmIvory: 'نرم ہاتھی دانت (دن)',
    location: 'مقام اور شہر',
    detectGps: 'جی پی ایس سے مقام معلوم کریں',
    selectCity: 'شہر منتخب کریں',
    calculationMethod: 'فقہ جعفریہ معیار',
    manualAdjustments: 'دستی ترمیم (منٹ)',
    minutesUnit: 'منٹ',
    timeFormat: 'گھڑی کا انداز',
    hijriOffset: 'چاند کی تاریخ میں ترمیم',
    daysUnit: 'دن',
    offlineTitle: 'آف لائن ذخیرہ (IndexedDB)',
    offlineCached: 'مکمل قرآن مجید (۱۱۴ سورتیں) اور دعائیں آف لائن پڑھنے کے لیے محفوظ ہیں۔',
    offlineNotCached: 'مکمل قرآن مجید کو آف لائن استعمال کے لیے محفوظ کریں۔',
    downloadOffline: 'مکمل قرآن آف لائن محفوظ کریں',
    clearCache: 'محفوظ شدہ ڈیٹا صاف کریں',
    aboutTitle: 'نورِ ہدایت کا تعارف',
    sourcesTitle: 'مستند ذرائع اور حوالہ جات',
    installApp: 'ایپ انسٹال کریں',
    translationSize: 'ترجمے کا سائز',
    offlineIndexedSummary: 'قرآن آف لائن محفوظ ہے · ذاتی آڈیو فائلیں:',
    cachingBusy: 'محفوظ ہو رہا ہے...',
    reset: 'ری سیٹ',
    hour12: '۱۲ گھنٹے (AM/PM)',
    hour24: '۲۴ گھنٹے',
  },
  calendar: {
    occasionsTitle: 'اہم شیعہ اثنا عشری ایام و مناسبات',
    filters: {
      all: 'سب',
      wiladat: 'ولادت',
      shahadat: 'شہادت',
      eid: 'عید',
      amaal: 'اعمال',
    },
    weekdaysShort: ['اتوار', 'پیر', 'منگل', 'بدھ', 'جمعرات', 'جمعہ', 'ہفتہ'],
  },
  knowledge: {
    searchPlaceholder: 'موضوعات تلاش کریں...',
    tabs: {
      all: 'تمام موضوعات',
      beliefs: 'اصولِ دین',
      practices: 'فقہ و عبادات',
      infallibles: 'چہاردہ معصومین',
      terminology: 'اصطلاحات',
      history: 'تاریخ',
    },
    sourceLabel: 'حوالہ',
  },
  alarms: {
    title: 'اذان اور نماز الارم',
    subtitle: 'ہر نماز کے لیے الگ اطلاع اور آواز مقرر کریں',
    enableAlarm: 'الارم',
    notificationToggle: 'نوٹیفکیشن',
    audioTone: 'آواز کا انتخاب',
    previewAudio: 'سنیں',
    stopAudio: 'بند کریں',
    testNotification: 'آزمائشی اطلاع بھیجیں',
    requestPermission: 'براؤزر نوٹیفکیشن کی اجازت دیں',
    permissionGranted: 'نوٹیفکیشن کی اجازت فعال ہے',
    permissionDenied: 'براؤزر میں نوٹیفکیشن بند ہیں',
    permissionDefault: 'اجازت ابھی طلب نہیں کی گئی',
    uploadCustom: 'اپنی اذان کی آڈیو فائل شامل کریں (.mp3 / .wav)',
    customAudioHelp: 'کاپی رائٹ کے احترام میں ایپ میں شامل آوازیں غیر کاپی رائٹ دھنیں ہیں۔ آپ اپنی پسندیدہ شیعہ اذان مقامی طور پر محفوظ کر سکتے ہیں۔',
    architectureTitle: 'ویب بمقابلہ اینڈرائیڈ ایپ صلاحیت',
    architectureWeb: 'نماز کی یاددہانی صرف صفحہ چلنے کے دوران چیک ہوتی ہے۔ براؤزر پس منظر میں صفحہ یا آڈیو روک سکتا ہے۔',
    architectureAndroid: 'اینڈرائیڈ میں پس منظر کے الارم ابھی نافذ نہیں کیے گئے؛ بند ایپ یا لاک اسکرین پر الارم کی ضمانت نہیں۔',
  },
  audio: {
    recitationHeading: 'مستند عربی تلاوت',
    play: 'چلائیں',
    pause: 'روکیں',
    replay: 'دوبارہ سنیں',
    stop: 'بند کریں',
    repeatOn: 'تکرار فعال',
    repeatOff: 'تکرار',
    reciter: 'قاری',
    loading: 'آڈیو لوڈ ہو رہی ہے...',
    unavailableTitle: 'آڈیو دستیاب نہیں',
    unavailableDefault: 'اس ذکر کے لیے مستند آڈیو ریکارڈنگ منسلک نہیں ہے۔ آپ نیچے دیے گئے عربی متن سے تلاوت کر سکتے ہیں۔',
    errorLoad: 'اس وقت آڈیو چلانے میں دشواری پیش آ رہی ہے۔ انٹرنیٹ کنکشن چیک کر کے دوبارہ کوشش کریں۔',
    retry: 'دوبارہ کوشش',
    syncedActive: 'عربی متن آڈیو کے ساتھ ہم آہنگ ہے',
    progressLabel: 'آڈیو کی پیشرفت',
  },
  tasbeeh: {
    title: 'تسبیح و اذکار',
    subtitle: 'تسبیحِ فاطمۃ الزہرا سلام اللہ علیہا، صلوات اور مستند اذکار بمع آڈیو',
    tapToCount: 'شمار کریں',
    reset: 'ری سیٹ',
    targetLabel: 'ہدف',
    cyclesCompleted: 'مکمل ادوار',
    stageLabel: 'موجودہ ذکر',
    cycleDone: 'تسبیح مکمل ہو گئی — ماشاءاللہ',
    virtueLabel: 'فضیلت و روایت',
    sourceLabel: 'حوالہ',
    presetsHeading: 'تسبیح منتخب کریں',
    recitationAndText: 'عربی متن اور تلاوت',
  },
  bookmarks: {
    title: 'محفوظ شدہ بک مارکس',
    subtitle: 'اپنی محفوظ قرآنی آیات، دعاؤں اور زیارات تک فوری رسائی',
    continueReading: 'تلاوت جاری رکھیں',
    quranHeading: 'قرآنِ مجید کے بک مارکس',
    duasHeading: 'محفوظ دعائیں',
    ziyaratHeading: 'محفوظ زیارات',
    emptyTitle: 'ابھی کوئی بک مارک محفوظ نہیں',
    emptyBody: 'پڑھتے وقت کسی بھی قرآنی آیت، دعا یا زیارت کو محفوظ کریں تاکہ یہاں فوری دستیاب ہو سکے۔',
    openReader: 'کھولیں',
    remove: 'ہٹائیں',
  },
  owner: {
    kicker: 'تخلیق کار و تعارف',
    aboutHeading: 'بانی کا تعارف',
    craftHeading: 'نورِ ہدایت کے بارے میں',
    duaTitle: 'Remember the Owner in Your Duas',
    duaMessage:
      'If you benefit from Noor-e-Hidayat, please remember its creator, Reyyan Abbas, in your precious duas. May Allah accept our efforts and grant us the ability to spread authentic Islamic knowledge.',
  },
};

const AR: Translations = {
  appName: 'نور الهداية',
  appSubtitle: 'رفيق المسلم الشيعي الإثني عشري',
  greetingArabic: 'السَّلَامُ عَلَيْكُمْ وَرَحْمَةُ اللَّهِ',
  greetingSub: 'أهلاً بكم في رحاب الذكر والعبادة',
  hijriEra: 'هـ',
  nav: {
    home: 'الرئيسية',
    quran: 'القرآن الكريم',
    duas: 'الأدعية',
    ziyarat: 'الزيارات',
    tasbeeh: 'التسبيح',
    prayer: 'مواقيت الصلاة',
    bookmarks: 'المفضلة',
    settings: 'الإعدادات',
    owner: 'عن المؤسس',
    amaal: 'الأعمال',
    more: 'المزيد',
    primaryGroup: 'القائمة الرئيسية',
    companionGroup: 'العبادات والتقويم',
    openMenu: 'فتح قائمة التنقل',
    closeMenu: 'إغلاق قائمة التنقل',
  },
  prayers: {
    fajr: 'الفجر',
    sunrise: 'الشروق',
    dhuhr: 'الظهر',
    asr: 'العصر',
    maghrib: 'المغرب',
    isha: 'العشاء',
  },
  home: {
    nextPrayer: 'الصلاة القادمة',
    tomorrow: 'غداً',
    dailyTimings: 'مواقيت الصلاة — الفقه الجعفري',
    quickAccess: 'الوصول السريع',
    quranDesc: '١١٤ سورة كاملة · ترجمة أردية وإنجليزية',
    duasDesc: 'كميل، التوسل، الصحيفة السجادية',
    ziyaratDesc: 'عاشوراء، وارث، آل ياسين',
    amaalDesc: 'أعمال اليوم والجمعة ورمضان ومحرم',
    dailyHadith: 'حكمة اليوم من أهل البيت عليهم السلام',
    upcomingOccasions: 'المناسبات الإسلامية القادمة',
    daysAway: 'أيام متبقية',
    today: 'اليوم',
    jafariNote: 'محسوبة فلكياً وفق الموازين الجعفرية. قد تختلف الآفاق المحلية ببضع دقائق حسب رأي الفقهاء.',
    manageAlarms: 'إعدادات المواقيت والأذان',
  },
  quran: {
    title: 'القرآن الكريم',
    subtitle: 'الرسم العثماني الموثق مع ترجمة علي قلي قرائي والعلامة الجوادي',
    searchPlaceholder: 'ابحث باسم السورة أو رقمها...',
    searchAyahPlaceholder: 'ابحث في الآيات المحفوظة...',
    allSurahs: 'السور الـ ١١٤',
    bookmarks: 'المفضلة',
    resumeReading: 'متابعة التلاوة',
    ayahs: 'آية',
    meccan: 'مكية',
    medinan: 'مدنية',
    backToSurahs: 'فهرس السور',
    goToAyah: 'الانتقال إلى آية',
    urduLabel: 'الأردية (العلامة جوادي)',
    englishLabel: 'الإنجليزية (علي قلي قرائي)',
    fontSize: 'حجم الخط العربي',
    playSurah: 'تشغيل التلاوة',
    pauseAudio: 'إيقاف مؤقت',
    reciter: 'القارئ',
    noBookmarks: 'لا توجد آيات محفوظة بعد. اضغط على أيقونة الحفظ بجانب أي آية.',
    noResults: 'لم يتم العثور على نتائج مطابقة.',
    loading: 'جاري تحميل نص القرآن الموثق...',
    sourceAttribution: 'النص العربي: الرسم العثماني (تنزيل) · الإنجليزية: علي قلي قرائي · الأردية: العلامة ذيشان حيدر جوادي.',
    ayahSingle: 'الآية',
    ayahSearchTab: 'بحث في الآيات',
    allFilter: 'الكل',
    juzLabel: 'الجزء',
    pageLabel: 'الصفحة',
  },
  duas: {
    title: 'الأدعية والزيارات',
    duasTab: 'مكتبة الأدعية',
    ziyaratTab: 'الزيارات',
    bookmarksOnly: 'المحفوظة',
    searchPlaceholder: 'ابحث في الأدعية والزيارات...',
    transliteration: 'النطق اللاتيني',
    english: 'الإنجليزية',
    urdu: 'الأردية',
    source: 'المصدر',
    recommendedTime: 'الوقت المستحب',
    noResults: 'لم يتم العثور على أدعية مطابقة.',
    backToList: 'جميع الأدعية',
    save: 'حفظ',
    saved: 'محفوظ',
    sectionsLabel: 'مقاطع',
  },
  amaal: {
    title: 'الأعمال والعبادات',
    subtitle: 'أعمال مستحبة موثقة من كتاب مفاتيح الجنان',
    searchPlaceholder: 'تصفية الأعمال...',
    categories: {
      all: 'الكل',
      daily: 'اليومية',
      friday: 'الجمعة',
      monthly: 'الشهرية',
      ramadan: 'رمضان',
      laylatul_qadr: 'ليلة القدر',
      muharram: 'محرم',
      arbaeen: 'الأربعين',
      special: 'مناسبات',
    },
    instructions: 'خطوات العمل',
    arabicSupplication: 'الدعاء والذكر',
    markCompleted: 'تحديد كمكتمل اليوم',
    completed: 'مكتمل',
    source: 'المصدر',
  },
  more: {
    title: 'الأدوات والمعارف الإسلامية',
    prayerSettings: 'مواقيت الصلاة وطريقة الحساب',
    prayerSettingsDesc: 'المدينة، نظام تحديد المواقع، الفقه الجعفري والتعديل اليدوي',
    azaanAlarms: 'الأذان ومنبهات الصلاة',
    azaanAlarmsDesc: 'إعدادات التنبيه لكل صلاة واختيار الصوت',
    islamicKnowledge: 'المعارف الشيعية',
    islamicKnowledgeDesc: 'أصول الدين، فروع الدين، الوضوء، الغسل، الصلاة وسيرة أهل البيت (ع)',
    islamicCalendar: 'التقويم الهجري والمناسبات',
    islamicCalendarDesc: 'التقويم القمري وتعديل الرؤية وذكرى المعصومين (ع)',
    appSettings: 'الإعدادات والتخزين دون اتصال',
    appSettingsDesc: 'اللغة، المظهر، حفظ القرآن دون إنترنت والمصادر',
    back: 'رجوع',
  },
  settings: {
    language: 'لغة التطبيق',
    theme: 'المظهر',
    darkNavy: 'الكحلي الداكن (ليلي)',
    warmIvory: 'العاجي الدافئ (نهاري)',
    location: 'الموقع والإحداثيات',
    detectGps: 'تحديد الموقع عبر GPS',
    selectCity: 'اختر المدينة',
    calculationMethod: 'معيار الحساب الجعفري',
    manualAdjustments: 'تعديل الدقائق يدوياً',
    minutesUnit: 'دقيقة',
    timeFormat: 'تنسيق الساعة',
    hijriOffset: 'تعديل التاريخ الهجري',
    daysUnit: 'أيام',
    offlineTitle: 'التخزين المحلي (IndexedDB)',
    offlineCached: 'القرآن الكريم كاملاً (١١٤ سورة) والأدعية محفوظة للقراءة دون اتصال.',
    offlineNotCached: 'قم بتحميل بيانات القرآن الكريم للعمل دون اتصال بالإنترنت.',
    downloadOffline: 'حفظ القرآن للعمل دون اتصال',
    clearCache: 'مسح البيانات المخزنة',
    aboutTitle: 'حول نور الهداية',
    sourcesTitle: 'المصادر الموثوقة',
    installApp: 'تثبيت التطبيق',
    translationSize: 'حجم الترجمة',
    offlineIndexedSummary: 'القرآن محفوظ محلياً · الملفات الصوتية المخصصة:',
    cachingBusy: 'جاري الحفظ...',
    reset: 'إعادة تعيين',
    hour12: '١٢ ساعة (AM/PM)',
    hour24: '٢٤ ساعة',
  },
  calendar: {
    occasionsTitle: 'أبرز المناسبات الشيعية الإثني عشرية',
    filters: {
      all: 'الكل',
      wiladat: 'ولادة',
      shahadat: 'شهادة',
      eid: 'عيد',
      amaal: 'أعمال',
    },
    weekdaysShort: ['الأحد', 'الإثنين', 'الثلاثاء', 'الأربعاء', 'الخميس', 'الجمعة', 'السبت'],
  },
  knowledge: {
    searchPlaceholder: 'ابحث في المواضيع...',
    tabs: {
      all: 'جميع المواضيع',
      beliefs: 'أصول الدين',
      practices: 'الفقه والعبادات',
      infallibles: 'المعصومون الأربعة عشر',
      terminology: 'مصطلحات',
      history: 'التاريخ',
    },
    sourceLabel: 'المصدر',
  },
  alarms: {
    title: 'الأذان ومنبهات الصلاة',
    subtitle: 'تخصيص التنبيهات والأصوات لكل صلاة',
    enableAlarm: 'المنبه',
    notificationToggle: 'الإشعار',
    audioTone: 'اختيار الصوت',
    previewAudio: 'استماع',
    stopAudio: 'إيقاف',
    testNotification: 'إرسال إشعار تجريبي',
    requestPermission: 'تفعيل إشعارات المتصفح',
    permissionGranted: 'الإشعارات مفعلة',
    permissionDenied: 'الإشعارات محظورة في المتصفح',
    permissionDefault: 'لم يتم طلب الإذن بعد',
    uploadCustom: 'استيراد ملف أذان خاص (.mp3 / .wav)',
    customAudioHelp: 'احتراماً لحقوق الملكية، النغمات المدمجة أصلية وخالية من الحقوق. يمكنك استيراد تسجيل الأذان الشيعي الخاص بك محلياً.',
    architectureTitle: 'إشعارات الويب مقابل تطبيق أندرويد',
    architectureWeb: 'يتم فحص التنبيهات أثناء تشغيل الصفحة فقط، وقد يوقف المتصفح الصفحة أو الصوت في الخلفية.',
    architectureAndroid: 'جدولة التنبيهات في خلفية أندرويد غير مطبقة حالياً، ولا يُضمن التنبيه عند إغلاق التطبيق أو قفل الشاشة.',
  },
  audio: {
    recitationHeading: 'التلاوة العربية الموثقة',
    play: 'تشغيل',
    pause: 'إيقاف مؤقت',
    replay: 'إعادة',
    stop: 'إيقاف',
    repeatOn: 'التكرار مفعل',
    repeatOff: 'تكرار',
    reciter: 'القارئ',
    loading: 'جاري تحميل التلاوة...',
    unavailableTitle: 'التلاوة الصوتية غير متاحة',
    unavailableDefault: 'لا يوجد تسجيل صوتي موثق لهذا الذكر حالياً. يمكنك القراءة مباشرة من النص العربي أدناه.',
    errorLoad: 'تعذر تشغيل التسجيل الصوتي حالياً. تحقق من الاتصال بالإنترنت وأعد المحاولة.',
    retry: 'إعادة المحاولة',
    syncedActive: 'النص العربي متزامن مع التلاوة',
    progressLabel: 'تقدم التلاوة الصوتية',
  },
  tasbeeh: {
    title: 'التسبيح والأذكار',
    subtitle: 'المسبحة الرقمية لتسبيح السيدة فاطمة الزهراء (ع) والصلوات والأذكار الموثقة',
    tapToCount: 'تسبيح',
    reset: 'تصفير',
    targetLabel: 'الهدف',
    cyclesCompleted: 'الدورات المكتملة',
    stageLabel: 'الذكر الحالي',
    cycleDone: 'اكتملت الدورة — ما شاء الله',
    virtueLabel: 'الفضل والرواية',
    sourceLabel: 'المصدر',
    presetsHeading: 'اختر التسبيح',
    recitationAndText: 'النص العربي والتلاوة',
  },
  bookmarks: {
    title: 'المفضلة والمحفوظات',
    subtitle: 'وصول سريع إلى الآيات والأدعية والزيارات المحفوظة',
    continueReading: 'متابعة التلاوة',
    quranHeading: 'محفوظات القرآن الكريم',
    duasHeading: 'الأدعية المحفوظة',
    ziyaratHeading: 'الزيارات المحفوظة',
    emptyTitle: 'لا توجد محفوظات بعد',
    emptyBody: 'احفظ أي آية أو دعاء أو زيارة أثناء القراءة لتظهر هنا مباشرة.',
    openReader: 'فتح',
    remove: 'إزالة',
  },
  owner: {
    kicker: 'المؤسس والرؤية',
    aboutHeading: 'نبذة عن المؤسس',
    craftHeading: 'حول نور الهداية',
    duaTitle: 'Remember the Owner in Your Duas',
    duaMessage:
      'If you benefit from Noor-e-Hidayat, please remember its creator, Reyyan Abbas, in your precious duas. May Allah accept our efforts and grant us the ability to spread authentic Islamic knowledge.',
  },
};

export function getTranslations(lang: Language): Translations {
  if (lang === 'ur') return UR;
  if (lang === 'ar') return AR;
  return EN;
}

export function isRTL(lang: Language): boolean {
  return lang === 'ur' || lang === 'ar';
}
