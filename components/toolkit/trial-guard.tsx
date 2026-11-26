'use client'

import { useEffect, useState, type ReactNode } from 'react'
import Image from 'next/image'
import { Clock, Lock } from 'lucide-react'

const TRIAL_DAYS = 7
const DAY_MS = 24 * 60 * 60 * 1000
const TRIAL_START_KEY = 'ekit_trial_start_ms'
// v2: the v1 flag was also set by copies installed straight from the website.
const STORE_APP_KEY = 'ekit_store_launch_v2'
const MICROSOFT_STORE_REFERRER = 'app-info://platform/microsoft-store'

export type TrialStoreLink = {
  id: string
  store: string
  href: string
  badge: { src: string; width: number; height: number; alt: string }
}

type TrialState =
  | { status: 'checking' }
  | { status: 'store' }
  | { status: 'active'; daysLeft: number }
  | { status: 'expired' }

// Paid store copies identify themselves on launch with a referrer a web page
// cannot set: Google Play's Trusted Web Activity sends android-app://<package>
// and the Microsoft Store PWA sends app-info://platform/microsoft-store.
// A copy installed from the browser's own "Install app" menu sends neither,
// so it stays on the trial.
function isStoreLaunch(androidPackage: string): boolean {
  const referrer = document.referrer
  if (referrer === MICROSOFT_STORE_REFERRER) return true
  return referrer.replace(/\/$/, '') === `android-app://${androidPackage}`
}

function readTrialState(androidPackage: string): TrialState {
  try {
    if (localStorage.getItem(STORE_APP_KEY) === '1') return { status: 'store' }
    if (isStoreLaunch(androidPackage)) {
      localStorage.setItem(STORE_APP_KEY, '1')
      return { status: 'store' }
    }

    const now = Date.now()
    const stored = Number(localStorage.getItem(TRIAL_START_KEY))
    const start = Number.isFinite(stored) && stored > 0 && stored <= now ? stored : now
    if (start === now) localStorage.setItem(TRIAL_START_KEY, String(now))

    const remaining = TRIAL_DAYS - (now - start) / DAY_MS
    if (remaining <= 0) return { status: 'expired' }
    return { status: 'active', daysLeft: Math.ceil(remaining) }
  } catch {
    // Storage can be blocked (strict privacy modes); never lock the app out then.
    return { status: 'store' }
  }
}

export function TrialGuard({
  children,
  storeLinks,
  androidPackage,
}: {
  children: ReactNode
  storeLinks: TrialStoreLink[]
  androidPackage: string
}) {
  const [state, setState] = useState<TrialState>({ status: 'checking' })

  useEffect(() => {
    setState(readTrialState(androidPackage))
  }, [androidPackage])

  if (state.status === 'expired') return <TrialPaywall storeLinks={storeLinks} />

  return (
    <>
      {state.status === 'active' && <TrialBanner daysLeft={state.daysLeft} />}
      {children}
    </>
  )
}

function TrialBanner({ daysLeft }: { daysLeft: number }) {
  return (
    <div role="status" className="border-b bg-card text-card-foreground">
      <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-x-4 gap-y-1 px-4 py-2 text-sm md:px-6">
        <p className="flex items-center gap-2 leading-relaxed">
          <Clock aria-hidden="true" className="size-4 shrink-0 text-primary" />
          <span>
            <strong className="font-semibold">Browser trial:</strong>{' '}
            {daysLeft} {daysLeft === 1 ? 'day' : 'days'} left
          </span>
        </p>
        <a
          href="/#get-it"
          className="rounded-md font-semibold text-primary underline-offset-4 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
        >
          Get the app
        </a>
      </div>
    </div>
  )
}

function TrialPaywall({ storeLinks }: { storeLinks: TrialStoreLink[] }) {
  return (
    <main className="flex min-h-dvh items-center justify-center bg-background px-4 py-12 text-foreground">
      <div className="flex w-full max-w-md flex-col items-center gap-6 rounded-2xl border bg-card p-8 text-center text-card-foreground shadow-sm">
        <span className="flex size-12 items-center justify-center rounded-full bg-primary text-primary-foreground">
          <Lock aria-hidden="true" className="size-5" />
        </span>
        <div className="flex flex-col gap-2">
          <h1 className="text-balance text-2xl font-semibold">Your 7-day browser trial has ended</h1>
          <p className="text-pretty leading-relaxed text-muted-foreground">
            Keep every calculator, symbol and quiz with a one-time purchase of Electrical Kit. It works offline and
            includes all future updates.
          </p>
        </div>
        {storeLinks.length > 0 && (
          <ul className="flex flex-wrap items-center justify-center gap-3">
            {storeLinks.map((link) => (
              <li key={link.id}>
                <a
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
                >
                  <Image
                    src={link.badge.src || '/placeholder.svg'}
                    width={link.badge.width}
                    height={link.badge.height}
                    alt={`${link.badge.alt} (opens in a new tab)`}
                    className="h-12 w-auto"
                  />
                </a>
              </li>
            ))}
          </ul>
        )}
        <a href="/" className="text-sm text-muted-foreground underline-offset-4 hover:underline">
          Back to the home page
        </a>
      </div>
    </main>
  )
}
