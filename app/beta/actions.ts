'use server'

import { cookies } from 'next/headers'
import { redirect } from 'next/navigation'
import {
  BETA_COOKIE,
  BETA_COOKIE_MAX_AGE,
  checkBetaCredentials,
  getBetaAccessToken,
} from '@/lib/beta-auth'

export type BetaLoginState = { error?: string }

export async function betaLogin(_prev: BetaLoginState, formData: FormData): Promise<BetaLoginState> {
  const username = String(formData.get('username') ?? '').slice(0, 200)
  const password = String(formData.get('password') ?? '').slice(0, 200)

  if (!username || !password) return { error: 'Enter your tester username and password.' }

  const token = getBetaAccessToken()
  if (!token || !checkBetaCredentials(username, password)) {
    // Slows down password guessing.
    await new Promise((resolve) => setTimeout(resolve, 800))
    return { error: 'That username or password is incorrect.' }
  }

  ;(await cookies()).set(BETA_COOKIE, token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    sameSite: 'lax',
    path: '/beta',
    maxAge: BETA_COOKIE_MAX_AGE,
  })
  redirect('/beta')
}

export async function betaLogout() {
  ;(await cookies()).delete({ name: BETA_COOKIE, path: '/beta' })
  redirect('/beta')
}
