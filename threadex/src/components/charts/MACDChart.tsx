'use client'

import { useCallback } from 'react'
import { type IChartApi, LineSeries, HistogramSeries } from 'lightweight-charts'
import ChartContainer from './ChartContainer'
import type { LineDataPoint, BarDataPoint } from '@/types/charts'

interface MACDChartProps {
  macd: LineDataPoint[]
  signal: LineDataPoint[]
  histogram: BarDataPoint[]
  height?: number
}

export default function MACDChart({ macd, signal, histogram, height = 150 }: MACDChartProps) {
  const handleChartReady = useCallback(
    (chart: IChartApi) => {
      const hist = chart.addSeries(HistogramSeries, {
        color: '#26a69a',
        priceScaleId: 'hist',
      })
      if (histogram.length > 0) hist.setData(histogram)

      const macdS = chart.addSeries(LineSeries, { color: '#2196f3', lineWidth: 2, title: 'MACD' })
      if (macd.length > 0) macdS.setData(macd)

      const sigS = chart.addSeries(LineSeries, { color: '#ff9800', lineWidth: 1, title: 'Signal' })
      if (signal.length > 0) sigS.setData(signal)

      if (macd.length > 0) chart.timeScale().fitContent()
    },
    [macd, signal, histogram]
  )

  return (
    <div className="bg-[#0f1117] rounded-lg p-4">
      <h3 className="text-sm font-medium text-gray-400 mb-3">
        MACD <span className="text-xs text-gray-600">(팔로워 모멘텀)</span>
      </h3>
      <ChartContainer onChartReady={handleChartReady} height={height} />
    </div>
  )
}
