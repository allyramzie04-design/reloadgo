export type NotificationType = 'reload_success' | 'reload_failed' | 'low_balance' | 'reward'

export interface AppNotification {
  id: string
  userId: string
  type: NotificationType
  title: string
  description: string
  createdAt: string
  read: boolean
}
