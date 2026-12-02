import { createContext, useContext } from 'react'
import type { AuthResult, AuthUser, LoginCredentials, RegisterPayload } from './types'

export interface AuthContextValue {
  user: AuthUser | null
  login: (credentials: LoginCredentials) => Promise<AuthResult>
  register: (payload: RegisterPayload) => Promise<AuthResult>
  logout: () => void
  updateUser: (patch: Partial<AuthUser>) => void
}

export const AuthContext = createContext<AuthContextValue | null>(null)

export function useAuth() {
  const context = useContext(AuthContext)

  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider.')
  }

  return context
}
