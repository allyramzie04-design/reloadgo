import { ArrowDownLeft, ArrowUpRight, Clock3, Info, RotateCcw } from 'lucide-react'
import { Badge, Button } from '@/components/ui'
import { cn } from '@/lib/cn'
import { formatCurrency, formatDate } from '@/lib/format'
import type { Transaction } from '@/types'

const statusStyles = {
  success: { label: 'Success', variant: 'success' as const },
  pending: { label: 'Pending', variant: 'warning' as const },
  failed: { label: 'Failed', variant: 'danger' as const },
}

export interface TransactionItemProps {
  transaction: Transaction
  onViewDetails?: () => void
  onReloadAgain?: () => void
}

export function TransactionItem({
  transaction,
  onViewDetails,
  onReloadAgain,
}: TransactionItemProps) {
  const isCredit = transaction.amount > 0
  const status = statusStyles[transaction.status]

  return (
    <li className="flex items-center gap-3 py-3.5">
      <span
        className={cn(
          'grid size-10 shrink-0 place-items-center rounded-full',
          isCredit ? 'bg-success-soft text-success' : 'bg-brand-50 text-brand',
        )}
      >
        {transaction.status === 'pending' ? (
          <Clock3 className="size-[1.1rem]" aria-hidden="true" />
        ) : transaction.type === 'refund' ? (
          <RotateCcw className="size-[1.1rem]" aria-hidden="true" />
        ) : transaction.amount > 0 ? (
          <ArrowDownLeft className="size-[1.1rem]" aria-hidden="true" />
        ) : (
          <ArrowUpRight className="size-[1.1rem]" aria-hidden="true" />
        )}
      </span>

      <div className="min-w-0 flex-1">
        <p className="truncate text-sm font-semibold text-ink">{transaction.title}</p>
        <p className="truncate text-[0.6875rem] text-muted">{transaction.subtitle}</p>
        <p className="mt-0.5 text-[0.6875rem] text-muted">{formatDate(transaction.date)}</p>

        {(onViewDetails || onReloadAgain) && (
          <div className="mt-2 flex flex-wrap gap-2">
            {onViewDetails && (
              <Button
                type="button"
                size="sm"
                variant="ghost"
                className="h-7 px-2 text-[0.6875rem]"
                onClick={onViewDetails}
              >
                <Info className="size-3.5" aria-hidden="true" />
                Details
              </Button>
            )}
            {onReloadAgain && (
              <Button
                type="button"
                size="sm"
                variant="soft"
                className="h-7 px-2 text-[0.6875rem]"
                onClick={onReloadAgain}
              >
                <RotateCcw className="size-3.5" aria-hidden="true" />
                Reload again
              </Button>
            )}
          </div>
        )}
      </div>

      <div className="flex shrink-0 flex-col items-end gap-1">
        <span
          className={cn(
            'text-sm font-bold tabular-nums',
            isCredit ? 'text-success' : 'text-ink',
          )}
        >
          {isCredit ? '+' : '−'}
          {formatCurrency(Math.abs(transaction.amount))}
        </span>
        <Badge variant={status.variant} dot>
          {status.label}
        </Badge>
      </div>
    </li>
  )
}
