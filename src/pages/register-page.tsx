import { useState, type FormEvent } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { ArrowRight, LockKeyhole, Mail, Smartphone, UserRound } from 'lucide-react'
import { Button, Input } from '@/components/ui'
import { AuthAlert } from '@/features/auth/components/auth-alert'
import { AuthShell } from '@/features/auth/components/auth-shell'
import { PasswordInput } from '@/features/auth/components/password-input'
import { getPostAuthPath } from '@/features/auth/auth-navigation'
import { useAuth } from '@/features/auth/auth-context'
import {
  validateEmail,
  validateName,
  validatePassword,
  validatePasswordConfirmation,
  validatePhoneNumber,
} from '@/features/auth/validation'
import { routes } from '@/lib/routes'

interface RegisterErrors {
  name?: string
  email?: string
  phoneNumber?: string
  password?: string
  confirmPassword?: string
}

export function RegisterPage() {
  const { register } = useAuth()
  const navigate = useNavigate()
  const location = useLocation()

  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [phoneNumber, setPhoneNumber] = useState('')
  const [password, setPassword] = useState('')
  const [confirmPassword, setConfirmPassword] = useState('')
  const [errors, setErrors] = useState<RegisterErrors>({})
  const [formError, setFormError] = useState<string | null>(null)
  const [isSubmitting, setIsSubmitting] = useState(false)

  const clearFieldError = (field: keyof RegisterErrors) => {
    setErrors((current) => ({ ...current, [field]: undefined }))
    setFormError(null)
  }

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    if (isSubmitting) return

    const nextErrors: RegisterErrors = {
      name: validateName(name),
      email: validateEmail(email),
      phoneNumber: validatePhoneNumber(phoneNumber),
      password: validatePassword(password),
      confirmPassword: validatePasswordConfirmation(password, confirmPassword),
    }

    if (Object.values(nextErrors).some(Boolean)) {
      setErrors(nextErrors)
      return
    }

    setIsSubmitting(true)
    setFormError(null)

    const result = await register({ name, email, phoneNumber, password })
    setIsSubmitting(false)

    if (!result.ok) {
      setFormError(result.message)
      const field = result.field
      if (field) {
        setErrors((current) => ({ ...current, [field]: result.message }))
      }
      return
    }

    navigate(getPostAuthPath(location.state), { replace: true })
  }

  return (
    <AuthShell
      eyebrow="Get started"
      title="Create your account"
      subtitle="Join ReloadGo to keep your prepaid credit and plans in one place."
      footer={
        <p>
          Already have an account?{' '}
          <Link
            to={routes.login}
            state={location.state}
            className="font-semibold text-brand transition hover:text-brand-800"
          >
            Sign in
          </Link>
        </p>
      }
    >
      <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-4">
        {formError && <AuthAlert>{formError}</AuthAlert>}

        <Input
          label="Full name"
          name="name"
          autoComplete="name"
          placeholder="Nur Aina binti Ahmad"
          value={name}
          onChange={(event) => {
            setName(event.target.value)
            clearFieldError('name')
          }}
          error={errors.name}
          leadingIcon={<UserRound className="size-4" />}
        />

        <Input
          label="Email address"
          name="email"
          type="email"
          autoComplete="email"
          placeholder="you@example.com"
          value={email}
          onChange={(event) => {
            setEmail(event.target.value)
            clearFieldError('email')
          }}
          error={errors.email}
          leadingIcon={<Mail className="size-4" />}
        />

        <Input
          label="Mobile number"
          name="phoneNumber"
          type="tel"
          inputMode="tel"
          autoComplete="tel"
          placeholder="012 345 6789"
          hint="Malaysian mobile number, with or without +60."
          value={phoneNumber}
          onChange={(event) => {
            setPhoneNumber(event.target.value)
            clearFieldError('phoneNumber')
          }}
          error={errors.phoneNumber}
          leadingIcon={<Smartphone className="size-4" />}
        />

        <PasswordInput
          label="Password"
          name="password"
          autoComplete="new-password"
          placeholder="Create a password"
          hint="At least 8 characters, including a letter and a number."
          value={password}
          onChange={(event) => {
            setPassword(event.target.value)
            clearFieldError('password')
            clearFieldError('confirmPassword')
          }}
          error={errors.password}
          leadingIcon={<LockKeyhole className="size-4" />}
        />

        <PasswordInput
          label="Confirm password"
          name="confirmPassword"
          autoComplete="new-password"
          placeholder="Re-enter your password"
          value={confirmPassword}
          onChange={(event) => {
            setConfirmPassword(event.target.value)
            clearFieldError('confirmPassword')
          }}
          error={errors.confirmPassword}
          leadingIcon={<LockKeyhole className="size-4" />}
        />

        <Button type="submit" size="lg" fullWidth isLoading={isSubmitting} className="mt-1">
          Create account
          {!isSubmitting && <ArrowRight className="size-4" aria-hidden="true" />}
        </Button>
      </form>
    </AuthShell>
  )
}
