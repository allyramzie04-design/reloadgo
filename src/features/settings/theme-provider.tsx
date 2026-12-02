import { useCallback, useEffect, useMemo, useState, type ReactNode } from 'react'
import { useAuth } from '@/features/auth/auth-context'
import { getAppSettings, saveAppSettings, type ThemeMode } from './app-settings-storage'
import { ThemeContext, type ThemeContextValue } from './theme-context'

interface ThemeState {
  userId: string | null
  theme: ThemeMode
}

export function ThemeProvider({ children }: { children: ReactNode }) {
  const { user } = useAuth()
  const userId = user?.id ?? null

  const [state, setState] = useState<ThemeState>(() => ({
    userId,
    theme: user ? getAppSettings(user.id).theme : 'light',
  }))

  // Reset the theme when the signed-in account changes.
  if (state.userId !== userId) {
    setState({
      userId,
      theme: userId ? getAppSettings(userId).theme : 'light',
    })
  }

  const theme = state.theme

  useEffect(() => {
    document.documentElement.dataset.theme = theme
  }, [theme])

  const setTheme = useCallback(
    (next: ThemeMode) => {
      setState((current) => ({ ...current, theme: next }))
      if (user) {
        saveAppSettings(user.id, { ...getAppSettings(user.id), theme: next })
      }
    },
    [user],
  )

  const value = useMemo<ThemeContextValue>(() => ({ theme, setTheme }), [theme, setTheme])

  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>
}
