import { useCallback, useMemo, useState, type ReactNode } from 'react'
import { AuthContext, type AuthContextValue } from './auth-context'
import {
  authenticate,
  clearSession,
  createAccount,
  loadSession,
  saveSession,
  saveUserProfile,
} from './auth-storage'
import type { AuthResult, AuthUser, LoginCredentials, RegisterPayload } from './types'

const DEMO_DELAY_MS = 450

function waitForDemoAuth() {
  return new Promise((resolve) => setTimeout(resolve, DEMO_DELAY_MS))
}

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<AuthUser | null>(() => loadSession())

  const login = useCallback(async (credentials: LoginCredentials): Promise<AuthResult> => {
    await waitForDemoAuth()
    const result = authenticate(credentials)

    if (result.ok) {
      saveSession(result.user)
      setUser(result.user)
    }

    return result
  }, [])

  const register = useCallback(async (payload: RegisterPayload): Promise<AuthResult> => {
    await waitForDemoAuth()
    const result = createAccount(payload)

    if (result.ok) {
      saveSession(result.user)
      setUser(result.user)
    }

    return result
  }, [])

  const logout = useCallback(() => {
    clearSession()
    setUser(null)
  }, [])

  const updateUser = useCallback(
    (patch: Partial<AuthUser>) => {
      if (!user) return

      const updated = { ...user, ...patch }
      setUser(updated)
      saveSession(updated)
      saveUserProfile(updated)
    },
    [user],
  )

  const value = useMemo<AuthContextValue>(
    () => ({ user, login, register, logout, updateUser }),
    [user, login, register, logout, updateUser],
  )

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}
