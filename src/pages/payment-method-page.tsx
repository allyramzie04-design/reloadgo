import { useEffect, useRef, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  CircleAlert,
  LoaderCircle,
  ShieldCheck,
} from 'lucide-react'
import { Badge, Button, buttonStyles, Card } from '@/components/ui'
import { PageContainer } from '@/components/layout/page-container'
import { useAuth } from '@/features/auth/auth-context'
import { addNotification } from '@/features/notifications/notification-storage'
import { getAppSettings } from '@/features/settings/app-settings-storage'
import { getPreferredPaymentMethod } from '@/features/payment/payment-method-storage'
import {
  createTransactionId,
  saveReceipt,
  saveTransaction,
} from '@/features/payment/payment-storage'
import { addRewardActivity } from '@/features/rewards/reward-storage'
import {
  CASHBACK_AMOUNT,
  pointsForReload,
  qualifiesForCashback,
} from '@/features/rewards/rewards-data'
import { PaymentMethodOptions } from '@/features/payment/components/payment-method-options'
import { PAYMENT_METHOD_OPTIONS, type PaymentMethodId } from '@/features/payment/types'
import { ReloadStepHeader } from '@/features/reload/components/reload-step-header'
import { useReload } from '@/features/reload/reload-context'
import { formatCurrency } from '@/lib/format'
import { routes } from '@/lib/routes'
import type { Transaction } from '@/types'

const PAYMENT_DELAY_MS = 1800

export function PaymentMethodPage() {
  const { user, updateUser } = useAuth()
  const { amount, phoneNumber } = useReload()
  const navigate = useNavigate()

  const [methodId, setMethodId] = useState<PaymentMethodId>(
    () => getPreferredPaymentMethod(user?.id ?? '') ?? 'fpx',
  )
  const [isProcessing, setIsProcessing] = useState(false)
  const processingRef = useRef(false)

  const selectedMethod =
    PAYMENT_METHOD_OPTIONS.find((option) => option.id === methodId) ?? PAYMENT_METHOD_OPTIONS[0]

  const availableBalance = user?.balance ?? 0
  const hasSufficientBalance = amount !== null && availableBalance >= amount
  const shortfall = amount !== null ? Math.max(amount - availableBalance, 0) : 0
  const remainingBalance = amount !== null ? availableBalance - amount : availableBalance

  // Insufficient funds never create a transaction or deduct money. Notify once
  // per balance/amount combination so refreshes do not duplicate alerts.
  useEffect(() => {
    if (!user || amount === null || availableBalance >= amount) return
    if (!getAppSettings(user.id).reloadNotifications) return

    addNotification(user.id, {
      id: `reload-insufficient-${user.id}-${amount}-${availableBalance}`,
      userId: user.id,
      type: 'reload_failed',
      title: 'Reload could not proceed',
      description: `${formatCurrency(availableBalance)} is not enough for a ${formatCurrency(amount)} reload to ${phoneNumber}. No balance was deducted.`,
      createdAt: new Date().toISOString(),
      read: false,
    })
  }, [user, amount, availableBalance, phoneNumber])

  const handlePayment = async () => {
    if (!user || amount === null || !phoneNumber || processingRef.current) return
    if (availableBalance < amount) return

    processingRef.current = true
    setIsProcessing(true)
    await new Promise((resolve) => setTimeout(resolve, PAYMENT_DELAY_MS))

    const occurredAt = new Date().toISOString()
    const transactionId = createTransactionId()
    const date = occurredAt

    const transaction: Transaction = {
      id: transactionId,
      title: 'Mobile reload',
      subtitle: `${selectedMethod.label} · ${phoneNumber}`,
      amount: -amount,
      date,
      status: 'success',
      type: 'reload',
    }

    saveTransaction(user.id, transaction)
    saveReceipt({
      transactionId,
      userId: user.id,
      date,
      phoneNumber,
      amount,
      methodId: selectedMethod.id,
      methodLabel: selectedMethod.label,
    })

    const earnedPoints = pointsForReload(amount)
    const cashbackAwarded = qualifiesForCashback(amount, date)
    const nextBalance = Number(
      (availableBalance - amount + (cashbackAwarded ? CASHBACK_AMOUNT : 0)).toFixed(2),
    )

    addRewardActivity(user.id, {
      id: `points-${transactionId}`,
      userId: user.id,
      type: 'points',
      title: 'Reload points',
      description: `Earned ${earnedPoints} points from a RM ${amount.toFixed(2)} reload.`,
      pointsDelta: earnedPoints,
      createdAt: date,
    })

    if (cashbackAwarded) {
      saveTransaction(user.id, {
        id: `cashback-${transactionId}`,
        title: 'Cashback Fridays',
        subtitle: `RM${CASHBACK_AMOUNT} cashback · ${transactionId}`,
        amount: CASHBACK_AMOUNT,
        date,
        status: 'success',
        type: 'cashback',
      })

      addRewardActivity(user.id, {
        id: `cashback-${transactionId}`,
        userId: user.id,
        type: 'cashback',
        title: 'Cashback Fridays',
        description: `RM${CASHBACK_AMOUNT} awarded for a qualifying Friday reload.`,
        pointsDelta: 0,
        amount: CASHBACK_AMOUNT,
        createdAt: date,
      })

      addNotification(user.id, {
        id: `cashback-${transactionId}`,
        userId: user.id,
        type: 'reward',
        title: 'RM5 cashback awarded',
        description: `Your Friday reload above RM20 earned RM5 cashback. Your balance now includes the reward.`,
        createdAt: date,
        read: false,
      })
    }

    updateUser({ balance: nextBalance, points: user.points + earnedPoints })

    if (getAppSettings(user.id).reloadNotifications) {
      addNotification(user.id, {
        id: `reload-success-${transactionId}`,
        userId: user.id,
        type: 'reload_success',
        title: 'Reload successful',
        description: `RM ${amount.toFixed(2)} sent to ${phoneNumber} via ${selectedMethod.label}.`,
        createdAt: date,
        read: false,
      })
    }

    setIsProcessing(false)
    processingRef.current = false
    navigate(routes.reloadSuccess.replace(':transactionId', transactionId), { replace: true })
  }

  if (amount === null || !phoneNumber) {
    return (
      <PageContainer className="py-10">
        <Card className="mx-auto max-w-md p-6 text-center">
          <Badge variant="neutral">No selection</Badge>
          <h1 className="mt-3 text-heading text-ink">Start a reload first</h1>
          <p className="mt-1 text-body text-muted">
            Choose an amount and mobile number before selecting a payment method.
          </p>
          <Link to={routes.reload} className={buttonStyles({ className: 'mt-5' })}>
            Choose amount
          </Link>
        </Card>
      </PageContainer>
    )
  }

  return (
    <PageContainer className="py-6 sm:py-8">
      <div className="mx-auto flex max-w-3xl animate-rise flex-col gap-6">
        <ReloadStepHeader
          step={4}
          total={4}
          title="Choose payment method"
          description="Pick a simulated payment option. The outcome is decided by your available balance."
        />

        {!isProcessing && !hasSufficientBalance && (
          <div
            role="alert"
            className="flex items-start gap-3 rounded-card border border-danger/20 bg-danger-soft p-4"
          >
            <CircleAlert className="mt-0.5 size-5 shrink-0 text-danger" aria-hidden="true" />
            <div className="min-w-0">
              <p className="text-sm font-bold text-danger">Insufficient balance</p>
              <p className="mt-0.5 text-[0.8125rem] leading-relaxed text-ink-soft">
                Your available balance is {formatCurrency(availableBalance)}, which is{' '}
                {formatCurrency(shortfall)} short of this {formatCurrency(amount)} reload. Payment
                cannot proceed and no money has been deducted.
              </p>
              <div className="mt-3 flex flex-wrap gap-2">
                <Link
                  to={routes.reloadReview}
                  className={buttonStyles({ variant: 'outline', size: 'sm' })}
                >
                  Back to review
                </Link>
                <Link
                  to={routes.reload}
                  className={buttonStyles({ variant: 'ghost', size: 'sm' })}
                >
                  Choose another amount
                </Link>
                <Link
                  to={routes.notifications}
                  className={buttonStyles({ variant: 'ghost', size: 'sm' })}
                >
                  View notifications
                </Link>
              </div>
            </div>
          </div>
        )}

        {isProcessing ? (
          <Card className="p-8 text-center">
            <span className="mx-auto grid size-14 place-items-center rounded-full bg-brand-50">
              <LoaderCircle className="size-7 animate-spin text-brand" aria-hidden="true" />
            </span>
            <h2 className="mt-4 text-heading text-ink">Processing your payment</h2>
            <p className="mt-1 text-body text-muted">
              Simulating {selectedMethod.label} using your available balance. Please wait a moment.
            </p>
            <ul className="mx-auto mt-6 flex max-w-xs flex-col gap-2 text-left text-[0.8125rem] text-ink-soft">
              <li className="flex items-center gap-2">
                <CheckCircle2 className="size-4 text-success" aria-hidden="true" />
                Details verified
              </li>
              <li className="flex items-center gap-2">
                <CheckCircle2 className="size-4 text-success" aria-hidden="true" />
                Payment authorised
              </li>
              <li className="flex animate-pulse items-center gap-2">
                <LoaderCircle className="size-4 text-brand" aria-hidden="true" />
                Preparing your receipt
              </li>
            </ul>
          </Card>
        ) : (
          <Card className="p-5 sm:p-6">
            <p className="text-[0.6875rem] font-semibold uppercase tracking-[0.14em] text-muted">
              Payment method
            </p>

            <div className="mt-3">
              <PaymentMethodOptions value={methodId} onChange={setMethodId} />
            </div>

            <div className="mt-6 rounded-2xl bg-surface-muted p-4">
              <p className="text-[0.6875rem] font-semibold uppercase tracking-wide text-muted">
                Payment summary
              </p>
              <dl className="mt-3 flex flex-col gap-2 text-[0.8125rem]">
                <div className="flex justify-between gap-4">
                  <dt className="text-muted">Mobile number</dt>
                  <dd className="font-semibold text-ink">{phoneNumber}</dd>
                </div>
                <div className="flex justify-between gap-4">
                  <dt className="text-muted">Reload amount</dt>
                  <dd className="font-bold text-ink">{formatCurrency(amount)}</dd>
                </div>
                <div className="flex justify-between gap-4">
                  <dt className="text-muted">Available balance</dt>
                  <dd className="font-semibold text-ink">{formatCurrency(availableBalance)}</dd>
                </div>
                <div className="flex justify-between gap-4 border-t border-line/70 pt-2">
                  <dt className="text-muted">
                    {hasSufficientBalance ? 'Remaining after payment' : 'Shortfall'}
                  </dt>
                  <dd
                    className={
                      hasSufficientBalance
                        ? 'font-extrabold text-brand'
                        : 'font-extrabold text-danger'
                    }
                  >
                    {formatCurrency(hasSufficientBalance ? remainingBalance : shortfall)}
                  </dd>
                </div>
              </dl>
            </div>

            <Button
              type="button"
              size="lg"
              fullWidth
              disabled={!hasSufficientBalance}
              isLoading={isProcessing}
              onClick={handlePayment}
              className="mt-5"
            >
              {isProcessing
                ? 'Processing payment…'
                : hasSufficientBalance
                  ? `Pay ${formatCurrency(amount)}`
                  : 'Insufficient balance'}
              {!isProcessing && hasSufficientBalance && (
                <ArrowRight className="size-4" aria-hidden="true" />
              )}
            </Button>
          </Card>
        )}

        {!isProcessing && (
          <Link
            to={routes.reloadReview}
            className={buttonStyles({ variant: 'ghost', size: 'sm', className: 'self-start' })}
          >
            <ArrowLeft className="size-3.5" aria-hidden="true" />
            Back to review
          </Link>
        )}

        <p className="flex items-start gap-2 rounded-card border border-line bg-surface px-4 py-3 text-[0.75rem] leading-relaxed text-muted">
          <ShieldCheck className="mt-0.5 size-4 shrink-0 text-brand" aria-hidden="true" />
          Coursework demo only. Payment outcomes are decided locally from your available balance. No
          banks, payment gateways or real money are involved.
        </p>
      </div>
    </PageContainer>
  )
}
