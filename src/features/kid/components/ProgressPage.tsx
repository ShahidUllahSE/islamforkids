import {
  badges,
  progressStats,
  recentActivity,
  skillProgress,
  weekActivity,
} from '@/features/kid/data/progress'
import {
  ActivityIcon,
  ActivityItem,
  ActivityList,
  ActivityMeta,
  ActivityStars,
  ActivitySub,
  ActivityTitle,
  BadgeCard,
  BadgeGrid,
  BadgeIcon,
  BadgeTag,
  BadgeText,
  BadgeTitle,
  Bar,
  BarWrap,
  Chart,
  CtaBtn,
  CtaRow,
  DayCol,
  DayLabel,
  DayMins,
  Fill,
  Grid,
  Hero,
  HeroCopy,
  HeroEyebrow,
  HeroText,
  HeroTitle,
  LevelCard,
  LevelIcon,
  LevelLabel,
  LevelValue,
  Panel,
  PanelTitle,
  Root,
  SectionHead,
  SectionHint,
  SectionTitle,
  SkillDetail,
  SkillIcon,
  SkillList,
  SkillMeta,
  SkillName,
  SkillPercent,
  SkillRow,
  SkillTop,
  StatCard,
  StatIcon,
  StatLabel,
  StatMeta,
  StatsGrid,
  StatValue,
  Track,
} from '@/features/kid/styles/ProgressPage.styles'

type Props = {
  kidName: string
  onNavigate: (navId: string) => void
}

export function ProgressPage({ kidName, onNavigate }: Props) {
  const maxMinutes = Math.max(...weekActivity.map((day) => day.minutes), 1)
  const todayIndex = new Date().getDay() === 0 ? 6 : new Date().getDay() - 1

  return (
    <Root>
      <Hero>
        <HeroCopy>
          <HeroEyebrow>My Progress</HeroEyebrow>
          <HeroTitle>You&apos;re growing, {kidName}!</HeroTitle>
          <HeroText>
            Keep collecting stars with Quran, Salah, duas, and stories. Small steps every day make a
            bright Muslim heart.
          </HeroText>
          <CtaRow style={{ marginTop: '0.85rem' }}>
            <CtaBtn type="button" $primary onClick={() => onNavigate('quran')}>
              Continue learning ▶
            </CtaBtn>
            <CtaBtn type="button" onClick={() => onNavigate('salah')}>
              Practice Salah
            </CtaBtn>
          </CtaRow>
        </HeroCopy>

        <LevelCard>
          <LevelIcon aria-hidden>🏅</LevelIcon>
          <LevelValue>Level 3</LevelValue>
          <LevelLabel>Rising Star</LevelLabel>
        </LevelCard>
      </Hero>

      <StatsGrid>
        {progressStats.map((stat) => (
          <StatCard key={stat.id}>
            <StatIcon $accent={stat.accent} aria-hidden>
              {stat.icon}
            </StatIcon>
            <StatMeta>
              <StatValue>{stat.value}</StatValue>
              <StatLabel>{stat.label}</StatLabel>
            </StatMeta>
          </StatCard>
        ))}
      </StatsGrid>

      <Grid>
        <Panel>
          <PanelTitle>Learning paths</PanelTitle>
          <SkillList>
            {skillProgress.map((skill) => (
              <SkillRow
                key={skill.id}
                type="button"
                onClick={() => onNavigate(skill.navId)}
              >
                <SkillIcon aria-hidden>{skill.icon}</SkillIcon>
                <SkillMeta>
                  <SkillTop>
                    <SkillName>{skill.label}</SkillName>
                    <SkillPercent>{skill.percent}%</SkillPercent>
                  </SkillTop>
                  <Track $track={skill.track}>
                    <Fill $tone={skill.tone} $percent={skill.percent} />
                  </Track>
                  <SkillDetail>{skill.detail}</SkillDetail>
                </SkillMeta>
              </SkillRow>
            ))}
          </SkillList>
        </Panel>

        <Panel>
          <PanelTitle>This week</PanelTitle>
          <Chart>
            {weekActivity.map((day, index) => (
              <DayCol key={day.day}>
                <DayMins>{day.minutes}m</DayMins>
                <BarWrap>
                  <Bar
                    $height={Math.round((day.minutes / maxMinutes) * 100)}
                    $active={index === todayIndex}
                  />
                </BarWrap>
                <DayLabel>{day.day}</DayLabel>
              </DayCol>
            ))}
          </Chart>
        </Panel>
      </Grid>

      <div>
        <SectionHead>
          <SectionTitle>Badges</SectionTitle>
          <SectionHint>
            {badges.filter((badge) => badge.earned).length}/{badges.length} earned
          </SectionHint>
        </SectionHead>
        <BadgeGrid>
          {badges.map((badge) => (
            <BadgeCard key={badge.id} $earned={badge.earned}>
              <BadgeIcon aria-hidden>{badge.icon}</BadgeIcon>
              <BadgeTitle>{badge.title}</BadgeTitle>
              <BadgeText>{badge.description}</BadgeText>
              <BadgeTag $earned={badge.earned}>
                {badge.earned ? 'Earned' : 'Locked'}
              </BadgeTag>
            </BadgeCard>
          ))}
        </BadgeGrid>
      </div>

      <div>
        <SectionHead>
          <SectionTitle>Recent activity</SectionTitle>
          <SectionHint>Your latest wins</SectionHint>
        </SectionHead>
        <ActivityList>
          {recentActivity.map((item) => (
            <ActivityItem key={item.id}>
              <ActivityIcon aria-hidden>{item.icon}</ActivityIcon>
              <ActivityMeta>
                <ActivityTitle>{item.title}</ActivityTitle>
                <ActivitySub>{item.meta}</ActivitySub>
              </ActivityMeta>
              <ActivityStars>+{item.stars} ⭐</ActivityStars>
            </ActivityItem>
          ))}
        </ActivityList>
      </div>
    </Root>
  )
}
