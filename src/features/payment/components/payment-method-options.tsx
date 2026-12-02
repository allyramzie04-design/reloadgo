import { PAYMENT_METHOD_OPTIONS, type PaymentMethodId } from '../types'
import { cn } from '@/lib/cn'

export interface PaymentMethodOptionsProps {
  value: PaymentMethodId
  onChange: (methodId: PaymentMethodId) => void
}

export function PaymentMethodOptions({ value, onChange }: PaymentMethodOptionsProps) {
  return (
    <div className="grid gap-3 sm:grid-cols-3">
      {PAYMENT_METHOD_OPTIONS.map((option) => {
        const isSelected = value === option.id
        const Icon = option.icon

        return (
          <button
            key={option.id}
            type="button"
            aria-pressed={isSelected}
            onClick={() => onChange(option.id)}
            className={cn(
              'flex items-start gap-3 rounded-card border p-4 text-left transition',
              isSelected
                ? 'border-brand bg-brand-50 ring-1 ring-brand'
                : 'border-line bg-surface hover:border-brand-200',
            )}
          >
            <span className="grid size-9 shrink-0 place-items-center rounded-xl bg-surface text-brand shadow-card">
              <Icon className="size-[1.1rem]" aria-hidden="true" />
            </span>
            <span className="min-w-0">
              <span className="block text-sm font-bold text-ink">{option.label}</span>
              <span className="block text-[0.6875rem] text-muted">{option.description}</span>
            </span>
          </button>
        )
      })}
    </div>
  )
}
