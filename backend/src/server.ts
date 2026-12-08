import { createApp } from './app.js'
import { connectDatabase } from './config/db.js'
import { env, resolveQuranProvider } from './config/env.js'

async function bootstrap() {
  try {
    await connectDatabase()
  } catch (error) {
    console.warn('[db] MongoDB unavailable — using in-memory Quran cache for now')
    console.warn(error instanceof Error ? error.message : error)
  }

  const app = createApp()
  app.listen(env.PORT, () => {
    console.log(`[server] http://localhost:${env.PORT}`)
    console.log(`[quran] provider=${resolveQuranProvider()} qfEnv=${env.QF_ENV}`)
  })
}

bootstrap().catch((error) => {
  console.error('[server] failed to start', error)
  process.exit(1)
})
