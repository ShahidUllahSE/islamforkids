import { useCallback, useEffect, useState } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import { welcomeSlides } from '@/features/welcome/data/slides'
import {
  ArtworkLayer,
  ArtworkSlide,
  BottomScrim,
  Dot,
  Dots,
  Footer,
  LoadingCard,
  LoadingOverlay,
  NextButton,
  SkipButton,
  Spinner,
  TopBar,
  WelcomeRoot,
} from '@/features/welcome/styles/WelcomeFlow.styles'
import { pathToSlide, slideToPath } from '@/utils/welcome'

export function WelcomeFlow() {
  const navigate = useNavigate()
  const { pathname } = useLocation()
  const [slide, setSlide] = useState(() => pathToSlide(pathname))
  const [goingHome, setGoingHome] = useState(false)

  useEffect(() => {
    setSlide(pathToSlide(pathname))
  }, [pathname])

  const goTo = useCallback(
    (index: number) => {
      if (index < 0 || index > welcomeSlides.length - 1 || index === slide) return
      setSlide(index)
      window.history.replaceState(window.history.state, '', slideToPath(index))
    },
    [slide],
  )

  const goHome = useCallback(() => {
    setGoingHome(true)
    navigate('/kid/home', { replace: true })
  }, [navigate])

  const handleNext = () => {
    if (slide < welcomeSlides.length - 1) goTo(slide + 1)
    else goHome()
  }

  const active = welcomeSlides[slide]

  return (
    <WelcomeRoot>
      {goingHome && (
        <LoadingOverlay>
          <LoadingCard>
            <Spinner />
            <p>Loading…</p>
          </LoadingCard>
        </LoadingOverlay>
      )}

      <ArtworkLayer>
        {welcomeSlides.map((item, index) => (
          <ArtworkSlide key={item.id} $active={index === slide} aria-hidden={index !== slide}>
            <img src={item.image} alt={item.alt} draggable={false} />
          </ArtworkSlide>
        ))}
      </ArtworkLayer>

      <BottomScrim />

      <TopBar>
        <SkipButton type="button" onClick={goHome}>
          Skip
        </SkipButton>
      </TopBar>

      <Footer>
        <Dots>
          {welcomeSlides.map((item, index) => (
            <Dot
              key={item.id}
              type="button"
              $active={index === slide}
              onClick={() => goTo(index)}
              aria-label={`Go to slide ${index + 1}`}
            />
          ))}
        </Dots>

        <NextButton type="button" onClick={handleNext} disabled={goingHome}>
          <span>{goingHome ? 'Opening…' : active.cta}</span>
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" aria-hidden>
            <path strokeLinecap="round" strokeLinejoin="round" d="M14 5l7 7m0 0l-7 7m7-7H3" />
          </svg>
        </NextButton>
      </Footer>
    </WelcomeRoot>
  )
}
