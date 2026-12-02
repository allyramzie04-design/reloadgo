import { Navigate, Outlet, useLocation } from 'react-router-dom'
import { routes } from '@/lib/routes'
import { useAuth } from '../auth-context'
import { getPostAuthPath } from '../auth-navigation'

/**
 * Route guard for the authenticated app shell. Unauthenticated visitors are
 * sent to the login screen and returned to their intended page afterwards.
 */
export function RequireAuth() {
  const { user } = useAuth()
  const location = useLocation()

  if (!user) {
    return <Navigate to={routes.login} replace state={{ from: location.pathname }} />
  }

  return <Outlet />
}

/**
 * Keeps authenticated users out of the login/registration screens.
 */
export function GuestOnly() {
  const { user } = useAuth()
  const location = useLocation()

  if (user) {
    return <Navigate to={getPostAuthPath(location.state)} replace />
  }

  return <Outlet />
}
