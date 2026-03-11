import type { MetricSnapshot } from '@/types/database'

interface IndexWeights {
  likes: number
  replies: number
  views: number
  followers: number
}

const DEFAULT_WEIGHTS: IndexWeights = {
  likes: 0.40,
  replies: 0.30,
  views: 0.20,
  followers: 0.10,
}

/**
 * Min-Max 정규화 (0~1)
 * p99를 최대값으로 사용해 이상치 영향 최소화
 */
function minMaxNormalize(values: number[]): number[] {
  if (values.length === 0) return []
  const sorted = [...values].sort((a, b) => a - b)
  const min = sorted[0]
  const p99Index = Math.min(Math.floor(sorted.length * 0.99), sorted.length - 1)
  const max = sorted[p99Index]

  if (max === min) return values.map(() => 0.5)

  return values.map((v) => Math.min(Math.max((v - min) / (max - min), 0), 1))
}

/**
 * 가중 기하평균
 * geometric_mean(x^w1, y^w2, ...) = (x^w1 * y^w2 * ...)^(1/sum_weights)
 */
function weightedGeometricMean(
  values: number[],
  weights: number[]
): number {
  if (values.length !== weights.length) throw new Error('값과 가중치 길이 불일치')
  const totalWeight = weights.reduce((a, b) => a + b, 0)
  if (totalWeight === 0) return 0

  let product = 1
  for (let i = 0; i < values.length; i++) {
    // 0을 피하기 위해 최소 0.001 보정
    product *= Math.pow(Math.max(values[i], 0.001), weights[i] / totalWeight)
  }
  return product
}

export interface CalculatedIndex {
  index_value: number
  index_change: number
  index_change_pct: number
  engagement_rate: number
  momentum: number | null
}

/**
 * 영향력 지수 계산
 * PRD 02_DATA_MODEL.md 기준: 관심도 중심 가중 기하평균
 */
export function calculateInfluenceIndex(
  snapshots: MetricSnapshot[],
  previousIndex: number | null = null,
  weights: IndexWeights = DEFAULT_WEIGHTS
): CalculatedIndex {
  // 최신 스냅샷 기준
  const latest = snapshots[snapshots.length - 1]
  if (!latest) {
    return { index_value: 0, index_change: 0, index_change_pct: 0, engagement_rate: 0, momentum: null }
  }

  const likesArr = snapshots.map((s) => s.likes ?? 0)
  const repliesArr = snapshots.map((s) => s.replies ?? 0)
  const viewsArr = snapshots.map((s) => s.views ?? 0)
  const followersArr = snapshots.map((s) => s.followers_count ?? 0)

  const normLikes = minMaxNormalize(likesArr)
  const normReplies = minMaxNormalize(repliesArr)
  const normViews = minMaxNormalize(viewsArr)
  const normFollowers = minMaxNormalize(followersArr)

  const latestIdx = snapshots.length - 1
  const rawIndex = weightedGeometricMean(
    [normLikes[latestIdx], normReplies[latestIdx], normViews[latestIdx], normFollowers[latestIdx]],
    [weights.likes, weights.replies, weights.views, weights.followers]
  )

  const indexValue = Math.round(rawIndex * 1000 * 10000) / 10000

  const indexChange = previousIndex !== null ? indexValue - previousIndex : 0
  const indexChangePct =
    previousIndex !== null && previousIndex !== 0
      ? Math.round((indexChange / previousIndex) * 100 * 100) / 100
      : 0

  // 참여율: (likes + replies) / followers * 100
  const followers = latest.followers_count ?? 1
  const interactions = (latest.likes ?? 0) + (latest.replies ?? 0)
  const engagementRate = Math.round((interactions / Math.max(followers, 1)) * 100 * 10000) / 10000

  // 모멘텀: 팔로워 증감
  const firstFollowers = snapshots[0]?.followers_count ?? followers
  const momentum = followers - firstFollowers

  return {
    index_value: indexValue,
    index_change: Math.round(indexChange * 10000) / 10000,
    index_change_pct: indexChangePct,
    engagement_rate: engagementRate,
    momentum,
  }
}
