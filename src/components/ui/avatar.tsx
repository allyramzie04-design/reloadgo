import { cn } from '@/lib/cn'
import { getInitials } from '@/lib/format'

export type AvatarSize = 'sm' | 'md' | 'lg'

const sizeStyles: Record<AvatarSize, string> = {
  sm: 'size-9 text-[0.6875rem]',
  md: 'size-11 text-xs',
  lg: 'size-16 text-lg',
}

export interface AvatarProps {
  name: string
  src?: string
  size?: AvatarSize
  className?: string
}

export function Avatar({ name, src, size = 'md', className }: AvatarProps) {
  return (
    <span
      role="img"
      aria-label={name}
      className={cn(
        'inline-flex shrink-0 items-center justify-center overflow-hidden rounded-full',
        'bg-brand-50 font-bold tracking-wide text-brand-700 ring-1 ring-brand-100',
        sizeStyles[size],
        className,
      )}
    >
      {src ? (
        <img src={src} alt="" className="size-full object-cover" />
      ) : (
        <span aria-hidden="true">{getInitials(name)}</span>
      )}
    </span>
  )
}
