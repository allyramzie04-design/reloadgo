import { useState } from 'react'
import { Info, Wallet } from 'lucide-react'
import { Badge, Card } from '@/components/ui'
import { PageContainer } from '@/components/layout/page-container'
import { PlanCard } from '@/features/plans/components/plan-card'
import { useAuth } from '@/features/auth/auth-context'
import { allPlans } from '@/data/mock-data'
import { cn } from '@/lib/cn'
import { formatCurrency } from '@/lib/format'
import type { Plan, PlanCategory } from '@/types'

type Filter = 'all' | Exclude<PlanCategory, 'sms'>

const filters: { id: Filter; label: string }[] = [
  { id: 'all', label: 'All plans' },
  { id: 'data', label: 'Data' },
  { id: 'combo', label: 'Combo' },
  { id: 'voice', label: 'Voice' },
]

export function PlansPage() {
  const { user } = useAuth()
  const [filter, setFilter] = useState<Filter>('all')
  const [selectedId, setSelectedId] = useState<string | null>(null)

  if (!user) return null

  const plans = filter === 'all' ? allPlans : allPlans.filter((plan) => plan.category === filter)
  const selectedPlan = allPlans.find((plan) => plan.id === selectedId) ?? null

  const handleSelect = (plan: Plan) => {
    setSelectedId((current) => (current === plan.id ? null : plan.id))
  }

  return (
    <PageContainer className="py-6 sm:py-8">
      <div className="flex animate-rise flex-col gap-6">
        <header className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <Badge variant="accent" dot>
              Demo catalogue
            </Badge>
            <h1 className="mt-3 text-title text-ink">Plans &amp; reloads</h1>
            <p className="mt-1 max-w-prose text-body text-muted">
              Affordable passes for {user.phoneNumber}. Pick a plan to see how selection
              works in the new design system.
            </p>
          </div>
          <Card variant="outline" className="w-fit px-4 py-3">
            <p className="text-[0.6875rem] font-semibold uppercase tracking-wide text-muted">
              Current balance
            </p>
            <p className="mt-0.5 text-subtitle font-extrabold text-brand-700">
              {formatCurrency(user.balance)}
            </p>
          </Card>
        </header>

        <div
          role="group"
          aria-label="Filter plans"
          className="no-scrollbar -mx-4 flex gap-2 overflow-x-auto px-4 sm:mx-0 sm:px-0"
        >
          {filters.map((item) => (
            <button
              key={item.id}
              type="button"
              aria-pressed={filter === item.id}
              onClick={() => setFilter(item.id)}
              className={cn(
                'shrink-0 rounded-pill border px-4 py-2 text-[0.8125rem] font-semibold transition',
                filter === item.id
                  ? 'border-brand bg-brand text-white shadow-card'
                  : 'border-line bg-surface text-ink-soft hover:border-brand-200 hover:text-brand',
              )}
            >
              {item.label}
            </button>
          ))}
        </div>

        <Card
          variant="outline"
          className={cn(
            'flex flex-col gap-3 border-brand-100 bg-brand-50/60 p-4 sm:flex-row sm:items-center sm:justify-between',
          )}
        >
          <div className="flex items-center gap-3">
            <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-brand text-white">
              <Wallet className="size-[1.15rem]" aria-hidden="true" />
            </span>
            <div>
              <p className="text-[0.6875rem] font-semibold uppercase tracking-wide text-brand-700/70">
                Selected plan
              </p>
              <p className="text-sm font-bold text-ink">
                {selectedPlan
                  ? `${selectedPlan.name} · ${formatCurrency(selectedPlan.price)}`
                  : 'No plan selected yet'}
              </p>
            </div>
          </div>

          {selectedPlan ? (
            <Badge variant="success" dot>
              Preview only
            </Badge>
          ) : (
            <p className="text-[0.75rem] text-muted">Tap a plan card to preview selection.</p>
          )}
        </Card>

        <section aria-label="Available plans" className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {plans.map((plan) => (
            <PlanCard
              key={plan.id}
              plan={plan}
              selected={plan.id === selectedId}
              onSelect={handleSelect}
            />
          ))}
        </section>

        <p className="flex items-start gap-2 rounded-card border border-line bg-surface px-4 py-3 text-[0.75rem] text-muted">
          <Info className="mt-0.5 size-4 shrink-0 text-brand" aria-hidden="true" />
          Checkout and payment integration are intentionally out of scope for this foundation
          milestone. Plans shown here are sample data.
        </p>
      </div>
    </PageContainer>
  )
}
