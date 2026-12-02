import { useState, type FormEvent } from 'react'
import { useNavigate } from 'react-router-dom'
import { ArrowRight, Info } from 'lucide-react'
import { Button, Card, Input } from '@/components/ui'
import { PageContainer } from '@/components/layout/page-container'
import { ReloadStepHeader } from '@/features/reload/components/reload-step-header'
import { MAX_RELOAD_AMOUNT, MIN_RELOAD_AMOUNT, PRESET_AMOUNTS } from '@/features/reload/constants'
import { useReload } from '@/features/reload/reload-context'
import { validateReloadAmount } from '@/features/reload/validation'
import { routes } from '@/lib/routes'

export function ReloadAmountPage() {
  const { amount, setAmount } = useReload()
  const navigate = useNavigate()

  const [customAmount, setCustomAmount] = useState(() =>
    amount !== null && !PRESET_AMOUNTS.includes(amount) ? String(amount) : '',
  )
  const [error, setError] = useState<string | undefined>()

  const selectedPreset =
    !customAmount.trim() && amount !== null && PRESET_AMOUNTS.includes(amount) ? amount : null

  const choosePreset = (value: number) => {
    setAmount(value)
    setCustomAmount('')
    setError(undefined)
  }

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()

    if (customAmount.trim()) {
      const validationError = validateReloadAmount(customAmount)
      if (validationError) {
        setError(validationError)
        return
      }
      setAmount(Number(customAmount))
    } else if (amount === null) {
      setError('Choose a preset amount or enter a custom amount.')
      return
    }

    navigate(routes.reloadNumber)
  }

  return (
    <PageContainer className="py-6 sm:py-8">
      <div className="mx-auto flex max-w-3xl animate-rise flex-col gap-6">
        <ReloadStepHeader
          step={1}
          title="Choose reload amount"
          description="Pick a popular value or enter your own amount between RM5 and RM100."
        />

        <Card className="p-5 sm:p-6">
          <p className="text-[0.6875rem] font-semibold uppercase tracking-[0.14em] text-muted">
            Preset amounts
          </p>

          <div className="mt-3 grid grid-cols-3 gap-3 sm:grid-cols-4">
            {PRESET_AMOUNTS.map((value) => (
              <Button
                key={value}
                type="button"
                size="lg"
                fullWidth
                className="px-2 sm:px-4"
                variant={selectedPreset === value ? 'primary' : 'outline'}
                aria-pressed={selectedPreset === value}
                onClick={() => choosePreset(value)}
              >
                RM {value}
              </Button>
            ))}
          </div>

          <div className="my-6 flex items-center gap-3 text-[0.6875rem] font-semibold uppercase tracking-wide text-muted">
            <span className="h-px flex-1 bg-line" aria-hidden="true" />
            or enter a custom amount
            <span className="h-px flex-1 bg-line" aria-hidden="true" />
          </div>

          <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-5">
            <Input
              label="Custom amount"
              name="amount"
              type="number"
              min={MIN_RELOAD_AMOUNT}
              max={MAX_RELOAD_AMOUNT}
              step="0.01"
              inputMode="decimal"
              placeholder="7.50"
              hint="RM5 – RM100, up to 2 decimal places."
              leadingIcon={<span className="text-sm font-bold">RM</span>}
              value={customAmount}
              onChange={(event) => {
                setCustomAmount(event.target.value)
                setError(undefined)
              }}
              error={error}
            />

            <Button type="submit" size="lg" className="w-full sm:w-auto sm:self-end">
              Continue
              <ArrowRight className="size-4" aria-hidden="true" />
            </Button>
          </form>
        </Card>

        <p className="flex items-start gap-2 rounded-card border border-line bg-surface px-4 py-3 text-[0.75rem] text-muted">
          <Info className="mt-0.5 size-4 shrink-0 text-brand" aria-hidden="true" />
          This is a preview flow. Payment processing is not part of this phase, so no balance or
          transaction changes will be made.
        </p>
      </div>
    </PageContainer>
  )
}
