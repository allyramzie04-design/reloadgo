import { useRef, useState, type FormEvent } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { ArrowRight, LockKeyhole, Mail, ScanFace } from 'lucide-react'
import { Button, Input } from '@/components/ui'
import { AuthAlert } from '@/features/auth/components/auth-alert'
import { AuthShell } from '@/features/auth/components/auth-shell'
import {
  FaceIdDialog,
  type FaceIdPhase,
} from '@/features/auth/components/face-id-dialog'
import { PasswordInput } from '@/features/auth/components/password-input'
import { getPostAuthPath } from '@/features/auth/auth-navigation'
import { getDemoCredentials } from '@/features/auth/auth-storage'
import { useAuth } from '@/features/auth/auth-context'
import { validateEmail, validateLoginPassword } from '@/features/auth/validation'
import { routes } from '@/lib/routes'

interface LoginErrors {
  email?: string
  password?: string
}

export function LoginPage() {
  const { login } = useAuth()
  const navigate = useNavigate()
  const location = useLocation()

  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [errors, setErrors] = useState<LoginErrors>({})
  const [formError, setFormError] = useState<string | null>(null)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [facePhase, setFacePhase] = useState<FaceIdPhase>('idle')
  const [faceError, setFaceError] = useState<string | null>(null)
  const faceAttemptRef = useRef(false)

  const updateEmail = (value: string) => {
    setEmail(value)
    setErrors((current) => ({ ...current, email: undefined }))
    setFormError(null)
  }

  const updatePassword = (value: string) => {
    setPassword(value)
    setErrors((current) => ({ ...current, password: undefined }))
    setFormError(null)
  }

  const fillDemoCredentials = () => {
    const demo = getDemoCredentials()
    setEmail(demo.email)
    setPassword(demo.password)
    setErrors({})
    setFormError(null)
  }

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    if (isSubmitting) return

    const nextErrors: LoginErrors = {
      email: validateEmail(email),
      password: validateLoginPassword(password),
    }

    if (nextErrors.email || nextErrors.password) {
      setErrors(nextErrors)
      return
    }

    setIsSubmitting(true)
    setFormError(null)

    const result = await login({ email, password })
    setIsSubmitting(false)

    if (!result.ok) {
      setFormError(result.message)
      return
    }

    navigate(getPostAuthPath(location.state), { replace: true })
  }

  const startFaceId = async () => {
    if (faceAttemptRef.current) return

    faceAttemptRef.current = true
    setFaceError(null)
    setFacePhase('scanning')

    // Face ID always lands on the dashboard, not a remembered protected route.
    navigate(routes.login, { replace: true, state: null })

    try {
      // Purely visual timing — no camera or biometric API is involved.
      await new Promise((resolve) => setTimeout(resolve, 1600))
      setFacePhase('recognized')
      await new Promise((resolve) => setTimeout(resolve, 650))

      const result = await login(getDemoCredentials())
      if (!result.ok) {
        setFaceError(result.message)
        setFacePhase('error')
        return
      }

      navigate(routes.home, { replace: true })
    } catch {
      setFaceError('The demo scan could not complete. Please use email and password instead.')
      setFacePhase('error')
    } finally {
      faceAttemptRef.current = false
    }
  }

  const dismissFaceId = () => {
    setFacePhase('idle')
    setFaceError(null)
  }

  return (
    <AuthShell
      eyebrow="Welcome back"
      title="Sign in to ReloadGo"
      subtitle="Access your balance, plans and account details."
      footer={
        <p>
          New to ReloadGo?{' '}
          <Link
            to={routes.register}
            state={location.state}
            className="font-semibold text-brand transition hover:text-brand-800"
          >
            Create an account
          </Link>
        </p>
      }
    >
      <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-4">
        {formError && <AuthAlert>{formError}</AuthAlert>}

        <Input
          label="Email address"
          name="email"
          type="email"
          autoComplete="email"
          placeholder="you@example.com"
          value={email}
          onChange={(event) => updateEmail(event.target.value)}
          error={errors.email}
          leadingIcon={<Mail className="size-4" />}
        />

        <PasswordInput
          label="Password"
          name="password"
          autoComplete="current-password"
          placeholder="Enter your password"
          value={password}
          onChange={(event) => updatePassword(event.target.value)}
          error={errors.password}
          leadingIcon={<LockKeyhole className="size-4" />}
        />

        <Button type="submit" size="lg" fullWidth isLoading={isSubmitting} className="mt-1">
          Sign in
          {!isSubmitting && <ArrowRight className="size-4" aria-hidden="true" />}
        </Button>
      </form>

      <div className="mt-5">
        <div className="flex items-center gap-3">
          <span className="h-px flex-1 bg-line/70" aria-hidden="true" />
          <span className="text-[0.6875rem] font-semibold uppercase tracking-wide text-muted">
            or
          </span>
          <span className="h-px flex-1 bg-line/70" aria-hidden="true" />
        </div>

        <Button
          type="button"
          variant="accent"
          size="lg"
          fullWidth
          className="mt-4"
          onClick={startFaceId}
          disabled={facePhase !== 'idle'}
        >
          <ScanFace className="size-5" aria-hidden="true" />
          Continue with Face ID
        </Button>
        <p className="mt-2 text-center text-caption text-muted">
          Quick demo sign-in — no camera or biometrics involved.
        </p>
      </div>

      <div className="mt-5 border-t border-line/70 pt-5">
        <div className="rounded-control border border-dashed border-brand-200 bg-brand-50/60 p-3.5">
          <div className="flex items-center justify-between gap-2">
            <p className="text-[0.6875rem] font-semibold uppercase tracking-[0.12em] text-brand-700">
              Demo account
            </p>
            <Button
              type="button"
              variant="ghost"
              size="sm"
              className="h-7 px-2 text-[0.6875rem]"
              onClick={fillDemoCredentials}
            >
              Fill demo details
            </Button>
          </div>
          <div className="mt-1.5 flex flex-col gap-0.5 font-mono text-[0.6875rem] leading-relaxed text-ink-soft sm:flex-row sm:gap-4">
            <span>{getDemoCredentials().email}</span>
            <span>Password: {getDemoCredentials().password}</span>
          </div>
        </div>
      </div>

      <FaceIdDialog phase={facePhase} message={faceError} onDismiss={dismissFaceId} />
    </AuthShell>
  )
}
