import { Link } from 'react-router-dom'
import { Zap } from 'lucide-react'
import { cn } from '@/lib/cn'
import { routes } from '@/lib/routes'

export interface LogoProps {
  className?: string
  showWordmark?: boolean
}

export function Logo({ className, showWordmark = true }: LogoProps) {
  return (
    <Link
      to={routes.home}
      aria-label="ReloadGo home"
      className={cn(
        'inline-flex items-center gap-2.5 rounded-control transition hover:opacity-90',
        className,
      )}
    >
      <span className="grid size-9 place-items-center rounded-[0.75rem] bg-brand shadow-[0_8px_16px_-8px_rgba(7,86,184,0.9)]">
        <Zap className="size-5 fill-accent text-accent" strokeWidth={2} aria-hidden="true" />
      </span>

      {showWordmark && (
        <span className="text-[1.0625rem] font-extrabold tracking-tight text-ink">
          Reload<span className="text-brand">Go</span>
        </span>
      )}
    </Link>
  )
}
