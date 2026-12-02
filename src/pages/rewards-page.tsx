import { useMemo, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import {
  ArrowLeft,
  ArrowRight,
  Gift,
  History,
  Smartphone,
  Sparkles,
  Ticket,
  Wallet,
  type LucideIcon,
} from 'lucide-react'
import { Badge, Button, buttonStyles, Card, SectionHeader } from '@/components/ui'
import { PageContainer } from '@/components/layout/page-container'
import { useAuth } from '@/features/auth/auth-context'
import { addNotification } from '@/features/notifications/notification-storage'
import {
  addRewardActivity,
  getRewardActivity,
  type RewardActivityType,
} from '@/features/rewards/reward-storage'
import {
  CASHBACK_AMOUNT,
  CASHBACK_MIN_AMOUNT,
  getCashbackStatus,
  POINTS_PER_RINGGIT,
  REWARD_OPTIONS,
  type RewardOption,
} from '@/features/rewards/rewards-data'
import { formatCurrency, formatDate } from '@/lib/format'
import { routes } from '@/lib/routes'

const rewardIcons: Record<string, LucideIcon> = {
  sticker: Gift,
  'credit-5': Wallet,
  'data-1gb': Smartphone,
  'credit-10': Sparkles,
}

const activityIcons: Record<RewardActivityType, LucideIcon> = {
  cashback: Gift,
  redemption: Ticket,
  points: Sparkles,
}

export function RewardsPage() {
  const { user, updateUser } = useAuth()
  const [confirmation, setConfirmation] = useState<string | null>(null)
  const redeemingRef = useRef(false)

  const activity = useMemo(() => (user ? getRewardActivity(user.id) : []), [user])

  if (!user) return null

  const cashbackStatus = getCashbackStatus()
  const cashbackEarned = activity
    .filter((item) => item.type === 'cashback')
    .reduce((sum, item) => sum + (item.amount ?? 0), 0)

  const redeem = (reward: RewardOption) => {
    if (redeemingRef.current || user.points < reward.points) return

    redeemingRef.current = true
    const createdAt = new Date().toISOString()

    addRewardActivity(user.id, {
      id: `redeem-${reward.id}-${createdAt}`,
      userId: user.id,
      type: 'redemption',
      title: reward.name,
      description: `${reward.points} points redeemed for this demo reward.`,
      pointsDelta: -reward.points,
      createdAt,
    })
    updateUser({ points: user.points - reward.points })
    addNotification(user.id, {
      id: `redeem-${reward.id}-${createdAt}`,
      userId: user.id,
      type: 'reward',
      title: 'Reward redeemed',
      description: `${reward.name} was redeemed for ${reward.points} points.`,
      createdAt,
      read: false,
    })

    setConfirmation(`${reward.name} redeemed for ${reward.points} points.`)
    redeemingRef.current = false
  }

  return (
    <PageContainer className="py-6 sm:py-8">
      <div className="mx-auto flex max-w-5xl animate-rise flex-col gap-6">
        <header>
          <Badge variant="accent" dot>
            Rewards
          </Badge>
          <h1 className="mt-3 text-title text-ink">Rewards &amp; cashback</h1>
          <p className="mt-1 text-body text-muted">
            Earn points on reloads, redeem demo rewards and track Cashback Fridays.
          </p>
        </header>

        <section className="grid gap-3 sm:grid-cols-3">
          <Card className="p-5">
            <p className="text-[0.6875rem] font-semibold uppercase tracking-wide text-muted">
              Points balance
            </p>
            <p className="mt-1 text-display font-extrabold text-brand">
              {user.points.toLocaleString()}
            </p>
            <p className="text-caption text-muted">
              Earn {POINTS_PER_RINGGIT} point for every RM1 reloaded.
            </p>
          </Card>
          <Card className="p-5">
            <p className="text-[0.6875rem] font-semibold uppercase tracking-wide text-muted">
              Cashback earned
            </p>
            <p className="mt-1 text-display font-extrabold text-ink">
              {formatCurrency(cashbackEarned)}
            </p>
            <p className="text-caption text-muted">From qualifying Friday reloads.</p>
          </Card>
          <Card className="p-5">
            <p className="text-[0.6875rem] font-semibold uppercase tracking-wide text-muted">
              Member tier
            </p>
            <p className="mt-1 text-display font-extrabold text-ink">{user.tier}</p>
            <p className="text-caption text-muted">Demo rewards programme.</p>
          </Card>
        </section>

        <Card className="relative isolate overflow-hidden bg-gradient-to-br from-accent-300 via-accent to-accent-400 p-5 text-brand-900 shadow-card sm:p-6">
          <div
            className="pointer-events-none absolute -right-10 -top-12 -z-10 size-48 rounded-full bg-white/30 blur-2xl"
            aria-hidden="true"
          />
          <div className="flex flex-wrap items-start justify-between gap-3">
            <div className="flex items-center gap-3">
              <span className="grid size-11 place-items-center rounded-xl bg-brand-900 text-accent">
                <Gift className="size-5" aria-hidden="true" />
              </span>
              <div>
                <h2 className="text-heading text-brand-950">Cashback Fridays</h2>
                <p className="text-[0.8125rem] font-medium text-brand-900/80">
                  Earn RM{CASHBACK_AMOUNT} back on any reload above RM{CASHBACK_MIN_AMOUNT}.
                </p>
              </div>
            </div>
            <Badge variant="brand" className="bg-white/60 text-brand-900" dot>
              {cashbackStatus.label}
            </Badge>
          </div>

          <p className="mt-4 max-w-xl text-[0.8125rem] leading-relaxed text-brand-900/80">
            {cashbackStatus.detail} Cashback is automatic, only on Fridays, and never applied to
            failed reloads.
          </p>

          <div className="mt-5 flex flex-wrap gap-2">
            <Link
              to={routes.plans}
              className={buttonStyles({
                variant: 'primary',
                size: 'sm',
                className: 'bg-brand-900 hover:bg-brand-950',
              })}
            >
              Browse plans
              <ArrowRight className="size-3.5" aria-hidden="true" />
            </Link>
            <Link
              to={routes.history}
              className={buttonStyles({
                variant: 'outline',
                size: 'sm',
                className: 'border-brand-900/20 bg-white/40 text-brand-900',
              })}
            >
              View cashback in history
            </Link>
          </div>
        </Card>

        <section className="flex flex-col gap-4">
          <SectionHeader
            title="Available rewards"
            subtitle="Demo vouchers with clear points requirements."
          />

          {confirmation && (
            <div
              role="status"
              className="rounded-control border border-success/20 bg-success-soft px-4 py-3 text-[0.8125rem] font-medium text-success"
            >
              {confirmation}
            </div>
          )}

          <div className="grid gap-3 sm:grid-cols-2">
            {REWARD_OPTIONS.map((reward) => {
              const Icon = rewardIcons[reward.id] ?? Gift
              const canRedeem = user.points >= reward.points

              return (
                <Card key={reward.id} className="flex flex-col gap-4 p-5">
                  <div className="flex items-start gap-3">
                    <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-brand-50 text-brand">
                      <Icon className="size-[1.1rem]" aria-hidden="true" />
                    </span>
                    <div className="min-w-0">
                      <p className="text-sm font-bold text-ink">{reward.name}</p>
                      <p className="mt-0.5 text-[0.75rem] text-muted">{reward.description}</p>
                    </div>
                  </div>

                  <div className="mt-auto flex items-center justify-between gap-3 border-t border-line/70 pt-4">
                    <div>
                      <p className="text-[0.6875rem] font-semibold uppercase tracking-wide text-muted">
                        Points required
                      </p>
                      <p className="text-sm font-extrabold text-ink">
                        {reward.points.toLocaleString()} pts
                      </p>
                      {!canRedeem && (
                        <p className="mt-1 text-[0.6875rem] font-medium text-danger">
                          You need {(reward.points - user.points).toLocaleString()} more points.
                        </p>
                      )}
                    </div>
                    <Button
                      type="button"
                      size="sm"
                      variant={canRedeem ? 'primary' : 'outline'}
                      disabled={!canRedeem}
                      onClick={() => redeem(reward)}
                    >
                      {canRedeem ? 'Redeem' : `Need ${(reward.points - user.points).toLocaleString()}`}
                    </Button>
                  </div>
                </Card>
              )
            })}
          </div>
        </section>

        <section className="flex flex-col gap-4">
          <SectionHeader
            title="Reward activity"
            subtitle="Points earned, cashback awarded and rewards redeemed."
          />
          <Card className="px-5 py-1">
            {activity.length > 0 ? (
              <ul className="divide-y divide-line/70">
                {activity.map((item) => {
                  const Icon = activityIcons[item.type]

                  return (
                    <li key={item.id} className="flex items-start gap-3 py-4">
                      <span className="grid size-9 shrink-0 place-items-center rounded-xl bg-surface-muted text-brand">
                        <Icon className="size-4" aria-hidden="true" />
                      </span>
                      <div className="min-w-0 flex-1">
                        <p className="text-sm font-semibold text-ink">{item.title}</p>
                        <p className="text-[0.75rem] text-muted">{item.description}</p>
                        <p className="mt-0.5 text-caption text-muted">{formatDate(item.createdAt)}</p>
                      </div>
                      <div className="shrink-0 text-right">
                        {item.amount !== undefined && (
                          <p className="text-sm font-bold text-success">
                            +{formatCurrency(item.amount)}
                          </p>
                        )}
                        <p
                          className={
                            item.pointsDelta >= 0
                              ? 'text-caption font-semibold text-brand'
                              : 'text-caption font-semibold text-muted'
                          }
                        >
                          {item.pointsDelta >= 0 ? '+' : ''}
                          {item.pointsDelta} pts
                        </p>
                      </div>
                    </li>
                  )
                })}
              </ul>
            ) : (
              <div className="flex flex-col items-center gap-2 py-12 text-center">
                <span className="grid size-12 place-items-center rounded-full bg-brand-50 text-brand">
                  <History className="size-6" aria-hidden="true" />
                </span>
                <p className="text-sm font-semibold text-ink">No reward activity yet</p>
                <p className="max-w-xs text-[0.75rem] text-muted">
                  Successful reloads will earn points and appear here.
                </p>
              </div>
            )}
          </Card>
        </section>

        <Link
          to={routes.home}
          className={buttonStyles({ variant: 'ghost', size: 'sm', className: 'self-start' })}
        >
          <ArrowLeft className="size-3.5" aria-hidden="true" />
          Back to dashboard
        </Link>
      </div>
    </PageContainer>
  )
}
