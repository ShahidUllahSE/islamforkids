/** Absolute ayah number for everyayah / islamic.network CDN (Al-Fatiha = 1–7). */
const SURAH_START: Record<number, number> = {
  1: 1,
  2: 8,
  3: 294,
  4: 494,
}

export function getAyahAudioSrc(surahId: number, ayahNumber: number): string | undefined {
  const start = SURAH_START[surahId]
  if (!start) return undefined
  const absolute = start + ayahNumber - 1
  return `https://cdn.islamic.network/quran/audio/128/ar.alafasy/${absolute}.mp3`
}
