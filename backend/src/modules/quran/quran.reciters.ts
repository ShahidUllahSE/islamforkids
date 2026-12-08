export type Reciter = {
  id: string
  name: string
  shortName: string
  style: string
}

/** Curated, kid-friendly voices available via AlQuran Cloud verse-by-verse audio. */
export const QURAN_RECITERS: Reciter[] = [
  {
    id: 'ar.alafasy',
    name: 'Mishary Rashid Alafasy',
    shortName: 'Alafasy',
    style: 'Clear & popular',
  },
  {
    id: 'ar.husary',
    name: 'Mahmoud Khalil Al-Husary',
    shortName: 'Husary',
    style: 'Slow & clear for learning',
  },
  {
    id: 'ar.hudhaify',
    name: 'Ali Al-Hudhaify',
    shortName: 'Hudhaify',
    style: 'Calm & steady',
  },
  {
    id: 'ar.mahermuaiqly',
    name: 'Maher Al Muaiqly',
    shortName: 'Maher',
    style: 'Smooth & modern',
  },
  {
    id: 'ar.abdurrahmaansudais',
    name: 'Abdurrahmaan As-Sudais',
    shortName: 'Sudais',
    style: 'Beautiful Makkah style',
  },
  {
    id: 'ar.saoodshuraym',
    name: 'Saood Ash-Shuraym',
    shortName: 'Shuraym',
    style: 'Warm & expressive',
  },
  {
    id: 'ar.shaatree',
    name: 'Abu Bakr Ash-Shaatree',
    shortName: 'Shaatree',
    style: 'Gentle tone',
  },
  {
    id: 'ar.abdullahbasfar',
    name: 'Abdullah Basfar',
    shortName: 'Basfar',
    style: 'Clear pronunciation',
  },
]

export const DEFAULT_RECITER_ID = 'ar.alafasy'

export function resolveReciterId(input?: string) {
  if (!input) return DEFAULT_RECITER_ID
  const match = QURAN_RECITERS.find((reciter) => reciter.id === input)
  return match?.id ?? DEFAULT_RECITER_ID
}

export function getReciter(reciterId?: string) {
  const id = resolveReciterId(reciterId)
  return QURAN_RECITERS.find((reciter) => reciter.id === id) ?? QURAN_RECITERS[0]
}
