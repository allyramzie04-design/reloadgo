import { useCallback, useMemo, useState } from 'react'
import { Outlet, useLocation } from 'react-router-dom'
import { useAuth } from '@/features/auth/auth-context'
import { ReloadContext, type ReloadContextValue, type ReloadLocationState } from './reload-context'

/**
 * Holds the in-progress reload selection across the amount, number, review and
 * payment screens. A "Reload again" action can prefill both values.
 */
export function ReloadProvider() {
  const { user } = useAuth()
  const location = useLocation()
  const defaultPhone = user?.phoneNumber ?? ''

  const prefill = (location.state as ReloadLocationState | null)?.prefill
  const initialAmount =
    typeof prefill?.amount === 'number' && Number.isFinite(prefill.amount) ? prefill.amount : null
  const initialPhone =
    typeof prefill?.phoneNumber === 'string' && prefill.phoneNumber
      ? prefill.phoneNumber
      : defaultPhone

  const [amount, setAmount] = useState<number | null>(initialAmount)
  const [phoneNumber, setPhoneNumber] = useState(initialPhone)

  const reset = useCallback(() => {
    setAmount(null)
    setPhoneNumber(defaultPhone)
  }, [defaultPhone])

  const value = useMemo<ReloadContextValue>(
    () => ({ amount, phoneNumber, setAmount, setPhoneNumber, reset }),
    [amount, phoneNumber, reset],
  )

  if (!user) return null

  return (
    <ReloadContext.Provider value={value}>
      <Outlet />
    </ReloadContext.Provider>
  )
}
