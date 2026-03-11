export interface CandlestickDataPoint {
  time: string // YYYY-MM-DD
  open: number
  high: number
  low: number
  close: number
}

export interface LineDataPoint {
  time: string
  value: number
}

export interface BarDataPoint {
  time: string
  value: number
  color?: string
}

export interface ChartPeriod {
  label: string
  value: '1D' | '1W' | '1M' | 'ALL'
  days: number | null
}

export interface DashboardData {
  candlestick: CandlestickDataPoint[]
  volume: BarDataPoint[]
  ma5: LineDataPoint[]
  ma20: LineDataPoint[]
  ma60: LineDataPoint[]
  bollinger: {
    upper: LineDataPoint[]
    middle: LineDataPoint[]
    lower: LineDataPoint[]
  }
  rsi: LineDataPoint[]
  macd: {
    macd: LineDataPoint[]
    signal: LineDataPoint[]
    histogram: BarDataPoint[]
  }
  influenceIndex: {
    current: number
    change: number
    changePct: number
  } | null
}

export interface PostAnalyticsData {
  post_id: string
  threads_media_id: string
  text: string | null
  permalink: string | null
  posted_at: string
  media_type: string
  views: number
  likes: number
  replies: number
  reposts: number
  quotes: number
  total_interactions: number
}
