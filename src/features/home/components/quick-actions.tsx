import type { LucideIcon } from 'lucide-react'
import { Link } from 'react-router-dom'
import { History, LifeBuoy, Smartphone, Wifi } from 'lucide-react'
import { Card } from '@/components/ui'
import { routes } from '@/lib/routes'

interface QuickAction {
  label: string
  description: string
  to: string
  icon: LucideIcon
  iconClassName: string
}

const actions: QuickAction[] = [
  {
    label: 'Reload',
    description: 'Top up credit',
    to: routes.reload,
    icon: Smartphone,
    iconClassName: 'bg-brand-50 text-brand',
  },
  {
    label: 'Data plans',
    description: 'Browse passes',
    to: routes.plans,
    icon: Wifi,
    iconClassName: 'bg-accent-50 text-brand-800',
  },
  {
    label: 'History',
    description: 'All receipts',
    to: routes.history,
    icon: History,
    iconClassName: 'bg-success-soft text-success',
  },
  {
    label: 'Support',
    description: 'We can help',
    to: routes.account,
    icon: LifeBuoy,
    iconClassName: 'bg-surface-muted text-ink-soft',
  },
]

export function QuickActions() {
  return (
    <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
      {actions.map(({ label, description, to, icon: Icon, iconClassName }) => (
        <Card key={label} interactive className="p-4">
          <Link to={to} className="flex items-center gap-3 sm:flex-col sm:items-start">
            <span className={`grid size-10 shrink-0 place-items-center rounded-xl ${iconClassName}`}>
              <Icon className="size-[1.15rem]" aria-hidden="true" />
            </span>
            <span className="flex min-w-0 flex-col sm:mt-3">
              <span className="text-sm font-bold text-ink">{label}</span>
              <span className="truncate text-[0.6875rem] text-muted">{description}</span>
            </span>
          </Link>
        </Card>
      ))}
    </div>
  )
}
