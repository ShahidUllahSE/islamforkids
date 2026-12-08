import launchScreen1 from '@/assets/images/launch-screen-1.png'
import launchScreen2 from '@/assets/images/launch-screen-2.png'
import launchScreen3 from '@/assets/images/launch-screen-3.png'
import type { WelcomeSlide } from '@/types/welcome'

export const welcomeSlides: WelcomeSlide[] = [
  {
    id: 'beautiful-start',
    image: launchScreen1,
    alt: 'A Beautiful Start to a Brighter Tomorrow — Islam for Kids launch screen',
    cta: 'Next',
  },
  {
    id: 'fun-interactive',
    image: launchScreen2,
    alt: 'Explore Islam in Fun & Interactive Ways — Islam for Kids launch screen',
    cta: 'Next',
  },
  {
    id: 'stronger-kids',
    image: launchScreen3,
    alt: 'Nurturing Stronger Muslim Kids — Islam for Kids launch screen',
    cta: 'Get Started',
  },
]
