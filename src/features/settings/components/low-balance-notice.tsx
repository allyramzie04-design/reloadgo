import { useEffect, useMemo, useState } from 'react'
import { BellRing, X } from 'lucide-react'
import { Button } from '@/components/ui'
import { PageContainer } from '@/components/layout/page-container'
import { useAuth } from '@/features/auth/auth-context'
import {
  dismissReminderAlert,
  getReminderSettings,
  isReminderAlertDismissed,
  subscribeToReminderSettings,
} from '@/features/settings/reminder-storage'
import { formatCurrency } from '@/lib/format'
import { addNotification } from '@/features/notifications/notification-storage'
import { getAppSettings } from '@/features/settings/app-settings-storage'

export function LowBalanceNotice() {
  const { user } = useAuth()
  const [hidden, setHidden] = useState(false)
  const [revision, setRevision] = useState(0)

  useEffect(() => subscribeToReminderSettings(() => setRevision((value) => value + 1)), [])

  const settings = useMemo(() => {
    void revision
    return user ? getReminderSettings(user.id) : null
  }, [user, revision])

  useEffect(() => {
    if (!user || !settings || !settings.enabled) return
    if (user.balance > settings.threshold) return
    if (isReminderAlertDismissed(user.id, settings.threshold, user.balance)) return
    if (!getAppSettings(user.id).lowBalanceNotifications) return

    addNotification(user.id, {
      id: `low-balance-${user.id}-${settings.threshold}-${user.balance}`,
      userId: user.id,
      type: 'low_balance',
      title: 'Low balance reminder',
      description: `Your balance is ${formatCurrency(user.balance)}, at or below your ${formatCurrency(settings.threshold)} threshold.`,
      createdAt: new Date().toISOString(),
      read: false,
    })
  }, [user, settings])

  if (!user || !settings) return null

  if (
    !settings.enabled ||
    user.balance > settings.threshold ||
    hidden ||
    isReminderAlertDismissed(user.id, settings.threshold, user.balance)
  ) {
    return null
  }

  const handleDismiss = () => {
    dismissReminderAlert(user.id, settings.threshold, user.balance)
    setHidden(true)
  }

  return (
    <div className="border-b border-warning/20 bg-warning-soft">
      <PageContainer className="py-3">
        <div className="flex items-start gap-3">
          <span className="grid size-9 shrink-0 place-items-center rounded-xl bg-accent text-brand-900">
            <BellRing className="size-[1.1rem]" aria-hidden="true" />
          </span>
          <div className="min-w-0 flex-1">
            <p className="text-sm font-bold text-brand-950">Low balance reminder</p>
            <p className="text-[0.75rem] leading-relaxed text-warning">
              Your balance is {formatCurrency(user.balance)}, at or below your{' '}
              {formatCurrency(settings.threshold)} alert threshold.
            </p>
          </div>
          <Button
            type="button"
            size="sm"
            variant="ghost"
            onClick={handleDismiss}
            aria-label="Dismiss low balance reminder"
          >
            <X className="size-4" aria-hidden="true" />
          </Button>
        </div>
      </PageContainer>
    </div>
  )
}
