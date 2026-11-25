import { NextResponse, type NextRequest } from 'next/server'

function safeEqual(a: string, b: string) {
  const left = new TextEncoder().encode(a)
  const right = new TextEncoder().encode(b)
  let diff = left.length ^ right.length
  for (let i = 0; i < Math.max(left.length, right.length); i++) {
    diff |= (left[i] ?? 0) ^ (right[i] ?? 0)
  }
  return diff === 0
}

function readCredentials(header: string | null) {
  if (!header?.startsWith('Basic ')) return null
  try {
    const decoded = atob(header.slice(6))
    const split = decoded.indexOf(':')
    if (split < 0) return null
    return { username: decoded.slice(0, split), password: decoded.slice(split + 1) }
  } catch {
    return null
  }
}

export function proxy(request: NextRequest) {
  const expectedUser = process.env.BETA_USERNAME
  const expectedPassword = process.env.BETA_PASSWORD

  if (!expectedUser || !expectedPassword) {
    return new NextResponse('Beta access is not configured.', { status: 503 })
  }

  const credentials = readCredentials(request.headers.get('authorization'))
  const userOk = safeEqual(credentials?.username ?? '', expectedUser)
  const passwordOk = safeEqual(credentials?.password ?? '', expectedPassword)

  if (credentials && userOk && passwordOk) {
    const response = NextResponse.next()
    response.headers.set('Cache-Control', 'private, no-store')
    response.headers.set('X-Robots-Tag', 'noindex, nofollow')
    return response
  }

  return new NextResponse('Sign in with the tester username and password.', {
    status: 401,
    headers: {
      'WWW-Authenticate': 'Basic realm="Electrical Kit beta", charset="UTF-8"',
      'Cache-Control': 'no-store',
    },
  })
}

export const config = {
  matcher: ['/beta', '/beta/:path*'],
}
