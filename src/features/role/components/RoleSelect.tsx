import { useNavigate } from 'react-router-dom'
import { useRole } from '@/app/providers/RoleProvider'
import { roleOptions } from '@/features/role/data/roles'
import {
  Eyebrow,
  Grid,
  Header,
  Page,
  RoleBadge,
  RoleBody,
  RoleCard,
  RoleCta,
  RoleDescription,
  RoleImage,
  RoleTitle,
  Shell,
  Subtitle,
  Title,
} from '@/features/role/styles/RoleSelect.styles'
import type { UserRole } from '@/types/role'

export function RoleSelect() {
  const navigate = useNavigate()
  const { setRole } = useRole()

  const chooseRole = (role: UserRole, path: string) => {
    setRole(role)
    navigate(path, { replace: true })
  }

  return (
    <Page>
      <Shell>
        <Header>
          <Eyebrow>Choose your journey</Eyebrow>
          <Title>Who is learning today?</Title>
          <Subtitle>
            Pick a role to continue. Kids get the fun learning home. Parents get tools to guide and
            support.
          </Subtitle>
        </Header>

        <Grid>
          {roleOptions.map((option) => (
            <RoleCard
              key={option.id}
              type="button"
              onClick={() => chooseRole(option.id, option.path)}
            >
              <RoleImage src={option.image} alt={option.title} />
              <RoleBody>
                <RoleBadge $tone={option.id}>{option.subtitle}</RoleBadge>
                <RoleTitle>{option.title}</RoleTitle>
                <RoleDescription>{option.description}</RoleDescription>
                <RoleCta $tone={option.id}>
                  {option.cta}
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" aria-hidden>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M14 5l7 7m0 0l-7 7m7-7H3" />
                  </svg>
                </RoleCta>
              </RoleBody>
            </RoleCard>
          ))}
        </Grid>
      </Shell>
    </Page>
  )
}
