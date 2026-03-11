import type { LineDataPoint, BarDataPoint, CandlestickDataPoint } from '@/types/charts'

/**
 * 단순 이동평균 (SMA)
 */
export function calculateSMA(data: LineDataPoint[], period: number): LineDataPoint[] {
  const result: LineDataPoint[] = []
  for (let i = period - 1; i < data.length; i++) {
    const slice = data.slice(i - period + 1, i + 1)
    const avg = slice.reduce((sum, d) => sum + d.value, 0) / period
    result.push({ time: data[i].time, value: Math.round(avg * 100) / 100 })
  }
  return result
}

/**
 * 지수 이동평균 (EMA)
 */
export function calculateEMA(data: LineDataPoint[], period: number): LineDataPoint[] {
  if (data.length < period) return []
  const result: LineDataPoint[] = []
  const k = 2 / (period + 1)

  // 첫 EMA = SMA
  const firstSMA = data.slice(0, period).reduce((sum, d) => sum + d.value, 0) / period
  result.push({ time: data[period - 1].time, value: Math.round(firstSMA * 100) / 100 })

  for (let i = period; i < data.length; i++) {
    const ema = data[i].value * k + result[result.length - 1].value * (1 - k)
    result.push({ time: data[i].time, value: Math.round(ema * 100) / 100 })
  }
  return result
}

/**
 * RSI (Relative Strength Index) — 표준 기술적 분석 공식
 * 참여율 = 일간 인터랙션 / 팔로워 * 100 을 입력값으로 사용
 */
export function calculateRSI(data: LineDataPoint[], period = 14): LineDataPoint[] {
  if (data.length <= period) return []

  const changes = data.slice(1).map((d, i) => d.value - data[i].value)
  const result: LineDataPoint[] = []

  let avgGain = 0
  let avgLoss = 0

  // 첫 period의 평균 이익/손실
  for (let i = 0; i < period; i++) {
    if (changes[i] >= 0) avgGain += changes[i]
    else avgLoss += Math.abs(changes[i])
  }
  avgGain /= period
  avgLoss /= period

  // 첫 RSI
  const rs = avgLoss === 0 ? 100 : avgGain / avgLoss
  result.push({
    time: data[period].time,
    value: Math.round((100 - 100 / (1 + rs)) * 100) / 100,
  })

  for (let i = period; i < changes.length; i++) {
    const gain = changes[i] >= 0 ? changes[i] : 0
    const loss = changes[i] < 0 ? Math.abs(changes[i]) : 0
    avgGain = (avgGain * (period - 1) + gain) / period
    avgLoss = (avgLoss * (period - 1) + loss) / period

    const rsi = avgLoss === 0 ? 100 : 100 - 100 / (1 + avgGain / avgLoss)
    result.push({
      time: data[i + 1].time,
      value: Math.round(rsi * 100) / 100,
    })
  }
  return result
}

/**
 * MACD — 표준 기술적 분석 공식
 * 팔로워 수 시계열을 입력값으로 사용
 */
export function calculateMACD(
  data: LineDataPoint[],
  fastPeriod = 12,
  slowPeriod = 26,
  signalPeriod = 9
): { macd: LineDataPoint[]; signal: LineDataPoint[]; histogram: BarDataPoint[] } {
  const ema12 = calculateEMA(data, fastPeriod)
  const ema26 = calculateEMA(data, slowPeriod)

  // EMA12와 EMA26의 공통 시간 범위에서 MACD 계산
  const ema26Times = new Set(ema26.map((d) => d.time))
  const ema12Map = new Map(ema12.map((d) => [d.time, d.value]))

  const macdLine: LineDataPoint[] = ema26
    .filter((d) => ema12Map.has(d.time))
    .map((d) => ({
      time: d.time,
      value: Math.round(((ema12Map.get(d.time) ?? 0) - d.value) * 100) / 100,
    }))

  const signal = calculateEMA(macdLine, signalPeriod)
  const signalMap = new Map(signal.map((d) => [d.time, d.value]))

  const histogram: BarDataPoint[] = signal.map((d) => {
    const macdVal = macdLine.find((m) => m.time === d.time)?.value ?? 0
    const diff = Math.round((macdVal - d.value) * 100) / 100
    return {
      time: d.time,
      value: diff,
      color: diff >= 0 ? '#26a69a' : '#ef5350',
    }
  })

  return { macd: macdLine, signal, histogram }
}

/**
 * 볼린저 밴드 — 표준 기술적 분석 공식
 * 팔로워 수 시계열을 입력값으로 사용
 */
export function calculateBollingerBands(
  data: LineDataPoint[],
  period = 20,
  multiplier = 2
): { upper: LineDataPoint[]; middle: LineDataPoint[]; lower: LineDataPoint[] } {
  const middle = calculateSMA(data, period)
  const upper: LineDataPoint[] = []
  const lower: LineDataPoint[] = []

  for (let i = 0; i < middle.length; i++) {
    const dataIdx = i + period - 1
    const slice = data.slice(dataIdx - period + 1, dataIdx + 1).map((d) => d.value)
    const mean = middle[i].value
    const variance = slice.reduce((sum, v) => sum + Math.pow(v - mean, 2), 0) / period
    const stdDev = Math.sqrt(variance)

    upper.push({
      time: middle[i].time,
      value: Math.round((mean + multiplier * stdDev) * 100) / 100,
    })
    lower.push({
      time: middle[i].time,
      value: Math.round((mean - multiplier * stdDev) * 100) / 100,
    })
  }

  return { upper, middle, lower }
}

/**
 * MetricSnapshot 시계열 → 캔들스틱 데이터 (일 단위 집계)
 */
export function snapshotsToCandlestick(
  snapshots: { collected_at: string; followers_count: number | null }[]
): CandlestickDataPoint[] {
  const byDate = new Map<string, number[]>()

  for (const s of snapshots) {
    const date = s.collected_at.slice(0, 10)
    if (s.followers_count !== null) {
      if (!byDate.has(date)) byDate.set(date, [])
      byDate.get(date)!.push(s.followers_count)
    }
  }

  return Array.from(byDate.entries())
    .sort(([a], [b]) => a.localeCompare(b))
    .map(([date, values]) => ({
      time: date,
      open: values[0],
      high: Math.max(...values),
      low: Math.min(...values),
      close: values[values.length - 1],
    }))
}

/**
 * MetricSnapshot 시계열 → 거래량 데이터 (일 단위 인터랙션 합계)
 */
export function snapshotsToVolume(
  snapshots: {
    collected_at: string
    likes: number | null
    replies: number | null
    reposts: number | null
    quotes: number | null
  }[]
): BarDataPoint[] {
  const byDate = new Map<string, number>()

  for (const s of snapshots) {
    const date = s.collected_at.slice(0, 10)
    const total = (s.likes ?? 0) + (s.replies ?? 0) + (s.reposts ?? 0) + (s.quotes ?? 0)
    byDate.set(date, (byDate.get(date) ?? 0) + total)
  }

  return Array.from(byDate.entries())
    .sort(([a], [b]) => a.localeCompare(b))
    .map(([date, value]) => ({
      time: date,
      value,
      color: '#26a69a',
    }))
}
