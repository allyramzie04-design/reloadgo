import { Link, useParams } from 'react-router-dom'
import { ArrowRight, CheckCircle2, Receipt } from 'lucide-react'
import { Badge, buttonStyles, Card } from '@/components/ui'
import { PageContainer } from '@/components/layout/page-container'
import { getReceipt } from '@/features/payment/payment-storage'
import { formatCurrency, formatDate } from '@/lib/format'
import { routes } from '@/lib/routes'

export function PaymentSuccessPage() {
  const { transactionId } = useParams()
  const receipt = transactionId ? getReceipt(transactionId) : null

  if (!receipt) {
    return (
      <PageContainer className="py-12">
        <Card className="mx-auto max-w-md p-6 text-center">
          <Badge variant="neutral">Receipt unavailable</Badge>
          <h1 className="mt-3 text-heading text-ink">We couldn’t find that receipt</h1>
          <p className="mt-1 text-body text-muted">
            This simulated receipt is not available in this browser.
          </p>
          <Link to={routes.home} className={buttonStyles({ className: 'mt-5' })}>
            Back to dashboard
          </Link>
        </Card>
      </PageContainer>
    )
  }

  const paymentDate = new Date(receipt.date)
  const time = new Intl.DateTimeFormat('en-MY', {
    hour: '2-digit',
    minute: '2-digit',
    hour12: true,
  }).format(paymentDate)

  return (
    <PageContainer className="py-8 sm:py-12">
      <div className="mx-auto flex max-w-2xl animate-rise flex-col gap-6">
        <header className="text-center">
          <span className="mx-auto grid size-16 place-items-center rounded-full bg-success-soft text-success">
            <CheckCircle2 className="size-8" aria-hidden="true" />
          </span>
          <Badge variant="success" dot className="mt-4">
            Payment successful
          </Badge>
          <h1 className="mt-3 text-title text-ink">Reload complete</h1>
          <p className="mt-1 text-body text-muted">
            Your simulated reload was recorded and the amount was deducted from your balance.
          </p>
        </header>

        <Card className="overflow-hidden">
          <div className="flex items-center justify-between gap-3 border-b border-line/70 px-5 py-4">
            <div className="flex items-center gap-2">
              <Receipt className="size-[1.15rem] text-brand" aria-hidden="true" />
              <p className="text-sm font-bold text-ink">Payment receipt</p>
            </div>
            <Badge variant="neutral">Simulated</Badge>
          </div>

          <dl className="divide-y divide-line/70 px-5">
            <div className="flex flex-col gap-1 py-4 sm:flex-row sm:items-center sm:justify-between sm:gap-4">
              <dt className="text-[0.6875rem] font-semibold uppercase tracking-wide text-muted">
                Transaction ID
              </dt>
              <dd className="break-all font-mono text-[0.8125rem] font-semibold text-ink">
                {receipt.transactionId}
              </dd>
            </div>
            <div className="flex items-center justify-between gap-4 py-4">
              <dt className="text-[0.6875rem] font-semibold uppercase tracking-wide text-muted">
                Date
              </dt>
              <dd className="text-right text-sm font-semibold text-ink">
                {formatDate(receipt.date)} · {time}
              </dd>
            </div>
            <div className="flex items-center justify-between gap-4 py-4">
              <dt className="text-[0.6875rem] font-semibold uppercase tracking-wide text-muted">
                Mobile number
              </dt>
              <dd className="text-sm font-semibold text-ink">{receipt.phoneNumber}</dd>
            </div>
            <div className="flex items-center justify-between gap-4 py-4">
              <dt className="text-[0.6875rem] font-semibold uppercase tracking-wide text-muted">
                Reload amount
              </dt>
              <dd className="text-subtitle font-extrabold text-ink">
                {formatCurrency(receipt.amount)}
              </dd>
            </div>
            <div className="flex items-center justify-between gap-4 py-4">
              <dt className="text-[0.6875rem] font-semibold uppercase tracking-wide text-muted">
                Payment method
              </dt>
              <dd className="text-right text-sm font-semibold text-ink">{receipt.methodLabel}</dd>
            </div>
          </dl>
        </Card>

        <p className="rounded-card border border-line bg-surface px-4 py-3 text-center text-[0.75rem] leading-relaxed text-muted">
          No real money was processed. Refreshing or revisiting this receipt will not create another
          transaction.
        </p>

        <div className="flex flex-col gap-3 sm:flex-row sm:justify-center">
          <Link to={routes.history} className={buttonStyles({ size: 'lg' })}>
            View history
            <ArrowRight className="size-4" aria-hidden="true" />
          </Link>
          <Link to={routes.home} className={buttonStyles({ variant: 'outline', size: 'lg' })}>
            Back to dashboard
          </Link>
        </div>
      </div>
    </PageContainer>
  )
}
