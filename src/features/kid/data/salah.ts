export type SalahLesson = {
  id: number
  title: string
  titleUrdu: string
  icon: string
  rakat?: string
}

export type SalahStep = {
  id: number
  title: string
  titleUrdu: string
  poseLabel: string
  poseLabelUrdu: string
  english: string
  urdu: string
  tip: string
}

export const salahTabs = [
  { id: 'lessons', label: 'Lessons', icon: '📚' },
  { id: 'daily', label: 'Daily Salah', icon: '🕌' },
  { id: 'practice', label: 'Practice', icon: '🎯' },
  { id: 'bookmarks', label: 'Bookmarks', icon: '🔖' },
  { id: 'progress', label: 'My Progress', icon: '⭐' },
] as const

export const lessonModes = [
  { id: 'steps', label: 'Step by Step', icon: '🧩' },
  { id: 'video', label: 'Watch Video', icon: '▶️' },
  { id: 'read', label: 'Read & Learn', icon: '📖' },
  { id: 'practice', label: 'Practice', icon: '✋' },
] as const

export const salahLessons: SalahLesson[] = [
  { id: 1, title: 'Introduction to Salah', titleUrdu: 'نماز کا تعارف', icon: '💚' },
  { id: 2, title: 'Wudu', titleUrdu: 'وضو', icon: '💧' },
  { id: 3, title: 'Preparation for Salah', titleUrdu: 'نماز کی تیاری', icon: '👕' },
  { id: 4, title: 'Fajr Salah', titleUrdu: 'فجر کی نماز', icon: '🌅', rakat: '2 Rakat' },
  { id: 5, title: 'Dhuhr Salah', titleUrdu: 'ظہر کی نماز', icon: '☀️', rakat: '4 Rakat' },
  { id: 6, title: 'Asr Salah', titleUrdu: 'عصر کی نماز', icon: '🌇', rakat: '4 Rakat' },
  { id: 7, title: 'Maghrib Salah', titleUrdu: 'مغرب کی نماز', icon: '🌆', rakat: '3 Rakat' },
  { id: 8, title: 'Isha Salah', titleUrdu: 'عشاء کی نماز', icon: '🌙', rakat: '4 Rakat' },
  { id: 9, title: 'Salah at Home', titleUrdu: 'گھر میں نماز', icon: '🏠' },
  { id: 10, title: 'Salah in Jamaat', titleUrdu: 'جماعت کی نماز', icon: '👥' },
  { id: 11, title: 'Rules and Manners', titleUrdu: 'آداب و احکام', icon: '📋' },
  { id: 12, title: 'Common Mistakes', titleUrdu: 'عام غلطیاں', icon: '⚠️' },
]

export const fajrSteps: SalahStep[] = [
  {
    id: 1,
    title: 'Niyyah (Intention)',
    titleUrdu: 'نیت',
    poseLabel: 'Stand facing the Qibla',
    poseLabelUrdu: 'قبلہ رخ کھڑے ہوں',
    english:
      'Make the intention in your heart to pray Fajr — 2 rakat fard for the sake of Allah.',
    urdu: 'دل میں نیت کریں کہ میں اللہ کے لیے فجر کی دو رکعت فرض نماز ادا کر رہا/رہی ہوں۔',
    tip: 'Niyyah is made in your heart. You do not need to say it out loud.',
  },
  {
    id: 2,
    title: 'Takbir',
    titleUrdu: 'تکبیر',
    poseLabel: 'Raise both hands to ears',
    poseLabelUrdu: 'دونوں ہاتھ کانوں تک اٹھائیں',
    english: 'Raise your hands to your ears and say “Allahu Akbar”.',
    urdu: 'ہاتھ کانوں تک اٹھا کر اللہ اکبر کہیں۔',
    tip: 'Keep your eyes looking at the place of sujood.',
  },
  {
    id: 3,
    title: 'Qiyam',
    titleUrdu: 'قیام',
    poseLabel: 'Stand calmly with hands folded',
    poseLabelUrdu: 'اطمینان سے کھڑے رہیں',
    english: 'Place your right hand over your left hand on your chest and stand still.',
    urdu: 'دایاں ہاتھ بائیں ہاتھ پر رکھ کر سینے پر باندھیں اور اطمینان سے کھڑے رہیں۔',
    tip: 'Stand facing the Qibla without looking around.',
  },
  {
    id: 4,
    title: 'Recitation',
    titleUrdu: 'قرأت',
    poseLabel: 'Recite Surah Al-Fatiha',
    poseLabelUrdu: 'سورۃ الفاتحہ پڑھیں',
    english: 'Recite Surah Al-Fatiha, then a short surah you know.',
    urdu: 'سورۃ الفاتحہ پڑھیں، پھر کوئی چھوٹی سورت جو آپ جانتے ہوں۔',
    tip: 'Recite slowly and clearly so you understand the words.',
  },
  {
    id: 5,
    title: 'Ruku',
    titleUrdu: 'رکوع',
    poseLabel: 'Bow with a straight back',
    poseLabelUrdu: 'سیدھی کمر کے ساتھ جھکیں',
    english: 'Say Allahu Akbar, bow, and say “Subhana Rabbiyal Azeem” three times.',
    urdu: 'اللہ اکبر کہہ کر رکوع کریں اور تین بار سبحان ربی العظیم پڑھیں۔',
    tip: 'Keep your back straight and hands on your knees.',
  },
  {
    id: 6,
    title: 'Sujood',
    titleUrdu: 'سجدہ',
    poseLabel: 'Place forehead on the ground',
    poseLabelUrdu: 'پیشانی زمین پر رکھیں',
    english: 'Go to sujood and say “Subhana Rabbiyal A’la” three times.',
    urdu: 'سجدہ کریں اور تین بار سبحان ربی الاعلیٰ پڑھیں۔',
    tip: 'Seven body parts should touch the ground.',
  },
  {
    id: 7,
    title: 'Jalsah',
    titleUrdu: 'جلسہ',
    poseLabel: 'Sit calmly between sujoods',
    poseLabelUrdu: 'دو سجدوں کے درمیان بیٹھیں',
    english: 'Sit briefly between the two sujoods and stay calm.',
    urdu: 'دو سجدوں کے درمیان تھوڑی دیر اطمینان سے بیٹھیں۔',
    tip: 'This short sit is also part of salah — do not rush.',
  },
  {
    id: 8,
    title: 'Second Sujood',
    titleUrdu: 'دوسرا سجدہ',
    poseLabel: 'Complete the second sujood',
    poseLabelUrdu: 'دوسرا سجدہ مکمل کریں',
    english: 'Return to sujood once more and say “Subhana Rabbiyal A’la” three times.',
    urdu: 'دوبارہ سجدہ کریں اور تین بار سبحان ربی الاعلیٰ پڑھیں۔',
    tip: 'After this, stand for the next rakat or finish with salam.',
  },
]
