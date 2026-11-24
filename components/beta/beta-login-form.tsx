'use client'

import { useActionState } from 'react'
import { betaLogin, type BetaLoginState } from '@/app/beta/actions'

const field =
  'h-10 rounded-md border bg-background px-3 text-sm text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring'

export function BetaLoginForm() {
  const [state, action, pending] = useActionState<BetaLoginState, FormData>(betaLogin, {})

  return (
    <form action={action} className="flex flex-col gap-4" noValidate>
      <div className="flex flex-col gap-2">
        <label htmlFor="beta-username" className="text-sm font-medium">
          Username
        </label>
        <input
          id="beta-username"
          name="username"
          type="text"
          autoComplete="username"
          autoCapitalize="none"
          spellCheck={false}
          required
          className={field}
        />
      </div>
      <div className="flex flex-col gap-2">
        <label htmlFor="beta-password" className="text-sm font-medium">
          Password
        </label>
        <input
          id="beta-password"
          name="password"
          type="password"
          autoComplete="current-password"
          required
          className={field}
        />
      </div>
      {state.error ? (
        <p role="alert" className="text-sm font-medium text-destructive">
          {state.error}
        </p>
      ) : null}
      <button
        type="submit"
        disabled={pending}
        className="inline-flex h-10 items-center justify-center rounded-md bg-primary px-4 text-sm font-medium text-primary-foreground hover:bg-primary/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring disabled:opacity-60"
      >
        {pending ? 'Signing in…' : 'Sign in'}
      </button>
    </form>
  )
}
