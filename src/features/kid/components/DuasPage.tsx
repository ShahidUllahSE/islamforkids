import { useMemo, useState } from 'react'
import catDuas from '@/assets/images/cat-duas.png'
import { KidAudioPlayer } from '@/features/kid/components/KidAudioPlayer'
import { duaCategories, duas } from '@/features/kid/data/duas'
import { useKidPlayer } from '@/features/kid/hooks/useKidPlayer'
import {
  Actions,
  Arabic,
  ArabicCard,
  Banner,
  BannerBadge,
  BannerImage,
  BannerScrim,
  BannerText,
  BannerTitle,
  BannerUrdu,
  Body,
  BookmarkBtn,
  Chevron,
  Detail,
  DetailHero,
  DetailTitle,
  DetailTitleUrdu,
  DuaIcon,
  DuaItem,
  DuaList,
  DuaMeta,
  DuaTitle,
  DuaUrdu,
  Empty,
  InfoBox,
  InfoGrid,
  InfoLabel,
  InfoText,
  ListenBtn,
  Root,
  Tab,
  Tabs,
  TipBox,
  TipIcon,
  TipText,
  Transliteration,
  WhenChip,
} from '@/features/kid/styles/DuasPage.styles'

export function DuasPage() {
  const [categoryId, setCategoryId] = useState('all')
  const [selectedId, setSelectedId] = useState(duas[0].id)
  const [bookmarked, setBookmarked] = useState<Record<string, boolean>>({})
  const player = useKidPlayer()

  const filtered = useMemo(() => {
    if (categoryId === 'all') return duas
    return duas.filter((dua) => dua.categoryId === categoryId)
  }, [categoryId])

  const selected = filtered.find((dua) => dua.id === selectedId) ?? filtered[0] ?? null

  const categoryIcon = (id: string) =>
    duaCategories.find((category) => category.id === id)?.icon ?? '🤲'

  const playDua = () => {
    if (!selected) return
    player.playTrack({
      id: selected.id,
      label: selected.title,
      speakText: `${selected.title}. ${selected.transliteration}. ${selected.translation}. ${selected.tip}`,
    })
  }

  return (
    <Root>
      <Banner>
        <BannerImage src={catDuas} alt="Family making dua together" draggable={false} />
        <BannerScrim />
        <BannerBadge>
          <BannerTitle>
            <span aria-hidden>🤲</span>
            Daily Duas
          </BannerTitle>
          <BannerUrdu>روزمرہ دعائیں</BannerUrdu>
          <BannerText>Learn beautiful duas for every moment of your day.</BannerText>
        </BannerBadge>
      </Banner>

      <Tabs>
        {duaCategories.map((category) => (
          <Tab
            key={category.id}
            type="button"
            $active={categoryId === category.id}
            onClick={() => {
              setCategoryId(category.id)
              player.close()
              const next =
                category.id === 'all'
                  ? duas[0]
                  : duas.find((dua) => dua.categoryId === category.id)
              if (next) setSelectedId(next.id)
            }}
          >
            <span aria-hidden>{category.icon}</span>
            {category.label}
          </Tab>
        ))}
      </Tabs>

      <Body>
        <DuaList>
          {filtered.map((dua) => {
            const active = selected?.id === dua.id
            return (
              <DuaItem
                key={dua.id}
                type="button"
                $active={active}
                onClick={() => {
                  setSelectedId(dua.id)
                  player.close()
                }}
              >
                <DuaIcon aria-hidden>{categoryIcon(dua.categoryId)}</DuaIcon>
                <DuaMeta>
                  <DuaTitle>{dua.title}</DuaTitle>
                  <DuaUrdu>{dua.titleUrdu}</DuaUrdu>
                </DuaMeta>
                <Chevron aria-hidden>›</Chevron>
              </DuaItem>
            )
          })}
        </DuaList>

        {selected ? (
          <Detail>
            <DetailHero>
              <DetailTitle>{selected.title}</DetailTitle>
              <DetailTitleUrdu>{selected.titleUrdu}</DetailTitleUrdu>
              <WhenChip>
                <span aria-hidden>🕒</span>
                {selected.when}
              </WhenChip>
            </DetailHero>

            <ArabicCard>
              <Arabic>{selected.arabic}</Arabic>
              <Transliteration>{selected.transliteration}</Transliteration>
            </ArabicCard>

            <InfoGrid>
              <InfoBox $tone="green">
                <InfoLabel>English</InfoLabel>
                <InfoText>{selected.translation}</InfoText>
              </InfoBox>
              <InfoBox $tone="blue">
                <InfoLabel>اردو</InfoLabel>
                <InfoText $urdu>{selected.urdu}</InfoText>
              </InfoBox>
            </InfoGrid>

            <TipBox>
              <TipIcon aria-hidden>💡</TipIcon>
              <TipText>{selected.tip}</TipText>
            </TipBox>

            <Actions>
              <ListenBtn type="button" onClick={playDua}>
                ▶ Listen & learn
              </ListenBtn>
              <BookmarkBtn
                type="button"
                onClick={() =>
                  setBookmarked((prev) => ({
                    ...prev,
                    [selected.id]: !prev[selected.id],
                  }))
                }
              >
                {bookmarked[selected.id] ? '★ Saved' : '☆ Save'}
              </BookmarkBtn>
            </Actions>
          </Detail>
        ) : (
          <Empty>No duas in this category yet.</Empty>
        )}
      </Body>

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
