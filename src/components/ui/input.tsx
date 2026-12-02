import { useId, type ComponentProps, type ReactNode } from 'react'
import { cn } from '@/lib/cn'

export interface InputProps extends Omit<ComponentProps<'input'>, 'size'> {
  label?: string
  hint?: string
  error?: string
  leadingIcon?: ReactNode
  trailingSlot?: ReactNode
}

export function Input({
  label,
  hint,
  error,
  leadingIcon,
  trailingSlot,
  className,
  id,
  ...props
}: InputProps) {
  const generatedId = useId()
  const inputId = id ?? generatedId
  const messageId = `${inputId}-message`
  const hasMessage = Boolean(error || hint)

  return (
    <div className="flex flex-col gap-1.5">
      {label && (
        <label htmlFor={inputId} className="text-[0.8125rem] font-semibold text-ink">
          {label}
        </label>
      )}

      <div className="relative">
        {leadingIcon && (
          <span
            className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-muted"
            aria-hidden="true"
          >
            {leadingIcon}
          </span>
        )}

        <input
          id={inputId}
          aria-invalid={error ? true : undefined}
          aria-describedby={hasMessage ? messageId : undefined}
          className={cn(
            'h-12 w-full rounded-control border border-line bg-surface px-4 text-body text-ink',
            'placeholder:text-muted/80 transition duration-200',
            'hover:border-line-strong focus:border-brand-400 focus:outline-none focus:ring-4 focus:ring-brand-100',
            'disabled:cursor-not-allowed disabled:bg-surface-muted disabled:text-muted',
            leadingIcon && 'pl-11',
            trailingSlot && 'pr-12',
            error && 'border-danger focus:border-danger focus:ring-danger-soft',
            className,
          )}
          {...props}
        />

        {trailingSlot && (
          <span className="absolute right-2 top-1/2 -translate-y-1/2">{trailingSlot}</span>
        )}
      </div>

      {hasMessage && (
        <p
          id={messageId}
          className={cn('text-caption', error ? 'font-medium text-danger' : 'text-muted')}
        >
          {error ?? hint}
        </p>
      )}
    </div>
  )
}
