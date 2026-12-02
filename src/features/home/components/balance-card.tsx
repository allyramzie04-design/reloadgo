import { Link } from 'react-router-dom'
import { CalendarCheck, Gift, Smartphone, Sparkles } from 'lucide-react'
import { Badge, buttonStyles } from '@/components/ui'
import { formatCurrency } from '@/lib/format'
import { routes } from '@/lib/routes'
import { useAuth } from '@/features/auth/auth-context'

export function BalanceCard() {
  const { user } = useAuth()

  if (!user) return null

  return (
    <section
      aria-label="Prepaid balance"
      className="relative isolate overflow-hidden rounded-card-lg bg-gradient-to-br from-brand-950 via-brand-800 to-brand-600 p-5 text-white shadow-float sm:p-7"
    >
      {/* Decorative layers */}
      <div className="pointer-events-none absolute inset-0 -z-10 bg-dots opacity-30" aria-hidden="true" />
      <div
        className="pointer-events-none absolute -right-16 -top-20 -z-10 size-64 rounded-full bg-accent/25 blur-3xl"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -bottom-24 -left-10 -z-10 size-56 rounded-full bg-brand-400/20 blur-3xl"
        aria-hidden="true"
      />

      <div className="flex items-start justify-between gap-4">
        <div>
          <p className="text-[0.6875rem] font-semibold uppercase tracking-[0.16em] text-white/60">
            Prepaid balance
          </p>
          <p className="mt-2 text-[2.125rem] font-extrabold leading-none tracking-tight sm:text-display">
            {formatCurrency(user.balance)}
          </p>
        </div>

        <Badge
          variant="outline"
          className="border-white/20 bg-white/10 text-white backdrop-blur-sm"
          dot={false}
        >
          {user.operator}
        </Badge>
      </div>

      <div className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-1.5 text-[0.75rem] font-medium text-white/70">
        <span className="inline-flex items-center gap-1.5">
          <Smartphone className="size-3.5" aria-hidden="true" />
          {user.phoneNumber}
        </span>
        <span className="inline-flex items-center gap-1.5">
          <CalendarCheck className="size-3.5" aria-hidden="true" />
          {user.balance > 0 ? 'Active until 30 Dec 2026' : 'Reload to activate'}
        </span>
      </div>

      <div className="mt-6 flex flex-col gap-3 rounded-2xl border border-white/15 bg-white/10 p-3 backdrop-blur-sm sm:flex-row sm:items-center sm:justify-between sm:gap-4">
        <div className="flex items-center gap-2.5 px-1">
          <span className="grid size-9 shrink-0 place-items-center rounded-full bg-accent text-brand-900">
            <Sparkles className="size-4" aria-hidden="true" />
          </span>
          <p className="text-xs leading-snug text-white/80">
            {user.points > 0 ? (
              <>
                <span className="font-bold text-white">
                  {user.points.toLocaleString()} points
                </span>{' '}
                ready to redeem
              </>
            ) : (
              'Collect points on your first reload'
            )}
          </p>
        </div>

        <Link
          to={routes.rewards}
          className={buttonStyles({
            variant: 'accent',
            size: 'md',
            className: 'shrink-0',
          })}
        >
          <Gift className="size-4" aria-hidden="true" />
          Redeem Rewards
        </Link>
      </div>
    </section>
  )
}
