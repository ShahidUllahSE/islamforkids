import catQuran from '@/assets/images/cat-quran.png'
import catSalah from '@/assets/images/cat-salah.png'
import catDuas from '@/assets/images/cat-duas.png'
import catStories from '@/assets/images/cat-stories.png'
import catGames from '@/assets/images/cat-games.png'
import catKnowledge from '@/assets/images/cat-knowledge.png'

export type HomeCategory = {
  id: string
  title: string
  image: string
}

export const homeCategories: HomeCategory[] = [
  { id: 'quran', title: 'Quran Learning', image: catQuran },
  { id: 'salah', title: 'Salah Education', image: catSalah },
  { id: 'duas', title: 'Duas for Daily Life', image: catDuas },
  { id: 'stories', title: 'Islamic Stories', image: catStories },
  { id: 'games', title: 'Fun Games', image: catGames },
  { id: 'knowledge', title: 'Islamic Knowledge', image: catKnowledge },
]

export const navLinks = [
  { id: 'home', label: 'Home', href: '#home' },
  { id: 'features', label: 'Features', href: '#features' },
  { id: 'parents', label: 'For Parents', href: '#features' },
  { id: 'pricing', label: 'Pricing', href: '#features' },
  { id: 'about', label: 'About', href: '#home' },
] as const
