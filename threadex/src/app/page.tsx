import Link from 'next/link'

const FEATURES = [
  { icon: '📈', title: '팔로워 캔들스틱', desc: '주가처럼 보이는 팔로워 추세' },
  { icon: '📊', title: '인터랙션 거래량', desc: '좋아요+댓글+리포스트 합산' },
  { icon: '〰️', title: 'RSI 참여율 지수', desc: '70 이상이면 바이럴 중' },
  { icon: '📉', title: 'MACD 모멘텀', desc: '팔로워 성장 속도와 방향' },
  { icon: '🎯', title: '영향력 지수', desc: '0~1000 단일 지수로 계정 파악' },
  { icon: '🔍', title: '게시물 분석', desc: '어떤 글이 성과를 냈는지 확인' },
]

const isMockMode = !process.env.THREADS_APP_ID

export default function HomePage() {
  return (
    <div className="min-h-screen bg-[#060a10] text-white">
      {/* 헤더 */}
      <header className="border-b border-gray-800 px-6 py-4">
        <span className="text-xl font-bold">📈 Threadex</span>
      </header>

      {/* 히어로 */}
      <section className="max-w-4xl mx-auto px-4 pt-20 pb-16 text-center">
        <h1 className="text-4xl sm:text-5xl font-bold leading-tight mb-6">
          내 Threads를{' '}
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-green-400 to-blue-500">
            주식 차트
          </span>
          처럼
        </h1>
        <p className="text-lg text-gray-400 max-w-2xl mx-auto mb-10">
          팔로워 추세, 인터랙션 거래량, RSI, MACD — 트레이더가 주식을 분석하듯
          내 Threads 계정을 분석하세요.
        </p>

        <div className="flex flex-col sm:flex-row gap-3 justify-center">
          {isMockMode ? (
            <Link
              href="/dashboard?mock=1"
              className="bg-white text-black font-medium py-3 px-8 rounded-lg hover:bg-gray-100 transition-colors"
            >
              데모 차트 보기 →
            </Link>
          ) : (
            <Link
              href="/auth/login"
              className="bg-white text-black font-medium py-3 px-8 rounded-lg hover:bg-gray-100 transition-colors"
            >
              Threads로 시작하기
            </Link>
          )}
          <Link
            href="/dashboard?mock=1"
            className="border border-gray-700 text-gray-300 font-medium py-3 px-8 rounded-lg hover:border-gray-500 hover:text-white transition-colors"
          >
            데모 먼저 보기
          </Link>
        </div>
      </section>

      {/* 기능 그리드 */}
      <section className="max-w-4xl mx-auto px-4 pb-20">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {FEATURES.map(({ icon, title, desc }) => (
            <div
              key={title}
              className="bg-[#0f1117] border border-gray-800 rounded-lg p-5 hover:border-gray-600 transition-colors"
            >
              <span className="text-2xl">{icon}</span>
              <h3 className="font-semibold mt-3 mb-1">{title}</h3>
              <p className="text-sm text-gray-400">{desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 주식 ↔ Threads 매핑 */}
      <section className="max-w-2xl mx-auto px-4 pb-20">
        <h2 className="text-xl font-semibold text-center mb-8 text-gray-300">
          주식 차트 개념 → Threads 데이터 매핑
        </h2>
        <div className="divide-y divide-gray-800 border border-gray-800 rounded-lg overflow-hidden">
          {[
            { stock: '주가 (캔들스틱)', threads: '팔로워 수' },
            { stock: '거래량', threads: '좋아요 + 댓글 + 리포스트 + 인용' },
            { stock: '이동평균선', threads: '팔로워 N일 평균' },
            { stock: 'RSI (과열/침체)', threads: '참여율 지수 (0~100)' },
            { stock: 'MACD', threads: '팔로워 모멘텀 (12일 EMA - 26일 EMA)' },
            { stock: '볼린저 밴드', threads: '팔로워 변동 범위 (20일 MA ± 2σ)' },
          ].map(({ stock, threads }) => (
            <div key={stock} className="grid grid-cols-2 text-sm">
              <div className="px-4 py-3 text-gray-400 bg-[#0f1117]">{stock}</div>
              <div className="px-4 py-3 text-white bg-[#060a10]">{threads}</div>
            </div>
          ))}
        </div>
      </section>

      <footer className="border-t border-gray-800 px-6 py-6 text-center text-xs text-gray-600">
        Threadex — Threads 계정 분석 서비스 · GPTaku Plugins 생태계
      </footer>
    </div>
  )
}
