import type { Plan, Transaction, UserProfile } from '@/types'

/**
 * Placeholder data for the foundation build. Replace with API calls in the
 * data layer (src/services) once the backend is introduced.
 */
export const currentUser: UserProfile = {
  name: 'Nur Aina binti Ahmad',
  phoneNumber: '012 345 6789',
  operator: 'CelcomDigi',
  balance: 24.5,
  points: 1280,
  tier: 'Gold',
}

export const featuredPlans: Plan[] = [
  {
    id: 'plan-starter',
    name: 'Starter Data',
    operator: 'CelcomDigi',
    price: 10,
    dataGb: 5,
    voiceMinutes: 30,
    smsCount: 30,
    validityDays: 7,
    category: 'data',
    highlight: 'Great for a week',
  },
  {
    id: 'plan-campus',
    name: 'Campus Combo',
    operator: 'CelcomDigi',
    price: 25,
    dataGb: 25,
    voiceMinutes: 100,
    smsCount: 100,
    validityDays: 30,
    category: 'combo',
    highlight: 'Best seller',
    popular: true,
  },
  {
    id: 'plan-unlimited',
    name: 'Unlimited Max',
    operator: 'CelcomDigi',
    price: 45,
    dataGb: 0,
    unlimitedData: true,
    voiceMinutes: 'unlimited',
    smsCount: 'unlimited',
    validityDays: 30,
    category: 'combo',
    highlight: 'No daily cap',
  },
  {
    id: 'plan-voice',
    name: 'Talk More',
    operator: 'CelcomDigi',
    price: 15,
    dataGb: 3,
    voiceMinutes: 'unlimited',
    smsCount: 50,
    validityDays: 30,
    category: 'voice',
    highlight: 'For callers',
  },
]

const extraPlans: Plan[] = [
  {
    id: 'plan-social',
    name: 'Social Saver',
    operator: 'CelcomDigi',
    price: 18,
    dataGb: 12,
    voiceMinutes: 60,
    smsCount: 60,
    validityDays: 30,
    category: 'data',
    highlight: 'For social apps',
  },
  {
    id: 'plan-weekend',
    name: 'Weekend Boost',
    operator: 'CelcomDigi',
    price: 8,
    dataGb: 8,
    voiceMinutes: 20,
    smsCount: 20,
    validityDays: 3,
    category: 'data',
    highlight: 'Fri – Sun',
  },
]

export const allPlans: Plan[] = [...featuredPlans, ...extraPlans]

export const recentTransactions: Transaction[] = [
  {
    id: 'txn-001',
    title: 'Campus Combo',
    subtitle: 'Prepaid plan · 012 345 6789',
    amount: -25,
    date: '2026-11-27T10:24:00+08:00',
    status: 'success',
    type: 'reload',
  },
  {
    id: 'txn-002',
    title: 'Reload cashback',
    subtitle: 'Weekly streak reward',
    amount: 2.5,
    date: '2026-11-27T10:24:00+08:00',
    status: 'success',
    type: 'cashback',
  },
  {
    id: 'txn-003',
    title: 'Starter Data',
    subtitle: 'Prepaid plan · 012 345 6789',
    amount: -10,
    date: '2026-11-20T18:02:00+08:00',
    status: 'success',
    type: 'reload',
  },
  {
    id: 'txn-004',
    title: 'Top-up via FPX',
    subtitle: 'Maybank2u · Wallet',
    amount: 30,
    date: '2026-11-18T09:15:00+08:00',
    status: 'success',
    type: 'reload',
  },
  {
    id: 'txn-005',
    title: 'Weekend Boost',
    subtitle: 'Prepaid plan · 012 345 6789',
    amount: -8,
    date: '2026-11-14T20:40:00+08:00',
    status: 'pending',
    type: 'reload',
  },
]
