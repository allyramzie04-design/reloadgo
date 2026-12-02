import { Link } from 'react-router-dom'
import { ArrowRight, BarChart3, Smartphone, Wallet, Zap } from 'lucide-react'
import { buttonStyles } from '@/components/ui'
import { routes } from '@/lib/routes'

const highlights = [
  { icon: Zap, label: 'Quick Reload' },
  { icon: Wallet, label: 'Flexible Reload Amounts' },
  { icon: BarChart3, label: 'Track Your Spending' },
]

function PhoneIllustration() {
  return (
    <div className="relative mx-auto flex w-full max-w-xs justify-center pt-4 sm:pt-0 lg:justify-end">
      <div
        className="absolute -left-6 top-10 size-28 rounded-full border border-white/15 bg-white/5"
        aria-hidden="true"
      />
      <div
        className="absolute -right-6 bottom-10 size-24 rounded-full bg-accent/20 blur-xl"
        aria-hidden="true"
      />

      <div className="relative w-[13rem] rounded-[2.25rem] border-[6px] border-white/25 bg-white p-4 shadow-float">
        <div className="mx-auto mb-3 h-1 w-10 rounded-full bg-brand-100" aria-hidden="true" />

        <div className="rounded-2xl bg-gradient-to-br from-brand-700 to-brand-500 p-4 text-white">
          <p className="text-[0.625rem] font-semibold uppercase tracking-wide text-white/70">
            Prepaid balance
          </p>
          <p className="mt-1 text-2xl font-extrabold tracking-tight">RM 24.50</p>
          <div className="mt-3 flex items-center justify-between rounded-xl bg-white/15 px-3 py-2 text-[0.6875rem] font-semibold">
            <span>012 345 6789</span>
            <Smartphone className="size-4 text-accent" aria-hidden="true" />
          </div>
        </div>

        <div className="mt-3 flex items-center justify-between rounded-xl bg-brand-50 px-3 py-3">
          <span className="text-xs font-bold text-brand-950">Campus Combo</span>
          <span className="rounded-pill bg-accent px-2 py-1 text-[0.625rem] font-extrabold text-brand-900">
            RM25
          </span>
        </div>

        <div className="mt-3 flex items-center gap-2 rounded-xl bg-success-soft px-3 py-2 text-success">
          <Zap className="size-4 fill-success/20" aria-hidden="true" />
          <span className="text-xs font-bold">Reload complete</span>
        </div>
      </div>

      <div className="absolute -right-8 -top-4 grid size-16 place-items-center rounded-2xl bg-accent text-brand-900 shadow-float">
        <Zap className="size-7" aria-hidden="true" />
      </div>
    </div>
  )
}

export function PromoBanner() {
  return (
    <section
      aria-label="ReloadGo promotion"
      className="relative isolate overflow-hidden rounded-card-lg bg-gradient-to-br from-brand-950 via-brand-800 to-brand-600 p-6 text-white shadow-float sm:p-8 lg:p-10"
    >
      <div className="pointer-events-none absolute inset-0 -z-10 bg-dots opacity-25" aria-hidden="true" />
      <div
        className="pointer-events-none absolute -right-24 -top-28 -z-10 size-80 rounded-full bg-accent/25 blur-3xl"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -bottom-28 -left-16 -z-10 size-72 rounded-full bg-brand-400/25 blur-3xl"
        aria-hidden="true"
      />

      <div className="grid gap-8 lg:grid-cols-[1.15fr_0.85fr] lg:items-center">
        <div>
          <div className="flex flex-wrap items-center gap-3">
            <span className="inline-flex items-center rounded-pill bg-accent px-3 py-1 text-[0.625rem] font-extrabold uppercase tracking-[0.18em] text-brand-900">
              ReloadGo
            </span>
            <span className="text-[0.625rem] font-semibold uppercase tracking-[0.18em] text-white/60">
              Smarter prepaid
            </span>
          </div>

          <h2 className="mt-5 text-[1.75rem] font-extrabold uppercase leading-[1.05] tracking-tight text-white sm:text-[2.25rem] lg:text-display">
            <span className="text-white">Reload made</span>{' '}
            <span className="relative inline-block text-accent">
              easy!
              <span
                className="absolute -bottom-1 left-0 h-1 w-full rounded-full bg-accent/40"
                aria-hidden="true"
              />
            </span>
          </h2>

          <p className="mt-3 text-subtitle font-bold text-accent sm:text-heading">
            Anytime. Anywhere.
          </p>

          <p className="mt-4 max-w-xl text-sm leading-relaxed text-white/75 sm:text-body">
            Your prepaid reload, made simple. Enjoy convenient reload transactions and smarter
            spending management with ReloadGo.
          </p>

          <ul className="mt-6 flex flex-wrap gap-2">
            {highlights.map(({ icon: Icon, label }) => (
              <li
                key={label}
                className="inline-flex items-center gap-2 rounded-pill border border-white/15 bg-white/10 px-3 py-2 text-[0.75rem] font-semibold backdrop-blur-sm"
              >
                <Icon className="size-4 text-accent" aria-hidden="true" />
                {label}
              </li>
            ))}
          </ul>

          <Link
            to={routes.reload}
            className={buttonStyles({
              variant: 'accent',
              size: 'lg',
              className: 'mt-7 w-full tracking-wide sm:w-auto',
            })}
          >
            RELOAD NOW
            <ArrowRight className="size-4" aria-hidden="true" />
          </Link>
        </div>

        <PhoneIllustration />
      </div>
    </section>
  )
}
