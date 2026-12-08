import { Schema, model, type InferSchemaType } from 'mongoose'

const ayahSchema = new Schema(
  {
    number: { type: Number, required: true },
    numberInSurah: { type: Number, required: true },
    arabic: { type: String, required: true },
    transliteration: { type: String, default: '' },
    translation: { type: String, default: '' },
    translationUrdu: { type: String, default: '' },
    audioUrl: { type: String, default: '' },
  },
  { _id: false },
)

const surahCacheSchema = new Schema(
  {
    cacheKey: { type: String, required: true, unique: true, index: true },
    surahId: { type: Number, required: true, index: true },
    reciterId: { type: String, required: true, default: 'ar.alafasy' },
    name: { type: String, required: true },
    nameArabic: { type: String, required: true },
    meaning: { type: String, required: true },
    ayahsCount: { type: Number, required: true },
    revelation: { type: String, enum: ['Makkah', 'Madinah'], required: true },
    ayahs: { type: [ayahSchema], default: [] },
    provider: { type: String, required: true },
    fetchedAt: { type: Date, required: true, default: Date.now },
  },
  { timestamps: true },
)

const chapterListCacheSchema = new Schema(
  {
    key: { type: String, required: true, unique: true },
    chapters: { type: Array, required: true },
    provider: { type: String, required: true },
    fetchedAt: { type: Date, required: true, default: Date.now },
  },
  { timestamps: true },
)

export type SurahCacheDocument = InferSchemaType<typeof surahCacheSchema>
export type ChapterListCacheDocument = InferSchemaType<typeof chapterListCacheSchema>

export const SurahCacheModel = model('SurahCache', surahCacheSchema)
export const ChapterListCacheModel = model('ChapterListCache', chapterListCacheSchema)
