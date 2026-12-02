# ReloadGo

ReloadGo is a responsive web app for prepaid mobile reloads, designed for students, young adults and
budget-conscious users. It runs entirely in the browser: authentication, transactions, receipts,
notifications and preferences are simulated and stored locally with `localStorage`. There is no
backend, payment gateway or real money movement.

## Stack

- **React 19** + **TypeScript** (strict)
- **Vite 8** with React and Tailwind plugins
- **Tailwind CSS v4** design tokens in `src/index.css`
- **React Router v7** using hash routing
- **Lucide React** icons
- Local demo persistence via `localStorage`

## Quick start

Requirements: Node.js 20.19+ (Node 22 LTS recommended).

```bash
cd ~/Projects/reloadgo
npm install
npm run dev
```

Open **http://localhost:5173**. Use the **Fill demo details** shortcut on the sign-in screen; no
real credentials are required.

### Scripts

| Script                | Purpose                                                   |
| --------------------- | --------------------------------------------------------- |
| `npm run dev`         | Start the Vite development server                         |
| `npm run build`       | Type-check and build production assets into `dist/`       |
| `npm run preview`     | Preview the production build locally                      |
| `npm run typecheck`   | Run TypeScript checks only                                |
| `npm run lint`        | Run oxlint                                                |

Capacitor-related scripts remain in `package.json` from earlier exploration, but no native
platforms are part of this web release. Do not add Android or iOS platforms for this deployment.

## Routes

Routes use hash URLs, so direct links and refreshes work on any static host without server rewrites.

| Route                         | Screen                                                    |
| ----------------------------- | --------------------------------------------------------- |
| `/login`                      | Demo sign-in                                              |
| `/register`                   | Demo account creation                                     |
| `/`                           | Dashboard with balance and spending tracker               |
| `/plans`                      | Plan catalogue and selection preview                      |
| `/history`                    | Searchable/filterable history and receipts                |
| `/rewards`                    | Points, cashback eligibility and reward redemption        |
| `/reload`                     | Reload amount selection                                   |
| `/reload/number`              | Mobile number confirmation                                |
| `/reload/review`              | Reload review                                             |
| `/reload/payment`             | Simulated payment method selection                        |
| `/reload/success/:id`         | Simulated payment receipt                                 |
| `/account`                    | Profile, reminder settings and session                    |
| `/account/personal-details`   | Edit name and mobile number                               |
| `/account/payment-methods`    | Preferred simulated payment method                        |
| `/account/security`           | Demo password change and local data information           |
| `/account/help`               | FAQs and self-service resources                           |
| `/notifications`              | Notification center                                       |
| `/settings`                   | Theme and notification preferences                        |
| `/design-system`              | Living design-system reference                            |
| `*`                           | Branded 404                                               |

Example production link: `https://your-domain.example/#/history`

App screens are protected: unauthenticated visitors are redirected to `/login` and returned to their
intended route after signing in.

## Features

- Demo authentication with validation, protected routes, logout and persisted sessions
- Dashboard spending tracker with weekly/monthly views
- Reload flow with presets, custom amounts, number confirmation and review
- Simulated FPX / DuitNow QR / E-Wallet payments with outcomes decided by available balance
- Local transaction records, receipts, unique transaction IDs and history filters
- Rewards dashboard with points, Cashback Fridays, redemption options and reward history
- Reload Again prefilling from a previous successful reload
- Low-balance reminders and in-app notification center
- Editable profile and per-user light/dark theme preferences

All data is scoped to the signed-in demo user in this browser. Clearing site data removes it.

## Responsive behaviour

- **Mobile (<768px):** bottom navigation, stacked cards, touch-friendly controls
- **Tablet/desktop (>=768px):** top navigation, multi-column layouts, wider content container
- Verified at **390px, 768px, 1280px and 1440px**
- Uses `viewport-fit=cover` and safe-area utilities for notched mobile browsers

## Project structure

```text
src/
├── app/                 # Router
├── components/          # Brand, layout and reusable UI primitives
├── data/                # Static mock plans and sample transactions
├── features/            # auth, home, plans, history, reload, payment, settings, notifications
├── lib/                 # cn(), formatting and route registry
├── pages/               # Route screens
├── types/               # Shared domain types
├── App.tsx
├── index.css            # Tailwind import, design tokens, dark theme
└── main.tsx
```

The `@/` alias points at `src/`.

## Local production check

```bash
npm install
npm run build
npm run preview
```

Open the preview URL and test a few hash routes directly, for example `/#/plans` and
`/#/notifications`. Refresh them to confirm hash routing behaves correctly.

## Deploying to Vercel

This project is ready for a static Vercel deployment.

1. Push the repository to a Git provider supported by Vercel (GitHub, GitLab or Bitbucket).
2. In Vercel, choose **Add New → Project** and import that repository.
3. Vercel detects Vite automatically. Confirm the settings:
   - **Framework Preset:** Vite
   - **Build Command:** `npm run build`
   - **Output Directory:** `dist`
   - **Install Command:** `npm install`
4. `vercel.json` already pins the framework, build command and output directory. No SPA rewrite is
   required because routes are hash-based.
5. No environment variables or secrets are required. Do not add payment keys or credentials.
6. Click **Deploy**. Vercel provides a public URL such as `https://your-project.vercel.app`.
7. Optional: add a custom domain under **Project Settings → Domains** and point its DNS at Vercel.

### Deployment notes

- `base: './'` in `vite.config.ts` keeps asset URLs valid at the domain root and under subpaths.
- Hash URLs mean refreshing `/#/account` or opening it directly still serves the same `index.html`.
- `localStorage` works in current Chrome, Firefox, Safari and Edge. Private browsing or blocked
  storage may prevent demo data from persisting.
- Fonts load from Google Fonts with a system-font fallback. Self-host Plus Jakarta Sans if you need
  fully offline rendering.
- No backend, database, analytics or external payment service is required.

## Remaining requirements before publishing

- A Git remote and a Vercel account connected to that repository.
- Optional custom domain and DNS configuration.
- Optional: self-hosted font assets if you want zero third-party font requests.

Nothing else is needed to publish the existing responsive web experience.

## Capacitor note

`capacitor.config.ts` and cap scripts exist from earlier project exploration, but this release is
web-only and no Android/iOS platform folders are added. They can be ignored for Vercel deployment.
