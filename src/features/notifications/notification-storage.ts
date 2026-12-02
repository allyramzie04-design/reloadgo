import type { AppNotification } from './types'

const NOTIFICATIONS_KEY = 'reloadgo.notifications.v1'

const listeners = new Set<() => void>()

export function subscribeToNotifications(listener: () => void) {
  listeners.add(listener)
  return () => {
    listeners.delete(listener)
  }
}

function notify() {
  listeners.forEach((listener) => listener())
}

function getStorage(): Storage | null {
  if (typeof window === 'undefined') return null

  try {
    return window.localStorage
  } catch {
    return null
  }
}

function isNotification(value: unknown): value is AppNotification {
  if (typeof value !== 'object' || value === null) return false
  const item = value as Record<string, unknown>

  return (
    typeof item.id === 'string' &&
    typeof item.userId === 'string' &&
    typeof item.title === 'string' &&
    typeof item.description === 'string' &&
    typeof item.createdAt === 'string' &&
    typeof item.read === 'boolean' &&
    typeof item.type === 'string'
  )
}

function getMap(): Record<string, AppNotification[]> {
  const storage = getStorage()
  if (!storage) return {}

  try {
    const raw = storage.getItem(NOTIFICATIONS_KEY)
    if (!raw) return {}
    const value = JSON.parse(raw) as unknown
    if (typeof value !== 'object' || value === null || Array.isArray(value)) return {}

    return Object.fromEntries(
      Object.entries(value as Record<string, unknown>).filter(
        (entry): entry is [string, AppNotification[]] =>
          Array.isArray(entry[1]) && entry[1].every(isNotification),
      ),
    )
  } catch {
    return {}
  }
}

function writeMap(map: Record<string, AppNotification[]>) {
  const storage = getStorage()
  if (!storage) return

  try {
    storage.setItem(NOTIFICATIONS_KEY, JSON.stringify(map))
  } catch {
    // Notifications are demo-only; continue in memory if storage is unavailable.
  }
}

export function getNotifications(userId: string): AppNotification[] {
  return [...(getMap()[userId] ?? [])].sort(
    (a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime(),
  )
}

export function getUnreadCount(userId: string) {
  return getNotifications(userId).filter((item) => !item.read).length
}

/** Ignore repeat IDs so refreshes never duplicate a notification. */
export function addNotification(userId: string, notification: AppNotification) {
  const map = getMap()
  const existing = map[userId] ?? []

  if (existing.some((item) => item.id === notification.id)) return

  map[userId] = [notification, ...existing]
  writeMap(map)
  notify()
}

export function markNotificationRead(userId: string, notificationId: string) {
  const map = getMap()
  const existing = map[userId] ?? []

  if (!existing.some((item) => item.id === notificationId && !item.read)) return

  map[userId] = existing.map((item) =>
    item.id === notificationId ? { ...item, read: true } : item,
  )
  writeMap(map)
  notify()
}

export function markAllNotificationsRead(userId: string) {
  const map = getMap()
  const existing = map[userId] ?? []

  if (!existing.some((item) => !item.read)) return

  map[userId] = existing.map((item) => ({ ...item, read: true }))
  writeMap(map)
  notify()
}
