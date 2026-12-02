import type { ReactNode } from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import { cn } from '@/lib/cn'

export interface SectionHeaderProps {
  title: string
  subtitle?: string
  actionLabel?: string
  actionTo?: string
  actionSlot?: ReactNode
  className?: string
}

export function SectionHeader({
  title,
  subtitle,
  actionLabel,
  actionTo,
  actionSlot,
  className,
}: SectionHeaderProps) {
  return (
    <div className={cn('flex items-end justify-between gap-4', className)}>
      <div className="flex flex-col gap-0.5">
        <h2 className="text-heading text-ink">{title}</h2>
        {subtitle && <p className="text-body text-muted">{subtitle}</p>}
      </div>

      {actionSlot}

      {actionLabel && actionTo && (
        <Link
          to={actionTo}
          className="inline-flex shrink-0 items-center gap-1 rounded-pill py-1 text-[0.8125rem] font-semibold text-brand transition hover:text-brand-800"
        >
          {actionLabel}
          <ArrowRight className="size-3.5" aria-hidden="true" />
        </Link>
      )}
    </div>
  )
}
