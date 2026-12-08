import { env } from '../../../config/env.js'
import { AppError } from '../../../shared/errors.js'

type TokenCache = {
  accessToken: string
  expiresAt: number
}

const AUTH_BASE = {
  prelive: 'https://prelive-oauth2.quran.foundation',
  production: 'https://oauth2.quran.foundation',
} as const

const API_BASE = {
  prelive: 'https://apis-prelive.quran.foundation',
  production: 'https://apis.quran.foundation',
} as const

let tokenCache: TokenCache | null = null

async function requestAccessToken(): Promise<TokenCache> {
  if (!env.QF_CLIENT_ID || !env.QF_CLIENT_SECRET) {
    throw new AppError(500, 'Quran Foundation credentials are not configured')
  }

  const body = new URLSearchParams({
    grant_type: 'client_credentials',
    scope: 'content',
  })

  const basic = Buffer.from(`${env.QF_CLIENT_ID}:${env.QF_CLIENT_SECRET}`).toString('base64')
  const response = await fetch(`${AUTH_BASE[env.QF_ENV]}/oauth2/token`, {
    method: 'POST',
    headers: {
      Authorization: `Basic ${basic}`,
      'Content-Type': 'application/x-www-form-urlencoded',
    },
    body,
  })

  if (!response.ok) {
    throw new AppError(502, `Failed to obtain Quran Foundation token (${response.status})`)
  }

  const data = (await response.json()) as { access_token: string; expires_in: number }
  return {
    accessToken: data.access_token,
    expiresAt: Date.now() + (data.expires_in - 60) * 1000,
  }
}

async function getAccessToken(force = false) {
  if (!force && tokenCache && tokenCache.expiresAt > Date.now()) {
    return tokenCache.accessToken
  }
  tokenCache = await requestAccessToken()
  return tokenCache.accessToken
}

export async function quranFoundationFetch<T>(path: string, init?: RequestInit): Promise<T> {
  const apiBase = API_BASE[env.QF_ENV]
  const url = path.startsWith('http') ? path : `${apiBase}${path}`

  const call = async (forceToken: boolean) => {
    const token = await getAccessToken(forceToken)
    return fetch(url, {
      ...init,
      headers: {
        Accept: 'application/json',
        'x-auth-token': token,
        'x-client-id': env.QF_CLIENT_ID,
        ...(init?.headers ?? {}),
      },
    })
  }

  let response = await call(false)
  if (response.status === 401) {
    tokenCache = null
    response = await call(true)
  }

  if (!response.ok) {
    const text = await response.text().catch(() => '')
    throw new AppError(502, `Quran Foundation API error (${response.status})`, text.slice(0, 300))
  }

  return (await response.json()) as T
}
