-- Threadex 초기 스키마
-- Phase 1: User, ThreadsAccount, Post, MetricSnapshot, InfluenceIndex

-- pg_cron 확장 (Supabase 대시보드에서 활성화 필요)
-- CREATE EXTENSION IF NOT EXISTS pg_cron;

-- UUID 확장
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- ============================================================
-- users 테이블
-- ============================================================
CREATE TABLE IF NOT EXISTS users (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  threads_user_id TEXT NOT NULL UNIQUE,
  username TEXT NOT NULL,
  name TEXT,
  profile_picture_url TEXT,
  biography TEXT,
  access_token TEXT NOT NULL, -- 암호화 권장: Supabase Vault
  token_expires_at TIMESTAMPTZ NOT NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- ============================================================
-- threads_accounts 테이블
-- ============================================================
CREATE TABLE IF NOT EXISTS threads_accounts (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  threads_user_id TEXT NOT NULL,
  username TEXT NOT NULL,
  is_own_account BOOLEAN NOT NULL DEFAULT true,
  last_collected_at TIMESTAMPTZ,
  collection_status TEXT NOT NULL DEFAULT 'active'
    CHECK (collection_status IN ('active', 'paused', 'error')),
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  UNIQUE (user_id, threads_user_id)
);

-- ============================================================
-- posts 테이블
-- ============================================================
CREATE TABLE IF NOT EXISTS posts (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  account_id UUID NOT NULL REFERENCES threads_accounts(id) ON DELETE CASCADE,
  threads_media_id TEXT NOT NULL UNIQUE,
  media_type TEXT NOT NULL CHECK (media_type IN ('TEXT', 'IMAGE', 'VIDEO', 'CAROUSEL_ALBUM')),
  text TEXT,
  permalink TEXT,
  is_quote_post BOOLEAN NOT NULL DEFAULT false,
  posted_at TIMESTAMPTZ NOT NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- ============================================================
-- metric_snapshots 테이블 (핵심 시계열 데이터)
-- ============================================================
CREATE TABLE IF NOT EXISTS metric_snapshots (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  account_id UUID NOT NULL REFERENCES threads_accounts(id) ON DELETE CASCADE,
  snapshot_type TEXT NOT NULL CHECK (snapshot_type IN ('account', 'post')),
  post_id UUID REFERENCES posts(id) ON DELETE CASCADE,
  followers_count INTEGER,
  views INTEGER,
  likes INTEGER,
  replies INTEGER,
  reposts INTEGER,
  quotes INTEGER,
  shares INTEGER,
  collected_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_metric_snapshots_account_collected
  ON metric_snapshots (account_id, collected_at DESC);

CREATE INDEX IF NOT EXISTS idx_metric_snapshots_post
  ON metric_snapshots (post_id, collected_at DESC);

-- ============================================================
-- influence_indices 테이블
-- ============================================================
CREATE TABLE IF NOT EXISTS influence_indices (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  account_id UUID NOT NULL REFERENCES threads_accounts(id) ON DELETE CASCADE,
  index_value NUMERIC(10, 4) NOT NULL,
  index_change NUMERIC(10, 4) NOT NULL DEFAULT 0,
  index_change_pct NUMERIC(10, 4) NOT NULL DEFAULT 0,
  engagement_rate NUMERIC(10, 4) NOT NULL DEFAULT 0,
  momentum NUMERIC(10, 4),
  weight_likes NUMERIC(4, 2) NOT NULL DEFAULT 0.40,
  weight_replies NUMERIC(4, 2) NOT NULL DEFAULT 0.30,
  weight_views NUMERIC(4, 2) NOT NULL DEFAULT 0.20,
  weight_followers NUMERIC(4, 2) NOT NULL DEFAULT 0.10,
  calculated_at DATE NOT NULL DEFAULT CURRENT_DATE,
  UNIQUE (account_id, calculated_at)
);

CREATE INDEX IF NOT EXISTS idx_influence_indices_account_date
  ON influence_indices (account_id, calculated_at DESC);

-- ============================================================
-- updated_at 자동 업데이트 트리거
-- ============================================================
CREATE OR REPLACE FUNCTION update_updated_at()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = NOW();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER users_updated_at
  BEFORE UPDATE ON users
  FOR EACH ROW EXECUTE FUNCTION update_updated_at();

-- ============================================================
-- Row Level Security (RLS)
-- ============================================================
ALTER TABLE users ENABLE ROW LEVEL SECURITY;
ALTER TABLE threads_accounts ENABLE ROW LEVEL SECURITY;
ALTER TABLE posts ENABLE ROW LEVEL SECURITY;
ALTER TABLE metric_snapshots ENABLE ROW LEVEL SECURITY;
ALTER TABLE influence_indices ENABLE ROW LEVEL SECURITY;

-- users: 본인 데이터만
CREATE POLICY "users_own_data" ON users
  FOR ALL USING (auth.uid()::text = id::text);

-- threads_accounts: 본인 소유 계정만
CREATE POLICY "accounts_own_data" ON threads_accounts
  FOR ALL USING (
    user_id IN (SELECT id FROM users WHERE auth.uid()::text = id::text)
  );

-- posts: 본인 계정의 게시물만
CREATE POLICY "posts_own_data" ON posts
  FOR ALL USING (
    account_id IN (
      SELECT ta.id FROM threads_accounts ta
      JOIN users u ON ta.user_id = u.id
      WHERE auth.uid()::text = u.id::text
    )
  );

-- metric_snapshots: 본인 계정의 스냅샷만
CREATE POLICY "snapshots_own_data" ON metric_snapshots
  FOR ALL USING (
    account_id IN (
      SELECT ta.id FROM threads_accounts ta
      JOIN users u ON ta.user_id = u.id
      WHERE auth.uid()::text = u.id::text
    )
  );

-- influence_indices: 본인 계정의 지수만
CREATE POLICY "indices_own_data" ON influence_indices
  FOR ALL USING (
    account_id IN (
      SELECT ta.id FROM threads_accounts ta
      JOIN users u ON ta.user_id = u.id
      WHERE auth.uid()::text = u.id::text
    )
  );

-- ============================================================
-- pg_cron 스케줄 (Supabase SQL Editor에서 수동 실행)
-- ============================================================
-- 4시간마다 데이터 수집 Edge Function 호출
-- SELECT cron.schedule(
--   'collect-threads-data',
--   '0 */4 * * *',
--   $$
--   SELECT net.http_post(
--     url := current_setting('app.supabase_url') || '/functions/v1/collect-data',
--     headers := jsonb_build_object(
--       'Content-Type', 'application/json',
--       'Authorization', 'Bearer ' || current_setting('app.service_role_key')
--     ),
--     body := '{}'::jsonb
--   );
--   $$
-- );
