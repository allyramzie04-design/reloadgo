import { Receipt } from 'lucide-react'
import type { SpendingBucket } from '@/features/payment/spending'
import { formatCurrency } from '@/lib/format'

/** Existing ReloadGo blue shades, darkest first for readable segments. */
const SEGMENT_COLORS = [
  '#0756B8',
  '#1B6FD1',
  '#4C93EE',
  '#93C5FD',
  '#073B83',
  '#064A9E',
  '#BFDBFE',
  '#DBEAFE',
  '#EFF6FF',
]

export interface SpendingPieChartProps {
  buckets: SpendingBucket[]
  total: number
}

export function SpendingPieChart({ buckets, total }: SpendingPieChartProps) {
  const segments = buckets.filter((bucket) => bucket.total > 0)

  if (segments.length === 0 || total <= 0) {
    return (
      <div className="mt-5 flex flex-col items-center gap-2 py-8 text-center">
        <span className="grid size-12 place-items-center rounded-full bg-brand-50 text-brand">
          <Receipt className="size-6" aria-hidden="true" />
        </span>
        <p className="text-sm font-semibold text-ink">No spending in this view</p>
        <p className="max-w-xs text-[0.75rem] text-muted">
          Switch the period or make a successful reload to see a spending breakdown.
        </p>
      </div>
    )
  }

  const slices = segments.map((segment, index) => {
    const percent = (segment.total / total) * 100
    const start = segments
      .slice(0, index)
      .reduce((sum, previous) => sum + (previous.total / total) * 100, 0)

    return {
      ...segment,
      color: SEGMENT_COLORS[index % SEGMENT_COLORS.length],
      percent,
      start,
      end: start + percent,
    }
  })

  const gradient = `conic-gradient(${slices
    .map((slice) => `${slice.color} ${slice.start}% ${slice.end}%`)
    .join(', ')})`

  return (
    <div className="mt-5 flex animate-fade-in flex-col items-center gap-6 lg:flex-row lg:items-center lg:justify-center">
      <div
        role="img"
        aria-label={`Pie chart of spending distribution, total ${formatCurrency(total)}`}
        className="relative size-44 shrink-0 rounded-full shadow-card sm:size-52"
        style={{ background: gradient }}
      >
        <div className="absolute inset-[22%] flex flex-col items-center justify-center rounded-full bg-surface text-center shadow-inner">
          <span className="text-[0.625rem] font-semibold uppercase tracking-wide text-muted">
            Total
          </span>
          <span className="text-subtitle font-extrabold text-ink">{formatCurrency(total)}</span>
        </div>
      </div>

      <div className="w-full max-w-sm space-y-2">
        {slices.map((slice) => (
          <div
            key={slice.label}
            className="flex items-center gap-2 rounded-control bg-surface-muted px-3 py-2"
          >
            <span
              className="size-2.5 shrink-0 rounded-full"
              style={{ backgroundColor: slice.color }}
              aria-hidden="true"
            />
            <span className="min-w-0 flex-1 truncate text-xs font-semibold text-ink">
              {slice.label}
            </span>
            <span className="shrink-0 text-xs font-bold tabular-nums text-ink">
              {formatCurrency(slice.total)}
            </span>
            <span className="shrink-0 text-[0.6875rem] font-semibold tabular-nums text-muted">
              {slice.percent.toFixed(1)}%
            </span>
          </div>
        ))}
      </div>
    </div>
  )
}
