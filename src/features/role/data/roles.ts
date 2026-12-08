import kidArt from '@/assets/images/home-hero.png'
import parentArt from '@/assets/images/cat-duas.png'
import type { UserRole } from '@/types/role'
import { roleHomePath } from '@/utils/role'

export type RoleOption = {
  id: UserRole
  title: string
  subtitle: string
  description: string
  cta: string
  image: string
  path: string
}

export const roleOptions: RoleOption[] = [
  {
    id: 'kid',
    title: 'I am a Kid',
    subtitle: 'Learn & Play',
    description: 'Explore Quran, Salah, Duas, stories and fun games made just for you.',
    cta: 'Start Learning',
    image: kidArt,
    path: roleHomePath('kid'),
  },
  {
    id: 'parent',
    title: 'I am a Parent',
    subtitle: 'Guide & Support',
    description: 'Track progress, manage learning, and support your child’s Islamic journey.',
    cta: 'Open Parent Home',
    image: parentArt,
    path: roleHomePath('parent'),
  },
]
