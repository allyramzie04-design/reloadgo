import type { PaymentMethodId } from './types'

const PREFERRED_KEY = 'reloadgo.preferred-payment.v1'

function getStorage(): Storage | null {
  if (typeof window === 'undefined') return null

  try {
    return window.localStorage
  } catch {
    return null
  }
}

function getMap(): Record<string, PaymentMethodId> {
  const storage = getStorage()
  if (!storage) return {}

  try {
    const raw = storage.getItem(PREFERRED_KEY)
    if (!raw) return {}
    const value = JSON.parse(raw) as unknown
    if (typeof value !== 'object' || value === null || Array.isArray(value)) return {}

    return Object.fromEntries(
      Object.entries(value as Record<string, unknown>).filter(
        (entry): entry is [string, PaymentMethodId] =>
          ['fpx', 'duitnow', 'ewallet'].includes(String(entry[1])),
      ),
    )
  } catch {
    return {}
  }
}

export function getPreferredPaymentMethod(userId: string): PaymentMethodId | null {
  return getMap()[userId] ?? null
}

export function savePreferredPaymentMethod(userId: string, methodId: PaymentMethodId) {
  const storage = getStorage()
  if (!storage) return

  try {
    const map = getMap()
    map[userId] = methodId
    storage.setItem(PREFERRED_KEY, JSON.stringify(map))
  } catch {
    // Preference is demo-only; continue without persistence if storage is unavailable.
  }
}
