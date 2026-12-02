export type PlanCategory = 'data' | 'voice' | 'sms' | 'combo'

export interface Plan {
  id: string
  name: string
  operator: string
  price: number
  dataGb: number
  unlimitedData?: boolean
  voiceMinutes: number | 'unlimited'
  smsCount: number | 'unlimited'
  validityDays: number
  category: PlanCategory
  highlight?: string
  popular?: boolean
}

export type TransactionStatus = 'success' | 'pending' | 'failed'

export interface Transaction {
  id: string
  title: string
  subtitle: string
  amount: number
  date: string
  status: TransactionStatus
  type: 'reload' | 'cashback' | 'refund'
}

export interface UserProfile {
  name: string
  phoneNumber: string
  operator: string
  balance: number
  points: number
  tier: string
}

export interface QuickAction {
  id: string
  label: string
  icon: 'reload' | 'plans' | 'history' | 'support'
  to: string
}
