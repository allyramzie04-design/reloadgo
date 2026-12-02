import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { BarChart3, PieChart, Receipt } from 'lucide-react'
import { Badge, buttonStyles, Card, SectionHeader } from '@/components/ui'
import { useAuth } from '@/features/auth/auth-context'
import { SpendingPieChart } from '@/features/home/components/spending-pie-chart'
import { getSpendingSummary } from '@/features/payment/spending'
import { cn } from '@/lib/cn'
import { formatCurrency } from '@/lib/format'
import { routes } from '@/lib/routes'

type View = 'weekly' | 'monthly'
type ChartType = 'bar' | 'pie'

const views: { id: View; label: string }[] = [
  { id: 'weekly', label: 'Weekly' },
  { id: 'monthly', label: 'Monthly' },
]

const chartTypes: { id: ChartType; label: string }[] = [
  { id: 'bar', label: 'Bar Chart' },
  { id: 'pie', label: 'Pie Chart' },
]

export function SpendingTracker() {
  const { user } = useAuth()
  const [view, setView] = useState<View>('weekly')
  const [chartType, setChartType] = useState<ChartType>('bar')

  const summary = useMemo(() => (user ? getSpendingSummary(user.id) : null), [user])

  if (!user || !summary) return null

  const buckets = view === 'weekly' ? summary.weekly : summary.monthly
  const max = Math.max(...buckets.map((bucket) => bucket.total), 1)

  return (
    <section className="flex flex-col gap-4">
      <SectionHeader
        title="Spending tracker"
        subtitle="Successful simulated reloads only."
      />

      <Card className="p-5 sm:p-6">
        <div className="grid gap-3 sm:grid-cols-3">
          <div className="rounded-2xl bg-surface-muted p-4">
            <p className="text-[0.6875rem] font-semibold uppercase tracking-wide text-muted">
              This week
            </p>
            <p className="mt-1 text-subtitle font-extrabold text-ink">
              {formatCurrency(summary.weekTotal)}
            </p>
          </div>
          <div className="rounded-2xl bg-surface-muted p-4">
            <p className="text-[0.6875rem] font-semibold uppercase tracking-wide text-muted">
              This month
            </p>
            <p className="mt-1 text-subtitle font-extrabold text-brand">
              {formatCurrency(summary.monthTotal)}
            </p>
          </div>
          <div className="rounded-2xl bg-surface-muted p-4">
            <p className="text-[0.6875rem] font-semibold uppercase tracking-wide text-muted">
              Successful reloads
            </p>
            <p className="mt-1 text-subtitle font-extrabold text-ink">{summary.count}</p>
          </div>
        </div>

        <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <p className="inline-flex items-center gap-2 text-sm font-bold text-ink">
            <BarChart3 className="size-4 text-brand" aria-hidden="true" />
            Spending overview
          </p>

          <div className="flex flex-wrap gap-2">
            <div
              role="group"
              aria-label="Spending chart view"
              className="inline-flex rounded-pill border border-line bg-surface-muted p-1"
            >
              {views.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  aria-pressed={view === item.id}
                  onClick={() => setView(item.id)}
                  className={cn(
                    'rounded-pill px-3 py-1.5 text-[0.75rem] font-semibold transition',
                    view === item.id
                      ? 'bg-brand text-white shadow-card'
                      : 'text-muted hover:text-brand',
                  )}
                >
                  {item.label}
                </button>
              ))}
            </div>

            <div
              role="group"
              aria-label="Spending chart type"
              className="inline-flex rounded-pill border border-line bg-surface-muted p-1"
            >
              {chartTypes.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  aria-pressed={chartType === item.id}
                  onClick={() => setChartType(item.id)}
                  className={cn(
                    'inline-flex items-center gap-1.5 rounded-pill px-3 py-1.5 text-[0.75rem] font-semibold transition',
                    chartType === item.id
                      ? 'bg-brand-50 text-brand shadow-card'
                      : 'text-muted hover:text-brand',
                  )}
                >
                  {item.id === 'bar' ? (
                    <BarChart3 className="size-3.5" aria-hidden="true" />
                  ) : (
                    <PieChart className="size-3.5" aria-hidden="true" />
                  )}
                  {item.label}
                </button>
              ))}
            </div>
          </div>
        </div>

        {summary.count === 0 ? (
          <div className="flex flex-col items-center gap-2 py-10 text-center">
            <span className="grid size-12 place-items-center rounded-full bg-brand-50 text-brand">
              <Receipt className="size-6" aria-hidden="true" />
            </span>
            <Badge variant="neutral">No reloads yet</Badge>
            <p className="text-sm font-semibold text-ink">No spending to track</p>
            <p className="max-w-xs text-[0.75rem] text-muted">
              Successful simulated reloads will appear here with weekly and monthly totals.
            </p>
            <Link to={routes.reload} className={buttonStyles({ size: 'sm', className: 'mt-2' })}>
              Start a reload
            </Link>
          </div>
        ) : chartType === 'bar' ? (
          <div
            key={`bar-${view}`}
            className="mt-5 flex h-36 animate-fade-in items-end gap-1.5 sm:gap-3"
            role="img"
            aria-label={`${view} bar chart of reload spending`}
          >
            {buckets.map((bucket) => (
              <div
                key={bucket.label}
                className="flex h-full flex-1 flex-col items-center justify-end gap-1.5"
              >
                <span className="text-[0.625rem] font-semibold tabular-nums text-ink-soft">
                  {bucket.total > 0 ? `RM ${bucket.total.toFixed(0)}` : ''}
                </span>
                <div
                  className={cn(
                    'w-full max-w-12 rounded-t-lg transition-all',
                    bucket.total > 0 ? 'bg-brand' : 'bg-line',
                  )}
                  style={{ height: `${bucket.total > 0 ? Math.max((bucket.total / max) * 78, 6) : 4}px` }}
                />
                <span className="text-[0.625rem] text-muted">{bucket.label}</span>
              </div>
            ))}
          </div>
        ) : (
          <SpendingPieChart
            key={`pie-${view}`}
            buckets={buckets}
            total={view === 'weekly' ? summary.weekTotal : summary.monthTotal}
          />
        )}
      </Card>
    </section>
  )
}
