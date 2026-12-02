import { Outlet, ScrollRestoration } from 'react-router-dom'
import { LowBalanceNotice } from '@/features/settings/components/low-balance-notice'
import { BottomNav } from './bottom-nav'
import { TopBar } from './top-bar'

export function AppLayout() {
  return (
    <div className="flex min-h-svh flex-col">
      <ScrollRestoration />
      <TopBar />
      <LowBalanceNotice />

      <main className="flex-1 pb-24 md:pb-12">
        <Outlet />
      </main>

      <footer className="hidden border-t border-line/70 bg-surface/60 py-6 md:block">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 text-caption text-muted sm:px-6 lg:px-8">
          <p>© 2026 ReloadGo. Built for prepaid users on a budget.</p>
          <p>Version 0.1.0 · Local demo</p>
        </div>
      </footer>

      <BottomNav />
    </div>
  )
}
