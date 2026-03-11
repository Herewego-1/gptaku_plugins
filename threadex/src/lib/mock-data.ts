import type { CandlestickDataPoint, LineDataPoint, BarDataPoint } from '@/types/charts'
import {
  calculateSMA,
  calculateEMA,
  calculateRSI,
  calculateMACD,
  calculateBollingerBands,
} from './index/indicators'

function generateDateRange(days: number): string[] {
  const dates: string[] = []
  const end = new Date()
  for (let i = days - 1; i >= 0; i--) {
    const d = new Date(end)
    d.setDate(d.getDate() - i)
    dates.push(d.toISOString().slice(0, 10))
  }
  return dates
}

function generateFollowerSeries(days: number): number[] {
  let followers = 12000
  return Array.from({ length: days }, () => {
    const change = Math.floor(Math.random() * 200 - 50)
    followers = Math.max(10000, followers + change)
    return followers
  })
}

export function generateMockDashboardData(days = 60) {
  const dates = generateDateRange(days)
  const followerSeries = generateFollowerSeries(days)

  // 캔들스틱
  const candlestick: CandlestickDataPoint[] = dates.map((date, i) => {
    const close = followerSeries[i]
    const open = i === 0 ? close : followerSeries[i - 1]
    const volatility = Math.floor(Math.random() * 150)
    return {
      time: date,
      open,
      high: Math.max(open, close) + volatility,
      low: Math.min(open, close) - volatility,
      close,
    }
  })

  // 팔로워 라인 (MA/볼린저용)
  const followerLine: LineDataPoint[] = dates.map((date, i) => ({
    time: date,
    value: followerSeries[i],
  }))

  // 이동평균선
  const ma5 = calculateSMA(followerLine, 5)
  const ma20 = calculateSMA(followerLine, 20)
  const ma60 = calculateSMA(followerLine, 60)

  // 볼린저 밴드
  const bollinger = calculateBollingerBands(followerLine, 20, 2)

  // 거래량 (인터랙션)
  const volume: BarDataPoint[] = dates.map((date) => {
    const total = Math.floor(Math.random() * 2000 + 100)
    return { time: date, value: total, color: total > 800 ? '#26a69a' : '#ef5350' }
  })

  // 참여율 라인 (RSI용)
  const engagementLine: LineDataPoint[] = dates.map((date, i) => ({
    time: date,
    value: (volume[i].value / followerSeries[i]) * 100,
  }))

  // RSI
  const rsi = calculateRSI(engagementLine, 14)

  // MACD
  const macd = calculateMACD(followerLine, 12, 26, 9)

  return {
    candlestick,
    volume,
    ma5,
    ma20,
    ma60,
    bollinger,
    rsi,
    macd,
    influenceIndex: {
      current: 742.5,
      change: 15.3,
      changePct: 2.1,
    },
  }
}

export function generateMockPosts() {
  const posts = [
    '오늘 날씨가 정말 좋아서 오랜만에 카페에서 작업했다. 집중도 잘 되고 기분도 좋고 🌞',
    'AI 툴 쓰다 보면 느끼는 건데, 결국 질문을 잘 하는 사람이 이긴다. 프롬프트 능력 = 사고 능력',
    '새벽 2시에 갑자기 좋은 아이디어가 떠올랐는데 자야 하나 적어야 하나 고민 중',
    '오늘 미팅 5개 했더니 뇌가 녹았다. 미팅 없는 날이 최고야',
    'Claude Code로 사이드 프로젝트 작업 중인데 생산성이 2배는 오른 것 같음. 진심',
  ]

  const now = new Date()
  return posts.map((text, i) => {
    const postedAt = new Date(now)
    postedAt.setDate(postedAt.getDate() - i * 3)
    return {
      post_id: `mock-${i}`,
      threads_media_id: `mock-media-${i}`,
      text,
      permalink: `https://threads.net/@mock/post/${i}`,
      posted_at: postedAt.toISOString(),
      media_type: 'TEXT',
      views: Math.floor(Math.random() * 5000 + 500),
      likes: Math.floor(Math.random() * 300 + 20),
      replies: Math.floor(Math.random() * 50 + 2),
      reposts: Math.floor(Math.random() * 30 + 1),
      quotes: Math.floor(Math.random() * 10),
      total_interactions: 0,
    }
  }).map((p) => ({
    ...p,
    total_interactions: p.likes + p.replies + p.reposts + p.quotes,
  }))
}
