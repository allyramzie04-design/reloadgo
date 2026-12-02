const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/
const MALAYSIAN_MOBILE_PATTERN = /^01\d{8,9}$/

/**
 * Convert a Malaysian mobile number to local digit form (e.g. +60123 -> 0123).
 */
export function normalizePhoneNumber(value: string) {
  return value.replace(/[\s()-]/g, '').replace(/^\+?60/, '0')
}

/**
 * Display a validated mobile number in a readable local format.
 */
export function formatPhoneNumber(value: string) {
  const digits = normalizePhoneNumber(value)

  if (digits.length === 10) {
    return `${digits.slice(0, 3)} ${digits.slice(3, 6)} ${digits.slice(6)}`
  }

  if (digits.length === 11) {
    return `${digits.slice(0, 3)} ${digits.slice(3, 7)} ${digits.slice(7)}`
  }

  return digits
}

export function validateName(value: string) {
  if (!value.trim()) return 'Enter your full name.'
  if (value.trim().length < 2) return 'Name must be at least 2 characters.'
  return undefined
}

export function validateEmail(value: string) {
  if (!value.trim()) return 'Enter your email address.'
  if (!EMAIL_PATTERN.test(value.trim())) return 'Enter a valid email address.'
  return undefined
}

export function validatePhoneNumber(value: string) {
  if (!value.trim()) return 'Enter your mobile number.'
  if (!MALAYSIAN_MOBILE_PATTERN.test(normalizePhoneNumber(value))) {
    return 'Enter a valid Malaysian mobile number, e.g. 012 345 6789.'
  }
  return undefined
}

export function validatePassword(value: string) {
  if (!value) return 'Create a password.'
  if (value.length < 8) return 'Use at least 8 characters.'
  if (!/[A-Za-z]/.test(value) || !/\d/.test(value)) {
    return 'Include at least one letter and one number.'
  }
  return undefined
}

export function validateLoginPassword(value: string) {
  if (!value) return 'Enter your password.'
  return undefined
}

export function validatePasswordConfirmation(password: string, confirmation: string) {
  if (!confirmation) return 'Confirm your password.'
  if (password !== confirmation) return 'Passwords do not match.'
  return undefined
}
