import { useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '@/app/providers/AuthProvider'
import { useRole } from '@/app/providers/RoleProvider'
import logo from '@/assets/logo.png'
import {
  Brand,
  BrandMark,
  Card,
  CardText,
  CardTitle,
  Grid,
  Hero,
  HeroCopy,
  HeroText,
  HeroTitle,
  NavBar,
  Page,
  Panel,
  SwitchBtn,
} from '@/features/parent/styles/ParentHome.styles'

const parentCards = [
  {
    title: 'Child Progress',
    text: 'See Quran, Salah, Duas and game activity for your children in one place.',
  },
  {
    title: 'Learning Goals',
    text: 'Set gentle daily goals and celebrate streaks that build strong habits.',
  },
  {
    title: 'Safe Controls',
    text: 'Manage screen time, content focus, and keep learning age-appropriate.',
  },
]

export function ParentHome() {
  const navigate = useNavigate()
  const { logout } = useAuth()
  const { setRole, clearRole } = useRole()

  useEffect(() => {
    setRole('parent')
  }, [setRole])

  const switchRole = () => {
    clearRole()
    logout()
    navigate('/kid/home', { replace: true })
  }

  return (
    <Page>
      <NavBar>
        <Brand>
          <BrandMark src={logo} alt="" />
          Parent Home
        </Brand>
        <SwitchBtn type="button" onClick={switchRole}>
          Switch Role
        </SwitchBtn>
      </NavBar>

      <Hero>
        <HeroCopy>
          <HeroTitle>Guide with Love</HeroTitle>
          <HeroText>
            Support your child’s Islamic learning with progress insights, goals, and safe controls.
          </HeroText>
        </HeroCopy>
      </Hero>

      <Panel>
        <Grid>
          {parentCards.map((card) => (
            <Card key={card.title}>
              <CardTitle>{card.title}</CardTitle>
              <CardText>{card.text}</CardText>
            </Card>
          ))}
        </Grid>
      </Panel>
    </Page>
  )
}
