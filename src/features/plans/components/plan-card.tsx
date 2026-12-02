import { CalendarDays, MessageSquare, Phone, Wifi } from 'lucide-react'
import { Badge, Button, Card } from '@/components/ui'
import { cn } from '@/lib/cn'
import { formatCurrency } from '@/lib/format'
import type { Plan } from '@/types'

export interface PlanCardProps {
  plan: Plan
  selected?: boolean
  onSelect?: (plan: Plan) => void
  className?: string
}

export function PlanCard({ plan, selected = false, onSelect, className }: PlanCardProps) {
  const dataLabel = plan.unlimitedData ? 'Unlimited' : `${plan.dataGb}GB`

  return (
    <Card
      className={cn(
        'flex h-full flex-col p-5 transition',
        selected ? 'ring-2 ring-brand ring-offset-2 ring-offset-canvas' : '',
        className,
      )}
    >
      <div className="flex items-start justify-between gap-2">
        <span className="text-[0.6875rem] font-semibold uppercase tracking-wide text-muted">
          {plan.operator}
        </span>
        {plan.popular ? (
          <Badge variant="accent">Popular</Badge>
        ) : (
          plan.highlight && <Badge variant="brand">{plan.highlight}</Badge>
        )}
      </div>

      <p className="mt-4 text-[1.75rem] font-extrabold leading-none tracking-tight text-ink">
        {dataLabel}
        {!plan.unlimitedData && (
          <span className="ml-1 text-sm font-bold text-muted">data</span>
        )}
      </p>
      <p className="mt-1.5 text-body font-semibold text-ink-soft">{plan.name}</p>

      <ul className="mt-4 flex flex-col gap-2 border-t border-line/80 pt-4 text-[0.75rem] text-ink-soft">
        <li className="flex items-center gap-2">
          <Wifi className="size-3.5 text-brand" aria-hidden="true" />
          {plan.unlimitedData ? 'Unlimited data, no daily cap' : `${plan.dataGb}GB high-speed data`}
        </li>
        <li className="flex items-center gap-2">
          <Phone className="size-3.5 text-brand" aria-hidden="true" />
          {plan.voiceMinutes === 'unlimited' ? 'Unlimited calls' : `${plan.voiceMinutes} min calls`}
        </li>
        <li className="flex items-center gap-2">
          <MessageSquare className="size-3.5 text-brand" aria-hidden="true" />
          {plan.smsCount === 'unlimited' ? 'Unlimited SMS' : `${plan.smsCount} SMS`}
        </li>
        <li className="flex items-center gap-2">
          <CalendarDays className="size-3.5 text-brand" aria-hidden="true" />
          Valid for {plan.validityDays} days
        </li>
      </ul>

      <div className="mt-5 flex items-end justify-between gap-3 pt-1">
        <div>
          <p className="text-lg font-extrabold leading-none text-ink">{formatCurrency(plan.price)}</p>
          <p className="mt-1 text-[0.6875rem] text-muted">one-time payment</p>
        </div>

        {onSelect && (
          <Button
            size="sm"
            variant={selected ? 'primary' : 'soft'}
            onClick={() => onSelect(plan)}
            aria-pressed={selected}
          >
            {selected ? 'Selected' : 'Select'}
          </Button>
        )}
      </div>
    </Card>
  )
}
