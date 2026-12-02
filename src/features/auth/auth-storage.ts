import { currentUser } from '@/data/mock-data'
import type { AuthResult, AuthUser, LoginCredentials, RegisterPayload } from './types'
import { formatPhoneNumber, normalizePhoneNumber, validatePassword } from './validation'

const SESSION_KEY = 'reloadgo.session.v1'
const ACCOUNTS_KEY = 'reloadgo.accounts.v1'
const PROFILES_KEY = 'reloadgo.profiles.v1'
const PASSWORDS_KEY = 'reloadgo.passwords.v1'

const DEMO_DISPLAY_NAME = 'Nur Aina binti Ahmad'
const DEMO_EMAIL = 'nuraina@reloadgo.app'

export const DEMO_CREDENTIALS = {
  email: DEMO_EMAIL,
  password: 'reloadgo123',
} as const

/** Keep historically saved demo profiles in sync with the current identity. */
function normalizeDemoUser(user: AuthUser): AuthUser {
  if (user.id !== 'user-demo') return user
  if (user.name === DEMO_DISPLAY_NAME && user.email === DEMO_EMAIL) return user

  return { ...user, name: DEMO_DISPLAY_NAME, email: DEMO_EMAIL }
}

interface StoredAccount {
  user: AuthUser
  password: string
}

/**
 * Demo-only credential store. Passwords are kept in localStorage purely so the
 * mock login can be validated after a refresh. A real backend must replace
 * this module; never store raw credentials in a production client.
 */
const demoAccount: StoredAccount = {
  password: DEMO_CREDENTIALS.password,
  user: {
    ...currentUser,
    id: 'user-demo',
    email: DEMO_CREDENTIALS.email,
  },
}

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
    // Storage can be disabled or full; the in-memory session still works.
  }
}

function removeKey(key: string) {
  const storage = getStorage()
  if (!storage) return

  try {
    storage.removeItem(key)
  } catch {
    // Ignore unavailable storage.
  }
}

function isAuthUser(value: unknown): value is AuthUser {
  if (typeof value !== 'object' || value === null) return false
  const user = value as Record<string, unknown>

  return (
    typeof user.id === 'string' &&
    typeof user.email === 'string' &&
    typeof user.name === 'string' &&
    typeof user.phoneNumber === 'string' &&
    typeof user.operator === 'string' &&
    typeof user.balance === 'number' &&
    Number.isFinite(user.balance) &&
    typeof user.points === 'number' &&
    Number.isFinite(user.points) &&
    typeof user.tier === 'string'
  )
}

function isStoredAccount(value: unknown): value is StoredAccount {
  if (typeof value !== 'object' || value === null) return false
  const account = value as Record<string, unknown>
  return typeof account.password === 'string' && isAuthUser(account.user)
}

function getStoredAccounts(): StoredAccount[] {
  const value = readJson(ACCOUNTS_KEY)
  return Array.isArray(value) ? value.filter(isStoredAccount) : []
}

function getPasswordOverrides(): Record<string, string> {
  const value = readJson(PASSWORDS_KEY)
  if (typeof value !== 'object' || value === null || Array.isArray(value)) return {}

  return Object.fromEntries(
    Object.entries(value as Record<string, unknown>).filter(
      (entry): entry is [string, string] => typeof entry[1] === 'string',
    ),
  )
}

/** Demo credentials with any locally saved password change applied. */
export function getDemoCredentials() {
  const [demo] = getAllAccounts()
  return { email: DEMO_CREDENTIALS.email, password: demo?.password ?? DEMO_CREDENTIALS.password }
}

export type ChangePasswordResult = { ok: true } | { ok: false; message: string }

/** Simulate a password change using the existing local credential store. */
export function changePassword(
  userId: string,
  currentPassword: string,
  newPassword: string,
): ChangePasswordResult {
  const account = getAllAccounts().find((candidate) => candidate.user.id === userId)

  if (!account) return { ok: false, message: 'Account not found.' }
  if (account.password !== currentPassword) {
    return { ok: false, message: 'Current password is incorrect.' }
  }

  const validationError = validatePassword(newPassword)
  if (validationError) return { ok: false, message: validationError }

  const overrides = getPasswordOverrides()
  overrides[userId] = newPassword
  writeJson(PASSWORDS_KEY, overrides)
  return { ok: true }
}

function getStoredProfiles(): Record<string, AuthUser> {
  const value = readJson(PROFILES_KEY)
  if (typeof value !== 'object' || value === null || Array.isArray(value)) return {}

  return Object.fromEntries(
    Object.entries(value as Record<string, unknown>).filter(
      (entry): entry is [string, AuthUser] => isAuthUser(entry[1]),
    ),
  )
}

function getAllAccounts(): StoredAccount[] {
  const profiles = getStoredProfiles()
  const passwords = getPasswordOverrides()

  const applyLocalData = (account: StoredAccount): StoredAccount => {
    const profile = profiles[account.user.id]
    const password = passwords[account.user.id]
    return {
      password: password ?? account.password,
      user: normalizeDemoUser(profile ?? account.user),
    }
  }

  return [applyLocalData(demoAccount), ...getStoredAccounts().map(applyLocalData)]
}

/** Persist profile changes (such as a simulated reload balance update). */
export function saveUserProfile(user: AuthUser) {
  const profiles = getStoredProfiles()
  profiles[user.id] = user
  writeJson(PROFILES_KEY, profiles)
}

export function loadSession(): AuthUser | null {
  const value = readJson(SESSION_KEY)

  if (isAuthUser(value)) {
    const normalized = normalizeDemoUser(value)
    if (normalized !== value) {
      saveSession(normalized)
      saveUserProfile(normalized)
    }
    return normalized
  }

  if (value !== null) removeKey(SESSION_KEY)
  return null
}

export function saveSession(user: AuthUser) {
  writeJson(SESSION_KEY, user)
}

export function clearSession() {
  removeKey(SESSION_KEY)
}

export function authenticate({ email, password }: LoginCredentials): AuthResult {
  const normalizedEmail = email.trim().toLowerCase()
  const account = getAllAccounts().find(
    (candidate) => candidate.user.email.toLowerCase() === normalizedEmail,
  )

  if (!account || account.password !== password) {
    return {
      ok: false,
      message: 'Email or password is incorrect. Try the demo account details below.',
    }
  }

  return { ok: true, user: account.user }
}

export function createAccount({ name, email, phoneNumber, password }: RegisterPayload): AuthResult {
  const normalizedEmail = email.trim().toLowerCase()
  const normalizedPhone = normalizePhoneNumber(phoneNumber)
  const accounts = getAllAccounts()

  if (accounts.some((account) => account.user.email.toLowerCase() === normalizedEmail)) {
    return {
      ok: false,
      field: 'email',
      message: 'An account with this email already exists. Try signing in instead.',
    }
  }

  if (accounts.some((account) => normalizePhoneNumber(account.user.phoneNumber) === normalizedPhone)) {
    return {
      ok: false,
      field: 'phoneNumber',
      message: 'This mobile number is already linked to an account.',
    }
  }

  const user: AuthUser = {
    id: createUserId(),
    name: name.trim(),
    email: normalizedEmail,
    phoneNumber: formatPhoneNumber(normalizedPhone),
    operator: 'CelcomDigi',
    balance: 0,
    points: 0,
    tier: 'Starter',
  }

  writeJson(ACCOUNTS_KEY, [...getStoredAccounts(), { user, password }])

  return { ok: true, user }
}

function createUserId() {
  if (typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function') {
    return `user_${crypto.randomUUID()}`
  }

  return `user_${Date.now().toString(36)}`
}
