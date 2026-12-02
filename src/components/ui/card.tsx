import type { ComponentProps } from 'react'
import { cn } from '@/lib/cn'

export type CardVariant = 'default' | 'elevated' | 'outline' | 'muted'

const variantStyles: Record<CardVariant, string> = {
  default: 'bg-surface shadow-card',
  elevated: 'bg-surface shadow-float',
  outline: 'border border-line bg-surface',
  muted: 'bg-surface-muted',
}

export interface CardProps extends ComponentProps<'div'> {
  variant?: CardVariant
  interactive?: boolean
}

export function Card({
  variant = 'default',
  interactive = false,
  className,
  ...props
}: CardProps) {
  return (
    <div
      className={cn(
        'rounded-card',
        variantStyles[variant],
        interactive &&
          'transition duration-200 ease-out-soft hover:-translate-y-0.5 hover:shadow-float',
        className,
      )}
      {...props}
    />
  )
}

export function CardHeader({ className, ...props }: ComponentProps<'div'>) {
  return <div className={cn('flex flex-col gap-1 p-5 pb-0', className)} {...props} />
}

export function CardTitle({ className, ...props }: ComponentProps<'h3'>) {
  return <h3 className={cn('text-subtitle text-ink', className)} {...props} />
}

export function CardDescription({ className, ...props }: ComponentProps<'p'>) {
  return <p className={cn('text-body text-muted', className)} {...props} />
}

export function CardContent({ className, ...props }: ComponentProps<'div'>) {
  return <div className={cn('p-5', className)} {...props} />
}

export function CardFooter({ className, ...props }: ComponentProps<'div'>) {
  return <div className={cn('flex items-center gap-3 px-5 pb-5', className)} {...props} />
}
