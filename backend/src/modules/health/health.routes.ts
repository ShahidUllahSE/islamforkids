import { Router } from 'express'
import mongoose from 'mongoose'
import { ok } from '../../shared/apiResponse.js'
import { getProviderInfo } from '../quran/quran.service.js'

export const healthRouter = Router()

healthRouter.get('/', (_req, res) => {
  return ok(res, {
    status: 'ok',
    uptime: process.uptime(),
    mongo: mongoose.connection.readyState === 1 ? 'connected' : 'disconnected',
    quran: getProviderInfo(),
  })
})
