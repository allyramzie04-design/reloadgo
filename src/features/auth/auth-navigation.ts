import { routes } from '@/lib/routes'

/**
 * Return the in-app path to resume after login/registration, falling back to
 * the dashboard. Only same-app absolute paths are accepted.
 */
export function getPostAuthPath(state: unknown) {
  const from = (state as { from?: unknown } | null)?.from

  if (
    typeof from === 'string' &&
    from.startsWith('/') &&
    !from.startsWith('//') &&
    from !== routes.login &&
    from !== routes.register
  ) {
    return from
  }

  return routes.home
}
