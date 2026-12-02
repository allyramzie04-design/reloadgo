import { Badge } from '@/components/ui'

export interface ReloadStepHeaderProps {
  step: 1 | 2 | 3 | 4
  total?: number
  title: string
  description: string
}

export function ReloadStepHeader({ step, total = 3, title, description }: ReloadStepHeaderProps) {
  return (
    <header>
      <div className="flex flex-wrap items-center gap-2">
        <Badge variant="accent" dot>
          Step {step} of {total}
        </Badge>
        <Badge variant="neutral">Prepaid reload</Badge>
      </div>
      <h1 className="mt-3 text-title text-ink">{title}</h1>
      <p className="mt-1 text-body text-muted">{description}</p>
    </header>
  )
}
