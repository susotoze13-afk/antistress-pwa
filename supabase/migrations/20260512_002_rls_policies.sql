-- supabase/migrations/20260512_002_rls_policies.sql

ALTER TABLE users ENABLE ROW LEVEL SECURITY;
ALTER TABLE health_records ENABLE ROW LEVEL SECURITY;
ALTER TABLE diary_entries ENABLE ROW LEVEL SECURITY;
ALTER TABLE checkins ENABLE ROW LEVEL SECURITY;
ALTER TABLE session_stats ENABLE ROW LEVEL SECURITY;

-- Users: own row only
CREATE POLICY "users_own" ON users USING (id = auth.uid());

-- Health records: own data only
CREATE POLICY "health_records_own" ON health_records USING (user_id = auth.uid());

-- Diary: own data only
CREATE POLICY "diary_own" ON diary_entries USING (user_id = auth.uid());

-- Checkins: own data only
CREATE POLICY "checkins_own" ON checkins USING (user_id = auth.uid());

-- Session stats: own data only
CREATE POLICY "session_stats_own" ON session_stats USING (user_id = auth.uid());

-- Techniques: public read (SOS works without auth)
ALTER TABLE techniques ENABLE ROW LEVEL SECURITY;
CREATE POLICY "techniques_public_read" ON techniques FOR SELECT USING (true);

-- Sleep protocols: public read
ALTER TABLE sleep_protocols ENABLE ROW LEVEL SECURITY;
CREATE POLICY "sleep_protocols_public_read" ON sleep_protocols FOR SELECT USING (true);

-- Shuffling words: public read
ALTER TABLE shuffling_words ENABLE ROW LEVEL SECURITY;
CREATE POLICY "shuffling_words_public_read" ON shuffling_words FOR SELECT USING (true);

-- user_identities: service role only (no RLS policy = blocked for anon/authenticated)
ALTER TABLE user_identities ENABLE ROW LEVEL SECURITY;
