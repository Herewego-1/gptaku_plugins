import { getAuthorizationUrl } from '@/lib/threads/auth'
import { redirect } from 'next/navigation'

export default function LoginPage() {
  async function handleLogin() {
    'use server'
    const state = crypto.randomUUID()
    const url = getAuthorizationUrl(state)
    redirect(url)
  }

  const isMockMode = !process.env.THREADS_APP_ID

  return (
    <div className="min-h-screen bg-[#060a10] flex items-center justify-center px-4">
      <div className="max-w-sm w-full text-center">
        <div className="text-5xl mb-6">📈</div>
        <h1 className="text-2xl font-bold text-white mb-2">Threadex</h1>
        <p className="text-gray-400 mb-8">
          내 Threads 계정을 주식 차트처럼 분석하세요
        </p>

        {isMockMode ? (
          <a
            href="/dashboard?mock=1"
            className="block w-full bg-white text-black font-medium py-3 px-6 rounded-lg hover:bg-gray-100 transition-colors"
          >
            데모로 체험하기 (Mock)
          </a>
        ) : (
          <form action={handleLogin}>
            <button
              type="submit"
              className="w-full bg-white text-black font-medium py-3 px-6 rounded-lg hover:bg-gray-100 transition-colors"
            >
              Threads로 로그인
            </button>
          </form>
        )}

        <p className="text-xs text-gray-600 mt-4">
          Threads API를 통해 데이터를 수집합니다. 게시물을 작성하거나 삭제하지 않아요.
        </p>
      </div>
    </div>
  )
}
