import homeHero from '@/assets/images/home-hero.png'
import { homeCategories } from '@/features/home/data/categories'
import {
  CategoryBody,
  CategoryCard,
  CategoryGrid,
  CategoryImage,
  CategoryTag,
  CategoryTitle,
  ContinueArrow,
  ContinueCard,
  ContinueGrid,
  ContinueIcon,
  ContinueLabel,
  ContinueMeta,
  ContinueSub,
  ContinueTitle,
  GhostBtn,
  Hero,
  HeroActions,
  HeroCopy,
  HeroEyebrow,
  HeroImage,
  HeroScrim,
  HeroText,
  HeroTitle,
  PrimaryBtn,
  Root,
  Section,
  SectionHead,
  SectionHint,
  SectionTitle,
  StatCard,
  StatIcon,
  StatLabel,
  StatMeta,
  StatsRow,
  StatValue,
  TipBanner,
  TipCopy,
  TipIcon,
  TipText,
  TipTitle,
} from '@/features/kid/styles/KidHome.styles'

const readyIds = new Set(['quran', 'salah', 'duas', 'stories', 'knowledge'])

const categoryMeta: Record<string, { navId: string; blurb: string }> = {
  quran: { navId: 'quran', blurb: 'Read & listen' },
  salah: { navId: 'salah', blurb: 'Learn step by step' },
  duas: { navId: 'duas', blurb: 'Daily duas' },
  stories: { navId: 'stories', blurb: 'Story time' },
  games: { navId: 'games', blurb: 'Play & learn' },
  knowledge: { navId: 'progress', blurb: 'Grow in deen' },
}

type Props = {
  kidName: string
  onNavigate: (navId: string) => void
}

export function KidHome({ kidName, onNavigate }: Props) {
  return (
    <Root>
      <Hero>
        <HeroImage src={homeHero} alt="A smiling boy welcoming you to Islam for Kids" />
        <HeroScrim />
        <HeroCopy>
          <HeroEyebrow>Assalamu Alaikum</HeroEyebrow>
          <HeroTitle>Welcome back, {kidName}!</HeroTitle>
          <HeroText>
            Ready for a joyful day of Quran, Salah, duas, and fun Islamic learning?
          </HeroText>
          <HeroActions>
            <PrimaryBtn type="button" onClick={() => onNavigate('quran')}>
              Continue Quran ▶
            </PrimaryBtn>
            <GhostBtn type="button" onClick={() => onNavigate('salah')}>
              Learn Salah
            </GhostBtn>
          </HeroActions>
        </HeroCopy>
      </Hero>

      <Section>
        <SectionHead>
          <SectionTitle>Jump back in</SectionTitle>
          <SectionHint>Pick up where you left off</SectionHint>
        </SectionHead>
        <ContinueGrid>
          <ContinueCard type="button" $tone="green" onClick={() => onNavigate('quran')}>
            <ContinueIcon $tone="green" aria-hidden>
              📖
            </ContinueIcon>
            <ContinueMeta>
              <ContinueLabel>Continue</ContinueLabel>
              <ContinueTitle>Surah Al-Fatiha</ContinueTitle>
              <ContinueSub>Quran Reading · Verse 1</ContinueSub>
            </ContinueMeta>
            <ContinueArrow aria-hidden>›</ContinueArrow>
          </ContinueCard>

          <ContinueCard type="button" $tone="violet" onClick={() => onNavigate('salah')}>
            <ContinueIcon $tone="violet" aria-hidden>
              🕌
            </ContinueIcon>
            <ContinueMeta>
              <ContinueLabel>Practice</ContinueLabel>
              <ContinueTitle>Fajr Salah</ContinueTitle>
              <ContinueSub>Step 1 · Niyyah</ContinueSub>
            </ContinueMeta>
            <ContinueArrow aria-hidden>›</ContinueArrow>
          </ContinueCard>
        </ContinueGrid>
      </Section>

      <StatsRow>
        <StatCard $accent="#22c55e">
          <StatIcon aria-hidden>⭐</StatIcon>
          <StatMeta>
            <StatValue>12</StatValue>
            <StatLabel>Stars earned</StatLabel>
          </StatMeta>
        </StatCard>
        <StatCard $accent="#38bdf8">
          <StatIcon aria-hidden>📿</StatIcon>
          <StatMeta>
            <StatValue>5</StatValue>
            <StatLabel>Ayahs listened</StatLabel>
          </StatMeta>
        </StatCard>
        <StatCard $accent="#a78bfa">
          <StatIcon aria-hidden>🗓️</StatIcon>
          <StatMeta>
            <StatValue>3</StatValue>
            <StatLabel>Day streak</StatLabel>
          </StatMeta>
        </StatCard>
      </StatsRow>

      <Section>
        <SectionHead>
          <SectionTitle>Explore & learn</SectionTitle>
          <SectionHint>Tap a world to begin</SectionHint>
        </SectionHead>
        <CategoryGrid>
          {homeCategories.map((category) => {
            const meta = categoryMeta[category.id]
            const ready = readyIds.has(category.id)
            return (
              <CategoryCard
                key={category.id}
                type="button"
                onClick={() => onNavigate(meta?.navId ?? category.id)}
              >
                <CategoryImage src={category.image} alt="" />
                <CategoryBody>
                  <CategoryTitle>{category.title}</CategoryTitle>
                  <CategoryTag $ready={ready}>{ready ? 'Open' : 'Soon'}</CategoryTag>
                </CategoryBody>
              </CategoryCard>
            )
          })}
        </CategoryGrid>
      </Section>

      <TipBanner>
        <TipIcon aria-hidden>💡</TipIcon>
        <TipCopy>
          <TipTitle>Today&apos;s little tip</TipTitle>
          <TipText>
            Start with one ayah and one salah step. Small daily habits grow into a beautiful lifelong
            love for Islam.
          </TipText>
        </TipCopy>
      </TipBanner>
    </Root>
  )
}
