export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[]

export interface Database {
  public: {
    Tables: {
      users: {
        Row: {
          id: string
          threads_user_id: string
          username: string
          name: string | null
          profile_picture_url: string | null
          biography: string | null
          access_token: string
          token_expires_at: string
          created_at: string
          updated_at: string
        }
        Insert: Omit<Database['public']['Tables']['users']['Row'], 'id' | 'created_at' | 'updated_at'>
        Update: Partial<Database['public']['Tables']['users']['Insert']>
      }
      threads_accounts: {
        Row: {
          id: string
          user_id: string
          threads_user_id: string
          username: string
          is_own_account: boolean
          last_collected_at: string | null
          collection_status: 'active' | 'paused' | 'error'
          created_at: string
        }
        Insert: Omit<Database['public']['Tables']['threads_accounts']['Row'], 'id' | 'created_at'>
        Update: Partial<Database['public']['Tables']['threads_accounts']['Insert']>
      }
      posts: {
        Row: {
          id: string
          account_id: string
          threads_media_id: string
          media_type: 'TEXT' | 'IMAGE' | 'VIDEO' | 'CAROUSEL_ALBUM'
          text: string | null
          permalink: string | null
          is_quote_post: boolean
          posted_at: string
          created_at: string
        }
        Insert: Omit<Database['public']['Tables']['posts']['Row'], 'id' | 'created_at'>
        Update: Partial<Database['public']['Tables']['posts']['Insert']>
      }
      metric_snapshots: {
        Row: {
          id: string
          account_id: string
          snapshot_type: 'account' | 'post'
          post_id: string | null
          followers_count: number | null
          views: number | null
          likes: number | null
          replies: number | null
          reposts: number | null
          quotes: number | null
          shares: number | null
          collected_at: string
        }
        Insert: Omit<Database['public']['Tables']['metric_snapshots']['Row'], 'id'>
        Update: Partial<Database['public']['Tables']['metric_snapshots']['Insert']>
      }
      influence_indices: {
        Row: {
          id: string
          account_id: string
          index_value: number
          index_change: number
          index_change_pct: number
          engagement_rate: number
          momentum: number | null
          weight_likes: number
          weight_replies: number
          weight_views: number
          weight_followers: number
          calculated_at: string
        }
        Insert: Omit<Database['public']['Tables']['influence_indices']['Row'], 'id'>
        Update: Partial<Database['public']['Tables']['influence_indices']['Insert']>
      }
    }
  }
}

export type User = Database['public']['Tables']['users']['Row']
export type ThreadsAccount = Database['public']['Tables']['threads_accounts']['Row']
export type Post = Database['public']['Tables']['posts']['Row']
export type MetricSnapshot = Database['public']['Tables']['metric_snapshots']['Row']
export type InfluenceIndex = Database['public']['Tables']['influence_indices']['Row']
