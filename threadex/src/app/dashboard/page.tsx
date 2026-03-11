'use client'

import { useState, useEffect } from 'react'
import { useSearchParams } from 'next/navigation'
import { Suspense } from 'react'
import dynamic from 'next/dynamic'
import IndexCard from '@/components/dashboard/IndexCard'
import PeriodSelector, { PERIODS } from '@/components/dashboard/PeriodSelector'
import OnboardingState from '@/components/dashboard/OnboardingState'
import type { DashboardData, ChartPeriod } from '@/types/charts'
import { generateMockDashboardData } from '@/lib/mock-data'

// 차트 컴포넌트는 클라이언트에서만 렌더링 (SSR 비호환)
const CandlestickChart = dynamic(() => import('@/components/charts/CandlestickChart'), {
  ssr: false,
  loading: () => <div className="bg-[#0f1117] rounded-lg h-[350px] animate-pulse" />,
})
const VolumeChart = dynamic(() => import('@/components/charts/VolumeChart'), {
  ssr: false,
  loading: () => <div className="bg-[#0f1117] rounded-lg h-[150px] animate-pulse" />,
})
const RSIChart = dynamic(() => import('@/components/charts/RSIChart'), {
  ssr: false,
  loading: () => <div className="bg-[#0f1117] rounded-lg h-[150px] animate-pulse" />,
})
const MACDChart = dynamic(() => import('@/components/charts/MACDChart'), {
  ssr: false,
  loading: () => <div className="bg-[#0f1117] rounded-lg h-[150px] animate-pulse" />,
})

function DashboardContent() {
  const searchParams = useSearchParams()
  const isMock = searchParams.get('mock') === '1' || !process.env.NEXT_PUBLIC_SUPABASE_URL

  const [period, setPeriod] = useState<ChartPeriod>(PERIODS[2]) // 1개월 기본
  const [data, setData] = useState<DashboardData | null>(null)
  const [loading, setLoading] = useState(true)
  const [hasData, setHasData] = useState(false)

  useEffect(() => {
    async function load() {
      setLoading(true)
      try {
        if (isMock) {
          const mock = generateMockDashboardData(period.days ?? 60)
          setData({
            candlestick: mock.candlestick,
            volume: mock.volume,
            ma5: mock.ma5,
            ma20: mock.ma20,
            ma60: mock.ma60,
            bollinger: mock.bollinger,
            rsi: mock.rsi,
            macd: mock.macd,
            influenceIndex: mock.influenceIndex,
          })
          setHasData(true)
        } else {
          // 실제 API 호출 (Supabase)
          const res = await fetch(`/api/dashboard?period=${period.value}`)
          if (!res.ok) throw new Error('데이터 로드 실패')
          const json = await res.json()
          setData(json.data)
          setHasData(json.hasData)
        }
      } catch (err) {
        console.error(err)
      } finally {
        setLoading(false)
      }
    }
    load()
  }, [period, isMock])

  return (
    <div className="min-h-screen bg-[#060a10] text-white">
      <header className="border-b border-gray-800 px-6 py-4 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <span className="text-xl font-bold">📈 Threadex</span>
          {isMock && (
            <span className="text-xs bg-yellow-500/10 text-yellow-400 border border-yellow-500/20 px-2 py-0.5 rounded">
              Demo 모드
            </span>
          )}
        </div>
        <a href="/posts" className="text-sm text-gray-400 hover:text-white transition-colors">
          게시물 분석 →
        </a>
      </header>

      <main className="max-w-5xl mx-auto px-4 py-6">
        {loading ? (
          <div className="space-y-4">
            <div className="bg-[#0f1117] rounded-lg h-24 animate-pulse" />
            <div className="bg-[#0f1117] rounded-lg h-[350px] animate-pulse" />
          </div>
        ) : !hasData ? (
          <OnboardingState />
        ) : data ? (
          <>
            {/* 상단: 지수 카드 + 기간 선택 */}
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-6">
              {data.influenceIndex && (
                <IndexCard
                  value={data.influenceIndex.current}
                  change={data.influenceIndex.change}
                  changePct={data.influenceIndex.changePct}
                />
              )}
              <PeriodSelector selected={period.value} onChange={setPeriod} />
            </div>

            {/* 차트 영역 */}
            <div className="space-y-3">
              <CandlestickChart
                candlestick={data.candlestick}
                ma5={data.ma5}
                ma20={data.ma20}
                ma60={data.ma60}
                bollinger={data.bollinger}
                height={350}
              />
              <VolumeChart volume={data.volume} height={150} />
              <RSIChart rsi={data.rsi} height={150} />
              <MACDChart
                macd={data.macd.macd}
                signal={data.macd.signal}
                histogram={data.macd.histogram}
                height={150}
              />
            </div>
          </>
        ) : null}
      </main>
    </div>
  )
}

export default function DashboardPage() {
  return (
    <Suspense fallback={<div className="min-h-screen bg-[#060a10]" />}>
      <DashboardContent />
    </Suspense>
  )
}
