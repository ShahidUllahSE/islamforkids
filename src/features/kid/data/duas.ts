export type DuaCategory = {
  id: string
  label: string
  icon: string
}

export type Dua = {
  id: string
  categoryId: string
  title: string
  titleUrdu: string
  arabic: string
  transliteration: string
  translation: string
  urdu: string
  when: string
  tip: string
}

export const duaCategories: DuaCategory[] = [
  { id: 'all', label: 'All Duas', icon: '✨' },
  { id: 'morning', label: 'Morning', icon: '🌅' },
  { id: 'evening', label: 'Evening', icon: '🌇' },
  { id: 'food', label: 'Food', icon: '🍎' },
  { id: 'sleep', label: 'Sleep', icon: '🌙' },
  { id: 'travel', label: 'Travel', icon: '✈️' },
  { id: 'manners', label: 'Manners', icon: '💛' },
]

export const duas: Dua[] = [
  {
    id: 'morning-1',
    categoryId: 'morning',
    title: 'Morning Remembrance',
    titleUrdu: 'صبح کی دعا',
    arabic: 'أَصْبَحْنَا وَأَصْبَحَ الْمُلْكُ لِلَّهِ، وَالْحَمْدُ لِلَّهِ',
    transliteration: 'Asbahna wa asbahal-mulku lillah, walhamdu lillah',
    translation: 'We have entered the morning and the dominion belongs to Allah. All praise is for Allah.',
    urdu: 'ہم نے صبح کی اور بادشاہی اللہ کی ہے، اور تمام تعریفیں اللہ کے لیے ہیں۔',
    when: 'Say this when you wake up in the morning.',
    tip: 'Start your day by thanking Allah — it fills the heart with peace.',
  },
  {
    id: 'evening-1',
    categoryId: 'evening',
    title: 'Evening Remembrance',
    titleUrdu: 'شام کی دعا',
    arabic: 'أَمْسَيْنَا وَأَمْسَى الْمُلْكُ لِلَّهِ، وَالْحَمْدُ لِلَّهِ',
    transliteration: 'Amsayna wa amsal-mulku lillah, walhamdu lillah',
    translation: 'We have entered the evening and the dominion belongs to Allah. All praise is for Allah.',
    urdu: 'ہم نے شام کی اور بادشاہی اللہ کی ہے، اور تمام تعریفیں اللہ کے لیے ہیں۔',
    when: 'Say this in the evening before Maghrib or after sunset.',
    tip: 'Evening dua helps you end the day with gratitude.',
  },
  {
    id: 'food-1',
    categoryId: 'food',
    title: 'Before Eating',
    titleUrdu: 'کھانے سے پہلے',
    arabic: 'بِسْمِ اللَّهِ',
    transliteration: 'Bismillah',
    translation: 'In the name of Allah.',
    urdu: 'اللہ کے نام سے۔',
    when: 'Say this before you start eating.',
    tip: 'If you forget at the start, say: Bismillahi fi awwalihi wa akhirihi.',
  },
  {
    id: 'food-2',
    categoryId: 'food',
    title: 'After Eating',
    titleUrdu: 'کھانے کے بعد',
    arabic: 'الْحَمْدُ لِلَّهِ الَّذِي أَطْعَمَنِي هَذَا وَرَزَقَنِيهِ مِنْ غَيْرِ حَوْلٍ مِنِّي وَلَا قُوَّةٍ',
    transliteration:
      'Alhamdu lillahil-ladhi at‘amani hadha wa razaqanihi min ghayri hawlin minni wa la quwwah',
    translation:
      'All praise is for Allah who fed me this and provided it for me with no power or might from myself.',
    urdu: 'تمام تعریفیں اس اللہ کے لیے ہیں جس نے مجھے یہ کھانا کھلایا اور بغیر میری طاقت کے عطا فرمایا۔',
    when: 'Say this after finishing your meal.',
    tip: 'Thanking Allah for food teaches us not to waste.',
  },
  {
    id: 'sleep-1',
    categoryId: 'sleep',
    title: 'Before Sleeping',
    titleUrdu: 'سونے سے پہلے',
    arabic: 'بِاسْمِكَ اللَّهُمَّ أَمُوتُ وَأَحْيَا',
    transliteration: 'Bismika Allahumma amutu wa ahya',
    translation: 'In Your name, O Allah, I die and I live.',
    urdu: 'اے اللہ! تیرے نام کے ساتھ میں مرتا اور جیتا ہوں۔',
    when: 'Say this when you lie down to sleep.',
    tip: 'Sleep on your right side when you can — it is a beautiful sunnah.',
  },
  {
    id: 'sleep-2',
    categoryId: 'sleep',
    title: 'Waking Up',
    titleUrdu: 'بیدار ہونے پر',
    arabic: 'الْحَمْدُ لِلَّهِ الَّذِي أَحْيَانَا بَعْدَ مَا أَمَاتَنَا وَإِلَيْهِ النُّشُورُ',
    transliteration: 'Alhamdu lillahil-ladhi ahyana ba‘da ma amatana wa ilayhin-nushur',
    translation:
      'All praise is for Allah who gave us life after causing us to die, and to Him is the resurrection.',
    urdu: 'تمام تعریفیں اس اللہ کے لیے ہیں جس نے ہمیں موت کے بعد زندگی دی، اور اسی کی طرف اٹھنا ہے۔',
    when: 'Say this as soon as you wake up.',
    tip: 'A thankful heart makes the whole morning brighter.',
  },
  {
    id: 'travel-1',
    categoryId: 'travel',
    title: 'Travel Dua',
    titleUrdu: 'سفر کی دعا',
    arabic: 'سُبْحَانَ الَّذِي سَخَّرَ لَنَا هَذَا وَمَا كُنَّا لَهُ مُقْرِنِينَ وَإِنَّا إِلَى رَبِّنَا لَمُنْقَلِبُونَ',
    transliteration:
      'Subhanalladhi sakhkhara lana hadha wa ma kunna lahu muqrinin, wa inna ila rabbina la munqalibun',
    translation:
      'Glory be to the One who has subjected this to us, and we could not have done it by ourselves. And to our Lord we will surely return.',
    urdu: 'پاک ہے وہ ذات جس نے یہ سواری ہمارے لیے تابع کر دی، ورنہ ہم اسے قابو میں نہ لا سکتے۔ اور ہم اپنے رب کی طرف لوٹنے والے ہیں۔',
    when: 'Say this when starting a journey by car, bus, or plane.',
    tip: 'Ask Allah for a safe trip for yourself and everyone with you.',
  },
  {
    id: 'manners-1',
    categoryId: 'manners',
    title: 'Entering the Home',
    titleUrdu: 'گھر میں داخل ہوتے وقت',
    arabic: 'بِسْمِ اللَّهِ وَلَجْنَا، وَبِسْمِ اللَّهِ خَرَجْنَا، وَعَلَى اللَّهِ رَبِّنَا تَوَكَّلْنَا',
    transliteration:
      'Bismillahi walajna, wa bismillahi kharajna, wa ‘alallahi rabbina tawakkalna',
    translation:
      'In the name of Allah we enter, in the name of Allah we leave, and upon our Lord we place our trust.',
    urdu: 'اللہ کے نام سے ہم داخل ہوئے، اللہ کے نام سے ہم نکلے، اور اپنے رب پر ہم نے بھروسہ کیا۔',
    when: 'Say this when entering your home.',
    tip: 'Greeting your family with salam after this dua brings barakah.',
  },
  {
    id: 'manners-2',
    categoryId: 'manners',
    title: 'Leaving the Home',
    titleUrdu: 'گھر سے نکلتے وقت',
    arabic: 'بِسْمِ اللَّهِ، تَوَكَّلْتُ عَلَى اللَّهِ، وَلَا حَوْلَ وَلَا قُوَّةَ إِلَّا بِاللَّهِ',
    transliteration: 'Bismillah, tawakkaltu ‘alallah, wa la hawla wa la quwwata illa billah',
    translation:
      'In the name of Allah, I place my trust in Allah, and there is no power or might except with Allah.',
    urdu: 'اللہ کے نام سے، میں نے اللہ پر بھروسہ کیا، اور طاقت و قوت صرف اللہ ہی سے ہے۔',
    when: 'Say this when you leave home for school or anywhere else.',
    tip: 'This dua asks Allah to protect you wherever you go.',
  },
  {
    id: 'manners-3',
    categoryId: 'manners',
    title: 'Before Using the Toilet',
    titleUrdu: 'بیت الخلاء میں جانے سے پہلے',
    arabic: 'اللَّهُمَّ إِنِّي أَعُوذُ بِكَ مِنَ الْخُبُثِ وَالْخَبَائِثِ',
    transliteration: 'Allahumma inni a‘udhu bika minal-khubuthi wal-khaba’ith',
    translation: 'O Allah, I seek refuge in You from the male and female unclean spirits.',
    urdu: 'اے اللہ! میں ناپاک جنوں (نر و مادہ) سے تیری پناہ مانگتا/مانگتی ہوں۔',
    when: 'Say this before entering the bathroom.',
    tip: 'Remember: we do not say Allah’s name out loud inside the toilet.',
  },
]
