import { useEffect, useState } from 'react'
import { useAuth } from '@/app/providers/AuthProvider'
import { useRole } from '@/app/providers/RoleProvider'
import logo from '@/assets/logo.png'
import { LoginModal } from '@/features/auth'
import { homeCategories, navLinks } from '@/features/home/data/categories'
import {
  Brand,
  BrandMark,
  BrandName,
  CategoriesPanel,
  CategoryCard,
  CategoryGrid,
  CategoryImage,
  CategoryLabel,
  Hero,
  HeroActions,
  HeroContent,
  HeroCopy,
  HeroGreeting,
  HeroSubtitle,
  HeroTitle,
  NavActions,
  NavBar,
  NavCta,
  NavLinks,
  Page,
  PrimaryBtn,
  SecondaryBtn,
  Shell,
  SwitchRoleBtn,
  TitleKids,
  TopicChip,
  TopicRow,
} from '@/features/home/styles/HomeDashboard.styles'

const topics = ['Quran', 'Salah', 'Duas', 'Stories', 'Games']

export function HomeDashboard() {
  const { isAuthenticated, logout, user } = useAuth()
  const { setRole, clearRole } = useRole()
  const [loginOpen, setLoginOpen] = useState(false)

  useEffect(() => {
    setRole('kid')
  }, [setRole])

  const handleLogout = () => {
    clearRole()
    logout()
  }

  return (
    <Page id="home">
      <Shell>
        <NavBar>
          <Brand>
            <BrandMark src={logo} alt="" />
            <BrandName>Islam for Kids</BrandName>
          </Brand>

          <NavLinks>
            {navLinks.map((link) => (
              <a key={link.id} href={link.href}>
                {link.label}
              </a>
            ))}
          </NavLinks>

          <NavActions>
            {isAuthenticated ? (
              <SwitchRoleBtn type="button" onClick={handleLogout}>
                Log out
              </SwitchRoleBtn>
            ) : (
              <SwitchRoleBtn type="button" onClick={() => setLoginOpen(true)}>
                Sign In
              </SwitchRoleBtn>
            )}
            <NavCta type="button" onClick={() => document.getElementById('features')?.scrollIntoView()}>
              {isAuthenticated ? 'Kid Home' : 'Get Started'}
            </NavCta>
          </NavActions>
        </NavBar>

        <Hero>
          <HeroContent>
            <HeroCopy>
              <HeroTitle>
                Islam for <TitleKids>Kids</TitleKids>
              </HeroTitle>
              <HeroSubtitle>Fun Learning for a Brighter Muslim Tomorrow</HeroSubtitle>
              <TopicRow>
                {topics.map((topic) => (
                  <TopicChip key={topic}>{topic}</TopicChip>
                ))}
              </TopicRow>
              <HeroGreeting>
                Assalamu <span>Alaikum!</span>
                {user ? ` ${user.email.split('@')[0]}` : ''}
              </HeroGreeting>
              <HeroActions>
                <PrimaryBtn href="#features">
                  Start Learning
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" aria-hidden>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M14 5l7 7m0 0l-7 7m7-7H3" />
                  </svg>
                </PrimaryBtn>
                {isAuthenticated ? (
                  <SecondaryBtn
                    href="#features"
                    onClick={(event) => {
                      event.preventDefault()
                      handleLogout()
                    }}
                  >
                    Sign Out
                  </SecondaryBtn>
                ) : (
                  <SecondaryBtn
                    href="#login"
                    onClick={(event) => {
                      event.preventDefault()
                      setLoginOpen(true)
                    }}
                  >
                    Sign In
                  </SecondaryBtn>
                )}
              </HeroActions>
            </HeroCopy>
          </HeroContent>
        </Hero>

        <CategoriesPanel id="features">
          <CategoryGrid>
            {homeCategories.map((category) => (
              <CategoryCard key={category.id} type="button">
                <CategoryImage src={category.image} alt={category.title} />
                <CategoryLabel>{category.title}</CategoryLabel>
              </CategoryCard>
            ))}
          </CategoryGrid>
        </CategoriesPanel>
      </Shell>

      <LoginModal open={loginOpen} onClose={() => setLoginOpen(false)} />
    </Page>
  )
}
