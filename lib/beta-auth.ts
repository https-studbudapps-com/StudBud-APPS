import 'server-only'
import { createHmac, timingSafeEqual } from 'node:crypto'
import { cookies } from 'next/headers'

export const BETA_COOKIE = 'beta_access'
export const BETA_COOKIE_MAX_AGE = 60 * 60 * 24 * 30

function credentials() {
  const username = process.env.BETA_USERNAME?.trim()
  const password = process.env.BETA_PASSWORD
  return username && password ? { username, password } : null
}

export function isBetaLoginConfigured() {
  return credentials() !== null
}

function safeEqual(a: string, b: string) {
  const left = Buffer.from(a)
  const right = Buffer.from(b)
  return left.length === right.length && timingSafeEqual(left, right)
}

// Derived from the credentials so changing the password signs everyone out.
function accessToken() {
  const creds = credentials()
  if (!creds) return null
  return createHmac('sha256', `${creds.username}\u0000${creds.password}`).update('beta-access-v1').digest('hex')
}

export function checkBetaCredentials(username: string, password: string) {
  const creds = credentials()
  if (!creds) return false
  const userOk = safeEqual(username.trim().toLowerCase(), creds.username.toLowerCase())
  const passOk = safeEqual(password, creds.password)
  return userOk && passOk
}

export function getBetaAccessToken() {
  return accessToken()
}

export async function hasBetaAccess() {
  const expected = accessToken()
  if (!expected) return false
  const value = (await cookies()).get(BETA_COOKIE)?.value
  return value ? safeEqual(value, expected) : false
}
