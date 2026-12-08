export const theme = {
  colors: {
    navy: '#1A2B6D',
    navyDeep: '#0F1B4D',
    blue: '#2B6FE0',
    sky: '#5BA3F5',
    green: '#3DBE5A',
    purple: '#8B5CF6',
    orange: '#F59E0B',
    coral: '#FF5A7A',
    pink: '#F472B6',
    yellow: '#FBBF24',
    white: '#FFFFFF',
    softWhite: 'rgba(255, 255, 255, 0.92)',
    textMuted: '#3D4F7C',
    overlay: 'rgba(15, 27, 77, 0.08)',
  },
  fonts: {
    body: '"Nunito", system-ui, sans-serif',
    display: '"Fredoka", "Nunito", system-ui, sans-serif',
  },
  radii: {
    pill: '999px',
    lg: '24px',
    md: '16px',
    sm: '10px',
  },
  shadows: {
    soft: '0 10px 30px rgba(26, 43, 109, 0.18)',
    cta: '0 12px 28px rgba(43, 111, 224, 0.35)',
  },
  zIndex: {
    content: 10,
    controls: 20,
  },
} as const

export type AppTheme = typeof theme

declare module 'styled-components' {
  export interface DefaultTheme extends AppTheme {}
}
