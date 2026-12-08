import cors from 'cors'
import express from 'express'
import helmet from 'helmet'
import morgan from 'morgan'
import { env } from './config/env.js'
import { healthRouter } from './modules/health/health.routes.js'
import { quranRouter } from './modules/quran/quran.routes.js'
import { fail } from './shared/apiResponse.js'
import { isAppError } from './shared/errors.js'

export function createApp() {
  const app = express()

  app.use(helmet())
  app.use(
    cors({
      origin: env.CORS_ORIGIN.split(',').map((value) => value.trim()),
      credentials: true,
    }),
  )
  app.use(express.json({ limit: '1mb' }))
  app.use(morgan(env.NODE_ENV === 'production' ? 'combined' : 'dev'))

  app.get('/', (_req, res) => {
    return okRoot(res)
  })

  app.use('/api/health', healthRouter)
  app.use('/api/quran', quranRouter)

  app.use((_req, res) => fail(res, 404, 'Route not found'))

  app.use((error: unknown, _req: express.Request, res: express.Response, _next: express.NextFunction) => {
    if (isAppError(error)) {
      return fail(res, error.statusCode, error.message, error.details)
    }

    console.error('[error]', error)
    return fail(res, 500, 'Internal server error')
  })

  return app
}

function okRoot(res: express.Response) {
  return res.status(200).json({
    success: true,
    message: 'Islam for Kids API',
    docs: {
      health: '/api/health',
      chapters: '/api/quran/chapters',
      surah: '/api/quran/surahs/:surahId',
      audio: '/api/quran/surahs/:surahId/ayahs/:ayahNumber/audio',
    },
  })
}
