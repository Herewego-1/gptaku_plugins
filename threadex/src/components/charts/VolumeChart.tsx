'use client'

import { useCallback } from 'react'
import { type IChartApi, HistogramSeries } from 'lightweight-charts'
import ChartContainer from './ChartContainer'
import type { BarDataPoint } from '@/types/charts'

interface VolumeChartProps {
  volume: BarDataPoint[]
  height?: number
}

export default function VolumeChart({ volume, height = 150 }: VolumeChartProps) {
  const handleChartReady = useCallback(
    (chart: IChartApi) => {
      const s = chart.addSeries(HistogramSeries, {
        color: '#26a69a',
        priceFormat: { type: 'volume' },
        priceScaleId: '',
      })
      if (volume.length > 0) {
        s.setData(volume)
        chart.timeScale().fitContent()
      }
    },
    [volume]
  )

  return (
    <div className="bg-[#0f1117] rounded-lg p-4">
      <h3 className="text-sm font-medium text-gray-400 mb-3">
        일간 인터랙션 <span className="text-xs text-gray-600">(거래량)</span>
      </h3>
      <ChartContainer onChartReady={handleChartReady} height={height} />
    </div>
  )
}
