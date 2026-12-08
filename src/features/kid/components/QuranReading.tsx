import { useEffect, useMemo, useState } from 'react'
import styled from 'styled-components'
import homeHero from '@/assets/images/home-hero.png'
import { KidAudioPlayer } from '@/features/kid/components/KidAudioPlayer'
import {
  fetchQuranChapters,
  fetchQuranReciters,
  fetchQuranSurah,
  type ApiReciter,
  type ApiSurahDetail,
  type ApiSurahSummary,
} from '@/features/kid/api/quranApi'
import { useKidPlayer } from '@/features/kid/hooks/useKidPlayer'
import {
  Arabic,
  AyahActions,
  AyahBody,
  AyahCard,
  AyahList,
  AyahNumber,
  Banner,
  BannerBadge,
  BannerImage,
  BannerScrim,
  BannerText,
  BannerTitle,
  Chip,
  ChipRow,
  Content,
  IconBtn,
  Reader,
  ReaderHeader,
  ReaderSubtitle,
  ReaderTitle,
  SearchBox,
  SearchInput,
  SurahChevron,
  SurahItem,
  SurahList,
  SurahMeaning,
  SurahMeta,
  SurahName,
  SurahNumber,
  ToolBtn,
  Toolbar,
  Translation,
  Transliteration,
} from '@/features/kid/styles/KidDashboard.styles'

const Root = styled.div`
  flex: 1 1 auto;
  min-height: 0;
  display: flex;
  flex-direction: column;
  overflow: hidden;
`

const StatusBox = styled.div`
  margin: 0.8rem;
  padding: 1rem;
  border-radius: 14px;
  background: #ffffff;
  border: 1px solid #e6edf5;
  color: #64748b;
  font-weight: 700;
  text-align: center;
`

const ErrorBox = styled(StatusBox)`
  border-color: #fecaca;
  background: #fef2f2;
  color: #b91c1c;
`

const VoiceBar = styled.div`
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 0.55rem 0.85rem;
  margin: 0 0.8rem 0.65rem;
  padding: 0.65rem 0.85rem;
  border-radius: 16px;
  background: linear-gradient(120deg, #ecfdf5 0%, #eff6ff 55%, #ffffff 100%);
  border: 1px solid #bbf7d0;
`

const VoiceTitle = styled.div`
  display: flex;
  flex-direction: column;
  gap: 0.1rem;
  min-width: 140px;
`

const VoiceLabel = styled.span`
  font-family: ${({ theme }) => theme.fonts.display};
  font-size: 0.92rem;
  font-weight: 700;
  color: #166534;
`

const VoiceSub = styled.span`
  font-size: 0.7rem;
  font-weight: 700;
  color: #64748b;
`

const VoiceSelect = styled.label`
  display: inline-flex;
  align-items: center;
  gap: 0.45rem;
  min-height: 40px;
  padding: 0 0.85rem;
  border-radius: 999px;
  background: #ffffff;
  border: 1.5px solid #86efac;
  color: #1e3a6e;
  font-size: 0.84rem;
  font-weight: 800;
  box-shadow: 0 2px 8px rgba(15, 23, 42, 0.04);

  select {
    border: none;
    outline: none;
    background: transparent;
    font: inherit;
    color: inherit;
    min-width: 170px;
    cursor: pointer;
  }
`

const VoiceMeta = styled.span`
  font-size: 0.74rem;
  font-weight: 700;
  color: #15803d;
`

export function QuranReading() {
  const [chapters, setChapters] = useState<ApiSurahSummary[]>([])
  const [reciters, setReciters] = useState<ApiReciter[]>([])
  const [reciterId, setReciterId] = useState('ar.alafasy')
  const [selectedSurahId, setSelectedSurahId] = useState(1)
  const [surah, setSurah] = useState<ApiSurahDetail | null>(null)
  const [query, setQuery] = useState('')
  const [loadingChapters, setLoadingChapters] = useState(true)
  const [loadingSurah, setLoadingSurah] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const player = useKidPlayer()

  const selectedReciter = reciters.find((item) => item.id === reciterId)

  useEffect(() => {
    let alive = true
    setLoadingChapters(true)
    setError(null)

    Promise.all([fetchQuranChapters(), fetchQuranReciters()])
      .then(([chapterData, reciterData]) => {
        if (!alive) return
        setChapters(chapterData)
        setReciters(reciterData.reciters)
        setReciterId(reciterData.defaultReciterId || 'ar.alafasy')
        setSelectedSurahId((current) => current || chapterData[0]?.id || 1)
      })
      .catch((err: unknown) => {
        if (!alive) return
        setError(err instanceof Error ? err.message : 'Failed to load Quran data')
      })
      .finally(() => {
        if (alive) setLoadingChapters(false)
      })

    return () => {
      alive = false
    }
  }, [])

  useEffect(() => {
    let alive = true
    setLoadingSurah(true)
    setError(null)

    fetchQuranSurah(selectedSurahId, reciterId)
      .then((data) => {
        if (!alive) return
        setSurah(data)
      })
      .catch((err: unknown) => {
        if (!alive) return
        setError(err instanceof Error ? err.message : 'Failed to load surah')
        setSurah(null)
      })
      .finally(() => {
        if (alive) setLoadingSurah(false)
      })

    return () => {
      alive = false
    }
  }, [selectedSurahId, reciterId])

  const filteredSurahs = useMemo(() => {
    const q = query.trim().toLowerCase()
    if (!q) return chapters
    return chapters.filter(
      (item) =>
        item.name.toLowerCase().includes(q) ||
        item.meaning.toLowerCase().includes(q) ||
        item.nameArabic.includes(query.trim()) ||
        String(item.id).includes(q),
    )
  }, [chapters, query])

  return (
    <Root>
      <Banner>
        <BannerImage src={homeHero} alt="Kids learning Islam together" draggable={false} />
        <BannerScrim />
        <BannerBadge>
          <BannerTitle>
            <span aria-hidden>📖</span>
            Quran Reading
          </BannerTitle>
          <BannerText>Read, Listen and Learn the Words of Allah</BannerText>
        </BannerBadge>
      </Banner>

      <Toolbar>
        <SearchBox>
          <span aria-hidden>🔍</span>
          <SearchInput
            type="search"
            placeholder="Search Surah..."
            value={query}
            onChange={(event) => setQuery(event.target.value)}
          />
        </SearchBox>

        <ToolBtn type="button">
          <span aria-hidden>🏷️</span>
          Bookmarks
        </ToolBtn>
        <ToolBtn type="button">
          <span aria-hidden>📊</span>
          My Progress
        </ToolBtn>
      </Toolbar>

      {reciters.length > 0 && (
        <VoiceBar>
          <VoiceTitle>
            <VoiceLabel>🎙️ Reciter Voice</VoiceLabel>
            <VoiceSub>Choose who reads the Quran</VoiceSub>
          </VoiceTitle>

          <VoiceSelect>
            <span aria-hidden>🔊</span>
            <select
              aria-label="Reciter Voice"
              value={reciterId}
              onChange={(event) => {
                setReciterId(event.target.value)
                player.close()
              }}
            >
              {reciters.map((reciter) => (
                <option key={reciter.id} value={reciter.id}>
                  {reciter.shortName} — {reciter.style}
                </option>
              ))}
            </select>
          </VoiceSelect>

          {selectedReciter && (
            <VoiceMeta>Now playing style: {selectedReciter.name}</VoiceMeta>
          )}
        </VoiceBar>
      )}

      {error && <ErrorBox>{error}. Is the backend running on port 4001?</ErrorBox>}
      {loadingChapters && !error && <StatusBox>Loading surahs…</StatusBox>}

      {!loadingChapters && !error && (
        <Content>
          <SurahList>
            {filteredSurahs.map((item) => {
              const active = item.id === selectedSurahId
              return (
                <SurahItem
                  key={item.id}
                  type="button"
                  $active={active}
                  onClick={() => setSelectedSurahId(item.id)}
                >
                  <SurahNumber $active={active}>{item.id}</SurahNumber>
                  <SurahMeta>
                    <SurahName>{item.name}</SurahName>
                    <SurahMeaning>{item.meaning}</SurahMeaning>
                  </SurahMeta>
                  <SurahChevron aria-hidden>›</SurahChevron>
                </SurahItem>
              )
            })}
          </SurahList>

          <Reader>
            {loadingSurah || !surah ? (
              <StatusBox style={{ margin: 0 }}>Loading ayahs…</StatusBox>
            ) : (
              <>
                <ReaderHeader>
                  <ReaderTitle>Surah {surah.name}</ReaderTitle>
                  <ReaderSubtitle>
                    {surah.meaning} · {surah.nameArabic}
                  </ReaderSubtitle>
                  <ChipRow>
                    <Chip>{surah.ayahsCount} Ayahs</Chip>
                    <Chip>{surah.revelation}</Chip>
                    <Chip>Chapter {surah.id}</Chip>
                    {selectedReciter ? <Chip>🎙️ {selectedReciter.shortName}</Chip> : null}
                  </ChipRow>
                </ReaderHeader>

                <AyahList>
                  {surah.ayahs.map((ayah) => (
                    <AyahCard key={ayah.numberInSurah}>
                      <AyahNumber>{ayah.numberInSurah}</AyahNumber>
                      <AyahBody>
                        <Arabic>{ayah.arabic}</Arabic>
                        {ayah.transliteration ? (
                          <Transliteration>{ayah.transliteration}</Transliteration>
                        ) : null}
                        <Translation>{ayah.translation}</Translation>
                      </AyahBody>
                      <AyahActions>
                        <IconBtn
                          type="button"
                          $primary
                          aria-label={`Play ayah ${ayah.numberInSurah}`}
                          onClick={() =>
                            player.playTrack({
                              id: `ayah-${surah.id}-${ayah.numberInSurah}-${reciterId}`,
                              label: `${surah.name} ${ayah.numberInSurah}`,
                              src: ayah.audioUrl,
                              speakText: ayah.transliteration || ayah.translation,
                            })
                          }
                        >
                          ▶
                        </IconBtn>
                        <IconBtn type="button" aria-label={`Bookmark ayah ${ayah.numberInSurah}`}>
                          🏷️
                        </IconBtn>
                        <IconBtn type="button" aria-label="More options">
                          ⋮
                        </IconBtn>
                      </AyahActions>
                    </AyahCard>
                  ))}
                </AyahList>
              </>
            )}
          </Reader>
        </Content>
      )}

      {player.track && (
        <KidAudioPlayer
          playing={player.playing}
          progress={player.progress}
          currentLabel={player.currentLabel}
          durationLabel={player.durationLabel}
          speedLabel={player.speedLabel}
          onToggle={player.toggle}
          onCycleSpeed={player.cycleSpeed}
        />
      )}
    </Root>
  )
}
