'use client'

import type { ChartPeriod } from '@/types/charts'

const PERIODS: ChartPeriod[] = [
  { label: '1일', value: '1D', days: 1 },
  { label: '1주', value: '1W', days: 7 },
  { label: '1개월', value: '1M', days: 30 },
  { label: '전체', value: 'ALL', days: null },
]

interface PeriodSelectorProps {
  selected: ChartPeriod['value']
  onChange: (period: ChartPeriod) => void
}

export default function PeriodSelector({ selected, onChange }: PeriodSelectorProps) {
  return (
    <div className="flex gap-1 bg-[#1f2937] rounded-lg p-1">
      {PERIODS.map((period) => (
        <button
          key={period.value}
          onClick={() => onChange(period)}
          className={`px-3 py-1.5 rounded text-sm font-medium transition-colors ${
            selected === period.value
              ? 'bg-[#374151] text-white'
              : 'text-gray-400 hover:text-gray-200'
          }`}
        >
          {period.label}
        </button>
      ))}
    </div>
  )
}

export { PERIODS }
