import type { ThreadsOAuthTokenResponse, ThreadsLongLivedTokenResponse } from '@/types/threads'

const THREADS_API_BASE = 'https://graph.threads.net'
const THREADS_AUTH_BASE = 'https://threads.net/oauth'

export function getAuthorizationUrl(state: string): string {
  const params = new URLSearchParams({
    client_id: process.env.THREADS_APP_ID!,
    redirect_uri: process.env.THREADS_REDIRECT_URI!,
    scope: 'threads_basic,threads_content_publish,threads_manage_insights,threads_manage_replies',
    response_type: 'code',
    state,
  })
  return `${THREADS_AUTH_BASE}/authorize?${params.toString()}`
}

export async function exchangeCodeForToken(code: string): Promise<ThreadsOAuthTokenResponse> {
  const params = new URLSearchParams({
    client_id: process.env.THREADS_APP_ID!,
    client_secret: process.env.THREADS_APP_SECRET!,
    grant_type: 'authorization_code',
    redirect_uri: process.env.THREADS_REDIRECT_URI!,
    code,
  })

  const response = await fetch(`${THREADS_AUTH_BASE}/access_token`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
    body: params.toString(),
  })

  if (!response.ok) {
    const error = await response.json()
    throw new Error(`Threads OAuth 실패: ${JSON.stringify(error)}`)
  }

  return response.json()
}

export async function exchangeForLongLivedToken(
  shortLivedToken: string
): Promise<ThreadsLongLivedTokenResponse> {
  const params = new URLSearchParams({
    grant_type: 'th_exchange_token',
    client_secret: process.env.THREADS_APP_SECRET!,
    access_token: shortLivedToken,
  })

  const response = await fetch(`${THREADS_API_BASE}/access_token?${params.toString()}`)

  if (!response.ok) {
    const error = await response.json()
    throw new Error(`Long-lived 토큰 교환 실패: ${JSON.stringify(error)}`)
  }

  return response.json()
}

export async function refreshLongLivedToken(
  token: string
): Promise<ThreadsLongLivedTokenResponse> {
  const params = new URLSearchParams({
    grant_type: 'th_refresh_token',
    access_token: token,
  })

  const response = await fetch(`${THREADS_API_BASE}/refresh_access_token?${params.toString()}`)

  if (!response.ok) {
    const error = await response.json()
    throw new Error(`토큰 갱신 실패: ${JSON.stringify(error)}`)
  }

  return response.json()
}

export function isTokenExpiringSoon(expiresAt: string, daysThreshold = 7): boolean {
  const expiry = new Date(expiresAt)
  const threshold = new Date()
  threshold.setDate(threshold.getDate() + daysThreshold)
  return expiry <= threshold
}
