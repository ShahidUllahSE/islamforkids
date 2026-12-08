import { useEffect, useState, type FormEvent } from 'react'
import { useAuth } from '@/app/providers/AuthProvider'
import { useRole } from '@/app/providers/RoleProvider'
import logo from '@/assets/logo.png'
import {
  Brand,
  BrandMark,
  BrandName,
  CloseBtn,
  ErrorText,
  Field,
  Form,
  Input,
  ModalCard,
  Overlay,
  SubmitBtn,
  Subtitle,
  Title,
} from '@/features/auth/styles/LoginModal.styles'
import { isValidEmail } from '@/utils/auth'

type LoginModalProps = {
  open: boolean
  onClose: () => void
}

export function LoginModal({ open, onClose }: LoginModalProps) {
  const { login } = useAuth()
  const { setRole } = useRole()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [submitting, setSubmitting] = useState(false)

  useEffect(() => {
    if (!open) return

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose()
    }

    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [open, onClose])

  if (!open) return null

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

    window.setTimeout(() => {
      login(trimmedEmail)
      setRole('kid')
      setSubmitting(false)
      setEmail('')
      setPassword('')
      onClose()
    }, 300)
  }

  return (
    <Overlay
      role="presentation"
      onClick={(event) => {
        if (event.target === event.currentTarget) onClose()
      }}
    >
      <ModalCard role="dialog" aria-modal="true" aria-labelledby="login-modal-title">
        <CloseBtn type="button" onClick={onClose} aria-label="Close login">
          ×
        </CloseBtn>

        <Brand>
          <BrandMark src={logo} alt="" />
          <BrandName>Islam for Kids</BrandName>
        </Brand>

        <Title id="login-modal-title">Welcome back</Title>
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
              autoFocus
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
      </ModalCard>
    </Overlay>
  )
}
