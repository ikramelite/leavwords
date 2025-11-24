-- ============================================
-- Feedback-Flow Complete Supabase Setup
-- Run this in Supabase SQL Editor
-- ============================================

-- Enable UUID extension
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- ============================================
-- TABLES
-- ============================================

-- Profiles table replaces custom users; auth handled by Supabase auth.users
CREATE TABLE IF NOT EXISTS profiles (
  user_id UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  name VARCHAR(255) DEFAULT '',
  last_name VARCHAR(255) DEFAULT '',
  phone VARCHAR(20) DEFAULT '',
  country VARCHAR(100) DEFAULT '',
  address TEXT DEFAULT '',
  company_name VARCHAR(255) DEFAULT '',
  occupation_title VARCHAR(255) DEFAULT '',
  api_key UUID UNIQUE NOT NULL DEFAULT uuid_generate_v4(),
  site_key UUID UNIQUE NOT NULL DEFAULT uuid_generate_v4(),
  allowed_domains TEXT[] DEFAULT '{}',
  plan_tier TEXT NOT NULL DEFAULT 'free',
  design_settings JSONB DEFAULT NULL,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS questions (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id UUID NOT NULL REFERENCES profiles(user_id) ON DELETE CASCADE,
  question_text TEXT NOT NULL,
  placeholder_text TEXT NOT NULL,
  question_type VARCHAR(50) DEFAULT 'multiple',
  is_active BOOLEAN DEFAULT true,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS feedback (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id UUID NOT NULL REFERENCES profiles(user_id) ON DELETE CASCADE,
  content TEXT NOT NULL,
  page_url TEXT NOT NULL,
  selected_questions TEXT[],
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS settings (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id UUID UNIQUE NOT NULL REFERENCES profiles(user_id) ON DELETE CASCADE,
  survey_question TEXT DEFAULT 'What stopped you from completing your purchase/signup today?',
  placeholder_text TEXT DEFAULT 'Your feedback is valuable...',
  close_button_enabled BOOLEAN DEFAULT false,
  close_button_behavior VARCHAR(20) DEFAULT 'simple',
  close_button_delay INTEGER DEFAULT 5,
  show_on_every_page_load BOOLEAN DEFAULT true,
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Support tickets table
CREATE TABLE IF NOT EXISTS support_tickets (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id UUID NOT NULL REFERENCES profiles(user_id) ON DELETE CASCADE,
  subject VARCHAR(200) NOT NULL,
  category VARCHAR(20) NOT NULL CHECK (category IN ('issue','billing','feature','other')),
  priority VARCHAR(20) NOT NULL CHECK (priority IN ('low','normal','high','urgent')),
  message TEXT NOT NULL,
  status VARCHAR(20) NOT NULL DEFAULT 'open',
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Add plan tier to profiles for feature gating and limits (idempotent for updates)
ALTER TABLE profiles
  ADD COLUMN IF NOT EXISTS plan_tier TEXT NOT NULL DEFAULT 'free';

-- ============================================
-- INDEXES
-- ============================================

CREATE INDEX IF NOT EXISTS idx_profiles_name ON profiles(name);
CREATE INDEX IF NOT EXISTS idx_profiles_last_name ON profiles(last_name);
CREATE INDEX IF NOT EXISTS idx_profiles_company ON profiles(company_name);
CREATE INDEX IF NOT EXISTS idx_questions_user_id ON questions(user_id);
CREATE INDEX IF NOT EXISTS idx_questions_active ON questions(user_id, is_active);
CREATE INDEX IF NOT EXISTS idx_feedback_user_id ON feedback(user_id);
CREATE INDEX IF NOT EXISTS idx_feedback_created ON feedback(created_at DESC);
CREATE INDEX IF NOT EXISTS idx_support_tickets_user ON support_tickets(user_id);
CREATE INDEX IF NOT EXISTS idx_support_tickets_created ON support_tickets(created_at DESC);

-- ============================================
-- FUNCTIONS
-- ============================================

CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = NOW();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- ============================================
-- TRIGGERS
-- ============================================

DROP TRIGGER IF EXISTS update_profiles_updated_at ON profiles;
CREATE TRIGGER update_profiles_updated_at BEFORE UPDATE ON profiles
  FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

DROP TRIGGER IF EXISTS update_questions_updated_at ON questions;
CREATE TRIGGER update_questions_updated_at BEFORE UPDATE ON questions
  FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

DROP TRIGGER IF EXISTS update_settings_updated_at ON settings;
CREATE TRIGGER update_settings_updated_at BEFORE UPDATE ON settings
  FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

-- ============================================
-- ============================================
-- Enable RLS to ensure only the backend (service role) or the owner can access tables by default.
-- Policies below allow the authenticated user (auth.uid()) to access their own rows.

ALTER TABLE profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE profiles FORCE ROW LEVEL SECURITY;

ALTER TABLE questions ENABLE ROW LEVEL SECURITY;
ALTER TABLE questions FORCE ROW LEVEL SECURITY;

ALTER TABLE feedback ENABLE ROW LEVEL SECURITY;
ALTER TABLE feedback FORCE ROW LEVEL SECURITY;

ALTER TABLE settings ENABLE ROW LEVEL SECURITY;
ALTER TABLE settings FORCE ROW LEVEL SECURITY;
ALTER TABLE support_tickets ENABLE ROW LEVEL SECURITY;
ALTER TABLE support_tickets FORCE ROW LEVEL SECURITY;

-- Minimal owner-only RLS policies (adjust as needed)
DO $$ BEGIN
  IF NOT EXISTS (
    SELECT 1 FROM pg_policies WHERE schemaname = 'public' AND tablename = 'profiles' AND policyname = 'profiles_owner_select'
  ) THEN
    CREATE POLICY profiles_owner_select ON profiles
      FOR SELECT USING (auth.uid() = user_id);
  END IF;
  IF NOT EXISTS (
    SELECT 1 FROM pg_policies WHERE schemaname = 'public' AND tablename = 'profiles' AND policyname = 'profiles_owner_update'
  ) THEN
    CREATE POLICY profiles_owner_update ON profiles
      FOR UPDATE USING (auth.uid() = user_id);
  END IF;
END $$;

DO $$ BEGIN
  IF NOT EXISTS (
    SELECT 1 FROM pg_policies WHERE schemaname = 'public' AND tablename = 'questions' AND policyname = 'questions_owner_all'
  ) THEN
    CREATE POLICY questions_owner_all ON questions
      USING (auth.uid() = user_id) WITH CHECK (auth.uid() = user_id);
  END IF;
END $$;

DO $$ BEGIN
  IF NOT EXISTS (
    SELECT 1 FROM pg_policies WHERE schemaname = 'public' AND tablename = 'feedback' AND policyname = 'feedback_owner_all'
  ) THEN
    CREATE POLICY feedback_owner_all ON feedback
      USING (auth.uid() = user_id) WITH CHECK (auth.uid() = user_id);
  END IF;
END $$;

DO $$ BEGIN
  IF NOT EXISTS (
    SELECT 1 FROM pg_policies WHERE schemaname = 'public' AND tablename = 'settings' AND policyname = 'settings_owner_all'
  ) THEN
    CREATE POLICY settings_owner_all ON settings
      USING (auth.uid() = user_id) WITH CHECK (auth.uid() = user_id);
  END IF;
END $$;

DO $$ BEGIN
  IF NOT EXISTS (
    SELECT 1 FROM pg_policies WHERE schemaname = 'public' AND tablename = 'support_tickets' AND policyname = 'support_tickets_owner_all'
  ) THEN
    CREATE POLICY support_tickets_owner_all ON support_tickets
      USING (auth.uid() = user_id) WITH CHECK (auth.uid() = user_id);
  END IF;
END $$;

-- ============================================
-- ============================================

-- Auto-create profile row when a new auth.user is confirmed (optional; keep using service key for server-side too)
CREATE OR REPLACE FUNCTION public.handle_new_user()
RETURNS trigger AS $$
BEGIN
  INSERT INTO public.profiles (user_id) VALUES (NEW.id)
  ON CONFLICT (user_id) DO NOTHING;
  RETURN NEW;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

DROP TRIGGER IF EXISTS on_auth_user_created ON auth.users;
CREATE TRIGGER on_auth_user_created
  AFTER INSERT ON auth.users
  FOR EACH ROW EXECUTE FUNCTION public.handle_new_user();

COMMENT ON TABLE profiles IS 'Per-user profile linked to auth.users';
COMMENT ON COLUMN profiles.site_key IS 'Unique key for secure embed script';
COMMENT ON COLUMN profiles.allowed_domains IS 'Domains allowed to use embed script';
COMMENT ON COLUMN profiles.design_settings IS 'Brand customization (colors, fonts, CSS)';
COMMENT ON COLUMN profiles.phone IS 'User phone number';
COMMENT ON COLUMN profiles.country IS 'User country';
COMMENT ON COLUMN profiles.address IS 'User address';
COMMENT ON COLUMN profiles.company_name IS 'User company or organization name';
COMMENT ON COLUMN profiles.last_name IS 'User last name';
COMMENT ON COLUMN profiles.occupation_title IS 'User occupation or job title';

COMMENT ON TABLE questions IS 'Survey questions shown in popup (all multiple-choice)';
COMMENT ON TABLE feedback IS 'User-submitted feedback from popups';
COMMENT ON TABLE settings IS 'Popup behavior settings (close button, frequency)';
COMMENT ON TABLE support_tickets IS 'Support inquiries created by users from Help Center';

-- ============================================
-- VERIFICATION
-- ============================================
-- Run these to verify setup:

-- Check tables exist
-- SELECT table_name FROM information_schema.tables 
-- WHERE table_schema = 'public' AND table_type = 'BASE TABLE';

-- Check users structure
-- SELECT column_name, data_type FROM information_schema.columns 
-- WHERE table_name = 'users';

-- Test query
-- SELECT COUNT(*) FROM users;

-- ============================================
-- DONE!
-- ============================================
-- Your Supabase database is ready for Feedback-Flow!

