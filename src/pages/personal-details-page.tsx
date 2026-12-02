import { Link } from 'react-router-dom'
import { ArrowLeft, UserRound } from 'lucide-react'
import { Badge, buttonStyles, Card } from '@/components/ui'
import { PageContainer } from '@/components/layout/page-container'
import { Avatar } from '@/components/ui'
import { ProfileEditor } from '@/features/auth/components/profile-editor'
import { useAuth } from '@/features/auth/auth-context'
import { routes } from '@/lib/routes'

export function PersonalDetailsPage() {
  const { user } = useAuth()

  if (!user) return null

  return (
    <PageContainer className="py-6 sm:py-8">
      <div className="mx-auto flex max-w-3xl animate-rise flex-col gap-6">
        <header>
          <Badge variant="brand" dot>
            Account
          </Badge>
          <h1 className="mt-3 text-title text-ink">Personal details</h1>
          <p className="mt-1 text-body text-muted">
            Update the name and mobile number shown across ReloadGo.
          </p>
        </header>

        <Card className="p-5 sm:p-6">
          <div className="mb-5 flex items-center gap-3 border-b border-line/70 pb-5">
            <Avatar name={user.name} size="lg" />
            <div className="min-w-0">
              <p className="truncate text-subtitle text-ink">{user.name}</p>
              <p className="truncate text-[0.75rem] text-muted">{user.email}</p>
            </div>
          </div>

          <div className="mb-4 flex items-center gap-2 text-sm font-bold text-ink">
            <UserRound className="size-4 text-brand" aria-hidden="true" />
            Editable details
          </div>

          <ProfileEditor />
        </Card>

        <Link
          to={routes.account}
          className={buttonStyles({ variant: 'ghost', size: 'sm', className: 'self-start' })}
        >
          <ArrowLeft className="size-3.5" aria-hidden="true" />
          Back to account
        </Link>
      </div>
    </PageContainer>
  )
}
