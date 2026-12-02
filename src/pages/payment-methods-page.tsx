import { useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowLeft, Check, ShieldCheck } from 'lucide-react'
import { Badge, Button, buttonStyles, Card } from '@/components/ui'
import { PageContainer } from '@/components/layout/page-container'
import { useAuth } from '@/features/auth/auth-context'
import { PaymentMethodOptions } from '@/features/payment/components/payment-method-options'
import {
  getPreferredPaymentMethod,
  savePreferredPaymentMethod,
} from '@/features/payment/payment-method-storage'
import { PAYMENT_METHOD_OPTIONS, type PaymentMethodId } from '@/features/payment/types'
import { routes } from '@/lib/routes'

export function PaymentMethodsPage() {
  const { user } = useAuth()
  const [selected, setSelected] = useState<PaymentMethodId>(
    () => getPreferredPaymentMethod(user?.id ?? '') ?? 'fpx',
  )
  const [saved, setSaved] = useState(false)

  if (!user) return null

  const selectedMethod =
    PAYMENT_METHOD_OPTIONS.find((option) => option.id === selected) ?? PAYMENT_METHOD_OPTIONS[0]

  const handleSave = () => {
    savePreferredPaymentMethod(user.id, selected)
    setSaved(true)
  }

  return (
    <PageContainer className="py-6 sm:py-8">
      <div className="mx-auto flex max-w-3xl animate-rise flex-col gap-6">
        <header>
          <Badge variant="accent" dot>
            Simulation only
          </Badge>
          <h1 className="mt-3 text-title text-ink">Payment methods</h1>
          <p className="mt-1 text-body text-muted">
            Choose the option that starts preselected during a simulated reload.
          </p>
        </header>

        <Card className="p-5 sm:p-6">
          <p className="text-[0.6875rem] font-semibold uppercase tracking-[0.14em] text-muted">
            Available demo methods
          </p>
          <div className="mt-3">
            <PaymentMethodOptions
              value={selected}
              onChange={(methodId) => {
                setSelected(methodId)
                setSaved(false)
              }}
            />
          </div>

          <div className="mt-5 flex flex-col gap-3 rounded-2xl bg-surface-muted p-4 sm:flex-row sm:items-center sm:justify-between">
            <div className="min-w-0">
              <p className="text-[0.6875rem] font-semibold uppercase tracking-wide text-muted">
                Preferred method
              </p>
              <p className="text-sm font-bold text-ink">{selectedMethod.label}</p>
            </div>
            <Button type="button" size="sm" onClick={handleSave}>
              <Check className="size-4" aria-hidden="true" />
              Save preference
            </Button>
          </div>

          {saved && (
            <p className="mt-3 text-caption font-medium text-success">
              Preferred payment method saved in this browser.
            </p>
          )}
        </Card>

        <p className="flex items-start gap-2 rounded-card border border-line bg-surface px-4 py-3 text-[0.75rem] leading-relaxed text-muted">
          <ShieldCheck className="mt-0.5 size-4 shrink-0 text-brand" aria-hidden="true" />
          These payment methods are demonstrations only. ReloadGo never requests banking
          credentials, card details or e-wallet logins, and no real money is processed.
        </p>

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
