export interface ReminderSettings {
  enabled: boolean
  threshold: number
}

const SETTINGS_KEY = 'reloadgo.reminder.settings.v1'
const ALERTS_KEY = 'reloadgo.reminder.alerts.v1'

const DEFAULT_SETTINGS: ReminderSettings = { enabled: false, threshold: 10 }

const listeners = new Set<() => void>()

export function subscribeToReminderSettings(listener: () => void) {
  listeners.add(listener)
  return () => {
    listeners.delete(listener)
  }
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
    // Settings are demo-only; continue in memory if storage is unavailable.
  }
}

function getSettingsMap(): Record<string, ReminderSettings> {
  const value = readJson(SETTINGS_KEY)
  if (typeof value !== 'object' || value === null || Array.isArray(value)) return {}

  return Object.fromEntries(
    Object.entries(value as Record<string, unknown>).filter(
      (entry): entry is [string, ReminderSettings] => {
        const settings = entry[1]
        return (
          typeof settings === 'object' &&
          settings !== null &&
          typeof (settings as ReminderSettings).enabled === 'boolean' &&
          typeof (settings as ReminderSettings).threshold === 'number' &&
          Number.isFinite((settings as ReminderSettings).threshold)
        )
      },
    ),
  )
}

export function getReminderSettings(userId: string): ReminderSettings {
  return getSettingsMap()[userId] ?? DEFAULT_SETTINGS
}

export function saveReminderSettings(userId: string, settings: ReminderSettings) {
  const map = getSettingsMap()
  map[userId] = settings
  writeJson(SETTINGS_KEY, map)
  listeners.forEach((listener) => listener())
}

function alertKey(userId: string, threshold: number, balance: number) {
  return `${userId}|${threshold}|${balance}`
}

function getDismissedAlerts(): string[] {
  const value = readJson(ALERTS_KEY)
  return Array.isArray(value) ? value.filter((item): item is string => typeof item === 'string') : []
}

export function isReminderAlertDismissed(userId: string, threshold: number, balance: number) {
  return getDismissedAlerts().includes(alertKey(userId, threshold, balance))
}

export function dismissReminderAlert(userId: string, threshold: number, balance: number) {
  const key = alertKey(userId, threshold, balance)
  const alerts = getDismissedAlerts()

  if (!alerts.includes(key)) {
    writeJson(ALERTS_KEY, [...alerts, key])
  }
}
