import type { SurahDetail, SurahSummary } from './quran.types.js'

type ChapterCache = {
  chapters: SurahSummary[]
  provider: string
  fetchedAt: Date
}

type SurahCache = {
  surah: SurahDetail
  provider: string
  fetchedAt: Date
}

const chapterCache = new Map<string, ChapterCache>()
const surahCache = new Map<string, SurahCache>()

export const memoryCache = {
  getChapters(key: string) {
    return chapterCache.get(key) ?? null
  },
  setChapters(key: string, value: ChapterCache) {
    chapterCache.set(key, value)
  },
  clearChapters(key?: string) {
    if (key) chapterCache.delete(key)
    else chapterCache.clear()
  },
  getSurah(cacheKey: string) {
    return surahCache.get(cacheKey) ?? null
  },
  setSurah(cacheKey: string, value: SurahCache) {
    surahCache.set(cacheKey, value)
  },
  clearSurahs() {
    surahCache.clear()
  },
}
