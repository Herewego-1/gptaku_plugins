export default function OnboardingState() {
  return (
    <div className="flex flex-col items-center justify-center py-20 text-center">
      <div className="text-5xl mb-4">📈</div>
      <h2 className="text-xl font-semibold text-white mb-2">
        데이터 수집 중...
      </h2>
      <p className="text-gray-400 max-w-md">
        Threads 데이터를 모으고 있어요. 첫 차트는 <strong className="text-white">2일 후</strong>면
        볼 수 있어요.
      </p>
      <div className="mt-8 bg-[#0f1117] border border-gray-800 rounded-lg p-6 max-w-sm w-full text-left">
        <p className="text-xs text-gray-500 mb-3">수집 완료되면 이런 차트를 볼 수 있어요</p>
        <div className="space-y-2">
          {['팔로워 캔들스틱', '인터랙션 거래량', 'RSI 지수', 'MACD 모멘텀'].map((item) => (
            <div key={item} className="flex items-center gap-2">
              <div className="w-2 h-2 rounded-full bg-green-500/50" />
              <span className="text-sm text-gray-400">{item}</span>
            </div>
          ))}
        </div>
      </div>
      {/* 스켈레톤 UI */}
      <div className="mt-6 w-full max-w-2xl space-y-3">
        {[350, 150, 150].map((h, i) => (
          <div
            key={i}
            className="bg-[#0f1117] border border-gray-800 rounded-lg animate-pulse"
            style={{ height: h }}
          />
        ))}
      </div>
    </div>
  )
}
