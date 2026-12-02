import type { UserProfile } from '@/types'

/**
 * Authenticated user shape. It reuses the existing profile model so the
 * dashboard and account screens can render it without redesign.
 */
export interface AuthUser extends UserProfile {
  id: string
  email: string
}

export interface LoginCredentials {
  email: string
  password: string
}

export interface RegisterPayload {
  name: string
  email: string
  phoneNumber: string
  password: string
}

export type AuthErrorField = 'email' | 'phoneNumber' | 'password'

export type AuthResult =
  | { ok: true; user: AuthUser }
  | { ok: false; message: string; field?: AuthErrorField }
