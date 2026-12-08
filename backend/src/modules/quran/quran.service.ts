import mongoose from 'mongoose'
import { env, resolveQuranProvider } from '../../config/env.js'
import { AppError } from '../../shared/errors.js'
import { reciterAudioUrl } from './quran.audio.js'
import { memoryCache } from './quran.memoryCache.js'
import { ChapterListCacheModel, SurahCacheModel } from './quran.model.js'
import { DEFAULT_RECITER_ID, getReciter, QURAN_RECITERS, resolveReciterId } from './quran.reciters.js'
import type { AudioTrackDto, SurahDetail, SurahSummary } from './quran.types.js'
import { getSurahFromAlQuran, listChaptersFromAlQuran } from './providers/alquranCloud.provider.js'
import {
  getSurahFromQuranFoundation,
  listChaptersFromQuranFoundation,
} from './providers/quranFoundation.provider.js'

const CHAPTER_CACHE_KEY = 'chapters:v1'
const EXPECTED_CHAPTER_COUNT = 114

function isFresh(fetchedAt: Date) {
  const ageMs = Date.now() - fetchedAt.getTime()
  return ageMs < env.QURAN_CACHE_TTL_SECONDS * 1000
}

function mongoReady() {
  return mongoose.connection.readyState === 1
}

function isCompleteChapterList(chapters: SurahSummary[]) {
  return chapters.length >= EXPECTED_CHAPTER_COUNT
}

function hasUsableTranslations(surah: SurahDetail) {
  const withText = surah.ayahs.filter((ayah) => ayah.translation.trim().length > 0).length
  return withText >= Math.ceil(surah.ayahs.length * 0.5)
}

function surahCacheKey(surahId: number, reciterId: string) {
  return `${surahId}:${reciterId}`
}

async function fetchChapters(provider: 'quran_foundation' | 'alquran_cloud') {
  if (provider === 'quran_foundation') {
    try {
      const chapters = await listChaptersFromQuranFoundation()
      if (isCompleteChapterList(chapters)) {
        return { chapters, provider: 'quran_foundation' as const }
      }
      console.warn(
        `[quran] Quran Foundation returned ${chapters.length} chapters (prelive is limited to 1–2). Using AlQuran Cloud for full list.`,
      )
      return { chapters: await listChaptersFromAlQuran(), provider: 'alquran_cloud' as const }
    } catch (error) {
      console.warn('[quran] Quran Foundation chapters failed, falling back to AlQuran Cloud', error)
      return { chapters: await listChaptersFromAlQuran(), provider: 'alquran_cloud' as const }
    }
  }
  return { chapters: await listChaptersFromAlQuran(), provider: 'alquran_cloud' as const }
}

async function fetchSurah(
  surahId: number,
  provider: 'quran_foundation' | 'alquran_cloud',
  reciterId: string,
) {
  // Audio voices come from AlQuran Cloud editions; always use that path for chosen reciter.
  if (reciterId !== DEFAULT_RECITER_ID || provider === 'alquran_cloud') {
    return {
      surah: await getSurahFromAlQuran(surahId, reciterId),
      provider: 'alquran_cloud' as const,
    }
  }

  if (provider === 'quran_foundation') {
    if (env.QF_ENV === 'prelive' && surahId > 2) {
      return {
        surah: await getSurahFromAlQuran(surahId, reciterId),
        provider: 'alquran_cloud' as const,
      }
    }

    try {
      const surah = await getSurahFromQuranFoundation(surahId)
      if (hasUsableTranslations(surah)) {
        return { surah, provider: 'quran_foundation' as const }
      }
      console.warn(
        `[quran] Quran Foundation surah ${surahId} missing translations. Using AlQuran Cloud.`,
      )
      return {
        surah: await getSurahFromAlQuran(surahId, reciterId),
        provider: 'alquran_cloud' as const,
      }
    } catch (error) {
      console.warn(
        `[quran] Quran Foundation surah ${surahId} failed, falling back to AlQuran Cloud`,
        error,
      )
      return {
        surah: await getSurahFromAlQuran(surahId, reciterId),
        provider: 'alquran_cloud' as const,
      }
    }
  }

  return {
    surah: await getSurahFromAlQuran(surahId, reciterId),
    provider: 'alquran_cloud' as const,
  }
}

function normalizeSurahAudio(surah: SurahDetail, reciterId: string): SurahDetail {
  return {
    ...surah,
    ayahs: surah.ayahs.map((ayah) => ({
      ...ayah,
      audioUrl: ayah.audioUrl || reciterAudioUrl(surah.id, ayah.numberInSurah, reciterId),
    })),
  }
}

export function listReciters() {
  return {
    defaultReciterId: DEFAULT_RECITER_ID,
    reciters: QURAN_RECITERS,
  }
}

export async function getChapters(): Promise<{
  chapters: SurahSummary[]
  provider: string
  cached: boolean
}> {
  const preferred = resolveQuranProvider()

  if (mongoReady()) {
    const cached = await ChapterListCacheModel.findOne({ key: CHAPTER_CACHE_KEY }).lean()
    const chapters = (cached?.chapters ?? []) as SurahSummary[]
    if (cached && isFresh(cached.fetchedAt) && isCompleteChapterList(chapters)) {
      return {
        chapters,
        provider: cached.provider,
        cached: true,
      }
    }
  } else {
    const cached = memoryCache.getChapters(CHAPTER_CACHE_KEY)
    if (cached && isFresh(cached.fetchedAt) && isCompleteChapterList(cached.chapters)) {
      return { chapters: cached.chapters, provider: cached.provider, cached: true }
    }
  }

  const result = await fetchChapters(preferred)
  const fetchedAt = new Date()

  if (mongoReady()) {
    await ChapterListCacheModel.findOneAndUpdate(
      { key: CHAPTER_CACHE_KEY },
      {
        key: CHAPTER_CACHE_KEY,
        chapters: result.chapters,
        provider: result.provider,
        fetchedAt,
      },
      { upsert: true, new: true },
    )
  } else {
    memoryCache.setChapters(CHAPTER_CACHE_KEY, {
      chapters: result.chapters,
      provider: result.provider,
      fetchedAt,
    })
  }

  return { chapters: result.chapters, provider: result.provider, cached: false }
}

export async function getSurah(
  surahId: number,
  reciterInput?: string,
): Promise<{
  surah: SurahDetail
  provider: string
  cached: boolean
  reciterId: string
}> {
  if (!Number.isInteger(surahId) || surahId < 1 || surahId > 114) {
    throw new AppError(400, 'Surah id must be an integer between 1 and 114')
  }

  const preferred = resolveQuranProvider()
  const reciterId = resolveReciterId(reciterInput)
  const cacheKey = surahCacheKey(surahId, reciterId)

  if (mongoReady()) {
    const cached = await SurahCacheModel.findOne({ cacheKey }).lean()
    if (cached && isFresh(cached.fetchedAt) && cached.ayahs?.length) {
      const surah = {
        id: cached.surahId,
        name: cached.name,
        nameArabic: cached.nameArabic,
        meaning: cached.meaning,
        ayahsCount: cached.ayahsCount,
        revelation: cached.revelation as 'Makkah' | 'Madinah',
        ayahs: cached.ayahs as SurahDetail['ayahs'],
      }
      if (hasUsableTranslations(surah)) {
        return {
          surah,
          provider: cached.provider,
          cached: true,
          reciterId,
        }
      }
    }
  } else {
    const cached = memoryCache.getSurah(cacheKey)
    if (cached && isFresh(cached.fetchedAt) && hasUsableTranslations(cached.surah)) {
      return {
        surah: cached.surah,
        provider: cached.provider,
        cached: true,
        reciterId,
      }
    }
  }

  const result = await fetchSurah(surahId, preferred, reciterId)
  const surah = normalizeSurahAudio(result.surah, reciterId)
  const fetchedAt = new Date()

  if (mongoReady()) {
    await SurahCacheModel.findOneAndUpdate(
      { cacheKey },
      {
        cacheKey,
        surahId: surah.id,
        reciterId,
        name: surah.name,
        nameArabic: surah.nameArabic,
        meaning: surah.meaning,
        ayahsCount: surah.ayahsCount,
        revelation: surah.revelation,
        ayahs: surah.ayahs,
        provider: result.provider,
        fetchedAt,
      },
      { upsert: true, new: true },
    )
  } else {
    memoryCache.setSurah(cacheKey, {
      surah,
      provider: result.provider,
      fetchedAt,
    })
  }

  return { surah, provider: result.provider, cached: false, reciterId }
}

export async function getAyahAudio(
  surahId: number,
  ayahNumber: number,
  reciterInput?: string,
): Promise<AudioTrackDto> {
  const reciterId = resolveReciterId(reciterInput)
  const reciter = getReciter(reciterId)
  const { surah } = await getSurah(surahId, reciterId)
  const ayah = surah.ayahs.find((item) => item.numberInSurah === ayahNumber)
  if (!ayah) {
    throw new AppError(404, `Ayah ${ayahNumber} not found in surah ${surahId}`)
  }

  return {
    surahId,
    ayahNumber,
    audioUrl: ayah.audioUrl || reciterAudioUrl(surahId, ayahNumber, reciterId),
    reciter: reciter.name,
  }
}

export function getProviderInfo() {
  const provider = resolveQuranProvider()
  return {
    activeProvider: provider,
    quranFoundationConfigured: Boolean(env.QF_CLIENT_ID && env.QF_CLIENT_SECRET),
    qfEnv: env.QF_ENV,
    cacheTtlSeconds: env.QURAN_CACHE_TTL_SECONDS,
    defaultReciterId: DEFAULT_RECITER_ID,
    reciterCount: QURAN_RECITERS.length,
  }
}
