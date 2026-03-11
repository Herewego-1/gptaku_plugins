'use client'

import { useEffect, useState } from 'react'
import { useSearchParams } from 'next/navigation'
import { Suspense } from 'react'
import type { PostAnalyticsData } from '@/types/charts'
import { generateMockPosts } from '@/lib/mock-data'

function formatNumber(n: number): string {
  if (n >= 1000) return `${(n / 1000).toFixed(1)}K`
  return String(n)
}

function PostCard({ post }: { post: PostAnalyticsData }) {
  return (
    <div className="bg-[#0f1117] border border-gray-800 rounded-lg p-5 hover:border-gray-600 transition-colors">
      <div className="flex items-start justify-between gap-4">
        <div className="flex-1 min-w-0">
          <p className="text-sm text-gray-300 line-clamp-3">
            {post.text ?? '(미디어 게시물)'}
          </p>
          <p className="text-xs text-gray-600 mt-2">
            {new Date(post.posted_at).toLocaleDateString('ko-KR', {
              year: 'numeric', month: 'long', day: 'numeric',
            })}
          </p>
        </div>
        <a
          href={post.permalink ?? '#'}
          target="_blank"
          rel="noopener noreferrer"
          className="text-xs text-gray-500 hover:text-gray-300 shrink-0"
        >
          보기 →
        </a>
      </div>

      <div className="grid grid-cols-5 gap-3 mt-4 pt-4 border-t border-gray-800">
        {[
          { label: '조회', value: post.views },
          { label: '좋아요', value: post.likes },
          { label: '댓글', value: post.replies },
          { label: '리포스트', value: post.reposts },
          { label: '인터랙션', value: post.total_interactions },
        ].map(({ label, value }) => (
          <div key={label} className="text-center">
            <p className="text-base font-semibold text-white tabular-nums">
              {formatNumber(value)}
            </p>
            <p className="text-xs text-gray-500 mt-0.5">{label}</p>
          </div>
        ))}
      </div>
    </div>
  )
}

function PostsContent() {
  const searchParams = useSearchParams()
  const isMock = searchParams.get('mock') === '1' || !process.env.NEXT_PUBLIC_SUPABASE_URL

  const [posts, setPosts] = useState<PostAnalyticsData[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    async function load() {
      setLoading(true)
      try {
        if (isMock) {
          setPosts(generateMockPosts())
        } else {
          const res = await fetch('/api/posts')
          if (!res.ok) throw new Error('게시물 로드 실패')
          const json = await res.json()
          setPosts(json.posts)
        }
      } catch (err) {
        console.error(err)
      } finally {
        setLoading(false)
      }
    }
    load()
  }, [isMock])

  return (
    <div className="min-h-screen bg-[#060a10] text-white">
      <header className="border-b border-gray-800 px-6 py-4 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <a href="/dashboard" className="text-sm text-gray-400 hover:text-white">← 대시보드</a>
          <span className="text-lg font-semibold">게시물 분석</span>
          {isMock && (
            <span className="text-xs bg-yellow-500/10 text-yellow-400 border border-yellow-500/20 px-2 py-0.5 rounded">
              Demo
            </span>
          )}
        </div>
      </header>

      <main className="max-w-3xl mx-auto px-4 py-6">
        <p className="text-sm text-gray-500 mb-6">
          최근 게시물의 조회수, 좋아요, 댓글, 리포스트를 확인하세요.
        </p>

        {loading ? (
          <div className="space-y-4">
            {[1, 2, 3].map((i) => (
              <div key={i} className="bg-[#0f1117] rounded-lg h-40 animate-pulse" />
            ))}
          </div>
        ) : posts.length === 0 ? (
          <div className="text-center py-20 text-gray-500">
            아직 수집된 게시물이 없어요. 잠시 후 다시 확인해주세요.
          </div>
        ) : (
          <div className="space-y-4">
            {posts.map((post) => (
              <PostCard key={post.post_id} post={post} />
            ))}
          </div>
        )}
      </main>
    </div>
  )
}

export default function PostsPage() {
  return (
    <Suspense fallback={<div className="min-h-screen bg-[#060a10]" />}>
      <PostsContent />
    </Suspense>
  )
}
