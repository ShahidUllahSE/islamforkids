# Islam for Kids — Backend

Node.js + Express + TypeScript + MongoDB API that proxies/caches Quran content for the kid app.

## Structure

```
src/
  config/           # env + MongoDB
  modules/
    health/         # health checks
    quran/          # Quran chapters, surah detail, audio
      providers/    # Quran Foundation + AlQuran Cloud
  shared/           # errors, async handler, responses
  app.ts
  server.ts
```

## Setup

```bash
cd backend
npm install
cp .env.example .env
# start MongoDB locally, then:
npm run dev
```

API base: `http://localhost:4001`

## Quran providers

| Mode | Behavior |
|------|----------|
| `auto` (default) | Uses **Quran Foundation** when credentials exist; otherwise **AlQuran Cloud** |
| `quran_foundation` | Prefer Quran Foundation OAuth API |
| `alquran_cloud` | Force AlQuran Cloud |

**Important:** Quran Foundation **prelive** only includes Surah 1–2. This API automatically falls back to AlQuran Cloud for the full 114 surahs (and for missing translations) until you get **production** access and set `QF_ENV=production`.

Get credentials: https://api-docs.quran.foundation/request-access/

## Endpoints

- `GET /api/health`
- `GET /api/quran/provider`
- `GET /api/quran/chapters`
- `GET /api/quran/surahs/:surahId`
- `GET /api/quran/surahs/:surahId/ayahs/:ayahNumber/audio`
