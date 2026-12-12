import type { TasbeehPreset } from '../types';

export const TASBEEH_PRESETS: TasbeehPreset[] = [
  {
    id: 'tasbeeh-fatimah',
    titleEn: 'Tasbeeh of Sayyidah Fatimah al-Zahra (S.A.)',
    titleUr: 'تسبیحِ حضرت فاطمۃ الزہرا سلام اللہ علیہا',
    titleAr: 'تسبيحة السيدة فاطمة الزهراء (ع)',
    subtitleEn: '34 × Allahu Akbar · 33 × Alhamdulillah · 33 × Subhanallah',
    subtitleUr: '۳۴ مرتبہ اللّٰہ اکبر · ۳۳ مرتبہ الحمد للّٰہ · ۳۳ مرتبہ سبحان اللّٰہ',
    subtitleAr: '٣٤ الله أكبر · ٣٣ الحمد لله · ٣٣ سبحان الله',
    virtueEn:
      'Taught by the Holy Prophet (S.A.W.W.) to Sayyidah Fatimah (S.A.); narrated by Imam Jafer al-Sadiq (A.S.) in Al-Kafi as better than a thousand rak’ats of optional prayer when recited after every obligatory Salah.',
    virtueUr:
      'رسولِ خدا صلی اللہ علیہ وآلہ وسلم کا حضرت فاطمہ الزہرا (س) کو عطا کردہ عظیم تحفہ؛ امام جعفر صادق (ع) سے مروی ہے کہ ہر واجب نماز کے بعد یہ تسبیح ہزار رکعت مستحب نماز سے افضل ہے۔',
    virtueAr:
      'هدية رسول الله (ص) إلى السيدة فاطمة الزهراء (ع)؛ ورد عن الإمام الصادق (ع) أنها أفضل من ألف ركعة نافلة عند قراءتها عقيب كل صلاة مفروضة.',
    sourceRef: 'Al-Kafi, Vol. 3 · Mafatih al-Jinan',
    defaultTarget: 100,
    audioUnavailableNoteEn:
      'Tasbeeh Fatimah al-Zahra (S.A.) is traditionally counted silently bead-by-bead (34, 33, 33) with your own voice; no verified studio recording is attached. Select Salawat, Tasbeeh of the Prophet (S.A.W.W.), or Dhikr Yunusiyyah to listen to verified Arabic audio recitations.',
    stages: [
      {
        arabic: 'اللَّهُ أَكْبَرُ',
        transliteration: 'Allahu Akbar',
        english: 'Allah is the Greatest (34 times)',
        urdu: 'اللہ سب سے بڑا ہے (۳۴ مرتبہ)',
        count: 34,
      },
      {
        arabic: 'الْحَمْدُ لِلَّهِ',
        transliteration: 'Alhamdulillah',
        english: 'All praise belongs to Allah (33 times)',
        urdu: 'تمام تعریفیں اللہ کے لیے ہیں (۳۳ مرتبہ)',
        count: 33,
      },
      {
        arabic: 'سُبْحَانَ اللَّهِ',
        transliteration: 'Subhanallah',
        english: 'Glory be to Allah (33 times)',
        urdu: 'اللہ ہر عیب سے پاک ہے (۳۳ مرتبہ)',
        count: 33,
      },
    ],
  },
  {
    id: 'salawat-muhammad',
    titleEn: 'Salawat upon Muhammad & Ale Muhammad',
    titleUr: 'صلوات بر محمد و آلِ محمد (ص)',
    titleAr: 'الصلوات على محمد وآل محمد',
    subtitleEn: 'Sending peace and blessings upon the Noble Prophet & his Pure Progeny',
    subtitleUr: 'حضورِ اکرم صلی اللہ علیہ وآلہ وسلم اور آلِ محمدؑ پر درود و سلام',
    subtitleAr: 'الصلاة على النبي الأكرم وأهل بيته الطاهرين',
    virtueEn:
      'Quran 33:56 commands believers to send blessings upon the Prophet (S.A.W.W.). In Shia narration, complete Salawat always joins Muhammad (S.A.W.W.) with Ale Muhammad (A.S.).',
    virtueUr:
      'قرآن مجید (۳۳:۵۶) میں درود بھیجنے کا حکم دیا گیا ہے اور روایاتِ معصومینؑ کے مطابق کامل صلوات میں محمدؐ کے ساتھ آلِ محمدؑ کا ذکر لازمی ہے۔',
    virtueAr:
      'أمر الله تعالى بالصلاة على النبي في سورة الأحزاب (٥٦)، وفي الروايات أن الصلاة الكاملة تجمع محمداً وآل محمد عليهم السلام.',
    sourceRef: 'Quran 33:56 · Mafatih al-Jinan',
    defaultTarget: 100,
    audioTracks: [
      {
        id: 'salawat-prophet-duasorg',
        reciterName: 'Duas.org Arabic Recitation',
        audioUrl: 'https://mp3.duas.org/Salwat%20Prophet%20Mohammed.mp3',
      },
      {
        id: 'salawat-shaban-duasorg',
        reciterName: 'Salawat Sha’baniyyah Recitation',
        audioUrl: 'https://mp3.duas.org/Shaban_amal/shabansalwat.mp3',
      },
    ],
    stages: [
      {
        arabic: 'اللَّهُمَّ صَلِّ عَلَىٰ مُحَمَّدٍ وَآلِ مُحَمَّدٍ وَعَجِّلْ فَرَجَهُمْ',
        transliteration: 'Allahumma salli ala Muhammadin wa Ali Muhammad wa ajjil farajahum',
        english: 'O Allah, send blessings upon Muhammad and the family of Muhammad, and hasten their relief.',
        urdu: 'اے اللہ! محمدؐ و آلِ محمدؑ پر درود بھیج اور ان کے ظہور میں تعجیل فرما۔',
        count: 100,
      },
    ],
  },
  {
    id: 'tasbeeh-prophet-arafah',
    titleEn: 'Tasbeeh of the Holy Prophet (S.A.W.W.)',
    titleUr: 'تسبیحِ رسولِ اکرم (ص) — شبِ عرفہ',
    titleAr: 'تسبيح النبي الأكرم (ص)',
    subtitleEn: 'Ten-part glorification of Allah’s sovereignty across creation',
    subtitleUr: 'آسمانوں، زمین اور تمام مخلوقات پر اللہ کی عظمت کی دس تسبیحات',
    subtitleAr: 'عشر تسبيحات في عظمة الله وقدرته',
    virtueEn:
      'Narrated from the Holy Prophet (S.A.W.W.) for the Eve and Day of Arafah and general glorification; ten verses affirming Allah’s majesty in heavens, earth, seas, and hearts.',
    virtueUr:
      'شب و روزِ عرفہ اور عام اذکار میں حضورِ اکرمؐ سے مروی دس مختصر اور جامع تسبیحات۔',
    virtueAr: 'تسبيح مأثور عن رسول الله (ص) يُقرأ في ليلة عرفة ويومها وفي أوقات الذكر.',
    sourceRef: 'Mafatih al-Jinan · Eve & Day of Arafah',
    defaultTarget: 10,
    audioTracks: [
      {
        id: 'tasbeeh-prophet-duasorg',
        reciterName: 'Duas.org Arabic Recitation',
        audioUrl: 'https://mp3.duas.org/arafat-tasbih-short.mp3',
      },
    ],
    stages: [
      {
        arabic:
          'سُبْحَانَ الَّذِي فِي السَّمَاءِ عَرْشُهُ، سُبْحَانَ الَّذِي فِي الْأَرْضِ حُكْمُهُ، سُبْحَانَ الَّذِي فِي الْقُبُورِ قَضَاؤُهُ، سُبْحَانَ الَّذِي فِي الْبَحْرِ سَبِيلُهُ',
        transliteration:
          'Subhanalladhi fis-sama’i arshuhu, subhanalladhi fil-ardi hukmuhu, subhanalladhi fil-quburi qada’uhu, subhanalladhi fil-bahri sabiluhu',
        english:
          'Glory be to Him Whose Throne is in the heavens; Whose decree is on earth; Whose judgment is in the graves; Whose path is in the seas.',
        urdu:
          'پاک ہے وہ ذات جس کا عرش آسمانوں میں ہے، جس کا حکم زمین پر ہے، جس کی قضا قبروں میں ہے اور جس کی راہ سمندر میں ہے۔',
        count: 10,
      },
    ],
  },
  {
    id: 'tasbeeh-sahar',
    titleEn: 'Tasbeeh at Dawn (Waqt-e-Sahar)',
    titleUr: 'تسبیحِ وقتِ سحر',
    titleAr: 'تسبيح وقت السحر',
    subtitleEn: 'Subhana man ya’lamu jawarih al-qulub — Dawn glorification',
    subtitleUr: 'سبحان من یعلم جوارح القلوب — سحری کے وقت کا مستند ذکر',
    subtitleAr: 'سبحان من يعلم جوارح القلوب',
    virtueEn:
      'Recited during pre-dawn hours (Sahar) in Ramadan and night vigils, glorifying Allah Who knows every stirring of the heart and forgives those who turn to Him.',
    virtueUr:
      'ماہِ رمضان اور تہجد کے وقت پڑھی جانے والی پرنور تسبیح جو دلوں کے بھید جاننے والے پروردگار کی پاکیزگی بیان کرتی ہے۔',
    virtueAr: 'تسبيح يُتلى في وقت السحر وشهر رمضان لتمجيد الله عالم الأسرار.',
    sourceRef: 'Mafatih al-Jinan · Sahar Devotions',
    defaultTarget: 33,
    audioTracks: [
      {
        id: 'tasbeeh-sahar-duasorg',
        reciterName: 'Duas.org Arabic Recitation',
        audioUrl: 'https://mp3.duas.org/Ramdhan%20Special/ashar04.mp3',
      },
    ],
    stages: [
      {
        arabic:
          'سُبْحَانَ مَنْ يَعْلَمُ جَوَارِحَ الْقُلُوبِ، سُبْحَانَ مَنْ يُحْصِي عَدَدَ الذُّنُوبِ، سُبْحَانَ مَنْ لَا يَخْفَىٰ عَلَيْهِ خَافِيَةٌ فِي السَّمَاوَاتِ وَالْأَرَضِينَ',
        transliteration:
          'Subhana man ya’lamu jawarihal-qulub, subhana man yuhsi adadadh-dhunub, subhana man la yakhfa alayhi khafiyatun fis-samawati wal-aradin',
        english:
          'Glory be to Him Who knows the hidden intentions of hearts; Who counts the exact number of sins; from Whom nothing in the heavens and earths is concealed.',
        urdu:
          'پاک ہے وہ ذات جو دلوں کے ارادوں کو جانتی ہے، جو گناہوں کی تعداد شمار رکھتی ہے اور جس سے آسمانوں و زمینوں کی کوئی پوشیدہ چیز مخفی نہیں۔',
        count: 33,
      },
    ],
  },
  {
    id: 'dhikr-yunusiyyah',
    titleEn: 'Dhikr Yunusiyyah (Quran 21:87)',
    titleUr: 'ذکرِ یونسیہ (سورۃ الانبیاء: ۸۷)',
    titleAr: 'ذكر اليونسية (الأنبياء: ٨٧)',
    subtitleEn: 'La ilaha illa Anta Subhanaka inni kuntu minaz-zalimin',
    subtitleUr: 'لَا إِلٰهَ إِلَّا أَنْتَ سُبْحَانَكَ إِنِّي كُنْتُ مِنَ الظَّالِمِينَ',
    subtitleAr: 'لَا إِلَٰهَ إِلَّا أَنْتَ سُبْحَانَكَ إِنِّي كُنْتُ مِنَ الظَّالِمِينَ',
    virtueEn:
      'The Quranic invocation of Prophet Yunus (A.S.) in distress (21:87); Shia scholars recommend reciting it in prostration and times of anxiety seeking Divine relief.',
    virtueUr:
      'قرآنِ مجید (۲۱:۸۷) میں حضرت یونسؑ کی مناجات؛ علمائے امامیہ مصائب و پریشانیوں سے نجات اور سجدے میں اس کے ورد کی خاص تاکید فرماتے ہیں۔',
    virtueAr: 'دعاء نبي الله يونس (ع) في القرآن الكريم (سورة الأنبياء: ٨٧)، ويُستحب تكراره لكشف الكربات.',
    sourceRef: 'Holy Quran 21:87 · Mafatih al-Jinan',
    defaultTarget: 100,
    audioTracks: [
      {
        id: 'yunus-parhizgar',
        reciterName: 'Qari Shahriar Parhizgar (Quran 21:87)',
        audioUrl: 'https://cdn.islamic.network/quran/audio/48/ar.parhizgar/2570.mp3',
      },
      {
        id: 'yunus-husary',
        reciterName: 'Mahmoud Khalil Al-Husary (Quran 21:87)',
        audioUrl: 'https://cdn.islamic.network/quran/audio/128/ar.husary/2570.mp3',
      },
    ],
    stages: [
      {
        arabic: 'لَا إِلَٰهَ إِلَّا أَنْتَ سُبْحَانَكَ إِنِّي كُنْتُ مِنَ الظَّالِمِينَ',
        transliteration: 'La ilaha illa Anta Subhanaka inni kuntu minaz-zalimin',
        english: 'There is no deity except You; exalted are You. Indeed, I have been of the wrongdoers.',
        urdu: 'تیرے سوا کوئی معبود نہیں، تو پاک ہے، بے شک میں ہی قصورواروں میں سے تھا۔',
        count: 100,
      },
    ],
  },
];
