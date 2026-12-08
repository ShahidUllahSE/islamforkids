import type { WelcomePath } from '@/types/welcome'

export const WELCOME_PATHS: WelcomePath[] = ['/', '/2', '/3']

export function pathToSlide(pathname: string): number {
  const normalized = pathname.replace(/\/+$/, '') || '/'
  if (normalized === '/2') return 1
  if (normalized === '/3') return 2
  return 0
}

export function slideToPath(index: number): WelcomePath {
  return WELCOME_PATHS[Math.min(Math.max(index, 0), WELCOME_PATHS.length - 1)]
}
