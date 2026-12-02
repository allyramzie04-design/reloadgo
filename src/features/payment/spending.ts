import { getSavedTransactions } from './payment-storage'
import type { Transaction } from '@/types'

export interface SpendingBucket {
  label: string
  total: number
}

export interface SpendingSummary {
  weekTotal: number
  monthTotal: number
  count: number
  weekly: SpendingBucket[]
  monthly: SpendingBucket[]
}

const WEEKDAYS = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun']

function isSuccessfulReload(transaction: Transaction) {
  return transaction.status === 'success' && transaction.type === 'reload' && transaction.amount < 0
}

function sumRange(reloads: Transaction[], start: Date, end: Date) {
  return reloads
    .filter((transaction) => {
      const date = new Date(transaction.date)
      return date >= start && date < end
    })
    .reduce((sum, transaction) => sum + Math.abs(transaction.amount), 0)
}

/**
 * Spending figures come only from stored successful simulated reloads.
 * Failure records and the static sample transactions are intentionally ignored.
 */
export function getSpendingSummary(userId: string): SpendingSummary {
  const reloads = getSavedTransactions(userId).filter(isSuccessfulReload)
  const now = new Date()

  const startOfWeek = new Date(now)
  startOfWeek.setHours(0, 0, 0, 0)
  startOfWeek.setDate(now.getDate() - ((now.getDay() + 6) % 7))

  const weekly = WEEKDAYS.map((label, index) => {
    const start = new Date(startOfWeek)
    start.setDate(startOfWeek.getDate() + index)
    const end = new Date(start)
    end.setDate(start.getDate() + 1)
    return { label, total: sumRange(reloads, start, end) }
  })

  const startOfMonth = new Date(now.getFullYear(), now.getMonth(), 1)
  const monthly = Array.from({ length: 5 }, (_, index) => {
    const start = new Date(startOfMonth)
    start.setDate(1 + index * 7)
    const end = new Date(start)
    end.setDate(start.getDate() + 7)
    return { label: `W${index + 1}`, total: sumRange(reloads, start, end) }
  })

  return {
    weekTotal: weekly.reduce((sum, bucket) => sum + bucket.total, 0),
    monthTotal: monthly.reduce((sum, bucket) => sum + bucket.total, 0),
    count: reloads.length,
    weekly,
    monthly,
  }
}
