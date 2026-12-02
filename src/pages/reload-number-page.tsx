import { useState, type FormEvent } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { ArrowRight, Smartphone } from 'lucide-react'
import { Button, buttonStyles, Card, Input } from '@/components/ui'
import { PageContainer } from '@/components/layout/page-container'
import { useAuth } from '@/features/auth/auth-context'
import {
  formatPhoneNumber,
  validatePhoneNumber,
} from '@/features/auth/validation'
import { ReloadStepHeader } from '@/features/reload/components/reload-step-header'
import { useReload } from '@/features/reload/reload-context'
import { routes } from '@/lib/routes'

export function ReloadNumberPage() {
  const { user } = useAuth()
  const { amount, phoneNumber, setPhoneNumber } = useReload()
  const navigate = useNavigate()

  const [value, setValue] = useState(phoneNumber)
  const [error, setError] = useState<string | undefined>()

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()

    const validationError = validatePhoneNumber(value)
    if (validationError) {
      setError(validationError)
      return
    }

    setPhoneNumber(formatPhoneNumber(value))
    navigate(routes.reloadReview)
  }

  return (
    <PageContainer className="py-6 sm:py-8">
      <div className="mx-auto flex max-w-3xl animate-rise flex-col gap-6">
        <ReloadStepHeader
          step={2}
          title="Confirm mobile number"
          description="Check the number that will receive the reload, or enter another one."
        />

        <Card className="p-5 sm:p-6">
          <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-5">
            <Input
              label="Mobile number"
              name="phoneNumber"
              type="tel"
              inputMode="tel"
              autoComplete="tel"
              placeholder="012 345 6789"
              hint="Malaysian mobile number. +60 is accepted."
              leadingIcon={<Smartphone className="size-4" />}
              value={value}
              onChange={(event) => {
                setValue(event.target.value)
                setError(undefined)
              }}
              error={error}
            />

            {user && (
              <p className="rounded-control bg-surface-muted px-3.5 py-3 text-[0.75rem] text-muted">
                Signed in as <span className="font-semibold text-ink">{user.name}</span>. You can
                reload this number or any other valid Malaysian mobile number.
              </p>
            )}

            <div className="flex flex-col-reverse gap-3 sm:flex-row sm:items-center sm:justify-between">
              <Link to={routes.reload} className={buttonStyles({ variant: 'ghost', size: 'lg' })}>
                Back to amount
              </Link>
              <Button type="submit" size="lg" className="w-full sm:w-auto">
                Review reload
                <ArrowRight className="size-4" aria-hidden="true" />
              </Button>
            </div>
          </form>
        </Card>

        {amount !== null && (
          <p className="text-center text-[0.75rem] text-muted">
            Selected amount: <span className="font-semibold text-ink">RM {amount.toFixed(2)}</span>
          </p>
        )}
      </div>
    </PageContainer>
  )
}
