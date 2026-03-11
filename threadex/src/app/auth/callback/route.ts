import { NextRequest, NextResponse } from 'next/server'
import { exchangeCodeForToken, exchangeForLongLivedToken } from '@/lib/threads/auth'
import { getUserProfile } from '@/lib/threads/api'
import { createClient } from '@/lib/supabase/server'

export async function GET(request: NextRequest) {
  const { searchParams } = request.nextUrl
  const code = searchParams.get('code')
  const error = searchParams.get('error')

  if (error || !code) {
    return NextResponse.redirect(new URL('/auth/login?error=oauth_failed', request.url))
  }

  try {
    const shortToken = await exchangeCodeForToken(code)
    const longToken = await exchangeForLongLivedToken(shortToken.access_token)
    const profile = await getUserProfile(longToken.access_token)

    const expiresAt = new Date()
    expiresAt.setSeconds(expiresAt.getSeconds() + longToken.expires_in)

    const supabase = await createClient()

    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const { data: user, error: userError } = await (supabase as any)
      .from('users')
      .upsert({
        threads_user_id: profile.id,
        username: profile.username,
        name: profile.name,
        profile_picture_url: profile.profile_picture_url,
        biography: profile.biography,
        access_token: longToken.access_token,
        token_expires_at: expiresAt.toISOString(),
      }, { onConflict: 'threads_user_id' })
      .select()
      .single()

    if (userError || !user) throw new Error('사용자 저장 실패')

    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    await (supabase as any).from('threads_accounts').upsert({
      user_id: user.id,
      threads_user_id: profile.id,
      username: profile.username,
      is_own_account: true,
      collection_status: 'active',
    }, { onConflict: 'user_id,threads_user_id' })

    return NextResponse.redirect(new URL('/dashboard', request.url))
  } catch (err) {
    console.error('OAuth 콜백 오류:', err)
    return NextResponse.redirect(new URL('/auth/login?error=server_error', request.url))
  }
}
