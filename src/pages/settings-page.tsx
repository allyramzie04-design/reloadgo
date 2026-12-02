import { useState } from 'react'
import { Link } from 'react-router-dom'
import { BellRing, Check, Moon, Settings2, Sun, Wallet } from 'lucide-react'
import { Badge, Button, Card, SectionHeader } from '@/components/ui'
import { PageContainer } from '@/components/layout/page-container'
import { useAuth } from '@/features/auth/auth-context'
import {
  getAppSettings,
  saveAppSettings,
  type AppSettings,
} from '@/features/settings/app-settings-storage'
import { useTheme } from '@/features/settings/theme-context'
import { routes } from '@/lib/routes'

export function SettingsPage() {
  const { user } = useAuth()
  const { theme, setTheme } = useTheme()
  const [preferences, setPreferences] = useState<AppSettings>(() =>
    getAppSettings(user?.id ?? ''),
  )

  if (!user) return null

  const updatePreference = (patch: Partial<AppSettings>) => {
    const next = { ...preferences, ...patch }
    setPreferences(next)
    saveAppSettings(user.id, next)
  }

  return (
    <PageContainer className="py-6 sm:py-8">
      <div className="mx-auto flex max-w-3xl animate-rise flex-col gap-6">
        <header>
          <Badge variant="brand" dot>
            Preferences
          </Badge>
          <h1 className="mt-3 text-title text-ink">App settings</h1>
          <p className="mt-1 text-body text-muted">
            Make ReloadGo feel right on this device. Settings are saved locally.
          </p>
        </header>

        <Card className="p-5 sm:p-6">
          <div className="flex items-start gap-3">
            <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-brand-50 text-brand">
              <Settings2 className="size-[1.1rem]" aria-hidden="true" />
            </span>
            <div>
              <p className="text-sm font-bold text-ink">Appearance</p>
              <p className="mt-0.5 text-[0.75rem] text-muted">
                Choose a light or dark interface. Brand colours stay the same.
              </p>
            </div>
          </div>

          <div className="mt-4 grid grid-cols-2 gap-3">
            <Button
              type="button"
              variant={theme === 'light' ? 'primary' : 'outline'}
              aria-pressed={theme === 'light'}
              onClick={() => setTheme('light')}
            >
              <Sun className="size-4" aria-hidden="true" />
              Light
            </Button>
            <Button
              type="button"
              variant={theme === 'dark' ? 'primary' : 'outline'}
              aria-pressed={theme === 'dark'}
              onClick={() => setTheme('dark')}
            >
              <Moon className="size-4" aria-hidden="true" />
              Dark
            </Button>
          </div>
        </Card>

        <Card className="p-5 sm:p-6">
          <div className="flex items-start gap-3">
            <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-accent-soft text-brand-900">
              <BellRing className="size-[1.1rem]" aria-hidden="true" />
            </span>
            <div>
              <p className="text-sm font-bold text-ink">Notification preferences</p>
              <p className="mt-0.5 text-[0.75rem] text-muted">
                Control which in-app notifications are created.
              </p>
            </div>
          </div>

          <div className="mt-4 flex flex-col gap-3">
            <div className="flex items-center justify-between gap-4 rounded-2xl bg-surface-muted px-4 py-3">
              <div className="min-w-0">
                <p className="text-sm font-semibold text-ink">Reload updates</p>
                <p className="text-[0.75rem] text-muted">Success and failure notifications.</p>
              </div>
              <Button
                type="button"
                size="sm"
                variant={preferences.reloadNotifications ? 'primary' : 'outline'}
                aria-pressed={preferences.reloadNotifications}
                onClick={() =>
                  updatePreference({ reloadNotifications: !preferences.reloadNotifications })
                }
              >
                {preferences.reloadNotifications ? 'On' : 'Off'}
              </Button>
            </div>

            <div className="flex items-center justify-between gap-4 rounded-2xl bg-surface-muted px-4 py-3">
              <div className="min-w-0">
                <p className="text-sm font-semibold text-ink">Low balance alerts</p>
                <p className="text-[0.75rem] text-muted">In-app reminder notifications.</p>
              </div>
              <Button
                type="button"
                size="sm"
                variant={preferences.lowBalanceNotifications ? 'primary' : 'outline'}
                aria-pressed={preferences.lowBalanceNotifications}
                onClick={() =>
                  updatePreference({
                    lowBalanceNotifications: !preferences.lowBalanceNotifications,
                  })
                }
              >
                {preferences.lowBalanceNotifications ? 'On' : 'Off'}
              </Button>
            </div>
          </div>
        </Card>

        <Link to={routes.account} className="group">
          <Card interactive className="flex items-center gap-3 p-4">
            <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-brand-50 text-brand">
              <Wallet className="size-[1.1rem]" aria-hidden="true" />
            </span>
            <span className="min-w-0 flex-1">
              <span className="block text-sm font-bold text-ink">Low balance threshold</span>
              <span className="block truncate text-[0.75rem] text-muted">
                Managed in your account settings
              </span>
            </span>
            <Check className="size-4 shrink-0 text-brand" aria-hidden="true" />
          </Card>
        </Link>

        <Card className="p-5">
          <SectionHeader title="Data & privacy" />
          <p className="mt-3 text-[0.8125rem] leading-relaxed text-muted">
            ReloadGo is a coursework demo. Profile details, preferences, notifications and simulated
            reload records are stored only in this browser and linked to the signed-in demo account.
          </p>
        </Card>
      </div>
    </PageContainer>
  )
}
