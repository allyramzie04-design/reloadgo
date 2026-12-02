import { useEffect, useMemo, useState } from 'react'
import { BellRing, Check, CheckCircle2, CircleAlert, Gift, Inbox } from 'lucide-react'
import { Badge, Button, Card, SectionHeader } from '@/components/ui'
import { PageContainer } from '@/components/layout/page-container'
import { useAuth } from '@/features/auth/auth-context'
import {
  getNotifications,
  markAllNotificationsRead,
  markNotificationRead,
  subscribeToNotifications,
} from '@/features/notifications/notification-storage'
import type { AppNotification, NotificationType } from '@/features/notifications/types'

const icons = {
  reload_success: CheckCircle2,
  reload_failed: CircleAlert,
  low_balance: BellRing,
  reward: Gift,
} satisfies Record<NotificationType, typeof BellRing>

const iconStyles = {
  reload_success: 'bg-success-soft text-success',
  reload_failed: 'bg-danger-soft text-danger',
  low_balance: 'bg-accent-soft text-brand-900',
  reward: 'bg-success-soft text-success',
} satisfies Record<NotificationType, string>

function formatNotificationDate(value: string) {
  return new Date(value).toLocaleString('en-MY', {
    day: 'numeric',
    month: 'short',
    hour: '2-digit',
    minute: '2-digit',
  })
}

export function NotificationsPage() {
  const { user } = useAuth()
  const [revision, setRevision] = useState(0)

  useEffect(() => subscribeToNotifications(() => setRevision((value) => value + 1)), [])

  const notifications = useMemo(() => {
    void revision
    return user ? getNotifications(user.id) : []
  }, [user, revision])

  if (!user) return null

  const unreadCount = notifications.filter((item) => !item.read).length

  return (
    <PageContainer className="py-6 sm:py-8">
      <div className="mx-auto flex max-w-3xl animate-rise flex-col gap-6">
        <header className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <Badge variant="accent" dot>
              Inbox
            </Badge>
            <h1 className="mt-3 text-title text-ink">Notifications</h1>
            <p className="mt-1 text-body text-muted">
              Reload updates and balance reminders stay in this browser.
            </p>
          </div>
          <Button
            type="button"
            variant="outline"
            size="sm"
            disabled={unreadCount === 0}
            onClick={() => markAllNotificationsRead(user.id)}
          >
            <Check className="size-4" aria-hidden="true" />
            Mark all as read
          </Button>
        </header>

        <Card className="px-5 py-1">
          {notifications.length > 0 ? (
            <ul className="divide-y divide-line/70">
              {notifications.map((notification: AppNotification) => {
                const Icon = icons[notification.type]

                return (
                  <li key={notification.id} className="flex items-start gap-3 py-4">
                    <span
                      className={`grid size-10 shrink-0 place-items-center rounded-xl ${iconStyles[notification.type]}`}
                    >
                      <Icon className="size-[1.1rem]" aria-hidden="true" />
                    </span>

                    <div className="min-w-0 flex-1">
                      <div className="flex flex-wrap items-center gap-2">
                        <p className="text-sm font-bold text-ink">{notification.title}</p>
                        {!notification.read && (
                          <Badge variant="accent" dot>
                            New
                          </Badge>
                        )}
                      </div>
                      <p className="mt-0.5 text-[0.8125rem] leading-relaxed text-ink-soft">
                        {notification.description}
                      </p>
                      <p className="mt-1 text-caption text-muted">
                        {formatNotificationDate(notification.createdAt)}
                      </p>
                    </div>

                    {!notification.read && (
                      <Button
                        type="button"
                        size="sm"
                        variant="ghost"
                        className="shrink-0 self-start"
                        onClick={() => markNotificationRead(user.id, notification.id)}
                      >
                        Mark read
                      </Button>
                    )}
                  </li>
                )
              })}
            </ul>
          ) : (
            <div className="flex flex-col items-center gap-2 py-12 text-center">
              <span className="grid size-12 place-items-center rounded-full bg-brand-50 text-brand">
                <Inbox className="size-6" aria-hidden="true" />
              </span>
              <p className="text-sm font-semibold text-ink">You’re all caught up</p>
              <p className="max-w-xs text-[0.75rem] text-muted">
                Successful reloads, failed attempts and low-balance alerts will appear here.
              </p>
            </div>
          )}
        </Card>

        <SectionHeader
          title="About notifications"
          subtitle="Nothing is sent to a device or server — alerts are local to this demo."
        />
      </div>
    </PageContainer>
  )
}
