export interface VerifiedHadith {
  id: string;
  arabic: string;
  english: string;
  urdu: string;
  narratorEn: string;
  narratorUr: string;
  narratorAr: string;
  source: string;
}

export const VERIFIED_HADITHS: VerifiedHadith[] = [
  {
    id: 'nahj-hikmah-81',
    arabic: 'قِيمَةُ كُلِّ امْرِئٍ مَا يُحْسِنُهُ',
    english: 'The worth of every person lies in what they excel at and accomplish well.',
    urdu: 'ہر انسان کی قیمت وہی ہے جو وہ خوبی اور مہارت سے انجام دیتا ہے۔',
    narratorEn: 'Imam Ali ibn Abi Talib (A.S.)',
    narratorUr: 'امیرالمومنین امام علی علیہ السلام',
    narratorAr: 'الإمام علي بن أبي طالب (ع)',
    source: 'Nahj al-Balagha, Saying 81',
  },
  {
    id: 'nahj-hikmah-235',
    arabic: 'مَا ظَفِرَ مَنْ ظَفِرَ الْإِثْمُ بِهِ، وَالْغَالِبُ بِالشَّرِّ مَغْلُوبٌ',
    english: 'He who wins through sin has not truly succeeded; the one who triumphs through evil is in reality defeated.',
    urdu: 'جو گناہ کے ذریعے جیت جائے وہ کامیاب نہیں ہوا، اور برائی سے غالب آنے والا درحقیقت مغلوب ہے۔',
    narratorEn: 'Imam Ali ibn Abi Talib (A.S.)',
    narratorUr: 'امیرالمومنین امام علی علیہ السلام',
    narratorAr: 'الإمام علي بن أبي طالب (ع)',
    source: 'Nahj al-Balagha, Saying 327',
  },
  {
    id: 'kafi-sadiq-prayer',
    arabic: 'إِنَّ شَفَاعَتَنَا لَا تَنَالُ مُسْتَخِفًّا بِالصَّلَاةِ',
    english: 'Verily, our intercession shall never reach one who treats the daily prayer lightly.',
    urdu: 'بے شک ہماری شفاعت اس شخص کو نہیں پہنچے گی جو نماز کو ہلکا سمجھے۔',
    narratorEn: 'Imam Jafer al-Sadiq (A.S.)',
    narratorUr: 'امام جعفر صادق علیہ السلام',
    narratorAr: 'الإمام جعفر الصادق (ع)',
    source: 'Al-Kafi, Vol. 3, p. 270',
  },
  {
    id: 'prophet-thaqalayn',
    arabic: 'إِنِّي تَارِكٌ فِيكُمُ الثَّقَلَيْنِ كِتَابَ اللَّهِ وَعِتْرَتِي أَهْلَ بَيْتِي',
    english: 'Indeed, I am leaving among you two weighty trusts: the Book of Allah and my progeny, the People of my Household (Ahlul Bayt).',
    urdu: 'میں تمہارے درمیان دو گرانقدر چیزیں چھوڑے جا رہا ہوں: اللہ کی کتاب اور میری عترت، میرے اہلِ بیت۔',
    narratorEn: 'Prophet Muhammad (S.A.W.W.)',
    narratorUr: 'رسولِ اکرم صلی اللہ علیہ وآلہ وسلم',
    narratorAr: 'رسول الله محمد (ص)',
    source: 'Hadith al-Thaqalayn (Al-Kafi / Sahih Muslim)',
  },
  {
    id: 'hussain-arafah',
    arabic: 'مَاذَا وَجَدَ مَنْ فَقَدَكَ وَمَا الَّذِي فَقَدَ مَنْ وَجَدَكَ',
    english: 'What has he found who has lost You, and what has he lost who has found You?',
    urdu: 'اس نے کیا پایا جس نے تجھے کھو دیا، اور اس نے کیا کھویا جس نے تجھے پا لیا؟',
    narratorEn: 'Imam Husayn ibn Ali (A.S.)',
    narratorUr: 'امام حسین علیہ السلام',
    narratorAr: 'الإمام الحسين بن علي (ع)',
    source: 'Dua Arafah, Mafatih al-Jinan',
  },
  {
    id: 'mahdi-letter',
    arabic: 'أَكْثِرُوا الدُّعَاءَ بِتَعْجِيلِ الْفَرَجِ فَإِنَّ ذَلِكَ فَرَجُكُمْ',
    english: 'Increase your supplication for the hastening of the relief (reappearance), for verily therein lies your own relief.',
    urdu: 'ظہور میں تعجیل کے لیے کثرت سے دعا کرو کیونکہ اسی میں تمہاری نجات ہے۔',
    narratorEn: 'Imam al-Mahdi (A.J.T.F.)',
    narratorUr: 'امام زمانہ عجّل اللہ فرجہ الشریف',
    narratorAr: 'الإمام المهدي المنتظر (عج)',
    source: 'Kamal al-Din, Vol. 2, p. 485',
  },
  {
    id: 'baqir-knowledge',
    arabic: 'تَعَلَّمُوا الْعِلْمَ فَإِنَّ تَعَلُّمَهُ حَسَنَةٌ وَمُدَارَسَتَهُ تَسْبِيحٌ',
    english: 'Acquire knowledge, for learning it is a good deed and studying it together is glorification of Allah.',
    urdu: 'علم حاصل کرو کیونکہ اس کا سیکھنا نیکی اور اس کا مذاکرہ تسبیح ہے۔',
    narratorEn: 'Imam Muhammad al-Baqir (A.S.)',
    narratorUr: 'امام محمد باقر علیہ السلام',
    narratorAr: 'الإمام محمد الباقر (ع)',
    source: 'Bihar al-Anwar, Vol. 1, p. 179',
  },
];

export function getDailyHadith(date: Date): VerifiedHadith {
  const dayIndex = Math.floor(date.getTime() / 86400000);
  return VERIFIED_HADITHS[Math.abs(dayIndex) % VERIFIED_HADITHS.length];
}
