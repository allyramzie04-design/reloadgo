export const CASHBACK_AMOUNT = 5
export const CASHBACK_MIN_AMOUNT = 20
export const POINTS_PER_RINGGIT = 1

export interface RewardOption {
  id: string
  name: string
  description: string
  points: number
}

export const REWARD_OPTIONS: RewardOption[] = [
  {
    id: 'sticker',
    name: 'ReloadGo Sticker',
    description: 'A demo yellow-brand sticker for your laptop.',
    points: 300,
  },
  {
    id: 'credit-5',
    name: 'RM5 Reload Credit',
    description: 'Demo credit voucher recorded in your reward history.',
    points: 500,
  },
  {
    id: 'data-1gb',
    name: '1GB Data Boost',
    description: 'Demo data add-on voucher for a weekend of browsing.',
    points: 750,
  },
  {
    id: 'credit-10',
    name: 'RM10 Reload Credit',
    description: 'Demo credit voucher for a bigger top-up.',
    points: 1000,
  },
]

/** Established demo rule: 1 point per ringgit spent on a successful reload. */
export function pointsForReload(amount: number) {
  return Math.max(0, Math.floor(amount * POINTS_PER_RINGGIT))
}

export function qualifiesForCashback(amount: number, date: Date | string) {
  const parsed = typeof date === 'string' ? new Date(date) : date
  return parsed.getDay() === 5 && amount > CASHBACK_MIN_AMOUNT
}

export function getCashbackStatus() {
  const isFriday = new Date().getDay() === 5
  return {
    isFriday,
    label: isFriday ? 'Available today' : 'Fridays only',
    detail: isFriday
      ? 'Reload above RM20 now to receive RM5 cashback automatically.'
      : 'Cashback Fridays return this Friday. Reload above RM20 to qualify.',
  }
}
