'use client'

import { useEffect, useRef } from 'react'
import {
  createChart,
  type IChartApi,
  ColorType,
} from 'lightweight-charts'

interface ChartContainerProps {
  onChartReady: (chart: IChartApi, container: HTMLDivElement) => void
  height?: number
  className?: string
}

export default function ChartContainer({
  onChartReady,
  height = 300,
  className = '',
}: ChartContainerProps) {
  const containerRef = useRef<HTMLDivElement>(null)
  const chartRef = useRef<IChartApi | null>(null)

  useEffect(() => {
    if (!containerRef.current) return

    const chart = createChart(containerRef.current, {
      layout: {
        background: { type: ColorType.Solid, color: '#0f1117' },
        textColor: '#9ca3af',
      },
      grid: {
        vertLines: { color: '#1f2937' },
        horzLines: { color: '#1f2937' },
      },
      crosshair: {
        vertLine: { color: '#6b7280' },
        horzLine: { color: '#6b7280' },
      },
      timeScale: {
        borderColor: '#374151',
        timeVisible: true,
        secondsVisible: false,
      },
      rightPriceScale: {
        borderColor: '#374151',
      },
      width: containerRef.current.clientWidth,
      height,
    })
    chartRef.current = chart
    onChartReady(chart, containerRef.current)

    const resizeObserver = new ResizeObserver(() => {
      if (containerRef.current) {
        chart.applyOptions({ width: containerRef.current.clientWidth })
      }
    })
    resizeObserver.observe(containerRef.current)

    return () => {
      resizeObserver.disconnect()
      chart.remove()
      chartRef.current = null
    }
  }, [onChartReady, height])

  return <div ref={containerRef} className={`w-full ${className}`} style={{ height }} />
}
