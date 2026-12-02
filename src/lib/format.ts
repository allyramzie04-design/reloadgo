const currencyFormatter = new Intl.NumberFormat('en-MY', {
  style: 'currency',
  currency: 'MYR',
  minimumFractionDigits: 2,
})

const compactCurrencyFormatter = new Intl.NumberFormat('en-MY', {
  style: 'currency',
  currency: 'MYR',
  minimumFractionDigits: 0,
  maximumFractionDigits: 2,
})

/**
 * Format an amount in Malaysian Ringgit, e.g. 24.5 -> "RM 24.50".
 */
export function formatCurrency(amount: number, compact = false) {
  return (compact ? compactCurrencyFormatter : currencyFormatter)
    .format(amount)
    .replace('MYR', 'RM')
}

/**
 * Format an ISO date as a short, human-friendly label.
 */
export function formatDate(isoDate: string) {
  return new Intl.DateTimeFormat('en-MY', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  }).format(new Date(isoDate))
}

/**
 * Return the initials for a display name, max two characters.
 */
export function getInitials(name: string) {
  return name
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((part) => part.charAt(0).toUpperCase())
    .join('')
}
