import { useState } from 'react'
import styled from 'styled-components'
import { useAuth } from '@/app/providers/AuthProvider'
import { useRole } from '@/app/providers/RoleProvider'
import logo from '@/assets/logo.png'
import { DuasPage } from '@/features/kid/components/DuasPage'
import { KidHome } from '@/features/kid/components/KidHome'
import { ProgressPage } from '@/features/kid/components/ProgressPage'
import { QuranReading } from '@/features/kid/components/QuranReading'
import { SalahEducation } from '@/features/kid/components/SalahEducation'
import { StoriesPage } from '@/features/kid/components/StoriesPage'
import { kidNavItems } from '@/features/kid/data/surahs'
import {
  PromoArt as DuaPromoArt,
  PromoText as DuaPromoText,
  PromoTitle as DuaPromoTitle,
  SidebarPromo as DuaSidebarPromo,
} from '@/features/kid/styles/DuasPage.styles'
import {
  Brand,
  BrandMark,
  BrandName,
  GhostBtn,
  Greeting,
  Main,
  MainPanel,
  NavIcon,
  NavItem,
  NavList,
  Page,
  Sidebar,
  SidebarArt,
  SidebarUser,
} from '@/features/kid/styles/KidDashboard.styles'
import {
  PromoArt as ProgressPromoArt,
  PromoText as ProgressPromoText,
  PromoTitle as ProgressPromoTitle,
  SidebarPromo as ProgressSidebarPromo,
} from '@/features/kid/styles/ProgressPage.styles'
import {
  PromoArt,
  PromoText,
  PromoTitle,
  SidebarPromo,
} from '@/features/kid/styles/SalahEducation.styles'
import {
  PromoArt as StoryPromoArt,
  PromoText as StoryPromoText,
  PromoTitle as StoryPromoTitle,
  SidebarPromo as StorySidebarPromo,
} from '@/features/kid/styles/StoriesPage.styles'

const ComingSoon = styled.div`
  flex: 1;
  display: grid;
  place-items: center;
  margin: 1rem;
  border-radius: 20px;
  background: #ffffff;
  border: 1px dashed #cbd5e1;
  color: #64748b;
  font-family: ${({ theme }) => theme.fonts.display};
  font-weight: 700;
  text-align: center;
  padding: 2rem;
`

const readyNav = new Set(['home', 'quran', 'salah', 'duas', 'stories', 'progress'])

export function KidDashboard() {
  const { logout, user } = useAuth()
  const { clearRole } = useRole()
  const [activeNav, setActiveNav] = useState('home')

  const displayName = user?.email.split('@')[0] ?? 'kid'

  const handleLogout = () => {
    clearRole()
    logout()
  }

  return (
    <Page>
      <Sidebar>
        <Brand>
          <BrandMark src={logo} alt="" />
          <BrandName>Islam for Kids</BrandName>
        </Brand>

        <NavList>
          {kidNavItems.map((item) => (
            <NavItem
              key={item.id}
              type="button"
              $active={activeNav === item.id}
              onClick={() => setActiveNav(item.id)}
            >
              <NavIcon aria-hidden $active={activeNav === item.id} $tone={item.tone}>
                {item.icon}
              </NavIcon>
              {item.label}
            </NavItem>
          ))}
        </NavList>

        <SidebarUser>
          <Greeting>Hi, {displayName}</Greeting>
          <GhostBtn type="button" onClick={handleLogout}>
            Log out
          </GhostBtn>
        </SidebarUser>

        {activeNav === 'salah' ? (
          <SidebarPromo>
            <PromoArt aria-hidden>👦👧</PromoArt>
            <PromoTitle>Salah is for Boys & Girls</PromoTitle>
            <PromoText>Let&apos;s learn together and build a beautiful habit for life.</PromoText>
          </SidebarPromo>
        ) : activeNav === 'duas' ? (
          <DuaSidebarPromo>
            <DuaPromoArt aria-hidden>🤲✨</DuaPromoArt>
            <DuaPromoTitle>Ask Allah anytime</DuaPromoTitle>
            <DuaPromoText>Dua is talking to Allah — He always loves to hear from you.</DuaPromoText>
          </DuaSidebarPromo>
        ) : activeNav === 'stories' ? (
          <StorySidebarPromo>
            <StoryPromoArt aria-hidden>📚⭐</StoryPromoArt>
            <StoryPromoTitle>Story time magic</StoryPromoTitle>
            <StoryPromoText>Every story leaves a little light of wisdom in your heart.</StoryPromoText>
          </StorySidebarPromo>
        ) : activeNav === 'progress' ? (
          <ProgressSidebarPromo>
            <ProgressPromoArt aria-hidden>🏅⭐</ProgressPromoArt>
            <ProgressPromoTitle>Keep shining</ProgressPromoTitle>
            <ProgressPromoText>Every ayah, dua, and kind habit adds a star to your journey.</ProgressPromoText>
          </ProgressSidebarPromo>
        ) : (
          <SidebarArt aria-hidden />
        )}
      </Sidebar>

      <Main>
        <MainPanel>
          {activeNav === 'home' && (
            <KidHome kidName={displayName} onNavigate={setActiveNav} />
          )}
          {activeNav === 'quran' && <QuranReading />}
          {activeNav === 'salah' && <SalahEducation />}
          {activeNav === 'duas' && <DuasPage />}
          {activeNav === 'stories' && <StoriesPage />}
          {activeNav === 'progress' && (
            <ProgressPage kidName={displayName} onNavigate={setActiveNav} />
          )}
          {!readyNav.has(activeNav) && (
            <ComingSoon>
              {kidNavItems.find((item) => item.id === activeNav)?.label ?? 'This page'} is coming
              soon!
            </ComingSoon>
          )}
        </MainPanel>
      </Main>
    </Page>
  )
}
