import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Threadex — Threads 계정 주식 차트 분석',
  description:
    '내 Threads 팔로워와 인터랙션을 주식 차트(캔들스틱, RSI, MACD)로 분석하는 웹 서비스',
  openGraph: {
    title: 'Threadex',
    description: 'Threads 계정을 주식 차트처럼 분석하세요',
    type: 'website',
  },
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ko" className="dark">
      <body className="bg-[#060a10] text-white antialiased">{children}</body>
    </html>
  )
}
