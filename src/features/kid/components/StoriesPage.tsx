import { useMemo, useState } from 'react'
import catStories from '@/assets/images/cat-stories.png'
import { KidAudioPlayer } from '@/features/kid/components/KidAudioPlayer'
import { stories, storyCategories } from '@/features/kid/data/stories'
import { useKidPlayer } from '@/features/kid/hooks/useKidPlayer'
import {
  Actions,
  Banner,
  BannerBadge,
  BannerImage,
  BannerScrim,
  BannerText,
  BannerTitle,
  BannerUrdu,
  Body,
  Chip,
  ChipRow,
  Cover,
  CoverCopy,
  CoverEmoji,
  CoverSummary,
  CoverTitle,
  CoverUrdu,
  Dot,
  ListenBtn,
  MoralBox,
  MoralIcon,
  MoralText,
  NavBtn,
  NavRow,
  PageCard,
  PageLabel,
  PageText,
  PageTitle,
  Progress,
  Reader,
  Root,
  StoryEmoji,
  StoryItem,
  StoryList,
  StoryMeta,
  StoryMins,
  StoryTitle,
  StoryUrdu,
  Tab,
  Tabs,
} from '@/features/kid/styles/StoriesPage.styles'

export function StoriesPage() {
  const [categoryId, setCategoryId] = useState('all')
  const [storyId, setStoryId] = useState(stories[0].id)
  const [pageIndex, setPageIndex] = useState(0)
  const player = useKidPlayer()

  const filtered = useMemo(() => {
    if (categoryId === 'all') return stories
    return stories.filter((story) => story.categoryId === categoryId)
  }, [categoryId])

  const story = filtered.find((item) => item.id === storyId) ?? filtered[0] ?? stories[0]
  const page = story.pages[pageIndex] ?? story.pages[0]

  const selectStory = (id: string) => {
    setStoryId(id)
    setPageIndex(0)
    player.close()
  }

  const playPage = () => {
    player.playTrack({
      id: `${story.id}-page-${pageIndex}`,
      label: page.title,
      speakText: `${story.title}. ${page.title}. ${page.text}`,
    })
  }

  return (
    <Root>
      <Banner>
        <BannerImage src={catStories} alt="Kids enjoying Islamic stories" draggable={false} />
        <BannerScrim />
        <BannerBadge>
          <BannerTitle>
            <span aria-hidden>📖</span>
            Islamic Stories
          </BannerTitle>
          <BannerUrdu>اسلامی کہانیاں</BannerUrdu>
          <BannerText>Prophet tales, good manners, and bedtime adventures.</BannerText>
        </BannerBadge>
      </Banner>

      <Tabs>
        {storyCategories.map((category) => (
          <Tab
            key={category.id}
            type="button"
            $active={categoryId === category.id}
            onClick={() => {
              setCategoryId(category.id)
              player.close()
              const next =
                category.id === 'all'
                  ? stories[0]
                  : stories.find((item) => item.categoryId === category.id)
              if (next) selectStory(next.id)
            }}
          >
            <span aria-hidden>{category.icon}</span>
            {category.label}
          </Tab>
        ))}
      </Tabs>

      <Body>
        <StoryList>
          {filtered.map((item) => {
            const active = item.id === story.id
            return (
              <StoryItem
                key={item.id}
                type="button"
                $active={active}
                onClick={() => selectStory(item.id)}
              >
                <StoryEmoji aria-hidden>{item.coverEmoji}</StoryEmoji>
                <StoryMeta>
                  <StoryTitle>{item.title}</StoryTitle>
                  <StoryUrdu>{item.titleUrdu}</StoryUrdu>
                </StoryMeta>
                <StoryMins>{item.minutes} min</StoryMins>
              </StoryItem>
            )
          })}
        </StoryList>

        <Reader>
          <Cover>
            <CoverEmoji aria-hidden>{story.coverEmoji}</CoverEmoji>
            <CoverCopy>
              <CoverTitle>{story.title}</CoverTitle>
              <CoverUrdu>{story.titleUrdu}</CoverUrdu>
              <CoverSummary>{story.summary}</CoverSummary>
              <ChipRow>
                <Chip>{story.ages}</Chip>
                <Chip>{story.minutes} min read</Chip>
                <Chip>
                  Page {pageIndex + 1}/{story.pages.length}
                </Chip>
              </ChipRow>
            </CoverCopy>
          </Cover>

          <Progress>
            {story.pages.map((item, index) => (
              <Dot
                key={item.title}
                type="button"
                $active={index === pageIndex}
                $done={index < pageIndex}
                aria-label={`Page ${index + 1}: ${item.title}`}
                onClick={() => {
                  setPageIndex(index)
                  player.close()
                }}
              />
            ))}
          </Progress>

          <PageCard>
            <PageLabel>
              Chapter {pageIndex + 1}
            </PageLabel>
            <PageTitle>{page.title}</PageTitle>
            <PageText>{page.text}</PageText>
          </PageCard>

          {pageIndex === story.pages.length - 1 && (
            <MoralBox>
              <MoralIcon aria-hidden>🌟</MoralIcon>
              <MoralText>
                <strong>Moral: </strong>
                {story.moral}
              </MoralText>
            </MoralBox>
          )}

          <Actions>
            <ListenBtn type="button" onClick={playPage}>
              ▶ Read aloud
            </ListenBtn>
          </Actions>

          <NavRow>
            <NavBtn
              type="button"
              $disabled={pageIndex === 0}
              disabled={pageIndex === 0}
              onClick={() => {
                setPageIndex((value) => Math.max(0, value - 1))
                player.close()
              }}
            >
              Previous
            </NavBtn>
            <NavBtn
              type="button"
              $primary
              $disabled={pageIndex === story.pages.length - 1}
              disabled={pageIndex === story.pages.length - 1}
              onClick={() => {
                setPageIndex((value) => Math.min(story.pages.length - 1, value + 1))
                player.close()
              }}
            >
              Next page ›
            </NavBtn>
          </NavRow>
        </Reader>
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
