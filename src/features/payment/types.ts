import { Landmark, QrCode, Wallet, type LucideIcon } from 'lucide-react'

export type PaymentMethodId = 'fpx' | 'duitnow' | 'ewallet'

export interface PaymentMethodOption {
  id: PaymentMethodId
  label: string
  description: string
  icon: LucideIcon
}

export const PAYMENT_METHOD_OPTIONS: PaymentMethodOption[] = [
  {
    id: 'fpx',
    label: 'FPX Online Banking',
    description: 'Simulated bank transfer',
    icon: Landmark,
  },
  {
    id: 'duitnow',
    label: 'DuitNow QR',
    description: 'Simulated QR payment',
    icon: QrCode,
  },
  {
    id: 'ewallet',
    label: 'E-Wallet',
    description: 'Simulated wallet balance',
    icon: Wallet,
  },
]

export interface PaymentReceipt {
  transactionId: string
  userId: string
  date: string
  phoneNumber: string
  amount: number
  methodId: PaymentMethodId
  methodLabel: string
}
