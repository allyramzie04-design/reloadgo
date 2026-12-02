import { createHashRouter } from 'react-router-dom'
import { AppLayout } from '@/components/layout/app-layout'
import { GuestOnly, RequireAuth } from '@/features/auth/components/auth-guards'
import { ReloadProvider } from '@/features/reload/reload-provider'
import { RewardsPage } from '@/pages/rewards-page'
import { AccountPage } from '@/pages/account-page'
import { DesignSystemPage } from '@/pages/design-system-page'
import { HistoryPage } from '@/pages/history-page'
import { HelpPage } from '@/pages/help-page'
import { HomePage } from '@/pages/home-page'
import { LoginPage } from '@/pages/login-page'
import { NotFoundPage } from '@/pages/not-found-page'
import { NotificationsPage } from '@/pages/notifications-page'
import { PaymentMethodsPage } from '@/pages/payment-methods-page'
import { PaymentSuccessPage } from '@/pages/payment-success-page'
import { PaymentMethodPage } from '@/pages/payment-method-page'
import { PersonalDetailsPage } from '@/pages/personal-details-page'
import { PlansPage } from '@/pages/plans-page'
import { RegisterPage } from '@/pages/register-page'
import { ReloadAmountPage } from '@/pages/reload-amount-page'
import { ReloadNumberPage } from '@/pages/reload-number-page'
import { ReloadReviewPage } from '@/pages/reload-review-page'
import { SettingsPage } from '@/pages/settings-page'
import { SecurityPage } from '@/pages/security-page'
import { routes } from '@/lib/routes'

/**
 * Hash routing is used deliberately: it keeps deep links and refreshes working
 * inside the Capacitor WebView, where the app is served from a local origin.
 *
 * Authentication is demo-only and persisted locally; the protected branch
 * redirects unauthenticated visitors to /login.
 */
export const router = createHashRouter([
  {
    element: <GuestOnly />,
    children: [
      { path: routes.login, element: <LoginPage /> },
      { path: routes.register, element: <RegisterPage /> },
    ],
  },
  {
    element: <RequireAuth />,
    children: [
      {
        path: routes.home,
        element: <AppLayout />,
        children: [
          { index: true, element: <HomePage /> },
          { path: routes.plans, element: <PlansPage /> },
          { path: routes.history, element: <HistoryPage /> },
          { path: routes.rewards, element: <RewardsPage /> },
          {
            path: routes.reload,
            element: <ReloadProvider />,
            children: [
              { index: true, element: <ReloadAmountPage /> },
              { path: routes.reloadNumber, element: <ReloadNumberPage /> },
              { path: routes.reloadReview, element: <ReloadReviewPage /> },
              { path: routes.reloadPayment, element: <PaymentMethodPage /> },
              { path: routes.reloadSuccess, element: <PaymentSuccessPage /> },
            ],
          },
          { path: routes.account, element: <AccountPage /> },
          { path: routes.personalDetails, element: <PersonalDetailsPage /> },
          { path: routes.paymentMethods, element: <PaymentMethodsPage /> },
          { path: routes.security, element: <SecurityPage /> },
          { path: routes.help, element: <HelpPage /> },
          { path: routes.notifications, element: <NotificationsPage /> },
          { path: routes.settings, element: <SettingsPage /> },
          { path: routes.designSystem, element: <DesignSystemPage /> },
          { path: '*', element: <NotFoundPage /> },
        ],
      },
    ],
  },
])
