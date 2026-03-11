export interface ThreadsUserProfile {
  id: string
  username: string
  name: string
  biography: string
  profile_picture_url: string
  followers_count: number
  threads_profile_audience_gender_age?: Record<string, number>
}

export interface ThreadsMedia {
  id: string
  media_type: 'TEXT' | 'IMAGE' | 'VIDEO' | 'CAROUSEL_ALBUM'
  text?: string
  permalink: string
  timestamp: string
  is_quote_post: boolean
  owner: {
    id: string
  }
}

export interface ThreadsInsights {
  data: Array<{
    name: 'views' | 'likes' | 'replies' | 'reposts' | 'quotes' | 'shares' | 'followers_count'
    values: Array<{
      value: number
      end_time: string
    }>
    period: 'day' | 'lifetime'
    title: string
  }>
}

export interface ThreadsOAuthTokenResponse {
  access_token: string
  token_type: string
  expires_in?: number
  user_id: string
}

export interface ThreadsLongLivedTokenResponse {
  access_token: string
  token_type: string
  expires_in: number
}

export interface CollectDataPayload {
  account_id: string
  threads_user_id: string
  access_token: string
}
