'use client'

import { useCallback } from 'react'
import { type IChartApi, CandlestickSeries, LineSeries } from 'lightweight-charts'
import ChartContainer from './ChartContainer'
import type { CandlestickDataPoint, LineDataPoint } from '@/types/charts'

interface CandlestickChartProps {
  candlestick: CandlestickDataPoint[]
  ma5?: LineDataPoint[]
  ma20?: LineDataPoint[]
  ma60?: LineDataPoint[]
  bollinger?: {
    upper: LineDataPoint[]
    middle: LineDataPoint[]
    lower: LineDataPoint[]
  }
  height?: number
}

export default function CandlestickChart({
  candlestick,
  ma5,
  ma20,
  ma60,
  bollinger,
  height = 350,
}: CandlestickChartProps) {
  const handleChartReady = useCallback(
    (chart: IChartApi) => {
      const candleSeries = chart.addSeries(CandlestickSeries, {
        upColor: '#26a69a',
        downColor: '#ef5350',
        borderUpColor: '#26a69a',
        borderDownColor: '#ef5350',
        wickUpColor: '#26a69a',
        wickDownColor: '#ef5350',
      })
      if (candlestick.length > 0) candleSeries.setData(candlestick)

      if (ma5 && ma5.length > 0) {
        const s = chart.addSeries(LineSeries, { color: '#ef5350', lineWidth: 1, title: 'MA5' })
        s.setData(ma5)
      }
      if (ma20 && ma20.length > 0) {
        const s = chart.addSeries(LineSeries, { color: '#2196f3', lineWidth: 1, title: 'MA20' })
        s.setData(ma20)
      }
      if (ma60 && ma60.length > 0) {
        const s = chart.addSeries(LineSeries, { color: '#ff9800', lineWidth: 1, title: 'MA60' })
        s.setData(ma60)
      }
      if (bollinger) {
        const upper = chart.addSeries(LineSeries, {
          color: 'rgba(156, 163, 175, 0.5)',
          lineWidth: 1,
          lineStyle: 2,
          title: 'BB 상단',
        })
        upper.setData(bollinger.upper)
        const lower = chart.addSeries(LineSeries, {
          color: 'rgba(156, 163, 175, 0.5)',
          lineWidth: 1,
          lineStyle: 2,
          title: 'BB 하단',
        })
        lower.setData(bollinger.lower)
      }

      if (candlestick.length > 0) chart.timeScale().fitContent()
    },
    [candlestick, ma5, ma20, ma60, bollinger]
  )

  return (
    <div className="bg-[#0f1117] rounded-lg p-4">
      <h3 className="text-sm font-medium text-gray-400 mb-3">
        팔로워 추세 <span className="text-xs text-gray-600">(캔들스틱)</span>
      </h3>
      <ChartContainer onChartReady={handleChartReady} height={height} />
    </div>
  )
}
