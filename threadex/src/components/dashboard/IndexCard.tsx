interface IndexCardProps {
  value: number
  change: number
  changePct: number
}

export default function IndexCard({ value, change, changePct }: IndexCardProps) {
  const isPositive = change >= 0

  return (
    <div className="bg-[#0f1117] rounded-lg p-6 border border-gray-800">
      <p className="text-sm text-gray-400 mb-1">영향력 지수</p>
      <p className="text-4xl font-bold text-white tabular-nums">
        {value.toFixed(1)}
      </p>
      <div className={`flex items-center gap-1 mt-2 text-sm ${isPositive ? 'text-green-400' : 'text-red-400'}`}>
        <span>{isPositive ? '▲' : '▼'}</span>
        <span className="font-medium tabular-nums">
          {Math.abs(change).toFixed(2)}
        </span>
        <span className="text-gray-500">
          ({isPositive ? '+' : ''}{changePct.toFixed(2)}%)
        </span>
        <span className="text-gray-600 ml-1">전일 대비</span>
      </div>
    </div>
  )
}
