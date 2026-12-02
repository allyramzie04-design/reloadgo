import { createContext, useContext } from 'react'

export interface ReloadContextValue {
  amount: number | null
  phoneNumber: string
  setAmount: (amount: number | null) => void
  setPhoneNumber: (phoneNumber: string) => void
  reset: () => void
}

export interface ReloadPrefill {
  amount: number
  phoneNumber: string
}

export interface ReloadLocationState {
  prefill?: ReloadPrefill
}

export const ReloadContext = createContext<ReloadContextValue | null>(null)

export function useReload() {
  const context = useContext(ReloadContext)

  if (!context) {
    throw new Error('useReload must be used within a ReloadProvider.')
  }

  return context
}
