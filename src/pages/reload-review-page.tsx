import { Link, useNavigate } from 'react-router-dom'
import { ArrowRight, Info, Pencil, Smartphone, Wallet } from 'lucide-react'
import { Badge, Button, buttonStyles, Card } from '@/components/ui'
import { PageContainer } from '@/components/layout/page-container'
import { ReloadStepHeader } from '@/features/reload/components/reload-step-header'
import { useReload } from '@/features/reload/reload-context'
import { routes } from '@/lib/routes'

export function ReloadReviewPage() {
  const { amount, phoneNumber, reset } = useReload()
  const navigate = useNavigate()

  if (amount === null) {
    return (
      <PageContainer className="py-10">
        <Card className="mx-auto max-w-md p-6 text-center">
          <Badge variant="neutral">No selection</Badge>
          <h1 className="mt-3 text-heading text-ink">Nothing to review yet</h1>
          <p className="mt-1 text-body text-muted">
            Choose a reload amount first to see the review screen.
          </p>
          <Link
            to={routes.reload}
            className={buttonStyles({ className: 'mt-5' })}
          >
            Choose amount
          </Link>
        </Card>
      </PageContainer>
    )
  }

  const handleStartOver = () => {
    reset()
    navigate(routes.reload, { replace: true })
  }

  const handleContinueToPayment = () => {
    navigate(routes.reloadPayment)
  }

  return (
    <PageContainer className="py-6 sm:py-8">
      <div className="mx-auto flex max-w-3xl animate-rise flex-col gap-6">
        <ReloadStepHeader
          step={3}
          title="Review your reload"
          description="Check both details before continuing. You can edit either one."
        />

        <Card className="overflow-hidden">
          <div className="flex items-center justify-between gap-3 border-b border-line/70 px-5 py-4">
            <p className="text-sm font-bold text-ink">Reload details</p>
            <Badge variant="brand" dot>
              For review
            </Badge>
          </div>

          <dl className="divide-y divide-line/70 px-5">
            <div className="flex items-center justify-between gap-4 py-5">
              <div className="flex min-w-0 items-center gap-3">
                <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-brand-50 text-brand">
                  <Smartphone className="size-[1.1rem]" aria-hidden="true" />
                </span>
                <div className="min-w-0">
                  <dt className="text-[0.6875rem] font-semibold uppercase tracking-wide text-muted">
                    Mobile number
                  </dt>
                  <dd className="truncate text-subtitle font-bold text-ink">{phoneNumber}</dd>
                </div>
              </div>
              <Link
                to={routes.reloadNumber}
                className={buttonStyles({ variant: 'soft', size: 'sm' })}
              >
                <Pencil className="size-3.5" aria-hidden="true" />
                Edit
              </Link>
            </div>

            <div className="flex items-center justify-between gap-4 py-5">
              <div className="flex min-w-0 items-center gap-3">
                <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-accent-soft text-brand-900">
                  <Wallet className="size-[1.1rem]" aria-hidden="true" />
                </span>
                <div className="min-w-0">
                  <dt className="text-[0.6875rem] font-semibold uppercase tracking-wide text-muted">
                    Reload amount
                  </dt>
                  <dd className="truncate text-subtitle font-bold text-ink">
                    RM {amount.toFixed(2)}
                  </dd>
                </div>
              </div>
              <Link
                to={routes.reload}
                className={buttonStyles({ variant: 'soft', size: 'sm' })}
              >
                <Pencil className="size-3.5" aria-hidden="true" />
                Edit
              </Link>
            </div>
          </dl>

          <div className="px-5 pb-5">
            <Button
              type="button"
              size="lg"
              fullWidth
              onClick={handleContinueToPayment}
            >
              Continue to payment
              <ArrowRight className="size-4" aria-hidden="true" />
            </Button>
          </div>
        </Card>

        <p className="flex items-start gap-2 rounded-card border border-line bg-surface px-4 py-3 text-[0.75rem] leading-relaxed text-muted">
          <Info className="mt-0.5 size-4 shrink-0 text-brand" aria-hidden="true" />
          Payments in this demo are simulated locally. No real money moves; balances and history
          change only after a successful simulation.
        </p>

        <div className="flex flex-col-reverse items-center justify-between gap-3 sm:flex-row">
          <button
            type="button"
            onClick={handleStartOver}
            className="rounded-pill px-3 py-2 text-[0.8125rem] font-semibold text-muted transition hover:text-brand"
          >
            Start over
          </button>
          <Link to={routes.home} className={buttonStyles({ variant: 'ghost', size: 'sm' })}>
            <ArrowRight className="size-3.5" aria-hidden="true" />
            Back to dashboard
          </Link>
        </div>
      </div>
    </PageContainer>
  )
}
