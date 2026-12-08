/** 1-indexed starting absolute ayah number for each surah (1–114). */
const SURAH_START_AYAH = [
  1, 8, 294, 494, 670, 790, 955, 1161, 1236, 1365, 1474, 1597, 1708, 1752, 1803, 1902, 2030, 2141,
  2251, 2349, 2484, 2596, 2674, 2792, 2856, 2933, 3160, 3253, 3341, 3410, 3470, 3504, 3534, 3607,
  3635, 3687, 3706, 3789, 3971, 4059, 4134, 4219, 4273, 4326, 4362, 4407, 4474, 4511, 4546, 4584,
  4613, 4643, 4676, 4706, 4736, 4765, 4785, 4811, 4869, 4902, 4980, 5076, 5105, 5127, 5151, 5164,
  5178, 5191, 5218, 5230, 5242, 5272, 5324, 5371, 5412, 5430, 5448, 5461, 5476, 5496, 5552, 5592,
  5623, 5673, 5713, 5759, 5801, 5830, 5849, 5885, 5910, 5932, 5949, 5968, 5992, 6024, 6044, 6059,
  6080, 6091, 6099, 6107, 6126, 6131, 6139, 6147, 6158, 6169, 6177, 6180, 6189, 6194, 6198, 6205,
] as const

export function absoluteAyahNumber(surahId: number, ayahInSurah: number) {
  const start = SURAH_START_AYAH[surahId - 1]
  if (!start) return ayahInSurah
  return start + ayahInSurah - 1
}

export function reciterAudioUrl(
  surahId: number,
  ayahInSurah: number,
  reciterId = 'ar.alafasy',
) {
  const n = absoluteAyahNumber(surahId, ayahInSurah)
  return `https://cdn.islamic.network/quran/audio/128/${reciterId}/${n}.mp3`
}

/** @deprecated use reciterAudioUrl */
export function alafasyAudioUrl(surahId: number, ayahInSurah: number) {
  return reciterAudioUrl(surahId, ayahInSurah, 'ar.alafasy')
}
