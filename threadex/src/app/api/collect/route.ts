import { NextRequest, NextResponse } from 'next/server'
import { collectAccountData } from '@/lib/threads/collector'
import type { CollectDataPayload } from '@/types/threads'

export async function POST(request: NextRequest) {
  // Edge Function에서만 호출 가능 (서비스 키 검증)
  const authHeader = request.headers.get('Authorization')
  const serviceKey = process.env.SUPABASE_SERVICE_ROLE_KEY

  if (!authHeader || !serviceKey || authHeader !== `Bearer ${serviceKey}`) {
    return NextResponse.json({ error: '인증 실패' }, { status: 401 })
  }

  let payload: CollectDataPayload
  try {
    payload = await request.json()
  } catch {
    return NextResponse.json({ error: '잘못된 요청 형식' }, { status: 400 })
  }

  const { account_id, threads_user_id, access_token } = payload
  if (!account_id || !threads_user_id || !access_token) {
    return NextResponse.json({ error: '필수 파라미터 누락' }, { status: 400 })
  }

  try {
    await collectAccountData(account_id, threads_user_id, access_token)
    return NextResponse.json({ success: true })
  } catch (error) {
    console.error('데이터 수집 오류:', error)
    return NextResponse.json(
      { error: '데이터 수집 실패', detail: String(error) },
      { status: 500 }
    )
  }
}
