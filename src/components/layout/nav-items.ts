import { History, Home, LayoutGrid, User, type LucideIcon } from 'lucide-react'
import { routes } from '@/lib/routes'

export interface NavItem {
  label: string
  to: string
  icon: LucideIcon
  end?: boolean
}

export const navItems: NavItem[] = [
  { label: 'Home', to: routes.home, icon: Home, end: true },
  { label: 'Plans', to: routes.plans, icon: LayoutGrid },
  { label: 'History', to: routes.history, icon: History },
  { label: 'Account', to: routes.account, icon: User },
]
