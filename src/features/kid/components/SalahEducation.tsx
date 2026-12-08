import { useMemo, useState } from 'react'
import styled from 'styled-components'
import catSalah from '@/assets/images/cat-salah.png'
import { KidAudioPlayer } from '@/features/kid/components/KidAudioPlayer'
import {
  fajrSteps,
  lessonModes,
  salahLessons,
  salahTabs,
} from '@/features/kid/data/salah'
import { useKidPlayer } from '@/features/kid/hooks/useKidPlayer'
import {
  Banner,
  BannerBadge,
  BannerImage,
  BannerScrim,
  BannerText,
  BannerTitle,
  BannerUrdu,
  Body,
  Chevron,
  Detail,
  Heart,
  InfoBox,
  InfoLabel,
  InfoStack,
  InfoText,
  LessonHero,
  LessonHeroMeta,
  LessonHeroTitle,
  LessonHeroUrdu,
  LessonIcon,
  LessonItem,
  LessonList,
  LessonMeta,
  LessonNumber,
  LessonTitle,
  LessonUrdu,
  ModeTab,
  ModeTabs,
  NavBtn,
  NavRow,
  Placeholder,
  PoseCard,
  PoseFigure,
  PoseLabel,
  PoseUrdu,
  Root,
  StepCard,
  StepCircle,
  StepDot,
  StepGrid,
  StepHeader,
  StepLabel,
  Stepper,
  StepTitle,
  StepTitleUrdu,
  StepTitleWrap,
  Tab,
  Tabs,
} from '@/features/kid/styles/SalahEducation.styles'

const ListenBtn = styled.button`
  display: inline-flex;
  align-items: center;
  gap: 0.35rem;
  align-self: flex-start;
  min-height: 34px;
  padding: 0 0.85rem;
  border-radius: 999px;
  background: #22c55e;
  color: #ffffff;
  font-size: 0.78rem;
  font-weight: 800;
  box-shadow: 0 6px 12px rgba(34, 197, 94, 0.25);
`

export function SalahEducation() {
  const [tab, setTab] = useState<(typeof salahTabs)[number]['id']>('lessons')
  const [lessonId, setLessonId] = useState(4)
  const [mode, setMode] = useState<(typeof lessonModes)[number]['id']>('steps')
  const [stepIndex, setStepIndex] = useState(0)
  const player = useKidPlayer()

  const lesson = useMemo(
    () => salahLessons.find((item) => item.id === lessonId) ?? salahLessons[3],
    [lessonId],
  )

  const step = fajrSteps[stepIndex] ?? fajrSteps[0]
  const isFajrFlow = lesson.id === 4

  const goPrev = () => setStepIndex((value) => Math.max(0, value - 1))
  const goNext = () => setStepIndex((value) => Math.min(fajrSteps.length - 1, value + 1))

  const playStep = () => {
    player.playTrack({
      id: `salah-${lesson.id}-step-${step.id}`,
      label: step.title,
      speakText: `${step.title}. ${step.poseLabel}. ${step.english}. Remember: ${step.tip}`,
    })
  }

  return (
    <Root>
      <Banner>
        <BannerImage src={catSalah} alt="Kids learning salah together" draggable={false} />
        <BannerScrim />
        <BannerBadge>
          <BannerTitle>
            <span aria-hidden>🕌</span>
            Salah Education
          </BannerTitle>
          <BannerUrdu>نماز کی تعلیم</BannerUrdu>
          <BannerText>
            Learn, Practice and Build the Habit of Salah for Boys and Girls.
          </BannerText>
        </BannerBadge>
      </Banner>

      <Tabs>
        {salahTabs.map((item) => (
          <Tab
            key={item.id}
            type="button"
            $active={tab === item.id}
            onClick={() => setTab(item.id)}
          >
            <span aria-hidden>{item.icon}</span>
            {item.label}
          </Tab>
        ))}
      </Tabs>

      {tab !== 'lessons' ? (
        <Body style={{ gridTemplateColumns: '1fr' }}>
          <Placeholder>
            {salahTabs.find((item) => item.id === tab)?.label} is coming soon — keep practising
            Lessons for now!
          </Placeholder>
        </Body>
      ) : (
        <Body>
          <LessonList>
            {salahLessons.map((item) => {
              const active = item.id === lesson.id
              return (
                <LessonItem
                  key={item.id}
                  type="button"
                  $active={active}
                  onClick={() => {
                    setLessonId(item.id)
                    setStepIndex(0)
                    setMode('steps')
                    player.close()
                  }}
                >
                  <LessonNumber $active={active}>{item.id}</LessonNumber>
                  <LessonIcon aria-hidden>{item.icon}</LessonIcon>
                  <LessonMeta>
                    <LessonTitle>{item.title}</LessonTitle>
                    <LessonUrdu>{item.titleUrdu}</LessonUrdu>
                  </LessonMeta>
                  <Chevron aria-hidden>›</Chevron>
                </LessonItem>
              )
            })}
          </LessonList>

          <Detail>
            <LessonHero>
              <LessonHeroTitle>{lesson.title}</LessonHeroTitle>
              <LessonHeroUrdu>{lesson.titleUrdu}</LessonHeroUrdu>
              <LessonHeroMeta>
                {lesson.rakat ? `${lesson.rakat} • ` : ''}Step by Step Guide
              </LessonHeroMeta>
            </LessonHero>

            <ModeTabs>
              {lessonModes.map((item) => (
                <ModeTab
                  key={item.id}
                  type="button"
                  $active={mode === item.id}
                  onClick={() => setMode(item.id)}
                >
                  <span aria-hidden>{item.icon}</span>
                  {item.label}
                </ModeTab>
              ))}
            </ModeTabs>

            {!isFajrFlow || mode !== 'steps' ? (
              <Placeholder>
                {mode === 'steps'
                  ? `Step-by-step for “${lesson.title}” is coming next. Try Fajr Salah for now.`
                  : `${lessonModes.find((item) => item.id === mode)?.label} view is coming soon.`}
              </Placeholder>
            ) : (
              <>
                <Stepper>
                  {fajrSteps.map((item, index) => (
                    <StepDot
                      key={item.id}
                      type="button"
                      $active={index === stepIndex}
                      $done={index < stepIndex}
                      onClick={() => {
                        setStepIndex(index)
                        player.close()
                      }}
                      aria-label={item.title}
                    >
                      <StepCircle $active={index === stepIndex} $done={index < stepIndex}>
                        {item.id}
                      </StepCircle>
                      <StepLabel>{item.title.split(' ')[0]}</StepLabel>
                    </StepDot>
                  ))}
                </Stepper>

                <StepCard>
                  <StepHeader>
                    <StepTitleWrap>
                      <StepTitle>
                        {step.id} {step.title}
                      </StepTitle>
                      <StepTitleUrdu>{step.titleUrdu}</StepTitleUrdu>
                    </StepTitleWrap>
                    <Heart aria-hidden>💗</Heart>
                  </StepHeader>

                  <StepGrid>
                    <PoseCard>
                      <PoseFigure aria-hidden>🧒</PoseFigure>
                      <PoseLabel>{step.poseLabel}</PoseLabel>
                      <PoseUrdu>{step.poseLabelUrdu}</PoseUrdu>
                    </PoseCard>

                    <InfoStack>
                      <InfoBox $tone="green">
                        <InfoLabel>English</InfoLabel>
                        <InfoText>{step.english}</InfoText>
                      </InfoBox>
                      <InfoBox $tone="blue">
                        <InfoLabel>اردو</InfoLabel>
                        <InfoText $urdu>{step.urdu}</InfoText>
                      </InfoBox>
                      <InfoBox $tone="yellow">
                        <InfoLabel>💡 Remember</InfoLabel>
                        <InfoText>{step.tip}</InfoText>
                      </InfoBox>
                    </InfoStack>
                  </StepGrid>

                  <ListenBtn type="button" onClick={playStep}>
                    ▶ Listen to this step
                  </ListenBtn>
                </StepCard>

                <NavRow>
                  <NavBtn
                    type="button"
                    $disabled={stepIndex === 0}
                    disabled={stepIndex === 0}
                    onClick={() => {
                      goPrev()
                      player.close()
                    }}
                  >
                    Previous Step
                  </NavBtn>
                  <NavBtn
                    type="button"
                    $primary
                    $disabled={stepIndex === fajrSteps.length - 1}
                    disabled={stepIndex === fajrSteps.length - 1}
                    onClick={() => {
                      goNext()
                      player.close()
                    }}
                  >
                    Next Step ›
                  </NavBtn>
                </NavRow>
              </>
            )}
          </Detail>
        </Body>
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
