export type SkillProgress = {
  id: string
  navId: string
  label: string
  icon: string
  percent: number
  detail: string
  tone: string
  track: string
}

export type Badge = {
  id: string
  title: string
  description: string
  icon: string
  earned: boolean
}

export type ActivityItem = {
  id: string
  title: string
  meta: string
  icon: string
  stars: number
}

export type WeekDay = {
  day: string
  minutes: number
}

export const progressStats = [
  { id: 'stars', label: 'Stars earned', value: '28', icon: '⭐', accent: '#f59e0b' },
  { id: 'streak', label: 'Day streak', value: '5', icon: '🔥', accent: '#f97316' },
  { id: 'ayahs', label: 'Ayahs listened', value: '14', icon: '📖', accent: '#22c55e' },
  { id: 'duas', label: 'Duas learned', value: '6', icon: '🤲', accent: '#fb923c' },
]

export const skillProgress: SkillProgress[] = [
  {
    id: 'quran',
    navId: 'quran',
    label: 'Quran Reading',
    icon: '📖',
    percent: 42,
    detail: 'Al-Fatiha in progress',
    tone: '#22c55e',
    track: '#dcfce7',
  },
  {
    id: 'salah',
    navId: 'salah',
    label: 'Salah Education',
    icon: '🕌',
    percent: 28,
    detail: 'Fajr · Step 1 of 8',
    tone: '#8b5cf6',
    track: '#ede9fe',
  },
  {
    id: 'duas',
    navId: 'duas',
    label: 'Daily Duas',
    icon: '🤲',
    percent: 55,
    detail: '6 of 10 core duas',
    tone: '#f59e0b',
    track: '#ffedd5',
  },
  {
    id: 'stories',
    navId: 'stories',
    label: 'Islamic Stories',
    icon: '📚',
    percent: 35,
    detail: '3 stories completed',
    tone: '#d97706',
    track: '#fef3c7',
  },
]

export const weekActivity: WeekDay[] = [
  { day: 'Mon', minutes: 12 },
  { day: 'Tue', minutes: 18 },
  { day: 'Wed', minutes: 8 },
  { day: 'Thu', minutes: 22 },
  { day: 'Fri', minutes: 15 },
  { day: 'Sat', minutes: 25 },
  { day: 'Sun', minutes: 10 },
]

export const badges: Badge[] = [
  {
    id: 'first-ayah',
    title: 'First Ayah',
    description: 'Listened to your first ayah',
    icon: '🎧',
    earned: true,
  },
  {
    id: 'fajr-starter',
    title: 'Fajr Starter',
    description: 'Began the Fajr step guide',
    icon: '🌅',
    earned: true,
  },
  {
    id: 'dua-friend',
    title: 'Dua Friend',
    description: 'Learned 5 daily duas',
    icon: '🤲',
    earned: true,
  },
  {
    id: 'story-explorer',
    title: 'Story Explorer',
    description: 'Finished 3 Islamic stories',
    icon: '📖',
    earned: true,
  },
  {
    id: 'week-streak',
    title: 'Week Warrior',
    description: 'Keep a 7-day learning streak',
    icon: '🏅',
    earned: false,
  },
  {
    id: 'salah-hero',
    title: 'Salah Hero',
    description: 'Complete all Fajr steps',
    icon: '🕌',
    earned: false,
  },
]

export const recentActivity: ActivityItem[] = [
  {
    id: '1',
    title: 'Listened to Surah Al-Fatiha · Ayah 1',
    meta: 'Today · Quran',
    icon: '📖',
    stars: 2,
  },
  {
    id: '2',
    title: 'Practiced Niyyah in Fajr Salah',
    meta: 'Today · Salah',
    icon: '🕌',
    stars: 3,
  },
  {
    id: '3',
    title: 'Learned Before Eating dua',
    meta: 'Yesterday · Duas',
    icon: '🤲',
    stars: 2,
  },
  {
    id: '4',
    title: 'Finished Prophet Yunus story',
    meta: 'Yesterday · Stories',
    icon: '🐋',
    stars: 4,
  },
]
