export type SurahSummary = {
  id: number
  name: string
  nameArabic: string
  meaning: string
  ayahsCount: number
  revelation: 'Makkah' | 'Madinah'
}

export type AyahDto = {
  number: number
  numberInSurah: number
  arabic: string
  transliteration: string
  translation: string
  translationUrdu?: string
  audioUrl: string
}

export type SurahDetail = SurahSummary & {
  ayahs: AyahDto[]
}

export type AudioTrackDto = {
  surahId: number
  ayahNumber: number
  audioUrl: string
  reciter: string
}
