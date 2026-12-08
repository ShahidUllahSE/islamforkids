import { AppError } from '../../../shared/errors.js'
import type { SurahDetail, SurahSummary } from '../quran.types.js'

const BASE = 'https://api.alquran.cloud/v1'

type AlQuranSurahListItem = {
  number: number
  name: string
  englishName: string
  englishNameTranslation: string
  numberOfAyahs: number
  revelationType: string
}

type AlQuranEditionSurah = {
  number: number
  name: string
  englishName: string
  englishNameTranslation: string
  numberOfAyahs: number
  revelationType: string
  ayahs: Array<{
    number: number
    numberInSurah: number
    text: string
    audio?: string
  }>
}

function absoluteAyahAudio(globalAyahNumber: number) {
  return `https://cdn.islamic.network/quran/audio/128/ar.alafasy/${globalAyahNumber}.mp3`
}

async function fetchJson<T>(url: string): Promise<T> {
  const response = await fetch(url)
  if (!response.ok) {
    throw new AppError(502, `AlQuran Cloud request failed (${response.status})`)
  }
  return (await response.json()) as T
}

export async function listChaptersFromAlQuran(): Promise<SurahSummary[]> {
  const payload = await fetchJson<{ data: AlQuranSurahListItem[] }>(`${BASE}/surah`)
  return payload.data.map((item) => ({
    id: item.number,
    name: item.englishName,
    nameArabic: item.name,
    meaning: item.englishNameTranslation,
    ayahsCount: item.numberOfAyahs,
    revelation: item.revelationType.toLowerCase().startsWith('mecc') ? 'Makkah' : 'Madinah',
  }))
}

export async function getSurahFromAlQuran(
  surahId: number,
  reciterId = 'ar.alafasy',
): Promise<SurahDetail> {
  if (surahId < 1 || surahId > 114) {
    throw new AppError(400, 'Surah id must be between 1 and 114')
  }

  const editions = `quran-uthmani,en.sahih,en.transliteration,ur.jalandhry,${reciterId}`
  const payload = await fetchJson<{ data: AlQuranEditionSurah[] }>(
    `${BASE}/surah/${surahId}/editions/${editions}`,
  )

  const [arabic, english, transliteration, urdu, audio] = payload.data
  if (!arabic?.ayahs?.length) {
    throw new AppError(502, 'AlQuran Cloud returned empty surah data')
  }

  return {
    id: arabic.number,
    name: arabic.englishName,
    nameArabic: arabic.name,
    meaning: arabic.englishNameTranslation,
    ayahsCount: arabic.numberOfAyahs,
    revelation: arabic.revelationType.toLowerCase().startsWith('mecc') ? 'Makkah' : 'Madinah',
    ayahs: arabic.ayahs.map((ayah, index) => ({
      number: ayah.number,
      numberInSurah: ayah.numberInSurah,
      arabic: ayah.text,
      transliteration: transliteration?.ayahs?.[index]?.text ?? '',
      translation: english?.ayahs?.[index]?.text ?? '',
      translationUrdu: urdu?.ayahs?.[index]?.text ?? '',
      audioUrl: audio?.ayahs?.[index]?.audio || absoluteAyahAudio(ayah.number),
    })),
  }
}
