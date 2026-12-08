import { Router } from 'express'
import { asyncHandler } from '../../shared/asyncHandler.js'
import {
  ayahAudioController,
  chaptersController,
  providerInfoController,
  recitersController,
  surahController,
} from './quran.controller.js'

export const quranRouter = Router()

quranRouter.get('/provider', asyncHandler(providerInfoController))
quranRouter.get('/reciters', asyncHandler(recitersController))
quranRouter.get('/chapters', asyncHandler(chaptersController))
quranRouter.get('/surahs/:surahId', asyncHandler(surahController))
quranRouter.get('/surahs/:surahId/ayahs/:ayahNumber/audio', asyncHandler(ayahAudioController))