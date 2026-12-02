import { recentTransactions } from '@/data/mock-data'
import type { Transaction } from '@/types'
import type { PaymentReceipt } from './types'

const TRANSACTIONS_KEY = 'reloadgo.transactions.v1'
const RECEIPTS_KEY = 'reloadgo.receipts.v1'

function getStorage(): Storage | null {
  if (typeof window === 'undefined') return null

  try {
    return window.localStorage
  } catch {
    return null
  }
}

function readJson(key: string): unknown {
  const storage = getStorage()
  if (!storage) return null

  try {
    const raw = storage.getItem(key)
    return raw ? (JSON.parse(raw) as unknown) : null
  } catch {
    return null
  }
}

function writeJson(key: string, value: unknown) {
  const storage = getStorage()
  if (!storage) return

  try {
    storage.setItem(key, JSON.stringify(value))
  } catch {
    // Storage may be unavailable; the in-memory flow still completes.
  }
}

function isTransaction(value: unknown): value is Transaction {
  if (typeof value !== 'object' || value === null) return false
  const txn = value as Record<string, unknown>

  return (
    typeof txn.id === 'string' &&
    typeof txn.title === 'string' &&
    typeof txn.subtitle === 'string' &&
    typeof txn.amount === 'number' &&
    Number.isFinite(txn.amount) &&
    typeof txn.date === 'string' &&
    typeof txn.status === 'string' &&
    typeof txn.type === 'string'
  )
}

function isReceipt(value: unknown): value is PaymentReceipt {
  if (typeof value !== 'object' || value === null) return false
  const receipt = value as Record<string, unknown>

  return (
    typeof receipt.transactionId === 'string' &&
    typeof receipt.userId === 'string' &&
    typeof receipt.date === 'string' &&
    typeof receipt.phoneNumber === 'string' &&
    typeof receipt.amount === 'number' &&
    typeof receipt.methodId === 'string' &&
    typeof receipt.methodLabel === 'string'
  )
}

function getTransactionMap(): Record<string, Transaction[]> {
  const value = readJson(TRANSACTIONS_KEY)
  if (typeof value !== 'object' || value === null || Array.isArray(value)) return {}

  return Object.fromEntries(
    Object.entries(value as Record<string, unknown>).filter(
      (entry): entry is [string, Transaction[]] =>
        Array.isArray(entry[1]) && entry[1].every(isTransaction),
    ),
  )
}

export function getSavedTransactions(userId: string): Transaction[] {
  return getTransactionMap()[userId] ?? []
}

/** Store a successful reload once; repeated IDs are ignored. */
export function saveTransaction(userId: string, transaction: Transaction) {
  const map = getTransactionMap()
  const existing = map[userId] ?? []

  if (existing.some((item) => item.id === transaction.id)) return

  map[userId] = [transaction, ...existing]
  writeJson(TRANSACTIONS_KEY, map)
}

export function getReceipt(transactionId: string): PaymentReceipt | null {
  const value = readJson(RECEIPTS_KEY)
  if (typeof value !== 'object' || value === null || Array.isArray(value)) return null

  const receipt = (value as Record<string, unknown>)[transactionId]
  return isReceipt(receipt) ? receipt : null
}

export function saveReceipt(receipt: PaymentReceipt) {
  const value = readJson(RECEIPTS_KEY)
  const receipts =
    typeof value === 'object' && value !== null && !Array.isArray(value)
      ? (value as Record<string, unknown>)
      : {}

  receipts[receipt.transactionId] = receipt
  writeJson(RECEIPTS_KEY, receipts)
}

/** Mock history stays visible, with successful simulated reloads added on top. */
export function getHistoryTransactions(userId: string): Transaction[] {
  const byId = new Map<string, Transaction>()

  for (const transaction of [...recentTransactions, ...getSavedTransactions(userId)]) {
    if (!byId.has(transaction.id)) byId.set(transaction.id, transaction)
  }

  return [...byId.values()].sort(
    (a, b) => new Date(b.date).getTime() - new Date(a.date).getTime(),
  )
}

export function createTransactionId() {
  const stamp = new Date().toISOString().slice(0, 10).replace(/-/g, '')
  const random =
    typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function'
      ? crypto.randomUUID().slice(0, 6).toUpperCase()
      : Math.random().toString(36).slice(2, 8).toUpperCase()

  return `RG-${stamp}-${random}`
}
