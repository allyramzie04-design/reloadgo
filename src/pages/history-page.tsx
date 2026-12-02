import { useMemo, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import {
  ArrowDownLeft,
  CalendarDays,
  Receipt,
  RefreshCw,
  Search,
  Wallet,
  X,
} from 'lucide-react'
import { Badge, Button, buttonStyles, Card, Input, SectionHeader } from '@/components/ui'
import { PageContainer } from '@/components/layout/page-container'
import { TransactionItem } from '@/features/history/components/transaction-item'
import { useAuth } from '@/features/auth/auth-context'
import {
  getHistoryTransactions,
  getReceipt,
  getSavedTransactions,
} from '@/features/payment/payment-storage'
import { cn } from '@/lib/cn'
import { formatCurrency } from '@/lib/format'
import { routes } from '@/lib/routes'
import type { Transaction, TransactionStatus } from '@/types'

type Category = 'all' | 'reload' | 'credit'
type StatusFilter = 'all' | TransactionStatus
type DateFilter = 'all' | 'week' | 'month'

const categories: { id: Category; label: string }[] = [
  { id: 'all', label: 'All activity' },
  { id: 'reload', label: 'Reloads' },
  { id: 'credit', label: 'Top-ups & rewards' },
]

const statuses: { id: StatusFilter; label: string }[] = [
  { id: 'all', label: 'Any status' },
  { id: 'success', label: 'Success' },
  { id: 'pending', label: 'Pending' },
  { id: 'failed', label: 'Failed' },
]

const dateRanges: { id: DateFilter; label: string }[] = [
  { id: 'all', label: 'All time' },
  { id: 'week', label: 'This week' },
  { id: 'month', label: 'This month' },
]

const statusVariants = {
  success: 'success',
  pending: 'warning',
  failed: 'danger',
} as const

function chipClass(active: boolean) {
  return cn(
    'shrink-0 rounded-pill border px-4 py-2 text-[0.8125rem] font-semibold transition',
    active
      ? 'border-brand bg-brand text-white shadow-card'
      : 'border-line bg-surface text-ink-soft hover:border-brand-200 hover:text-brand',
  )
}

function getFilterDates() {
  const now = new Date()
  const startOfWeek = new Date(now)
  startOfWeek.setHours(0, 0, 0, 0)
  startOfWeek.setDate(now.getDate() - ((now.getDay() + 6) % 7))
  return { now, startOfWeek }
}

function formatTransactionDateTime(date: string) {
  return new Date(date).toLocaleString('en-MY', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  })
}

export function HistoryPage() {
  const { user } = useAuth()
  const navigate = useNavigate()

  const [category, setCategory] = useState<Category>('all')
  const [status, setStatus] = useState<StatusFilter>('all')
  const [dateRange, setDateRange] = useState<DateFilter>('all')
  const [query, setQuery] = useState('')
  const [selectedId, setSelectedId] = useState<string | null>(null)

  const storedTransactions = useMemo(
    () => (user ? getHistoryTransactions(user.id) : []),
    [user],
  )

  const savedReloadIds = useMemo(
    () =>
      new Set(
        user
          ? getSavedTransactions(user.id)
              .filter((txn) => txn.status === 'success' && txn.type === 'reload')
              .map((txn) => txn.id)
          : [],
      ),
    [user],
  )

  const transactions = useMemo(() => {
    const { now, startOfWeek } = getFilterDates()
    const normalizedQuery = query.trim().toLowerCase()

    return storedTransactions.filter((transaction) => {
      if (category === 'reload' && transaction.amount >= 0) return false
      if (category === 'credit' && transaction.amount <= 0) return false
      if (status !== 'all' && transaction.status !== status) return false

      if (dateRange === 'week' && new Date(transaction.date) < startOfWeek) return false
      if (dateRange === 'month') {
        const date = new Date(transaction.date)
        if (date.getFullYear() !== now.getFullYear() || date.getMonth() !== now.getMonth()) {
          return false
        }
      }

      if (normalizedQuery) {
        const haystack = `${transaction.title} ${transaction.subtitle} ${transaction.id}`.toLowerCase()
        if (!haystack.includes(normalizedQuery)) return false
      }

      return true
    })
  }, [storedTransactions, category, status, dateRange, query])

  const totalSpent = storedTransactions
    .filter((txn) => txn.amount < 0)
    .reduce((sum, txn) => sum + Math.abs(txn.amount), 0)
  const totalCashback = storedTransactions
    .filter((txn) => txn.type === 'cashback')
    .reduce((sum, txn) => sum + txn.amount, 0)

  if (!user) return null

  const selectedTransaction = transactions.find((txn) => txn.id === selectedId) ?? null
  const selectedReceipt = selectedTransaction ? getReceipt(selectedTransaction.id) : null

  const handleReloadAgain = (transaction: Transaction) => {
    const receipt = getReceipt(transaction.id)
    const phoneNumber =
      receipt?.phoneNumber ?? transaction.subtitle.split('·').pop()?.trim() ?? user.phoneNumber

    navigate(routes.reloadReview, {
      state: {
        prefill: {
          amount: Math.abs(transaction.amount),
          phoneNumber,
        },
      },
    })
  }

  return (
    <PageContainer className="py-6 sm:py-8">
      <div className="flex animate-rise flex-col gap-6">
        <header>
          <Badge variant="brand" dot>
            All activity
          </Badge>
          <h1 className="mt-3 text-title text-ink">Transaction history</h1>
          <p className="mt-1 text-body text-muted">
            Every reload, receipt and reward in one place.
          </p>
        </header>

        <section aria-label="Spending summary" className="grid grid-cols-1 gap-3 sm:grid-cols-3">
          <Card className="flex items-center gap-3 p-4">
            <span className="grid size-10 place-items-center rounded-xl bg-brand-50 text-brand">
              <Wallet className="size-[1.15rem]" aria-hidden="true" />
            </span>
            <div>
              <p className="text-[0.6875rem] font-semibold uppercase tracking-wide text-muted">
                Spent on reloads
              </p>
              <p className="text-subtitle font-extrabold text-ink">{formatCurrency(totalSpent)}</p>
            </div>
          </Card>

          <Card className="flex items-center gap-3 p-4">
            <span className="grid size-10 place-items-center rounded-xl bg-success-soft text-success">
              <ArrowDownLeft className="size-[1.15rem]" aria-hidden="true" />
            </span>
            <div>
              <p className="text-[0.6875rem] font-semibold uppercase tracking-wide text-muted">
                Cashback earned
              </p>
              <p className="text-subtitle font-extrabold text-success">
                {formatCurrency(totalCashback)}
              </p>
            </div>
          </Card>

          <Card className="flex items-center gap-3 p-4">
            <span className="grid size-10 place-items-center rounded-xl bg-accent-50 text-brand-800">
              <RefreshCw className="size-[1.15rem]" aria-hidden="true" />
            </span>
            <div>
              <p className="text-[0.6875rem] font-semibold uppercase tracking-wide text-muted">
                Total transactions
              </p>
              <p className="text-subtitle font-extrabold text-ink">{storedTransactions.length}</p>
            </div>
          </Card>
        </section>

        {selectedTransaction && (
          <Card className="p-5">
            <div className="flex items-start justify-between gap-3">
              <div>
                <p className="text-sm font-bold text-ink">Transaction details</p>
                <p className="text-caption text-muted">Full record of the selected transaction.</p>
              </div>
              <Button
                type="button"
                size="sm"
                variant="ghost"
                onClick={() => setSelectedId(null)}
              >
                <X className="size-3.5" aria-hidden="true" />
                Close
              </Button>
            </div>

            <dl className="mt-4 grid gap-4 sm:grid-cols-2">
              <div>
                <dt className="text-[0.6875rem] font-semibold uppercase tracking-wide text-muted">
                  Transaction ID
                </dt>
                <dd className="mt-0.5 break-all font-mono text-[0.75rem] font-semibold text-ink">
                  {selectedTransaction.id}
                </dd>
              </div>
              <div>
                <dt className="text-[0.6875rem] font-semibold uppercase tracking-wide text-muted">
                  Date
                </dt>
                <dd className="mt-0.5 text-[0.8125rem] font-semibold text-ink">
                  {formatTransactionDateTime(selectedTransaction.date)}
                </dd>
              </div>
              <div>
                <dt className="text-[0.6875rem] font-semibold uppercase tracking-wide text-muted">
                  Amount
                </dt>
                <dd className="mt-0.5 text-[0.8125rem] font-bold text-ink">
                  {formatCurrency(Math.abs(selectedTransaction.amount))}
                </dd>
              </div>
              <div>
                <dt className="text-[0.6875rem] font-semibold uppercase tracking-wide text-muted">
                  Status
                </dt>
                <dd className="mt-1">
                  <Badge variant={statusVariants[selectedTransaction.status]} dot>
                    {selectedTransaction.status}
                  </Badge>
                </dd>
              </div>
              <div>
                <dt className="text-[0.6875rem] font-semibold uppercase tracking-wide text-muted">
                  Description
                </dt>
                <dd className="mt-0.5 text-[0.8125rem] text-ink-soft">
                  {selectedTransaction.subtitle}
                </dd>
              </div>
              {selectedReceipt && (
                <div>
                  <dt className="text-[0.6875rem] font-semibold uppercase tracking-wide text-muted">
                    Payment method
                  </dt>
                  <dd className="mt-0.5 text-[0.8125rem] font-semibold text-ink">
                    {selectedReceipt.methodLabel}
                  </dd>
                </div>
              )}
            </dl>

            {savedReloadIds.has(selectedTransaction.id) && (
              <div className="mt-4 flex flex-wrap gap-2">
                <Link
                  to={routes.reloadSuccess.replace(':transactionId', selectedTransaction.id)}
                  className={buttonStyles({ size: 'sm' })}
                >
                  <Receipt className="size-3.5" aria-hidden="true" />
                  View receipt
                </Link>
                <Button
                  type="button"
                  size="sm"
                  variant="soft"
                  onClick={() => handleReloadAgain(selectedTransaction)}
                >
                  <RefreshCw className="size-3.5" aria-hidden="true" />
                  Reload again
                </Button>
              </div>
            )}
          </Card>
        )}

        <section className="flex flex-col gap-4">
          <SectionHeader
            title="Activity"
            subtitle="Sample activity and your simulated reloads."
          />

          <Input
            label="Search transactions"
            name="search"
            type="search"
            placeholder="Search by name, number or ID"
            leadingIcon={<Search className="size-4" />}
            value={query}
            onChange={(event) => {
              setQuery(event.target.value)
              setSelectedId(null)
            }}
            trailingSlot={
              query ? (
                <Button
                  type="button"
                  size="icon-sm"
                  variant="ghost"
                  aria-label="Clear search"
                  onClick={() => setQuery('')}
                >
                  <X className="size-4" aria-hidden="true" />
                </Button>
              ) : undefined
            }
          />

          <div className="flex flex-col gap-4">
            <div className="flex flex-col gap-2">
              <p className="text-[0.6875rem] font-semibold uppercase tracking-wide text-muted">
                Type
              </p>
              <div
                role="group"
                aria-label="Filter by type"
                className="no-scrollbar -mx-4 flex gap-2 overflow-x-auto px-4 sm:mx-0 sm:px-0"
              >
                {categories.map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    aria-pressed={category === item.id}
                    onClick={() => setCategory(item.id)}
                    className={chipClass(category === item.id)}
                  >
                    {item.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <div className="flex flex-col gap-2">
                <p className="text-[0.6875rem] font-semibold uppercase tracking-wide text-muted">
                  Status
                </p>
                <div
                  role="group"
                  aria-label="Filter by status"
                  className="flex flex-wrap gap-2"
                >
                  {statuses.map((item) => (
                    <button
                      key={item.id}
                      type="button"
                      aria-pressed={status === item.id}
                      onClick={() => setStatus(item.id)}
                      className={chipClass(status === item.id)}
                    >
                      {item.label}
                    </button>
                  ))}
                </div>
              </div>

              <div className="flex flex-col gap-2">
                <p className="inline-flex items-center gap-1.5 text-[0.6875rem] font-semibold uppercase tracking-wide text-muted">
                  <CalendarDays className="size-3.5" aria-hidden="true" />
                  Date
                </p>
                <div
                  role="group"
                  aria-label="Filter by date"
                  className="flex flex-wrap gap-2"
                >
                  {dateRanges.map((item) => (
                    <button
                      key={item.id}
                      type="button"
                      aria-pressed={dateRange === item.id}
                      onClick={() => setDateRange(item.id)}
                      className={chipClass(dateRange === item.id)}
                    >
                      {item.label}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>

          <Card className="px-5 py-1">
            {transactions.length > 0 ? (
              <ul className="divide-y divide-line/70">
                {transactions.map((transaction) => (
                  <TransactionItem
                    key={transaction.id}
                    transaction={transaction}
                    onViewDetails={() => setSelectedId(transaction.id)}
                    onReloadAgain={
                      savedReloadIds.has(transaction.id)
                        ? () => handleReloadAgain(transaction)
                        : undefined
                    }
                  />
                ))}
              </ul>
            ) : (
              <div className="flex flex-col items-center gap-2 py-12 text-center">
                <Receipt className="size-8 text-line-strong" aria-hidden="true" />
                <p className="text-sm font-semibold text-ink">No matching transactions</p>
                <p className="text-[0.75rem] text-muted">
                  Try changing the search or filters to see more activity.
                </p>
              </div>
            )}
          </Card>
        </section>
      </div>
    </PageContainer>
  )
}
