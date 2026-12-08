import { useState, type FormEvent } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '@/app/providers/AuthProvider'
import { useRole } from '@/app/providers/RoleProvider'
import homeHero from '@/assets/images/home-hero.png'
import logo from '@/assets/logo.png'
import {
  Backdrop,
  Brand,
  BrandMark,
  BrandName,
  Card,
  CardWrap,
  ErrorText,
  Field,
  Form,
  Hint,
  Input,
  Page,
  SoftScrim,
  SubmitBtn,
  Subtitle,
  Title,
} from '@/features/auth/styles/Login.styles'
import { isValidEmail } from '@/utils/auth'

export function LoginForm() {
  const navigate = useNavigate()
  const { login } = useAuth()
  const { setRole } = useRole()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [submitting, setSubmitting] = useState(false)

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    setError('')

    const trimmedEmail = email.trim()
    if (!isValidEmail(trimmedEmail)) {
      setError('Please enter a valid email address.')
      return
    }
    if (password.length < 6) {
      setError('Password must be at least 6 characters.')
      return
    }

    setSubmitting(true)

    // Frontend-only auth for now — replace with API later
    window.setTimeout(() => {
      login(trimmedEmail)
      setRole('kid')
      navigate('/kid/home', { replace: true })
    }, 350)
  }

  return (
    <Page>
      <Backdrop>
        <img src={homeHero} alt="Islam for Kids" draggable={false} />
      </Backdrop>
      <SoftScrim />

      <CardWrap>
        <Card>
          <Brand>
            <BrandMark src={logo} alt="" />
            <BrandName>Islam for Kids</BrandName>
          </Brand>

          <Title>Welcome back</Title>
          <Subtitle>Sign in with your email and password to continue learning.</Subtitle>

          <Form onSubmit={handleSubmit} noValidate>
            <Field>
              Email
              <Input
                type="email"
                name="email"
                autoComplete="email"
                placeholder="you@example.com"
                value={email}
                onChange={(event) => setEmail(event.target.value)}
              />
            </Field>

            <Field>
              Password
              <Input
                type="password"
                name="password"
                autoComplete="current-password"
                placeholder="Enter your password"
                value={password}
                onChange={(event) => setPassword(event.target.value)}
              />
            </Field>

            {error ? <ErrorText>{error}</ErrorText> : null}

            <SubmitBtn type="submit" disabled={submitting}>
              <span>{submitting ? 'Signing in…' : 'Sign In'}</span>
              {!submitting && (
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" aria-hidden>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M14 5l7 7m0 0l-7 7m7-7H3" />
                </svg>
              )}
            </SubmitBtn>
          </Form>

          <Hint>Frontend login only for now — any valid email + 6+ character password works.</Hint>
        </Card>
      </CardWrap>
    </Page>
  )
}
