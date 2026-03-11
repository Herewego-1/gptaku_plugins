'use client'

import { useCallback } from 'react'
import { type IChartApi, LineSeries } from 'lightweight-charts'
import ChartContainer from './ChartContainer'
import type { LineDataPoint } from '@/types/charts'

interface RSIChartProps {
  rsi: LineDataPoint[]
  height?: number
}

export default function RSIChart({ rsi, height = 150 }: RSIChartProps) {
  const handleChartReady = useCallback(
    (chart: IChartApi) => {
      const rsiSeries = chart.addSeries(LineSeries, {
        color: '#a855f7',
        lineWidth: 2,
        title: 'RSI',
      })
      if (rsi.length > 0) {
        rsiSeries.setData(rsi)
        chart.timeScale().fitContent()

        const ob = chart.addSeries(LineSeries, {
          color: 'rgba(239, 83, 80, 0.5)',
          lineWidth: 1,
          lineStyle: 2,
        })
        ob.setData(rsi.map((d) => ({ time: d.time, value: 70 })))

        const os = chart.addSeries(LineSeries, {
          color: 'rgba(38, 166, 154, 0.5)',
          lineWidth: 1,
          lineStyle: 2,
        })
        os.setData(rsi.map((d) => ({ time: d.time, value: 30 })))
      }
    },
    [rsi]
  )

  return (
    <div className="bg-[#0f1117] rounded-lg p-4">
      <h3 className="text-sm font-medium text-gray-400 mb-3">
        RSI <span className="text-xs text-gray-600">(참여율 지수 — 70 과열 / 30 침체)</span>
      </h3>
      <ChartContainer onChartReady={handleChartReady} height={height} />
    </div>
  )
}
