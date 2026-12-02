import { NavLink } from 'react-router-dom'
import { cn } from '@/lib/cn'
import { navItems } from './nav-items'

export function BottomNav() {
  return (
    <nav
      aria-label="Mobile navigation"
      className="safe-bottom fixed inset-x-0 bottom-0 z-50 border-t border-line/80 bg-surface/95 pt-1.5 backdrop-blur-lg md:hidden"
    >
      <ul className="mx-auto grid max-w-md grid-cols-4">
        {navItems.map(({ label, to, icon: Icon, end }) => (
          <li key={to}>
            <NavLink
              to={to}
              end={end}
              className={({ isActive }) =>
                cn(
                  'mx-1 flex flex-col items-center gap-1 rounded-control px-2 py-1.5 text-[0.6875rem] font-semibold transition',
                  isActive ? 'text-brand' : 'text-muted hover:text-ink-soft',
                )
              }
            >
              {({ isActive }) => (
                <>
                  <span
                    className={cn(
                      'grid h-7 w-12 place-items-center rounded-pill transition',
                      isActive && 'bg-brand-50',
                    )}
                  >
                    <Icon
                      className={cn('size-[1.2rem]', isActive && 'stroke-[2.4]')}
                      aria-hidden="true"
                    />
                  </span>
                  {label}
                </>
              )}
            </NavLink>
          </li>
        ))}
      </ul>
    </nav>
  )
}
