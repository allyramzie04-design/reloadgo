import type { ComponentProps } from 'react'
import { cn } from '@/lib/cn'

export type BadgeVariant = 'brand' | 'accent' | 'success' | 'warning' | 'danger' | 'neutral' | 'outline'

const variantStyles: Record<BadgeVariant, string> = {
  brand: 'bg-brand-50 text-brand-700',
  accent: 'bg-accent-soft text-brand-900',
  success: 'bg-success-soft text-success',
  warning: 'bg-warning-soft text-warning',
  danger: 'bg-danger-soft text-danger',
  neutral: 'bg-surface-muted text-muted',
  outline: 'border border-line text-ink-soft',
}

const dotStyles: Record<BadgeVariant, string> = {
  brand: 'bg-brand',
  accent: 'bg-accent-500',
  success: 'bg-success',
  warning: 'bg-warning',
  danger: 'bg-danger',
  neutral: 'bg-muted',
  outline: 'bg-ink-soft',
}

export interface BadgeProps extends ComponentProps<'span'> {
  variant?: BadgeVariant
  dot?: boolean
}

export function Badge({ variant = 'brand', dot = false, className, children, ...props }: BadgeProps) {
  return (
    <span
      className={cn(
        'inline-flex w-fit items-center gap-1.5 rounded-pill px-2.5 py-1 text-[0.6875rem] font-semibold uppercase tracking-wide',
        variantStyles[variant],
        className,
      )}
      {...props}
    >
      {dot && <span className={cn('size-1.5 rounded-full', dotStyles[variant])} aria-hidden="true" />}
      {children}
    </span>
  )
}
