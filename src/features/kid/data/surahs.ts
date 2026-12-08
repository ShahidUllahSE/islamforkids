export type Ayah = {
  number: number
  arabic: string
  transliteration: string
  translation: string
}

export type Surah = {
  id: number
  name: string
  meaning: string
  ayahsCount: number
  revelation: string
  ayahs: Ayah[]
}

export const surahs: Surah[] = [
  {
    id: 1,
    name: 'Al-Fatiha',
    meaning: 'The Opening',
    ayahsCount: 7,
    revelation: 'Makkah',
    ayahs: [
      {
        number: 1,
        arabic: 'بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ',
        transliteration: 'Bismillahir rahmanir raheem',
        translation: 'In the name of Allah, the Most Gracious, the Most Merciful.',
      },
      {
        number: 2,
        arabic: 'الْحَمْدُ لِلَّهِ رَبِّ الْعَالَمِينَ',
        transliteration: 'Alhamdu lillahi rabbil alameen',
        translation: 'All praise is for Allah, Lord of all worlds.',
      },
      {
        number: 3,
        arabic: 'الرَّحْمَٰنِ الرَّحِيمِ',
        transliteration: 'Ar-rahmanir raheem',
        translation: 'The Most Gracious, the Most Merciful.',
      },
      {
        number: 4,
        arabic: 'مَالِكِ يَوْمِ الدِّينِ',
        transliteration: 'Maliki yawmid deen',
        translation: 'Master of the Day of Judgment.',
      },
      {
        number: 5,
        arabic: 'إِيَّاكَ نَعْبُدُ وَإِيَّاكَ نَسْتَعِينُ',
        transliteration: "Iyyaka na'budu wa iyyaka nasta'een",
        translation: 'You alone we worship, and You alone we ask for help.',
      },
      {
        number: 6,
        arabic: 'اهْدِنَا الصِّرَاطَ الْمُسْتَقِيمَ',
        transliteration: 'Ihdinas siratal mustaqeem',
        translation: 'Guide us on the Straight Path.',
      },
      {
        number: 7,
        arabic: 'صِرَاطَ الَّذِينَ أَنْعَمْتَ عَلَيْهِمْ غَيْرِ الْمَغْضُوبِ عَلَيْهِمْ وَلَا الضَّالِّينَ',
        transliteration:
          "Siratal ladheena an'amta alayhim, ghayril maghdoobi alayhim wa lad daalleen",
        translation:
          'The path of those You have blessed, not of those who earned anger, nor of those who went astray.',
      },
    ],
  },
  {
    id: 2,
    name: 'Al-Baqarah',
    meaning: 'The Cow',
    ayahsCount: 286,
    revelation: 'Madinah',
    ayahs: [
      {
        number: 1,
        arabic: 'الم',
        transliteration: 'Alif Lam Meem',
        translation: 'Alif, Lam, Meem.',
      },
      {
        number: 2,
        arabic: 'ذَٰلِكَ الْكِتَابُ لَا رَيْبَ ۛ فِيهِ ۛ هُدًى لِّلْمُتَّقِينَ',
        transliteration: 'Dhalikal kitabu la rayba feeh, hudan lil muttaqeen',
        translation: 'This is the Book about which there is no doubt, a guidance for those mindful of Allah.',
      },
    ],
  },
  {
    id: 3,
    name: 'Ali Imran',
    meaning: 'Family of Imran',
    ayahsCount: 200,
    revelation: 'Madinah',
    ayahs: [
      {
        number: 1,
        arabic: 'الم',
        transliteration: 'Alif Lam Meem',
        translation: 'Alif, Lam, Meem.',
      },
    ],
  },
  {
    id: 4,
    name: 'An-Nisa',
    meaning: 'The Women',
    ayahsCount: 176,
    revelation: 'Madinah',
    ayahs: [
      {
        number: 1,
        arabic: 'يَا أَيُّهَا النَّاسُ اتَّقُوا رَبَّكُمُ',
        transliteration: 'Ya ayyuhan nasuttaqu rabbakum',
        translation: 'O mankind, be mindful of your Lord.',
      },
    ],
  },
  {
    id: 5,
    name: 'Al-Maidah',
    meaning: 'The Table Spread',
    ayahsCount: 120,
    revelation: 'Madinah',
    ayahs: [
      {
        number: 1,
        arabic: 'يَا أَيُّهَا الَّذِينَ آمَنُوا أَوْفُوا بِالْعُقُودِ',
        transliteration: 'Ya ayyuhalladheena amanu awfoo bil uqood',
        translation: 'O you who believe, fulfill your contracts.',
      },
    ],
  },
  {
    id: 112,
    name: 'Al-Ikhlas',
    meaning: 'Sincerity',
    ayahsCount: 4,
    revelation: 'Makkah',
    ayahs: [
      {
        number: 1,
        arabic: 'قُلْ هُوَ اللَّهُ أَحَدٌ',
        transliteration: 'Qul huwallahu ahad',
        translation: 'Say, He is Allah, the One.',
      },
      {
        number: 2,
        arabic: 'اللَّهُ الصَّمَدُ',
        transliteration: 'Allahus samad',
        translation: 'Allah, the Eternal Refuge.',
      },
      {
        number: 3,
        arabic: 'لَمْ يَلِدْ وَلَمْ يُولَدْ',
        transliteration: 'Lam yalid wa lam yoolad',
        translation: 'He neither begets nor is born.',
      },
      {
        number: 4,
        arabic: 'وَلَمْ يَكُن لَّهُ كُفُوًا أَحَدٌ',
        transliteration: 'Wa lam yakun lahu kufuwan ahad',
        translation: 'And there is none comparable to Him.',
      },
    ],
  },
]

export const kidNavItems = [
  { id: 'home', label: 'Home', icon: '🏠', tone: '#ffedd5' },
  { id: 'quran', label: 'Quran', icon: '📖', tone: '#dcfce7' },
  { id: 'salah', label: 'Salah', icon: '🕌', tone: '#ede9fe' },
  { id: 'duas', label: 'Duas', icon: '🤲', tone: '#ffedd5' },
  { id: 'stories', label: 'Islamic Stories', icon: '⭐', tone: '#fef3c7' },
  { id: 'games', label: 'Fun & Games', icon: '🎮', tone: '#dbeafe' },
  { id: 'progress', label: 'My Progress', icon: '🏅', tone: '#fce7f3' },
  { id: 'settings', label: 'Settings', icon: '⚙️', tone: '#e2e8f0' },
] as const
