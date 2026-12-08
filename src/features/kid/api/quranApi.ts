import { api } from '@/lib/api'

export type ApiSurahSummary = {
  id: number
  name: string
  nameArabic: string
  meaning: string
  ayahsCount: number
  revelation: 'Makkah' | 'Madinah'
}

export type ApiAyah = {
  number: number
  numberInSurah: number
  arabic: string
  transliteration: string
  translation: string
  translationUrdu?: string
  audioUrl: string
}

export type ApiSurahDetail = ApiSurahSummary & {
  ayahs: ApiAyah[]
}

export type ApiAudioTrack = {
  surahId: number
  ayahNumber: number
  audioUrl: string
  reciter: string
}

export type ApiReciter = {
  id: string
  name: string
  shortName: string
  style: string
}

export type ApiRecitersResponse = {
  defaultReciterId: string
  reciters: ApiReciter[]
}

export function fetchQuranChapters() {
  return api.get<ApiSurahSummary[]>('/api/quran/chapters')
}

export function fetchQuranReciters() {
  return api.get<ApiRecitersResponse>('/api/quran/reciters')
}

export function fetchQuranSurah(surahId: number, reciterId?: string) {
  const query = reciterId ? `?reciter=${encodeURIComponent(reciterId)}` : ''
  return api.get<ApiSurahDetail>(`/api/quran/surahs/${surahId}${query}`)
}

export function fetchQuranAyahAudio(surahId: number, ayahNumber: number, reciterId?: string) {
  const query = reciterId ? `?reciter=${encodeURIComponent(reciterId)}` : ''
  return api.get<ApiAudioTrack>(
    `/api/quran/surahs/${surahId}/ayahs/${ayahNumber}/audio${query}`,
  )
}
