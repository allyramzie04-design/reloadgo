import type { ReactNode } from 'react'
import { CircleAlert } from 'lucide-react'

export function AuthAlert({ children }: { children: ReactNode }) {
  return (
    <div
      role="alert"
      className="flex items-start gap-2 rounded-control border border-danger/20 bg-danger-soft px-3.5 py-3 text-[0.8125rem] font-medium text-danger"
    >
      <CircleAlert className="mt-0.5 size-4 shrink-0" aria-hidden="true" />
      <p>{children}</p>
    </div>
  )
}
