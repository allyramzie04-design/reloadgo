import { cn } from '@/lib/cn'

export type ButtonVariant = 'primary' | 'accent' | 'outline' | 'soft' | 'ghost' | 'danger'
export type ButtonSize = 'sm' | 'md' | 'lg' | 'icon' | 'icon-sm'

const variantStyles: Record<ButtonVariant, string> = {
  primary:
    'bg-brand text-white shadow-[0_14px_24px_-16px_rgba(7,86,184,0.9)] hover:bg-brand-700 active:bg-brand-800',
  accent:
    'bg-accent text-brand-900 shadow-[0_14px_24px_-16px_rgba(255,213,0,0.9)] hover:bg-accent-300 active:bg-accent-500',
  outline:
    'border border-line-strong bg-surface text-ink hover:border-brand-200 hover:bg-brand-50 hover:text-brand-700',
  soft: 'bg-brand-50 text-brand-700 hover:bg-brand-100',
  ghost: 'text-ink-soft hover:bg-brand-50 hover:text-brand-700',
  danger: 'bg-danger text-white hover:bg-danger/90',
}

const sizeStyles: Record<ButtonSize, string> = {
  sm: 'h-9 gap-1.5 px-3.5 text-[0.8125rem]',
  md: 'h-11 gap-2 px-5 text-sm',
  lg: 'h-13 gap-2.5 px-6 text-[0.9375rem]',
  icon: 'size-11',
  'icon-sm': 'size-9',
}

/**
 * Shared button classes. Exported so links and other elements can adopt the
 * same visual treatment without nesting a <button> inside an <a>.
 */
export function buttonStyles({
  variant = 'primary',
  size = 'md',
  fullWidth = false,
  className,
}: {
  variant?: ButtonVariant
  size?: ButtonSize
  fullWidth?: boolean
  className?: string
} = {}) {
  return cn(
    'inline-flex select-none items-center justify-center rounded-control font-semibold leading-none transition',
    'duration-200 ease-out-soft active:scale-[0.98]',
    'disabled:pointer-events-none disabled:opacity-50',
    variantStyles[variant],
    sizeStyles[size],
    fullWidth && 'w-full',
    className,
  )
}
