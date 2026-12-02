import { useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowLeft, ChevronDown, Copy, LifeBuoy } from 'lucide-react'
import { Badge, Button, buttonStyles, Card } from '@/components/ui'
import { PageContainer } from '@/components/layout/page-container'
import { cn } from '@/lib/cn'
import { routes } from '@/lib/routes'

const faqs = [
  {
    question: 'How do I reload?',
    answer:
      'Open the dashboard and tap Reload now or the Reload quick action. Choose a preset or custom amount, confirm the mobile number, review the details, then pick a simulated payment method.',
  },
  {
    question: 'Are payments real?',
    answer:
      'No. FPX Online Banking, DuitNow QR and E-Wallet are demonstrations only. The outcome is decided automatically by your available balance. ReloadGo never asks for banking credentials, card details or e-wallet logins, and no real money is processed.',
  },
  {
    question: 'Where can I find my transaction history?',
    answer:
      'The History page lists sample activity and your simulated reloads. You can search, filter by type/status/date, open details and view the receipt for any successful simulated reload.',
  },
  {
    question: 'How is my balance calculated?',
    answer:
      'The demo account starts at RM24.50 and new accounts start at RM0.00. A successful reload deducts the exact amount from your available balance. If your balance is lower than the reload amount, payment cannot proceed and nothing is deducted.',
  },
  {
    question: 'How do I change account settings?',
    answer:
      'Use Personal details for your name and mobile number, Payment methods for a preferred demo option, Security & privacy for the demo password, and App settings for theme and notification preferences.',
  },
  {
    question: 'How do notifications work?',
    answer:
      'Successful reloads, failed attempts and low-balance alerts create local notifications. Open the bell in the top bar to view them, mark them read, or adjust preferences in App settings.',
  },
  {
    question: 'Is my data stored online?',
    answer:
      'No. ReloadGo is a coursework demo with no backend. Sessions, transactions, receipts, settings and notifications are stored in this browser and can be removed by clearing site data.',
  },
]

export function HelpPage() {
  const [openQuestion, setOpenQuestion] = useState(faqs[0].question)
  const [copyState, setCopyState] = useState<'idle' | 'copied' | 'failed'>('idle')

  const copySupportSummary = async () => {
    const summary = [
      'ReloadGo demo support summary',
      'Version: 0.1.0',
      `Screen: ${window.location.hash || '#/'}`,
      'No real payments or external services are used.',
    ].join('\n')

    try {
      await navigator.clipboard.writeText(summary)
      setCopyState('copied')
    } catch {
      setCopyState('failed')
    }
  }

  return (
    <PageContainer className="py-6 sm:py-8">
      <div className="mx-auto flex max-w-3xl animate-rise flex-col gap-6">
        <header>
          <Badge variant="accent" dot>
            Help centre
          </Badge>
          <h1 className="mt-3 text-title text-ink">Help &amp; support</h1>
          <p className="mt-1 text-body text-muted">
            Answers about reloading, simulation, history, balance and account settings.
          </p>
        </header>

        <Card className="divide-y divide-line/70 px-5">
          {faqs.map((faq) => {
            const isOpen = openQuestion === faq.question

            return (
              <div key={faq.question} className="py-4">
                <button
                  type="button"
                  aria-expanded={isOpen}
                  onClick={() => setOpenQuestion(isOpen ? '' : faq.question)}
                  className="flex w-full items-center justify-between gap-4 text-left"
                >
                  <span className="text-sm font-bold text-ink">{faq.question}</span>
                  <ChevronDown
                    className={cn(
                      'size-4 shrink-0 text-muted transition',
                      isOpen && 'rotate-180 text-brand',
                    )}
                    aria-hidden="true"
                  />
                </button>
                {isOpen && (
                  <p className="mt-2 text-[0.8125rem] leading-relaxed text-muted">{faq.answer}</p>
                )}
              </div>
            )
          })}
        </Card>

        <Card className="p-5 sm:p-6">
          <div className="flex items-start gap-3">
            <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-brand-50 text-brand">
              <LifeBuoy className="size-[1.1rem]" aria-hidden="true" />
            </span>
            <div className="min-w-0">
              <p className="text-sm font-bold text-ink">Contact information</p>
              <p className="mt-0.5 text-[0.75rem] leading-relaxed text-muted">
                This coursework demo has no public support inbox, phone number or company address.
                For course-related questions, contact your instructor through the channel provided
                with your course.
              </p>
            </div>
          </div>

          <div className="mt-4 flex flex-wrap items-center gap-3">
            <Button type="button" size="sm" variant="outline" onClick={copySupportSummary}>
              <Copy className="size-4" aria-hidden="true" />
              Copy support summary
            </Button>
            {copyState === 'copied' && (
              <span className="text-caption font-medium text-success">Copied to clipboard.</span>
            )}
            {copyState === 'failed' && (
              <span className="text-caption font-medium text-danger">
                Clipboard unavailable in this browser.
              </span>
            )}
          </div>

          <div className="mt-5 flex flex-wrap gap-2 border-t border-line/70 pt-4">
            <Link
              to={routes.settings}
              className={buttonStyles({ variant: 'ghost', size: 'sm' })}
            >
              App settings
            </Link>
            <Link
              to={routes.notifications}
              className={buttonStyles({ variant: 'ghost', size: 'sm' })}
            >
              Notifications
            </Link>
            <Link
              to={routes.account}
              className={buttonStyles({ variant: 'ghost', size: 'sm' })}
            >
              Account
            </Link>
          </div>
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
