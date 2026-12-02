import { useEffect, useMemo, useState } from 'react'
import { Link, NavLink } from 'react-router-dom'
import { Bell } from 'lucide-react'
import { Avatar } from '@/components/ui'
import { Logo } from '@/components/brand/logo'
import { cn } from '@/lib/cn'
import { routes } from '@/lib/routes'
import { useAuth } from '@/features/auth/auth-context'
import {
  getUnreadCount,
  subscribeToNotifications,
} from '@/features/notifications/notification-storage'
import { navItems } from './nav-items'

export function TopBar() {
  const { user } = useAuth()
  const [revision, setRevision] = useState(0)

  useEffect(() => subscribeToNotifications(() => setRevision((value) => value + 1)), [])

  const unreadCount = useMemo(() => {
    void revision
    return user ? getUnreadCount(user.id) : 0
  }, [user, revision])

  return (
    <header className="safe-top sticky top-0 z-40 border-b border-line/70 bg-canvas/85 backdrop-blur-lg">
      <div className="mx-auto flex h-16 w-full max-w-6xl items-center justify-between gap-6 px-4 sm:px-6 lg:px-8">
        <Logo />

        <nav aria-label="Primary" className="hidden items-center gap-1 md:flex">
          {navItems.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.end}
              className={({ isActive }) =>
                cn(
                  'rounded-pill px-4 py-2 text-sm font-semibold transition',
                  isActive
                    ? 'bg-surface text-brand shadow-card'
                    : 'text-ink-soft hover:bg-surface/70 hover:text-brand',
                )
              }
            >
              {item.label}
            </NavLink>
          ))}
        </nav>

        <div className="flex items-center gap-1.5 sm:gap-2.5">
          <Link
            to={routes.notifications}
            aria-label={
              unreadCount > 0
                ? `Notifications, ${unreadCount} unread`
                : 'Notifications, no unread items'
            }
            className="relative grid size-10 place-items-center rounded-full border border-line bg-surface text-ink-soft transition hover:border-brand-200 hover:text-brand"
          >
            <Bell className="size-[1.15rem]" aria-hidden="true" />
            {unreadCount > 0 && (
              <span className="absolute -right-1 -top-1 grid min-w-5 place-items-center rounded-full bg-accent px-1 text-[0.625rem] font-bold leading-5 text-brand-900 ring-2 ring-canvas">
                {unreadCount > 9 ? '9+' : unreadCount}
              </span>
            )}
          </Link>

          <Link
            to={routes.account}
            aria-label="Open account"
            className="rounded-full transition hover:opacity-90"
          >
            <Avatar name={user?.name ?? 'ReloadGo user'} size="sm" />
          </Link>
        </div>
      </div>
    </header>
  )
}
