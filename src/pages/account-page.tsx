import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import {
  ArrowRight,
  BellRing,
  CreditCard,
  LifeBuoy,
  LogOut,
  Palette,
  Settings2,
  ShieldCheck,
  UserRound,
  type LucideIcon,
} from 'lucide-react'
import { Avatar, Badge, Button, Card, Input, SectionHeader } from '@/components/ui'
import { PageContainer } from '@/components/layout/page-container'
import { useAuth } from '@/features/auth/auth-context'
import { ProfileEditor } from '@/features/auth/components/profile-editor'
import {
  getReminderSettings,
  saveReminderSettings,
  type ReminderSettings,
} from '@/features/settings/reminder-storage'
import { routes } from '@/lib/routes'

const menuItems: {
  label: string
  description: string
  icon: LucideIcon
  to: string
}[] = [
  {
    label: 'Personal details',
    description: 'Edit your name and mobile number',
    icon: UserRound,
    to: routes.personalDetails,
  },
  {
    label: 'Payment methods',
    description: 'Choose a simulated preferred method',
    icon: CreditCard,
    to: routes.paymentMethods,
  },
  {
    label: 'Notifications',
    description: 'Inbox and notification preferences',
    icon: BellRing,
    to: routes.notifications,
  },
  {
    label: 'Security & privacy',
    description: 'Demo password and local data details',
    icon: ShieldCheck,
    to: routes.security,
  },
  {
    label: 'Help & support',
    description: 'FAQs and self-service resources',
    icon: LifeBuoy,
    to: routes.help,
  },
]

const stack = ['React 19', 'TypeScript', 'Vite', 'Tailwind v4', 'Capacitor']

export function AccountPage() {
  const { user, logout } = useAuth()
  const navigate = useNavigate()

  const [isEditing, setIsEditing] = useState(false)
  const [profileSaved, setProfileSaved] = useState(false)

  const [reminder, setReminder] = useState<ReminderSettings>(() =>
    getReminderSettings(user?.id ?? ''),
  )
  const [thresholdInput, setThresholdInput] = useState(() =>
    String(getReminderSettings(user?.id ?? '').threshold),
  )
  const [thresholdError, setThresholdError] = useState<string | undefined>()
  const [reminderSaved, setReminderSaved] = useState(false)

  if (!user) return null

  const handleLogout = () => {
    logout()
    navigate(routes.login, { replace: true })
  }

  const toggleReminder = () => {
    const next = { ...reminder, enabled: !reminder.enabled }
    setReminder(next)
    saveReminderSettings(user.id, next)
    setReminderSaved(false)
  }

  const saveThreshold = () => {
    const value = Number(thresholdInput)

    if (!thresholdInput.trim() || !Number.isFinite(value) || value < 0 || value > 1000) {
      setThresholdError('Enter a threshold between 0 and 1000.')
      return
    }

    const next = { enabled: true, threshold: Number(value.toFixed(2)) }
    setReminder(next)
    saveReminderSettings(user.id, next)
    setThresholdError(undefined)
    setReminderSaved(true)
  }


  return (
    <PageContainer className="py-6 sm:py-8">
      <div className="flex animate-rise flex-col gap-6">
        <header>
          <Badge variant="accent" dot>
            {user.tier} member
          </Badge>
          <h1 className="mt-3 text-title text-ink">Account</h1>
          <p className="mt-1 text-body text-muted">
            Manage your profile and app preferences.
          </p>
        </header>

        <Card className="overflow-hidden">
          <div className="flex flex-col gap-5 p-5 sm:flex-row sm:items-center sm:justify-between sm:p-6">
            <div className="flex items-center gap-4">
              <Avatar name={user.name} size="lg" />
              <div className="min-w-0 flex-1">
                {isEditing ? (
                  <ProfileEditor
                    onCancel={() => setIsEditing(false)}
                    onSaved={() => {
                      setIsEditing(false)
                      setProfileSaved(true)
                    }}
                  />
                ) : (
                  <>
                    <h2 className="truncate text-subtitle text-ink">{user.name}</h2>
                    <p className="text-sm text-muted">
                      {user.phoneNumber} · {user.operator}
                    </p>
                    <p className="truncate text-[0.75rem] text-muted">{user.email}</p>
                    <div className="mt-2 flex flex-wrap gap-2">
                      <Badge variant="brand">{user.tier}</Badge>
                      <Badge variant="neutral">Prepaid</Badge>
                    </div>
                    <div className="mt-3 flex flex-wrap items-center gap-3">
                      <Button
                        type="button"
                        size="sm"
                        variant="soft"
                        onClick={() => {
                          setProfileSaved(false)
                          setIsEditing(true)
                        }}
                      >
                        Edit profile
                      </Button>
                      {profileSaved && (
                        <span className="text-caption font-medium text-success">
                          Profile updated.
                        </span>
                      )}
                    </div>
                  </>
                )}
              </div>
            </div>

            <div className="flex items-center gap-5 rounded-2xl bg-surface-muted px-5 py-4">
              <div>
                <p className="text-[0.6875rem] font-semibold uppercase tracking-wide text-muted">
                  Points
                </p>
                <p className="text-subtitle font-extrabold text-ink">
                  {user.points.toLocaleString()}
                </p>
              </div>
              <span className="h-8 w-px bg-line" aria-hidden="true" />
              <div>
                <p className="text-[0.6875rem] font-semibold uppercase tracking-wide text-muted">
                  Balance
                </p>
                <p className="text-subtitle font-extrabold text-brand">
                  RM {user.balance.toFixed(2)}
                </p>
              </div>
            </div>
          </div>
        </Card>

        <Card className="p-5">
          <div className="flex items-start justify-between gap-3">
            <div className="flex items-start gap-3">
              <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-accent-soft text-brand-900">
                <BellRing className="size-[1.1rem]" aria-hidden="true" />
              </span>
              <div className="min-w-0">
                <p className="text-sm font-bold text-ink">Low balance reminder</p>
                <p className="mt-0.5 text-[0.75rem] text-muted">
                  Get an in-app alert when your reload balance reaches your threshold.
                </p>
              </div>
            </div>
            <Badge variant={reminder.enabled ? 'success' : 'neutral'} dot>
              {reminder.enabled ? 'On' : 'Off'}
            </Badge>
          </div>

          <div className="mt-4 grid gap-4 sm:grid-cols-[auto_1fr_auto] sm:items-start">
            <Button
              type="button"
              variant={reminder.enabled ? 'primary' : 'outline'}
              onClick={toggleReminder}
              className="sm:mt-7"
            >
              {reminder.enabled ? 'Reminder on' : 'Reminder off'}
            </Button>

            <Input
              label="Alert threshold"
              name="threshold"
              type="number"
              min={0}
              max={1000}
              step="0.01"
              inputMode="decimal"
              placeholder="10.00"
              hint="Alert when balance is at or below this amount."
              leadingIcon={<span className="text-sm font-bold">RM</span>}
              value={thresholdInput}
              disabled={!reminder.enabled}
              error={thresholdError}
              onChange={(event) => {
                setThresholdInput(event.target.value)
                setThresholdError(undefined)
                setReminderSaved(false)
              }}
            />

            <Button
              type="button"
              onClick={saveThreshold}
              disabled={!reminder.enabled}
              className="sm:mt-7"
            >
              Save
            </Button>
          </div>

          {reminderSaved && (
            <p className="mt-3 text-caption font-medium text-success">
              Reminder settings saved for this account.
            </p>
          )}
        </Card>

        <div className="grid grid-cols-1 gap-5 lg:grid-cols-[1.5fr_1fr]">
          <section className="flex flex-col gap-4">
            <SectionHeader
              title="Manage"
              subtitle="Profile, payments, notifications and help."
            />
            <Card className="px-5">
              <ul className="divide-y divide-line/70">
                {menuItems.map(({ label, description, icon: Icon, to }) => (
                  <li key={to}>
                    <Link
                      to={to}
                      className="group flex items-center gap-3 rounded-control py-4 transition hover:text-brand"
                    >
                      <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-brand-50 text-brand">
                        <Icon className="size-[1.1rem]" aria-hidden="true" />
                      </span>
                      <span className="min-w-0 flex-1">
                        <span className="block truncate text-sm font-semibold text-ink">
                          {label}
                        </span>
                        <span className="block truncate text-[0.75rem] text-muted">
                          {description}
                        </span>
                      </span>
                      <ArrowRight
                        className="size-4 shrink-0 text-muted transition group-hover:translate-x-0.5 group-hover:text-brand"
                        aria-hidden="true"
                      />
                    </Link>
                  </li>
                ))}
              </ul>
            </Card>
          </section>

          <aside className="flex flex-col gap-4">
            <SectionHeader title="Preferences" />

            <Link to={routes.settings} className="group">
              <Card interactive className="flex items-center gap-3 p-4">
                <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-brand-50 text-brand">
                  <Settings2 className="size-[1.1rem]" aria-hidden="true" />
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block text-sm font-bold text-ink">App settings</span>
                  <span className="block truncate text-[0.75rem] text-muted">
                    Theme and notification preferences
                  </span>
                </span>
                <ArrowRight
                  className="size-4 shrink-0 text-brand transition group-hover:translate-x-0.5"
                  aria-hidden="true"
                />
              </Card>
            </Link>

            <SectionHeader title="Foundation" />

            <Link to={routes.designSystem} className="group">
              <Card interactive className="flex items-center gap-3 p-4">
                <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-accent text-brand-900">
                  <Palette className="size-[1.1rem]" aria-hidden="true" />
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block text-sm font-bold text-ink">Design system</span>
                  <span className="block truncate text-[0.75rem] text-muted">
                    Colours, type, buttons and cards
                  </span>
                </span>
                <ArrowRight
                  className="size-4 shrink-0 text-brand transition group-hover:translate-x-0.5"
                  aria-hidden="true"
                />
              </Card>
            </Link>

            <Card className="p-5">
              <div className="flex items-center justify-between">
                <p className="text-sm font-bold text-ink">ReloadGo</p>
                <Badge variant="outline">v0.1.0</Badge>
              </div>
              <p className="mt-1 text-[0.75rem] text-muted">
                Mobile-first prepaid reloads, built to ship as a web app and native Android app.
              </p>
              <div className="mt-4 flex flex-wrap gap-1.5">
                {stack.map((item) => (
                  <span
                    key={item}
                    className="rounded-pill border border-line bg-surface-muted px-2.5 py-1 text-[0.6875rem] font-semibold text-ink-soft"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </Card>
          </aside>
        </div>

        <Card className="flex flex-col gap-4 p-5 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center gap-3">
            <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-danger-soft text-danger">
              <LogOut className="size-[1.1rem]" aria-hidden="true" />
            </span>
            <div className="min-w-0">
              <p className="text-sm font-bold text-ink">Session</p>
              <p className="truncate text-[0.75rem] text-muted">
                Signed in as {user.email} · stored in this browser
              </p>
            </div>
          </div>

          <Button type="button" variant="outline" onClick={handleLogout} className="sm:w-auto">
            <LogOut className="size-4" aria-hidden="true" />
            Log out
          </Button>
        </Card>
      </div>
    </PageContainer>
  )
}
