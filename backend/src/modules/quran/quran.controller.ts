import type { Request, Response } from 'express'
import { ok } from '../../shared/apiResponse.js'
import {
  getAyahAudio,
  getChapters,
  getProviderInfo,
  getSurah,
  listReciters,
} from './quran.service.js'

export async function chaptersController(_req: Request, res: Response) {
  const result = await getChapters()
  return ok(res, result.chapters, {
    provider: result.provider,
    cached: result.cached,
  })
}

export async function surahController(req: Request, res: Response) {
  const surahId = Number(req.params.surahId)
  const reciter = typeof req.query.reciter === 'string' ? req.query.reciter : undefined
  const result = await getSurah(surahId, reciter)
  return ok(res, result.surah, {
    provider: result.provider,
    cached: result.cached,
    reciterId: result.reciterId,
  })
}

export async function ayahAudioController(req: Request, res: Response) {
  const surahId = Number(req.params.surahId)
  const ayahNumber = Number(req.params.ayahNumber)
  const reciter = typeof req.query.reciter === 'string' ? req.query.reciter : undefined
  const track = await getAyahAudio(surahId, ayahNumber, reciter)
  return ok(res, track)
}

export async function recitersController(_req: Request, res: Response) {
  return ok(res, listReciters())
}

export async function providerInfoController(_req: Request, res: Response) {
  return ok(res, getProviderInfo())
}
