import { MAX_RELOAD_AMOUNT, MIN_RELOAD_AMOUNT } from './constants'

/**
 * Validate a custom reload amount. Preset values are always valid; this is
 * used only for user-entered amounts.
 */
export function validateReloadAmount(value: string) {
  const trimmed = value.trim()

  if (!trimmed) return 'Enter a custom amount or choose a preset.'
  if (!/^\d+(\.\d{1,2})?$/.test(trimmed)) return 'Use numbers only, up to 2 decimal places.'

  const amount = Number(trimmed)
  if (!Number.isFinite(amount)) return 'Enter a valid amount.'
  if (amount < MIN_RELOAD_AMOUNT) return `Minimum reload is RM${MIN_RELOAD_AMOUNT}.`
  if (amount > MAX_RELOAD_AMOUNT) return `Maximum reload is RM${MAX_RELOAD_AMOUNT}.`

  return undefined
}
