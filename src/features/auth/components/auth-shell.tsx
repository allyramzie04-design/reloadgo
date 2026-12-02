import type { ReactNode } from 'react'
import { ShieldCheck, Smartphone, Zap } from 'lucide-react'
import { Badge, Card } from '@/components/ui'
import { Logo } from '@/components/brand/logo'

const highlights = [
  { icon: Zap, title: 'Reload in seconds', copy: 'A focused flow built for quick top-ups.' },
  { icon: ShieldCheck, title: 'Session saved locally', copy: 'Come back without signing in again.' },
  { icon: Smartphone, title: 'Mobile-first by design', copy: 'Thumb-friendly screens, ready for native.' },
]

export interface AuthShellProps {
  eyebrow: string
  title: string
  subtitle: string
  children: ReactNode
  footer?: ReactNode
}

/**
 * Shared frame for the login and registration screens. It uses the existing
 * brand mark, buttons, cards and tokens without altering the app shell.
 */
export function AuthShell({ eyebrow, title, subtitle, children, footer }: AuthShellProps) {
  return (
    <div className="flex min-h-svh flex-col bg-canvas">
      <header className="safe-top border-b border-line/70 bg-canvas/85 backdrop-blur-lg">
        <div className="mx-auto flex h-16 w-full max-w-6xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
          <Logo />
          <Badge variant="neutral" dot>
            Demo build
          </Badge>
        </div>
      </header>

      <main className="mx-auto flex w-full max-w-6xl flex-1 items-center px-4 py-8 sm:px-6 lg:px-8 lg:py-12">
        <div className="grid w-full items-center gap-10 lg:grid-cols-[1.05fr_0.95fr]">
          <aside className="relative hidden min-h-[34rem] flex-col justify-between overflow-hidden rounded-card-lg bg-gradient-to-br from-brand-950 via-brand-800 to-brand-600 p-9 text-white shadow-float lg:flex">
            <div
              className="pointer-events-none absolute inset-0 bg-dots opacity-30"
              aria-hidden="true"
            />
            <div
              className="pointer-events-none absolute -right-20 -top-24 size-72 rounded-full bg-accent/20 blur-3xl"
              aria-hidden="true"
            />
            <div
              className="pointer-events-none absolute -bottom-28 -left-12 size-64 rounded-full bg-brand-400/20 blur-3xl"
              aria-hidden="true"
            />

            <div className="relative">
              <Badge variant="outline" className="border-white/20 bg-white/10 text-white">
                Prepaid reloads
              </Badge>
              <p className="mt-6 max-w-[13ch] text-display text-white">
                Reload smarter. Stay connected longer.
              </p>
              <p className="mt-4 max-w-sm text-body leading-relaxed text-white/70">
                One place to manage prepaid credit, discover student-friendly plans and keep your
                rewards in view.
              </p>
            </div>

            <ul className="relative mt-10 flex flex-col gap-4">
              {highlights.map(({ icon: Icon, title: itemTitle, copy }) => (
                <li key={itemTitle} className="flex items-start gap-3">
                  <span className="grid size-10 shrink-0 place-items-center rounded-xl border border-white/15 bg-white/10">
                    <Icon className="size-[1.1rem]" aria-hidden="true" />
                  </span>
                  <div>
                    <p className="text-sm font-bold text-white">{itemTitle}</p>
                    <p className="text-[0.8125rem] text-white/60">{copy}</p>
                  </div>
                </li>
              ))}
            </ul>

            <div className="relative mt-10 flex items-center justify-between gap-3 rounded-2xl border border-white/15 bg-white/10 px-4 py-3 text-[0.75rem] text-white/70 backdrop-blur-sm">
              <span>Accounts stay in this browser</span>
              <span className="rounded-pill bg-accent px-2.5 py-1 text-[0.625rem] font-bold uppercase tracking-wide text-brand-900">
                No real payments
              </span>
            </div>
          </aside>

          <section className="mx-auto w-full max-w-md">
            <div className="mb-6">
              <Badge variant="accent" dot>
                {eyebrow}
              </Badge>
              <h1 className="mt-3 text-title text-ink">{title}</h1>
              <p className="mt-1 text-body text-muted">{subtitle}</p>
            </div>

            <Card className="p-5 sm:p-6">{children}</Card>

            {footer && <div className="mt-5 text-center text-sm text-muted">{footer}</div>}

            <p className="mt-4 text-center text-[0.6875rem] leading-relaxed text-muted">
              Demo authentication only. Credentials and sessions are stored in this browser and
              never sent to a server.
            </p>
          </section>
        </div>
      </main>

      <footer className="border-t border-line/70 py-4">
        <p className="mx-auto w-full max-w-6xl px-4 text-center text-caption text-muted sm:px-6 lg:px-8">
          © 2026 ReloadGo · Phase 2 demo authentication
        </p>
      </footer>
    </div>
  )
}
