-- supabase/migrations/20260512_001_initial_schema.sql
-- NOTE: users.id must equal auth.uid() — enforced by FK to auth.users(id).
-- Application must insert with explicit id = auth.uid() at signup.

CREATE EXTENSION IF NOT EXISTS "pgcrypto";

-- Users
CREATE TABLE users (
  id UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  created_at TIMESTAMP NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMP NOT NULL DEFAULT NOW(),
  timezone VARCHAR(64) NOT NULL DEFAULT 'Europe/Moscow',
  reminder_time TIME,
  reminder_enabled BOOLEAN NOT NULL DEFAULT false,
  onboarding_completed BOOLEAN NOT NULL DEFAULT false,
  erasure_requested_at TIMESTAMP
);

-- User identities (Telegram)
CREATE TABLE user_identities (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  provider VARCHAR(32) NOT NULL,
  provider_user_id VARCHAR(128) NOT NULL,
  created_at TIMESTAMP NOT NULL DEFAULT NOW(),
  UNIQUE(provider, provider_user_id)
);

-- Health records (PHQ-9 / GAD-7)
CREATE TABLE health_records (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  type VARCHAR(16) NOT NULL CHECK (type IN ('PHQ9','GAD7')),
  answers JSONB NOT NULL,
  score SMALLINT NOT NULL,
  severity VARCHAR(16) NOT NULL,
  created_at TIMESTAMP NOT NULL DEFAULT NOW()
);

-- Diary entries (CBT ABC model)
CREATE TABLE diary_entries (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  situation TEXT NOT NULL,
  automatic_thought TEXT NOT NULL,
  emotion VARCHAR(64) NOT NULL,
  emotion_intensity SMALLINT NOT NULL CHECK (emotion_intensity BETWEEN 1 AND 10),
  balanced_thought TEXT,
  is_draft BOOLEAN NOT NULL DEFAULT true,
  created_at TIMESTAMP NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMP NOT NULL DEFAULT NOW()
);

-- Daily check-ins
CREATE TABLE checkins (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  mood SMALLINT NOT NULL CHECK (mood BETWEEN 1 AND 5),
  note TEXT,
  checked_at DATE NOT NULL DEFAULT CURRENT_DATE,
  UNIQUE(user_id, checked_at)
);

-- Session stats
CREATE TABLE session_stats (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  session_type VARCHAR(32) NOT NULL,
  technique VARCHAR(64),
  duration_seconds INTEGER,
  completed BOOLEAN NOT NULL DEFAULT false,
  created_at TIMESTAMP NOT NULL DEFAULT NOW()
);

-- SOS techniques (static content, no user data)
CREATE TABLE techniques (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name VARCHAR(128) NOT NULL,
  type VARCHAR(32) NOT NULL,
  duration_minutes SMALLINT,
  steps JSONB NOT NULL,
  for_states TEXT[] NOT NULL,
  created_at TIMESTAMP NOT NULL DEFAULT NOW()
);

-- Sleep protocols
CREATE TABLE sleep_protocols (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name VARCHAR(128) NOT NULL,
  duration_minutes SMALLINT NOT NULL,
  technique_ids UUID[] NOT NULL,
  description TEXT,
  created_at TIMESTAMP NOT NULL DEFAULT NOW()
);

-- Cognitive shuffling words
CREATE TABLE shuffling_words (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  word VARCHAR(64) NOT NULL UNIQUE
);

ALTER TABLE techniques ADD CONSTRAINT techniques_name_unique UNIQUE (name);

-- Indexes
CREATE INDEX idx_diary_user_created ON diary_entries(user_id, created_at DESC);
CREATE INDEX idx_checkins_user_date ON checkins(user_id, checked_at DESC);
CREATE INDEX idx_session_stats_user ON session_stats(user_id, created_at DESC);
CREATE INDEX idx_user_identities_lookup ON user_identities(provider, provider_user_id);
CREATE INDEX idx_health_records_user ON health_records(user_id, created_at DESC);

-- Updated_at trigger
CREATE OR REPLACE FUNCTION update_updated_at()
RETURNS TRIGGER AS $$
BEGIN NEW.updated_at = NOW(); RETURN NEW; END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER trg_users_updated_at BEFORE UPDATE ON users
  FOR EACH ROW EXECUTE FUNCTION update_updated_at();
CREATE TRIGGER trg_diary_updated_at BEFORE UPDATE ON diary_entries
  FOR EACH ROW EXECUTE FUNCTION update_updated_at();
