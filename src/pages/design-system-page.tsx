import { Search, Sparkles, Zap } from 'lucide-react'
import {
  Avatar,
  Badge,
  Button,
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
  Input,
  SectionHeader,
  type BadgeVariant,
} from '@/components/ui'
import { Logo } from '@/components/brand/logo'
import { PageContainer } from '@/components/layout/page-container'

const brandColors = [
  { name: '50', hex: '#EFF6FF' },
  { name: '100', hex: '#DBEAFE' },
  { name: '200', hex: '#BFDBFE' },
  { name: '300', hex: '#93C5FD' },
  { name: '400', hex: '#4C93EE' },
  { name: '500', hex: '#1B6FD1' },
  { name: '600', hex: '#0756B8' },
  { name: '700', hex: '#064A9E' },
  { name: '800', hex: '#073B83' },
  { name: '900', hex: '#052C63' },
  { name: '950', hex: '#041F45' },
]

const accentColors = [
  { name: '50', hex: '#FFFBE6' },
  { name: '100', hex: '#FFF6BF' },
  { name: '200', hex: '#FFED85' },
  { name: '300', hex: '#FFE14A' },
  { name: '400', hex: '#FFD500' },
  { name: '500', hex: '#E6C000' },
  { name: '600', hex: '#B89A00' },
]

const neutralColors = [
  { name: 'Canvas', hex: '#F5F7FA' },
  { name: 'Surface', hex: '#FFFFFF' },
  { name: 'Surface muted', hex: '#F8FAFC' },
  { name: 'Ink', hex: '#0B1220' },
  { name: 'Muted', hex: '#64748B' },
  { name: 'Line', hex: '#E2E8F0' },
]

const semanticColors = [
  { name: 'Success', hex: '#0E9F6E', soft: '#E6F7F1' },
  { name: 'Warning', hex: '#B45309', soft: '#FFF4E5' },
  { name: 'Danger', hex: '#DC2B2B', soft: '#FDECEC' },
  { name: 'Info', hex: '#0756B8', soft: '#EFF6FF' },
]

const badgeVariants: BadgeVariant[] = [
  'brand',
  'accent',
  'success',
  'warning',
  'danger',
  'neutral',
  'outline',
]

const typeScale = [
  { token: 'text-display', usage: 'Hero balances', className: 'text-display' },
  { token: 'text-title', usage: 'Page titles', className: 'text-title' },
  { token: 'text-heading', usage: 'Section titles', className: 'text-heading' },
  { token: 'text-subtitle', usage: 'Card titles', className: 'text-subtitle' },
  { token: 'text-body-lg', usage: 'Lead paragraphs', className: 'text-body-lg' },
  { token: 'text-body', usage: 'Body copy', className: 'text-body' },
  { token: 'text-caption', usage: 'Helper text', className: 'text-caption' },
]

function Swatch({ name, hex }: { name: string; hex: string }) {
  return (
    <div className="flex flex-col gap-1.5">
      <div
        className="h-14 rounded-xl border border-black/5 shadow-inner"
        style={{ backgroundColor: hex }}
      />
      <div>
        <p className="text-[0.75rem] font-bold text-ink">{name}</p>
        <p className="font-mono text-[0.625rem] uppercase text-muted">{hex}</p>
      </div>
    </div>
  )
}

export function DesignSystemPage() {
  return (
    <PageContainer className="py-6 sm:py-8">
      <div className="flex animate-rise flex-col gap-8 sm:gap-10">
        <header>
          <Badge variant="accent" dot>
            Foundation
          </Badge>
          <h1 className="mt-3 text-title text-ink">ReloadGo design system</h1>
          <p className="mt-1 max-w-2xl text-body text-muted">
            The shared visual language for every screen: brand tokens, typography, buttons, cards
            and form controls. All values live in{' '}
            <code className="rounded bg-surface px-1 py-0.5 font-mono text-[0.8125rem] text-brand-700">
              src/index.css
            </code>{' '}
            under the Tailwind <code className="font-mono text-[0.8125rem]">@theme</code> block.
          </p>
        </header>

        {/* Colour */}
        <section className="flex flex-col gap-4">
          <SectionHeader
            title="Colour"
            subtitle="Brand blue leads. Yellow is a deliberate, sparing accent."
          />

          <Card className="flex flex-col gap-5 p-5">
            <div>
              <p className="mb-3 text-[0.6875rem] font-semibold uppercase tracking-[0.14em] text-muted">
                Brand blue
              </p>
              <div className="grid grid-cols-4 gap-3 sm:grid-cols-6 lg:grid-cols-11">
                {brandColors.map((color) => (
                  <Swatch key={color.name} name={color.name} hex={color.hex} />
                ))}
              </div>
            </div>

            <div>
              <p className="mb-3 text-[0.6875rem] font-semibold uppercase tracking-[0.14em] text-muted">
                Accent yellow
              </p>
              <div className="grid grid-cols-4 gap-3 sm:grid-cols-7">
                {accentColors.map((color) => (
                  <Swatch key={color.name} name={color.name} hex={color.hex} />
                ))}
              </div>
            </div>

            <div className="grid gap-6 sm:grid-cols-2">
              <div>
                <p className="mb-3 text-[0.6875rem] font-semibold uppercase tracking-[0.14em] text-muted">
                  Neutrals
                </p>
                <div className="grid grid-cols-3 gap-3">
                  {neutralColors.map((color) => (
                    <Swatch key={color.name} name={color.name} hex={color.hex} />
                  ))}
                </div>
              </div>

              <div>
                <p className="mb-3 text-[0.6875rem] font-semibold uppercase tracking-[0.14em] text-muted">
                  Feedback
                </p>
                <div className="grid grid-cols-2 gap-3">
                  {semanticColors.map((color) => (
                    <div key={color.name} className="flex flex-col gap-1.5">
                      <div
                        className="flex h-14 items-center justify-center rounded-xl text-[0.75rem] font-bold"
                        style={{ backgroundColor: color.soft, color: color.hex }}
                      >
                        {color.name}
                      </div>
                      <p className="font-mono text-[0.625rem] uppercase text-muted">{color.hex}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </Card>
        </section>

        {/* Typography */}
        <section className="flex flex-col gap-4">
          <SectionHeader
            title="Typography"
            subtitle="Plus Jakarta Sans, with system fallbacks for native shells."
          />
          <Card className="divide-y divide-line/70 p-5 sm:p-6">
            {typeScale.map((item) => (
              <div
                key={item.token}
                className="grid gap-2 py-4 first:pt-0 last:pb-0 sm:grid-cols-[10rem_1fr] sm:items-baseline sm:gap-6"
              >
                <div>
                  <p className="font-mono text-[0.6875rem] text-brand">{item.token}</p>
                  <p className="text-[0.6875rem] text-muted">{item.usage}</p>
                </div>
                <p className={item.className}>Every reload, made simple.</p>
              </div>
            ))}
          </Card>
        </section>

        {/* Buttons */}
        <section className="flex flex-col gap-4">
          <SectionHeader
            title="Buttons"
            subtitle="One component, six variants, five sizes. Always rounded and touch-friendly."
          />
          <Card className="flex flex-col gap-6 p-5 sm:p-6">
            <div className="flex flex-wrap items-center gap-3">
              <Button>Primary</Button>
              <Button variant="accent">Accent</Button>
              <Button variant="outline">Outline</Button>
              <Button variant="soft">Soft</Button>
              <Button variant="ghost">Ghost</Button>
              <Button variant="danger">Danger</Button>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <Button size="sm">Small</Button>
              <Button size="md">Medium</Button>
              <Button size="lg">Large</Button>
              <Button size="icon" aria-label="Quick reload" variant="soft">
                <Zap className="size-4" aria-hidden="true" />
              </Button>
              <Button isLoading>Processing</Button>
              <Button disabled>Disabled</Button>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <Button variant="accent">
                <Sparkles className="size-4" aria-hidden="true" />
                Reload now
              </Button>
              <Button variant="outline">
                <Search className="size-4" aria-hidden="true" />
                Browse plans
              </Button>
            </div>
          </Card>
        </section>

        {/* Cards */}
        <section className="flex flex-col gap-4">
          <SectionHeader title="Cards" subtitle="Rounded, roomy and softly elevated." />
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {(['default', 'elevated', 'outline', 'muted'] as const).map((variant) => (
              <Card key={variant} variant={variant} className="p-5">
                <Badge variant="neutral" className="mb-3">
                  {variant}
                </Badge>
                <p className="text-sm font-bold text-ink">Card title</p>
                <p className="mt-1 text-[0.75rem] text-muted">
                  Surfaces use consistent radius and spacing tokens.
                </p>
              </Card>
            ))}
          </div>

          <Card className="overflow-hidden">
            <CardHeader>
              <CardTitle>Composable card</CardTitle>
              <CardDescription>Header, content and footer subcomponents.</CardDescription>
            </CardHeader>
            <CardContent className="pb-3">
              <p className="text-body text-muted">
                Use the card family to keep spacing consistent across feature modules.
              </p>
            </CardContent>
            <div className="flex items-center gap-3 px-5 pb-5">
              <Button size="sm">Action</Button>
              <Button size="sm" variant="ghost">
                Secondary
              </Button>
            </div>
          </Card>
        </section>

        {/* Badges, logo, avatar */}
        <section className="grid gap-5 lg:grid-cols-[1.4fr_1fr]">
          <div className="flex flex-col gap-4">
            <SectionHeader title="Badges & identity" />
            <Card className="flex flex-col gap-5 p-5">
              <div className="flex flex-wrap gap-2">
                {badgeVariants.map((variant) => (
                  <Badge key={variant} variant={variant} dot>
                    {variant}
                  </Badge>
                ))}
              </div>
              <div className="flex items-center gap-4 border-t border-line/70 pt-5">
                <Logo />
                <span className="h-8 w-px bg-line" aria-hidden="true" />
                <Avatar name="Nur Aina binti Ahmad" size="sm" />
                <Avatar name="Nur Aina binti Ahmad" size="md" />
                <Avatar name="Nur Aina binti Ahmad" size="lg" />
              </div>
            </Card>
          </div>

          <div className="flex flex-col gap-4">
            <SectionHeader title="Usage" />
            <Card variant="muted" className="overflow-hidden p-5">
              <pre className="overflow-x-auto font-mono text-[0.75rem] leading-relaxed text-ink-soft">
                <code>{`import { Button, Card } from '@/components/ui'

<Button variant="accent" size="lg">
  Reload now
</Button>`}</code>
              </pre>
            </Card>
          </div>
        </section>

        {/* Forms */}
        <section className="flex flex-col gap-4">
          <SectionHeader
            title="Inputs"
            subtitle="Labelled, accessible fields with leading icons and inline errors."
          />
          <Card className="grid gap-5 p-5 sm:grid-cols-2 sm:p-6">
            <Input
              label="Phone number"
              placeholder="012 345 6789"
              hint="We will send the reload confirmation here."
            />
            <Input
              label="Search plans"
              placeholder="Search data, calls or SMS"
              leadingIcon={<Search className="size-4" />}
            />
            <Input
              label="Amount"
              defaultValue="abc"
              error="Enter a valid amount between RM5 and RM100."
              leadingIcon={<span className="text-xs font-bold">RM</span>}
            />
            <Input label="Read-only field" defaultValue="CelcomDigi" disabled />
          </Card>
        </section>

        {/* Radius & elevation */}
        <section className="flex flex-col gap-4">
          <SectionHeader title="Radius & elevation" />
          <Card className="flex flex-col gap-5 p-5 sm:p-6">
            <div className="flex flex-wrap gap-3">
              <div className="grid h-16 w-24 place-items-center rounded-control border border-line bg-surface-muted text-[0.6875rem] font-semibold text-muted">
                control
              </div>
              <div className="grid h-16 w-24 place-items-center rounded-card border border-line bg-surface-muted text-[0.6875rem] font-semibold text-muted">
                card
              </div>
              <div className="grid h-16 w-24 place-items-center rounded-card-lg border border-line bg-surface-muted text-[0.6875rem] font-semibold text-muted">
                card-lg
              </div>
              <div className="grid h-16 w-24 place-items-center rounded-pill border border-line bg-surface-muted text-[0.6875rem] font-semibold text-muted">
                pill
              </div>
            </div>

            <div className="flex flex-wrap gap-4 border-t border-line/70 pt-5">
              <div className="grid h-20 w-32 place-items-center rounded-card bg-surface text-[0.6875rem] font-semibold text-muted shadow-card">
                shadow-card
              </div>
              <div className="grid h-20 w-32 place-items-center rounded-card bg-surface text-[0.6875rem] font-semibold text-muted shadow-float">
                shadow-float
              </div>
            </div>
          </Card>
        </section>
      </div>
    </PageContainer>
  )
}
