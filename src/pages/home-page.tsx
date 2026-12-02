import { Link } from 'react-router-dom'
import { ArrowRight, Gift, Sparkles } from 'lucide-react'
import { Badge, buttonStyles, Card, SectionHeader } from '@/components/ui'
import { PageContainer } from '@/components/layout/page-container'
import { TransactionItem } from '@/features/history/components/transaction-item'
import { BalanceCard } from '@/features/home/components/balance-card'
import { QuickActions } from '@/features/home/components/quick-actions'
import { PromoBanner } from '@/features/home/components/promo-banner'
import { SpendingTracker } from '@/features/home/components/spending-tracker'
import { PlanCard } from '@/features/plans/components/plan-card'
import { getCashbackStatus } from '@/features/rewards/rewards-data'
import { useAuth } from '@/features/auth/auth-context'
import { featuredPlans, recentTransactions } from '@/data/mock-data'
import { routes } from '@/lib/routes'

export function HomePage() {
  const { user } = useAuth()

  if (!user) return null

  const cashbackStatus = getCashbackStatus()

  return (
    <PageContainer className="py-6 sm:py-8">
      <div className="flex animate-rise flex-col gap-6 sm:gap-8">
        <header>
          <p className="text-caption font-semibold uppercase tracking-[0.14em] text-muted">
            Prepaid dashboard
          </p>
          <h1 className="mt-1 text-title text-ink">
            Hi, {user.name.trim().split(/\s+/).slice(0, 2).join(' ')} 👋
          </h1>
          <p className="mt-1 text-body text-muted">
            Here is your prepaid snapshot. Stay connected for less.
          </p>
        </header>

        <BalanceCard />

        <section aria-label="Quick actions">
          <QuickActions />
        </section>

        <PromoBanner />

        <SpendingTracker />

        <section className="flex flex-col gap-4">
          <SectionHeader
            title="Plans for you"
            subtitle="Student-friendly passes with no hidden fees."
            actionLabel="See all"
            actionTo={routes.plans}
          />

          <div
            role="region"
            aria-label="Featured plans"
            tabIndex={0}
            className="no-scrollbar -mx-4 flex snap-x snap-mandatory gap-3 overflow-x-auto px-4 pb-1 sm:mx-0 sm:px-0 md:grid md:grid-cols-3 md:overflow-visible"
          >
            {featuredPlans.slice(0, 3).map((plan) => (
              <PlanCard
                key={plan.id}
                plan={plan}
                className="w-[16.5rem] shrink-0 snap-start md:w-auto"
              />
            ))}
          </div>
        </section>

        <section className="grid gap-5 lg:grid-cols-[1.6fr_1fr]">
          <div className="flex flex-col gap-4">
            <SectionHeader
              title="Recent activity"
              actionLabel="View history"
              actionTo={routes.history}
            />
            <Card className="px-5 py-1">
              <ul className="divide-y divide-line/70">
                {recentTransactions.slice(0, 3).map((transaction) => (
                  <TransactionItem key={transaction.id} transaction={transaction} />
                ))}
              </ul>
            </Card>
          </div>

          <aside className="flex flex-col gap-4">
            <SectionHeader
              title="Rewards"
              actionLabel="View rewards"
              actionTo={routes.rewards}
            />
            <div className="relative isolate flex h-full flex-col justify-between overflow-hidden rounded-card bg-gradient-to-br from-accent-300 via-accent to-accent-400 p-5 text-brand-900 shadow-card">
              <div
                className="pointer-events-none absolute -right-8 -top-10 -z-10 size-40 rounded-full bg-white/30 blur-2xl"
                aria-hidden="true"
              />

              <div>
                <div className="flex items-center justify-between">
                  <span className="grid size-10 place-items-center rounded-xl bg-brand-900 text-accent">
                    <Gift className="size-5" aria-hidden="true" />
                  </span>
                  <Badge variant="success" className="bg-white/60 text-brand-900" dot>
                    Active
                  </Badge>
                </div>

                <h3 className="mt-4 text-heading text-brand-950">Cashback Fridays</h3>
                <p className="mt-1 max-w-[24ch] text-sm font-medium text-brand-900/75">
                  Earn RM5 back on any reload above RM20. Built for weekly top-ups.
                </p>
                <p className="mt-2 text-[0.6875rem] font-bold uppercase tracking-wide text-brand-900/60">
                  Cashback status: {cashbackStatus.label}
                </p>
              </div>

              <div className="mt-6 flex items-center justify-between gap-3">
                <span className="inline-flex items-center gap-1.5 text-[0.6875rem] font-bold uppercase tracking-wide text-brand-900/70">
                  <Sparkles className="size-3.5" aria-hidden="true" />
                  {user.points.toLocaleString()} points earned
                </span>
                <Link
                  to={routes.rewards}
                  className={buttonStyles({
                    variant: 'primary',
                    size: 'sm',
                    className: 'bg-brand-900 hover:bg-brand-950',
                  })}
                >
                  Redeem Rewards
                  <ArrowRight className="size-3.5" aria-hidden="true" />
                </Link>
              </div>
            </div>
          </aside>
        </section>
      </div>
    </PageContainer>
  )
}
