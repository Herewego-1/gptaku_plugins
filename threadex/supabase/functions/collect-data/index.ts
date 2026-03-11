import { createClient } from 'https://esm.sh/@supabase/supabase-js@2'

// Supabase Edge Function: 4시간마다 모든 활성 계정의 데이터 수집
Deno.serve(async (_req) => {
  const supabaseUrl = Deno.env.get('SUPABASE_URL')!
  const serviceKey = Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')!

  const supabase = createClient(supabaseUrl, serviceKey)

  // 활성 계정 목록 조회
  const { data: accounts, error } = await supabase
    .from('threads_accounts')
    .select('id, threads_user_id, user_id, users(access_token, token_expires_at)')
    .eq('collection_status', 'active')

  if (error) {
    return new Response(JSON.stringify({ error: error.message }), { status: 500 })
  }

  const results = []
  for (const account of accounts ?? []) {
    const user = Array.isArray(account.users) ? account.users[0] : account.users
    if (!user?.access_token) continue

    // 토큰 만료 확인
    const expiresAt = new Date(user.token_expires_at)
    if (expiresAt < new Date()) {
      await supabase
        .from('threads_accounts')
        .update({ collection_status: 'error' })
        .eq('id', account.id)
      results.push({ account_id: account.id, status: 'token_expired' })
      continue
    }

    try {
      // Next.js API Route를 통해 수집 트리거
      const appUrl = Deno.env.get('NEXT_PUBLIC_APP_URL') ?? 'http://localhost:3000'
      const res = await fetch(`${appUrl}/api/collect`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${serviceKey}`,
        },
        body: JSON.stringify({
          account_id: account.id,
          threads_user_id: account.threads_user_id,
          access_token: user.access_token,
        }),
      })
      results.push({ account_id: account.id, status: res.ok ? 'success' : 'failed' })
    } catch (e) {
      results.push({ account_id: account.id, status: 'error', message: String(e) })
    }

    // API 호출 간격 (1초)
    await new Promise((r) => setTimeout(r, 1000))
  }

  return new Response(JSON.stringify({ collected: results.length, results }), {
    headers: { 'Content-Type': 'application/json' },
  })
})
