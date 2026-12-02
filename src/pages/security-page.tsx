import { useState, type FormEvent } from 'react'
import { Link } from 'react-router-dom'
import { ArrowLeft, LockKeyhole, ShieldCheck } from 'lucide-react'
import { Badge, Button, buttonStyles, Card } from '@/components/ui'
import { PageContainer } from '@/components/layout/page-container'
import { AuthAlert } from '@/features/auth/components/auth-alert'
import { PasswordInput } from '@/features/auth/components/password-input'
import { useAuth } from '@/features/auth/auth-context'
import { changePassword } from '@/features/auth/auth-storage'
import {
  validateLoginPassword,
  validatePassword,
  validatePasswordConfirmation,
} from '@/features/auth/validation'
import { routes } from '@/lib/routes'

const localData = [
  { label: 'Session', keys: 'reloadgo.session.v1' },
  { label: 'Profile changes', keys: 'reloadgo.profiles.v1' },
  { label: 'Transactions & receipts', keys: 'reloadgo.transactions.v1, reloadgo.receipts.v1' },
  {
    label: 'Preferences',
    keys: 'reloadgo.app.settings.v1, reloadgo.reminder.settings.v1',
  },
  { label: 'Notifications', keys: 'reloadgo.notifications.v1' },
  { label: 'Demo password changes', keys: 'reloadgo.passwords.v1' },
]

export function SecurityPage() {
  const { user } = useAuth()
  const [currentPassword, setCurrentPassword] = useState('')
  const [newPassword, setNewPassword] = useState('')
  const [confirmPassword, setConfirmPassword] = useState('')
  const [errors, setErrors] = useState<{
    current?: string
    next?: string
    confirm?: string
  }>({})
  const [formError, setFormError] = useState<string | null>(null)
  const [success, setSuccess] = useState(false)

  if (!user) return null

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()

    const nextErrors = {
      current: validateLoginPassword(currentPassword),
      next: validatePassword(newPassword),
      confirm: validatePasswordConfirmation(newPassword, confirmPassword),
    }

    if (nextErrors.current || nextErrors.next || nextErrors.confirm) {
      setErrors(nextErrors)
      return
    }

    const result = changePassword(user.id, currentPassword, newPassword)

    if (!result.ok) {
      setFormError(result.message)
      setSuccess(false)
      return
    }

    setCurrentPassword('')
    setNewPassword('')
    setConfirmPassword('')
    setErrors({})
    setFormError(null)
    setSuccess(true)
  }

  return (
    <PageContainer className="py-6 sm:py-8">
      <div className="mx-auto flex max-w-3xl animate-rise flex-col gap-6">
        <header>
          <Badge variant="brand" dot>
            Account
          </Badge>
          <h1 className="mt-3 text-title text-ink">Security &amp; privacy</h1>
          <p className="mt-1 text-body text-muted">
            Demo-only credentials and clear information about local data.
          </p>
        </header>

        <Card className="p-5 sm:p-6">
          <div className="flex items-start gap-3">
            <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-brand-50 text-brand">
              <LockKeyhole className="size-[1.1rem]" aria-hidden="true" />
            </span>
            <div>
              <p className="text-sm font-bold text-ink">Change demo password</p>
              <p className="mt-0.5 text-[0.75rem] text-muted">
                Minimum 8 characters with at least one letter and one number.
              </p>
            </div>
          </div>

          <form onSubmit={handleSubmit} noValidate className="mt-4 flex flex-col gap-4">
            {formError && <AuthAlert>{formError}</AuthAlert>}
            {success && (
              <div
                role="status"
                className="rounded-control border border-success/20 bg-success-soft px-3.5 py-3 text-[0.8125rem] font-medium text-success"
              >
                Demo password updated. It is saved only in this browser.
              </div>
            )}

            <PasswordInput
              label="Current password"
              name="currentPassword"
              autoComplete="current-password"
              placeholder="Enter current password"
              value={currentPassword}
              onChange={(event) => {
                setCurrentPassword(event.target.value)
                setErrors((current) => ({ ...current, current: undefined }))
                setSuccess(false)
              }}
              error={errors.current}
            />
            <PasswordInput
              label="New password"
              name="newPassword"
              autoComplete="new-password"
              placeholder="Create a new password"
              value={newPassword}
              onChange={(event) => {
                setNewPassword(event.target.value)
                setErrors((current) => ({ ...current, next: undefined }))
                setSuccess(false)
              }}
              error={errors.next}
            />
            <PasswordInput
              label="Confirm new password"
              name="confirmPassword"
              autoComplete="new-password"
              placeholder="Re-enter new password"
              value={confirmPassword}
              onChange={(event) => {
                setConfirmPassword(event.target.value)
                setErrors((current) => ({ ...current, confirm: undefined }))
                setSuccess(false)
              }}
              error={errors.confirm}
            />

            <Button type="submit" size="md" className="self-start">
              Update password
            </Button>
          </form>
        </Card>

        <Card className="p-5 sm:p-6">
          <div className="flex items-start gap-3">
            <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-accent-soft text-brand-900">
              <ShieldCheck className="size-[1.1rem]" aria-hidden="true" />
            </span>
            <div>
              <p className="text-sm font-bold text-ink">Your account data</p>
              <p className="mt-0.5 text-[0.75rem] text-muted">
                Everything below stays in this browser. Nothing is sent to a server.
              </p>
            </div>
          </div>

          <ul className="mt-4 divide-y divide-line/70">
            {localData.map((item) => (
              <li key={item.label} className="flex flex-col gap-1 py-3 sm:flex-row sm:items-center sm:justify-between sm:gap-4">
                <span className="text-sm font-semibold text-ink">{item.label}</span>
                <span className="break-all font-mono text-[0.6875rem] text-muted">{item.keys}</span>
              </li>
            ))}
          </ul>

          <p className="mt-4 text-[0.75rem] leading-relaxed text-muted">
            This is a coursework demonstration, not production-grade security. Demo passwords are
            stored locally in plain text so the simulated login works after a refresh. Do not reuse
            a real password here. Clearing site data removes all demo records.
          </p>
        </Card>

        <Link
          to={routes.account}
          className={buttonStyles({ variant: 'ghost', size: 'sm', className: 'self-start' })}
        >
          <ArrowLeft className="size-3.5" aria-hidden="true" />
          Back to account
        </Link>
      </div>
    </PageContainer>
  )
}
