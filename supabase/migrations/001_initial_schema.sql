-- ==============================================================================
-- CodeForge PostgreSQL Schema (Supabase Migration 001)
-- Covers profiles, languages, topics, questions, test_cases, question_solutions,
-- submissions, saved_code, bookmarks, practice_tests, and test attempts.
-- ==============================================================================

CREATE EXTENSION IF NOT EXISTS pgcrypto;

-- 1. Profiles (extends auth.users)
CREATE TABLE IF NOT EXISTS public.profiles (
  id UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  full_name TEXT NOT NULL DEFAULT 'Chitkara Student',
  email TEXT NOT NULL UNIQUE,
  roll_number TEXT DEFAULT '',
  semester TEXT DEFAULT '3rd Semester',
  university TEXT DEFAULT 'Chitkara University',
  role TEXT NOT NULL DEFAULT 'student' CHECK (role IN ('student', 'admin')),
  preferred_language TEXT NOT NULL DEFAULT 'Java',
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 2. Programming Languages
CREATE TABLE IF NOT EXISTS public.languages (
  id TEXT PRIMARY KEY,
  name TEXT NOT NULL UNIQUE,
  slug TEXT NOT NULL UNIQUE,
  judge0_id INTEGER NOT NULL,
  version_label TEXT NOT NULL,
  description TEXT NOT NULL DEFAULT '',
  is_active BOOLEAN NOT NULL DEFAULT TRUE,
  sort_order INTEGER NOT NULL DEFAULT 1
);

-- 3. Topics (language-specific curriculum modules)
CREATE TABLE IF NOT EXISTS public.topics (
  id TEXT PRIMARY KEY,
  language_id TEXT NOT NULL REFERENCES public.languages(id) ON DELETE CASCADE,
  name TEXT NOT NULL,
  slug TEXT NOT NULL,
  description TEXT NOT NULL DEFAULT '',
  sort_order INTEGER NOT NULL DEFAULT 1,
  UNIQUE (language_id, slug)
);

-- 4. Questions (public metadata, starter templates, locked header/footer)
CREATE TABLE IF NOT EXISTS public.questions (
  id TEXT PRIMARY KEY,
  language_id TEXT NOT NULL REFERENCES public.languages(id) ON DELETE RESTRICT,
  topic_id TEXT NOT NULL REFERENCES public.topics(id) ON DELETE RESTRICT,
  title TEXT NOT NULL,
  slug TEXT NOT NULL UNIQUE,
  difficulty TEXT NOT NULL CHECK (difficulty IN ('Easy', 'Medium', 'Hard')),
  marks INTEGER NOT NULL DEFAULT 5 CHECK (marks > 0),
  description TEXT NOT NULL,
  input_format TEXT NOT NULL DEFAULT '',
  output_format TEXT NOT NULL DEFAULT '',
  constraints TEXT NOT NULL DEFAULT '',
  sample_input TEXT NOT NULL DEFAULT '',
  sample_output TEXT NOT NULL DEFAULT '',
  sample_explanation TEXT NOT NULL DEFAULT '',
  function_signature TEXT NOT NULL DEFAULT '',
  starter_code TEXT NOT NULL,
  starter_codes JSONB NOT NULL DEFAULT '{}'::jsonb,
  locked_header TEXT NOT NULL DEFAULT '',
  locked_footer TEXT NOT NULL DEFAULT '',
  driver_mode TEXT NOT NULL DEFAULT 'function' CHECK (driver_mode IN ('function', 'oop', 'program')),
  hints JSONB NOT NULL DEFAULT '[]'::jsonb,
  is_published BOOLEAN NOT NULL DEFAULT TRUE,
  created_by UUID REFERENCES auth.users(id) ON DELETE SET NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 5. Test Cases (public + hidden; hidden rows protected via RLS)
CREATE TABLE IF NOT EXISTS public.test_cases (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  question_id TEXT NOT NULL REFERENCES public.questions(id) ON DELETE CASCADE,
  is_hidden BOOLEAN NOT NULL DEFAULT FALSE,
  stdin TEXT NOT NULL DEFAULT '',
  expected_output TEXT NOT NULL DEFAULT '',
  display_input TEXT NOT NULL DEFAULT '',
  explanation TEXT NOT NULL DEFAULT '',
  sort_order INTEGER NOT NULL DEFAULT 1
);

-- 6. Private Reference Solutions & Server-Side Trusted Drivers (service_role only)
CREATE TABLE IF NOT EXISTS public.question_solutions (
  question_id TEXT PRIMARY KEY REFERENCES public.questions(id) ON DELETE CASCADE,
  reference_solution TEXT NOT NULL,
  server_driver_template TEXT NOT NULL DEFAULT '',
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 7. Student Submissions (persisted evaluation results)
CREATE TABLE IF NOT EXISTS public.submissions (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  question_id TEXT NOT NULL REFERENCES public.questions(id) ON DELETE CASCADE,
  language TEXT NOT NULL,
  submitted_code TEXT NOT NULL,
  status TEXT NOT NULL,
  passed BOOLEAN NOT NULL DEFAULT FALSE,
  passed_count INTEGER NOT NULL DEFAULT 0,
  total_count INTEGER NOT NULL DEFAULT 0,
  execution_time_ms INTEGER,
  memory_kb INTEGER,
  compile_error TEXT DEFAULT '',
  runtime_error TEXT DEFAULT '',
  test_results JSONB NOT NULL DEFAULT '[]'::jsonb,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 8. Saved Code Drafts (CRUD per student, question, language)
CREATE TABLE IF NOT EXISTS public.saved_code (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  question_id TEXT NOT NULL REFERENCES public.questions(id) ON DELETE CASCADE,
  language TEXT NOT NULL,
  code TEXT NOT NULL,
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  UNIQUE (user_id, question_id, language)
);

-- 9. Bookmarks (CRUD per student)
CREATE TABLE IF NOT EXISTS public.bookmarks (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  question_id TEXT NOT NULL REFERENCES public.questions(id) ON DELETE CASCADE,
  note TEXT NOT NULL DEFAULT '',
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  UNIQUE (user_id, question_id)
);

-- 10. Practice Examinations
CREATE TABLE IF NOT EXISTS public.practice_tests (
  id TEXT PRIMARY KEY,
  title TEXT NOT NULL,
  description TEXT NOT NULL DEFAULT '',
  mode TEXT NOT NULL CHECK (mode IN ('ce_style', 'topic_mini', 'mixed')),
  language_id TEXT NOT NULL REFERENCES public.languages(id) ON DELETE RESTRICT,
  duration_minutes INTEGER NOT NULL DEFAULT 45 CHECK (duration_minutes > 0),
  total_marks INTEGER NOT NULL DEFAULT 25 CHECK (total_marks > 0),
  instructions JSONB NOT NULL DEFAULT '[]'::jsonb,
  is_published BOOLEAN NOT NULL DEFAULT TRUE,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 11. Practice Test Questions (MCQs and Coding Questions)
CREATE TABLE IF NOT EXISTS public.practice_test_questions (
  id TEXT PRIMARY KEY,
  test_id TEXT NOT NULL REFERENCES public.practice_tests(id) ON DELETE CASCADE,
  question_type TEXT NOT NULL CHECK (question_type IN ('mcq', 'coding')),
  question_id TEXT REFERENCES public.questions(id) ON DELETE SET NULL,
  mcq_prompt TEXT DEFAULT '',
  mcq_options JSONB DEFAULT '[]'::jsonb,
  marks INTEGER NOT NULL DEFAULT 1 CHECK (marks > 0),
  sort_order INTEGER NOT NULL DEFAULT 1
);

-- 12. Protected MCQ Answer Keys (service_role only, never exposed to students pre-submit)
CREATE TABLE IF NOT EXISTS public.practice_test_mcq_keys (
  test_question_id TEXT PRIMARY KEY REFERENCES public.practice_test_questions(id) ON DELETE CASCADE,
  correct_option_index INTEGER NOT NULL,
  explanation TEXT NOT NULL DEFAULT ''
);

-- 13. Student Examination Attempts
CREATE TABLE IF NOT EXISTS public.test_attempts (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  test_id TEXT NOT NULL REFERENCES public.practice_tests(id) ON DELETE CASCADE,
  status TEXT NOT NULL DEFAULT 'in_progress' CHECK (status IN ('in_progress', 'submitted', 'auto_submitted')),
  started_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  submitted_at TIMESTAMPTZ,
  time_spent_seconds INTEGER NOT NULL DEFAULT 0,
  earned_marks NUMERIC(6,2) NOT NULL DEFAULT 0,
  total_marks NUMERIC(6,2) NOT NULL DEFAULT 0,
  percentage NUMERIC(5,2) NOT NULL DEFAULT 0,
  breakdown JSONB NOT NULL DEFAULT '{}'::jsonb
);

-- 14. Student Examination Attempt Answers
CREATE TABLE IF NOT EXISTS public.test_attempt_answers (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  attempt_id UUID NOT NULL REFERENCES public.test_attempts(id) ON DELETE CASCADE,
  user_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  test_question_id TEXT NOT NULL REFERENCES public.practice_test_questions(id) ON DELETE CASCADE,
  selected_option_index INTEGER,
  submitted_code TEXT DEFAULT '',
  passed_test_cases INTEGER NOT NULL DEFAULT 0,
  total_test_cases INTEGER NOT NULL DEFAULT 0,
  awarded_marks NUMERIC(6,2) NOT NULL DEFAULT 0,
  evaluation_details JSONB NOT NULL DEFAULT '{}'::jsonb,
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  UNIQUE (attempt_id, test_question_id)
);

-- Indexes for common read patterns
CREATE INDEX IF NOT EXISTS idx_topics_language ON public.topics(language_id, sort_order);
CREATE INDEX IF NOT EXISTS idx_questions_lang_topic ON public.questions(language_id, topic_id, difficulty);
CREATE INDEX IF NOT EXISTS idx_test_cases_question ON public.test_cases(question_id, is_hidden, sort_order);
CREATE INDEX IF NOT EXISTS idx_submissions_user_created ON public.submissions(user_id, created_at DESC);
CREATE INDEX IF NOT EXISTS idx_submissions_user_question ON public.submissions(user_id, question_id, passed);
CREATE INDEX IF NOT EXISTS idx_saved_code_user ON public.saved_code(user_id, question_id);
CREATE INDEX IF NOT EXISTS idx_bookmarks_user ON public.bookmarks(user_id, created_at DESC);
CREATE INDEX IF NOT EXISTS idx_test_attempts_user ON public.test_attempts(user_id, started_at DESC);
CREATE INDEX IF NOT EXISTS idx_test_attempt_answers_attempt ON public.test_attempt_answers(attempt_id);

-- Automatic updated_at trigger helper
CREATE OR REPLACE FUNCTION public.set_updated_at()
RETURNS TRIGGER
LANGUAGE plpgsql
AS $$
BEGIN
  NEW.updated_at = NOW();
  RETURN NEW;
END;
$$;

DROP TRIGGER IF EXISTS trg_profiles_updated_at ON public.profiles;
CREATE TRIGGER trg_profiles_updated_at
  BEFORE UPDATE ON public.profiles
  FOR EACH ROW EXECUTE FUNCTION public.set_updated_at();

DROP TRIGGER IF EXISTS trg_questions_updated_at ON public.questions;
CREATE TRIGGER trg_questions_updated_at
  BEFORE UPDATE ON public.questions
  FOR EACH ROW EXECUTE FUNCTION public.set_updated_at();

DROP TRIGGER IF EXISTS trg_saved_code_updated_at ON public.saved_code;
CREATE TRIGGER trg_saved_code_updated_at
  BEFORE UPDATE ON public.saved_code
  FOR EACH ROW EXECUTE FUNCTION public.set_updated_at();

DROP TRIGGER IF EXISTS trg_test_attempt_answers_updated_at ON public.test_attempt_answers;
CREATE TRIGGER trg_test_attempt_answers_updated_at
  BEFORE UPDATE ON public.test_attempt_answers
  FOR EACH ROW EXECUTE FUNCTION public.set_updated_at();

-- Automatic profile provisioning on Supabase Auth user signup
CREATE OR REPLACE FUNCTION public.handle_new_user()
RETURNS TRIGGER
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
BEGIN
  INSERT INTO public.profiles (id, full_name, email, roll_number, semester, university, role)
  VALUES (
    NEW.id,
    COALESCE(NEW.raw_user_meta_data->>'full_name', split_part(NEW.email, '@', 1)),
    NEW.email,
    COALESCE(NEW.raw_user_meta_data->>'roll_number', ''),
    COALESCE(NEW.raw_user_meta_data->>'semester', '3rd Semester'),
    'Chitkara University',
    'student'
  )
  ON CONFLICT (id) DO NOTHING;
  RETURN NEW;
END;
$$;

DROP TRIGGER IF EXISTS on_auth_user_created ON auth.users;
CREATE TRIGGER on_auth_user_created
  AFTER INSERT ON auth.users
  FOR EACH ROW EXECUTE FUNCTION public.handle_new_user();
