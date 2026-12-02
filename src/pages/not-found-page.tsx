import { Link } from 'react-router-dom'
import { Compass } from 'lucide-react'
import { buttonStyles, Card } from '@/components/ui'
import { PageContainer } from '@/components/layout/page-container'
import { routes } from '@/lib/routes'

export function NotFoundPage() {
  return (
    <PageContainer className="py-16 sm:py-24">
      <Card className="mx-auto flex max-w-md flex-col items-center px-6 py-12 text-center">
        <span className="grid size-14 place-items-center rounded-2xl bg-brand-50 text-brand">
          <Compass className="size-7" aria-hidden="true" />
        </span>
        <p className="mt-5 text-caption font-semibold uppercase tracking-[0.2em] text-muted">
          Error 404
        </p>
        <h1 className="mt-2 text-title text-ink">This page took a wrong turn</h1>
        <p className="mt-2 text-body text-muted">
          The screen you are looking for does not exist yet. Head back to your dashboard to keep
          going.
        </p>
        <Link to={routes.home} className={buttonStyles({ className: 'mt-6' })}>
          Back to home
        </Link>
      </Card>
    </PageContainer>
  )
}
