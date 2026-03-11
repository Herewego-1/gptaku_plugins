import type { ThreadsUserProfile, ThreadsMedia, ThreadsInsights } from '@/types/threads'

const THREADS_API_BASE = 'https://graph.threads.net/v1.0'

async function threadsGet<T>(
  path: string,
  accessToken: string,
  params: Record<string, string> = {}
): Promise<T> {
  const url = new URL(`${THREADS_API_BASE}${path}`)
  url.searchParams.set('access_token', accessToken)
  Object.entries(params).forEach(([k, v]) => url.searchParams.set(k, v))

  const response = await fetch(url.toString())

  if (!response.ok) {
    const error = await response.json()
    throw new Error(`Threads API 오류 [${path}]: ${JSON.stringify(error)}`)
  }

  return response.json()
}

export async function getUserProfile(accessToken: string): Promise<ThreadsUserProfile> {
  return threadsGet<ThreadsUserProfile>('/me', accessToken, {
    fields: 'id,username,name,biography,profile_picture_url,followers_count',
  })
}

export async function getUserMedia(
  accessToken: string,
  userId: string,
  limit = 100
): Promise<{ data: ThreadsMedia[] }> {
  return threadsGet<{ data: ThreadsMedia[] }>(`/${userId}/threads`, accessToken, {
    fields: 'id,media_type,text,permalink,timestamp,is_quote_post,owner',
    limit: String(limit),
  })
}

export async function getAccountInsights(
  accessToken: string,
  userId: string,
  since: string,
  until: string
): Promise<ThreadsInsights> {
  return threadsGet<ThreadsInsights>(`/${userId}/threads_insights`, accessToken, {
    metric: 'views,likes,replies,reposts,quotes,shares,followers_count',
    since,
    until,
    period: 'day',
  })
}

export async function getMediaInsights(
  accessToken: string,
  mediaId: string
): Promise<ThreadsInsights> {
  return threadsGet<ThreadsInsights>(`/${mediaId}/insights`, accessToken, {
    metric: 'views,likes,replies,reposts,quotes,shares',
  })
}

// API 호출 제한 준수: 1초 간격
export function sleep(ms: number): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, ms))
}

// exponential backoff 재시도
export async function withRetry<T>(
  fn: () => Promise<T>,
  maxAttempts = 3,
  baseDelayMs = 1000
): Promise<T> {
  let lastError: Error | undefined
  for (let attempt = 0; attempt < maxAttempts; attempt++) {
    try {
      return await fn()
    } catch (error) {
      lastError = error as Error
      if (attempt < maxAttempts - 1) {
        await sleep(baseDelayMs * Math.pow(2, attempt))
      }
    }
  }
  throw lastError
}
