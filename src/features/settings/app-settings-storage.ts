export type ThemeMode = 'light' | 'dark'

export interface AppSettings {
  theme: ThemeMode
  reloadNotifications: boolean
  lowBalanceNotifications: boolean
}

const SETTINGS_KEY = 'reloadgo.app.settings.v1'

const DEFAULT_SETTINGS: AppSettings = {
  theme: 'light',
  reloadNotifications: true,
  lowBalanceNotifications: true,
}

function getStorage(): Storage | null {
  if (typeof window === 'undefined') return null

  try {
    return window.localStorage
  } catch {
    return null
  }
}

function getMap(): Record<string, AppSettings> {
  const storage = getStorage()
  if (!storage) return {}

  try {
    const raw = storage.getItem(SETTINGS_KEY)
    if (!raw) return {}
    const value = JSON.parse(raw) as unknown
    if (typeof value !== 'object' || value === null || Array.isArray(value)) return {}

    return Object.fromEntries(
      Object.entries(value as Record<string, unknown>).filter(
        (entry): entry is [string, AppSettings] => {
          const settings = entry[1]
          return (
            typeof settings === 'object' &&
            settings !== null &&
            (settings as AppSettings).theme !== undefined &&
            typeof (settings as AppSettings).reloadNotifications === 'boolean' &&
            typeof (settings as AppSettings).lowBalanceNotifications === 'boolean'
          )
        },
      ),
    )
  } catch {
    return {}
  }
}

export function getAppSettings(userId: string): AppSettings {
  return getMap()[userId] ?? DEFAULT_SETTINGS
}

export function saveAppSettings(userId: string, settings: AppSettings) {
  const storage = getStorage()
  if (!storage) return

  try {
    const map = getMap()
    map[userId] = settings
    storage.setItem(SETTINGS_KEY, JSON.stringify(map))
  } catch {
    // Settings are demo-only; continue in memory if storage is unavailable.
  }
}
