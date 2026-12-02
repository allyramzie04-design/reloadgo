/**
 * Central route registry. Import these instead of hard-coding paths so that
 * navigation stays in sync when the structure evolves.
 */
export const routes = {
  login: '/login',
  register: '/register',
  home: '/',
  plans: '/plans',
  history: '/history',
  reload: '/reload',
  reloadNumber: '/reload/number',
  reloadReview: '/reload/review',
  reloadPayment: '/reload/payment',
  reloadSuccess: '/reload/success/:transactionId',
  account: '/account',
  personalDetails: '/account/personal-details',
  paymentMethods: '/account/payment-methods',
  security: '/account/security',
  help: '/account/help',
  notifications: '/notifications',
  settings: '/settings',
  designSystem: '/design-system',
  rewards: '/rewards',
} as const

export type AppRoute = (typeof routes)[keyof typeof routes]
