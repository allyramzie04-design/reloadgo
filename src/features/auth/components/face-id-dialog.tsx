import { CheckCircle2, ScanFace, ShieldCheck } from 'lucide-react'
import { Badge, Button } from '@/components/ui'
import { cn } from '@/lib/cn'

export type FaceIdPhase = 'idle' | 'scanning' | 'recognized' | 'error'

export interface FaceIdDialogProps {
  phase: FaceIdPhase
  message?: string | null
  onDismiss?: () => void
}

export function FaceIdDialog({ phase, message, onDismiss }: FaceIdDialogProps) {
  if (phase === 'idle') return null

  const isRecognized = phase === 'recognized'
  const isError = phase === 'error'

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Face ID demo"
      className="fixed inset-0 z-[70] flex animate-fade-in items-center justify-center bg-brand-950/80 p-4 backdrop-blur-md"
    >
      <div className="w-full max-w-sm rounded-card-lg bg-surface p-6 text-center shadow-float sm:p-8">
        <Badge variant={isError ? 'danger' : isRecognized ? 'success' : 'accent'} dot>
          Demo only
        </Badge>

        <div className="relative mx-auto mt-6 grid size-32 place-items-center overflow-hidden rounded-[2rem] bg-gradient-to-br from-brand-800 to-brand-600 shadow-float">
          <ScanFace
            className={cn(
              'size-20 stroke-[1.4] transition-all duration-500',
              isRecognized ? 'scale-110 text-accent' : 'text-white/90',
              isError && 'text-danger-soft',
            )}
            aria-hidden="true"
          />

          {phase === 'scanning' && (
            <span
              className="absolute inset-x-4 top-1/2 h-0.5 animate-face-scan rounded-full bg-accent shadow-[0_0_18px_5px_rgba(255,213,0,0.75)]"
              aria-hidden="true"
            />
          )}

          {isRecognized && (
            <span
              className="absolute inset-0 grid animate-face-check place-items-center bg-success/25"
              aria-hidden="true"
            >
              <CheckCircle2 className="size-12 text-white" />
            </span>
          )}
        </div>

        <h2 className="mt-6 text-heading text-ink">
          {phase === 'scanning' && (
            <>
              Looking for Face ID<span className="animate-pulse">...</span>
            </>
          )}
          {isRecognized && 'Face ID Recognized'}
          {isError && 'Face ID demo failed'}
        </h2>

        <p className="mt-1.5 text-[0.8125rem] leading-relaxed text-muted">
          {phase === 'scanning' && 'Hold still while we simulate a face scan.'}
          {isRecognized && 'Signing you in to ReloadGo...'}
          {isError && (message ?? 'Please try again or use email and password.')}
        </p>

        {phase === 'scanning' && (
          <div className="mx-auto mt-5 h-1 w-40 overflow-hidden rounded-full bg-line">
            <div className="h-full w-1/3 animate-face-progress rounded-full bg-accent" />
          </div>
        )}

        {isError && onDismiss && (
          <Button type="button" variant="outline" size="sm" className="mt-5" onClick={onDismiss}>
            Use email instead
          </Button>
        )}

        <p className="mt-6 inline-flex items-center justify-center gap-1.5 text-[0.6875rem] text-muted">
          <ShieldCheck className="size-3.5" aria-hidden="true" />
          No camera, biometrics or device permissions are used.
        </p>
      </div>
    </div>
  )
}
