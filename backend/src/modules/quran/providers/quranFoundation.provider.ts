import { AppError } from '../../../shared/errors.js'
import { reciterAudioUrl } from '../quran.audio.js'
import type { SurahDetail, SurahSummary } from '../quran.types.js'
import { quranFoundationFetch } from './quranFoundation.client.js'

type QfChapter = {
  id: number
  name_simple: string
  name_arabic: string
  verses_count: number
  revelation_place: string
  translated_name?: { name: string }
}

type QfVerse = {
  id: number
  verse_number: number
  verse_key: string
  text_uthmani?: string
  translations?: Array<{ text: string }>
  words?: Array<{ transliteration?: { text?: string }; text_uthmani?: string }>
  audio?: { url?: string }
}

function stripHtml(value: string) {
  return value.replace(/<[^>]*>/g, '').trim()
}

export async function listChaptersFromQuranFoundation(): Promise<SurahSummary[]> {
  const payload = await quranFoundationFetch<{ chapters: QfChapter[] }>(
    '/content/api/v4/chapters?language=en',
  )

  return payload.chapters.map((chapter) => ({
    id: chapter.id,
    name: chapter.name_simple,
    nameArabic: chapter.name_arabic,
    meaning: chapter.translated_name?.name ?? chapter.name_simple,
    ayahsCount: chapter.verses_count,
    revelation: chapter.revelation_place?.toLowerCase().includes('madinah')
      ? 'Madinah'
      : 'Makkah',
  }))
}

export async function getSurahFromQuranFoundation(surahId: number): Promise<SurahDetail> {
  if (surahId < 1 || surahId > 114) {
    throw new AppError(400, 'Surah id must be between 1 and 114')
  }

  const [chapters, versesPayload] = await Promise.all([
    listChaptersFromQuranFoundation(),
    quranFoundationFetch<{ verses: QfVerse[] }>(
      `/content/api/v4/verses/by_chapter/${surahId}?language=en&words=true&translations=131&fields=text_uthmani&per_page=300`,
    ),
  ])

  const chapter = chapters.find((item) => item.id === surahId)
  if (!chapter) {
    throw new AppError(404, `Surah ${surahId} not found`)
  }

  const verses = versesPayload.verses ?? []
  if (!verses.length) {
    throw new AppError(502, 'Quran Foundation returned no verses for this chapter')
  }

  return {
    ...chapter,
    ayahs: verses.map((verse) => {
      const transliteration =
        verse.words
          ?.map((word) => word.transliteration?.text)
          .filter(Boolean)
          .join(' ') ?? ''

      return {
        number: verse.verse_number,
        numberInSurah: verse.verse_number,
        arabic: verse.text_uthmani ?? verse.words?.map((w) => w.text_uthmani).join(' ') ?? '',
        transliteration,
        translation: stripHtml(verse.translations?.[0]?.text ?? ''),
        audioUrl: verse.audio?.url
          ? verse.audio.url.startsWith('http')
            ? verse.audio.url
            : `https://verses.quran.com/${verse.audio.url}`
          : reciterAudioUrl(surahId, verse.verse_number, 'ar.alafasy'),
      }
    }),
  }
}
