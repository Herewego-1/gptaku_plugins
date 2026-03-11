// eslint-disable-next-line @typescript-eslint/no-explicit-any
import { createServiceClient } from '@/lib/supabase/server'
import { getUserMedia, getAccountInsights, getMediaInsights, sleep, withRetry } from './api'

export async function collectAccountData(
  accountId: string,
  threadsUserId: string,
  accessToken: string
): Promise<void> {
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const supabase = await createServiceClient() as any

  const until = new Date()
  const since = new Date()
  since.setHours(since.getHours() - 6)

  const sinceStr = Math.floor(since.getTime() / 1000).toString()
  const untilStr = Math.floor(until.getTime() / 1000).toString()

  try {
    const insights = await withRetry(() =>
      getAccountInsights(accessToken, threadsUserId, sinceStr, untilStr)
    )

    const snapshot: Record<string, unknown> = {
      account_id: accountId,
      snapshot_type: 'account',
      post_id: null,
      followers_count: null,
      views: null,
      likes: null,
      replies: null,
      reposts: null,
      quotes: null,
      shares: null,
      collected_at: until.toISOString(),
    }

    for (const metric of insights.data) {
      const latestValue = metric.values[metric.values.length - 1]?.value ?? null
      snapshot[metric.name] = latestValue
    }

    const { error: snapshotError } = await supabase.from('metric_snapshots').insert(snapshot)
    if (snapshotError) throw snapshotError

    await sleep(1000)

    const mediaList = await withRetry(() => getUserMedia(accessToken, threadsUserId))

    for (const media of mediaList.data.slice(0, 20)) {
      await supabase.from('posts').upsert({
        account_id: accountId,
        threads_media_id: media.id,
        media_type: media.media_type,
        text: media.text ?? null,
        permalink: media.permalink ?? null,
        is_quote_post: media.is_quote_post,
        posted_at: media.timestamp,
      }, { onConflict: 'threads_media_id' })

      try {
        const postInsights = await withRetry(() => getMediaInsights(accessToken, media.id))
        const postSnapshot: Record<string, unknown> = {
          account_id: accountId,
          snapshot_type: 'post',
          collected_at: until.toISOString(),
          views: null,
          likes: null,
          replies: null,
          reposts: null,
          quotes: null,
          shares: null,
        }

        for (const metric of postInsights.data) {
          postSnapshot[metric.name] = metric.values[0]?.value ?? null
        }

        const { data: postRow } = await supabase
          .from('posts')
          .select('id')
          .eq('threads_media_id', media.id)
          .single()

        if (postRow) {
          await supabase.from('metric_snapshots').insert({ ...postSnapshot, post_id: postRow.id })
        }
      } catch {
        // 게시물 인사이트 실패는 무시
      }

      await sleep(1000)
    }

    await supabase
      .from('threads_accounts')
      .update({ last_collected_at: until.toISOString(), collection_status: 'active' })
      .eq('id', accountId)
  } catch (error) {
    await supabase
      .from('threads_accounts')
      .update({ collection_status: 'error' })
      .eq('id', accountId)
    throw error
  }
}
