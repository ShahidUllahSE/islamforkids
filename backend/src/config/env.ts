import 'dotenv/config'
import { z } from 'zod'

const envSchema = z.object({
  PORT: z.coerce.number().default(4000),
  NODE_ENV: z.enum(['development', 'production', 'test']).default('development'),
  MONGODB_URI: z.string().min(1).default('mongodb://127.0.0.1:27017/islamforkids'),
  CORS_ORIGIN: z.string().default('http://localhost:5173'),
  QURAN_PROVIDER: z.enum(['auto', 'quran_foundation', 'alquran_cloud']).default('auto'),
  QF_ENV: z.enum(['prelive', 'production']).default('prelive'),
  QF_CLIENT_ID: z.string().optional().default(''),
  QF_CLIENT_SECRET: z.string().optional().default(''),
  QURAN_CACHE_TTL_SECONDS: z.coerce.number().default(86_400),
})

const parsed = envSchema.safeParse(process.env)

if (!parsed.success) {
  console.error('Invalid environment variables:', parsed.error.flatten().fieldErrors)
  process.exit(1)
}

export const env = parsed.data

export function hasQuranFoundationCredentials() {
  return Boolean(env.QF_CLIENT_ID && env.QF_CLIENT_SECRET)
}

export function resolveQuranProvider(): 'quran_foundation' | 'alquran_cloud' {
  if (env.QURAN_PROVIDER === 'quran_foundation') return 'quran_foundation'
  if (env.QURAN_PROVIDER === 'alquran_cloud') return 'alquran_cloud'
  return hasQuranFoundationCredentials() ? 'quran_foundation' : 'alquran_cloud'
}
