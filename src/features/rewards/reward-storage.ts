export type RewardActivityType = 'cashback' | 'redemption' | 'points'

export interface RewardActivity {
  id: string
  userId: string
  type: RewardActivityType
  title: string
  description: string
  pointsDelta: number
  amount?: number
  createdAt: string
}

const REWARDS_KEY = 'reloadgo.rewards.v1'

function getStorage(): Storage | null {
  if (typeof window === 'undefined') return null

  try {
    return window.localStorage
  } catch {
    return null
  }
}

function isActivity(value: unknown): value is RewardActivity {
  if (typeof value !== 'object' || value === null) return false
  const item = value as Record<string, unknown>

  return (
    typeof item.id === 'string' &&
    typeof item.userId === 'string' &&
    typeof item.title === 'string' &&
    typeof item.description === 'string' &&
    typeof item.pointsDelta === 'number' &&
    typeof item.createdAt === 'string' &&
    typeof item.type === 'string'
  )
}

function getMap(): Record<string, RewardActivity[]> {
  const storage = getStorage()
  if (!storage) return {}

  try {
    const raw = storage.getItem(REWARDS_KEY)
    if (!raw) return {}
    const value = JSON.parse(raw) as unknown
    if (typeof value !== 'object' || value === null || Array.isArray(value)) return {}

    return Object.fromEntries(
      Object.entries(value as Record<string, unknown>).filter(
        (entry): entry is [string, RewardActivity[]] =>
          Array.isArray(entry[1]) && entry[1].every(isActivity),
      ),
    )
  } catch {
    return {}
  }
}

export function getRewardActivity(userId: string): RewardActivity[] {
  return [...(getMap()[userId] ?? [])].sort(
    (a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime(),
  )
}

/** Ignore repeat IDs so refresh or revisiting never records a reward twice. */
export function addRewardActivity(userId: string, activity: RewardActivity) {
  const storage = getStorage()
  if (!storage) return

  const map = getMap()
  const existing = map[userId] ?? []

  if (existing.some((item) => item.id === activity.id)) return

  map[userId] = [activity, ...existing]

  try {
    storage.setItem(REWARDS_KEY, JSON.stringify(map))
  } catch {
    // Rewards are demo-only; continue in memory if storage is unavailable.
  }
}
