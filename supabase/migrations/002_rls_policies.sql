-- ==============================================================================
-- CodeForge Row Level Security Policies (Supabase Migration 002)
-- Enforces strict tenant isolation, blocks client score/submission forgery,
-- and prevents hidden test cases, reference solutions, and MCQ keys from leaking.
-- ==============================================================================

ALTER TABLE public.profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.languages ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.topics ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.questions ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.test_cases ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.question_solutions ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.submissions ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.saved_code ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.bookmarks ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.practice_tests ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.practice_test_questions ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.practice_test_mcq_keys ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.test_attempts ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.test_attempt_answers ENABLE ROW LEVEL SECURITY;

-- Helper: safely inspect current user role without RLS recursion
CREATE OR REPLACE FUNCTION public.current_user_role()
RETURNS TEXT
LANGUAGE sql
STABLE
SECURITY DEFINER
SET search_path = public
AS $$
  SELECT role FROM public.profiles WHERE id = auth.uid();
$$;

-- Helper: check if current authenticated user is an admin
CREATE OR REPLACE FUNCTION public.is_admin()
RETURNS BOOLEAN
LANGUAGE sql
STABLE
SECURITY DEFINER
SET search_path = public
AS $$
  SELECT EXISTS (
    SELECT 1 FROM public.profiles
    WHERE id = auth.uid() AND role = 'admin'
  );
$$;

-- 1. Profiles: users can read and update only their own profile (cannot escalate role)
DROP POLICY IF EXISTS "Users read own profile" ON public.profiles;
CREATE POLICY "Users read own profile"
  ON public.profiles FOR SELECT
  TO authenticated
  USING (auth.uid() = id);

DROP POLICY IF EXISTS "Users insert own profile" ON public.profiles;
CREATE POLICY "Users insert own profile"
  ON public.profiles FOR INSERT
  TO authenticated
  WITH CHECK (auth.uid() = id AND role = 'student');

DROP POLICY IF EXISTS "Users update own profile" ON public.profiles;
CREATE POLICY "Users update own profile"
  ON public.profiles FOR UPDATE
  TO authenticated
  USING (auth.uid() = id)
  WITH CHECK (auth.uid() = id AND role = public.current_user_role());

-- 2. Languages & Topics: readable for catalog browsing
DROP POLICY IF EXISTS "Anyone can read active languages" ON public.languages;
CREATE POLICY "Anyone can read active languages"
  ON public.languages FOR SELECT
  TO anon, authenticated
  USING (is_active = TRUE);

DROP POLICY IF EXISTS "Anyone can read topics" ON public.topics;
CREATE POLICY "Anyone can read topics"
  ON public.topics FOR SELECT
  TO anon, authenticated
  USING (TRUE);

-- 3. Questions: authenticated students read published questions; admins can manage
DROP POLICY IF EXISTS "Authenticated users read published questions" ON public.questions;
CREATE POLICY "Authenticated users read published questions"
  ON public.questions FOR SELECT
  TO authenticated
  USING (is_published = TRUE OR public.is_admin());

DROP POLICY IF EXISTS "Admins manage questions" ON public.questions;
CREATE POLICY "Admins manage questions"
  ON public.questions FOR ALL
  TO authenticated
  USING (public.is_admin())
  WITH CHECK (public.is_admin());

-- 4. Test Cases: ONLY public test cases (is_hidden = false) for published questions!
DROP POLICY IF EXISTS "Authenticated users read public test cases" ON public.test_cases;
CREATE POLICY "Authenticated users read public test cases"
  ON public.test_cases FOR SELECT
  TO authenticated
  USING (
    is_hidden = FALSE
    AND EXISTS (
      SELECT 1 FROM public.questions q
      WHERE q.id = test_cases.question_id AND q.is_published = TRUE
    )
  );

-- 5. Question Solutions & MCQ Answer Keys: ZERO client policies (service_role only!)

-- 6. Submissions: SELECT-only for owning user; inserts happen strictly server-side
-- via /api/submit or execute-code Edge Function using service_role after Judge0 evaluation.
DROP POLICY IF EXISTS "Users read own submissions" ON public.submissions;
CREATE POLICY "Users read own submissions"
  ON public.submissions FOR SELECT
  TO authenticated
  USING (auth.uid() = user_id);

DROP POLICY IF EXISTS "Users insert own submissions" ON public.submissions;

-- 7. Saved Code Drafts: full CRUD strictly scoped to owner
DROP POLICY IF EXISTS "Users manage own saved code" ON public.saved_code;
CREATE POLICY "Users manage own saved code"
  ON public.saved_code FOR ALL
  TO authenticated
  USING (auth.uid() = user_id)
  WITH CHECK (auth.uid() = user_id);

-- 8. Bookmarks: full CRUD strictly scoped to owner
DROP POLICY IF EXISTS "Users manage own bookmarks" ON public.bookmarks;
CREATE POLICY "Users manage own bookmarks"
  ON public.bookmarks FOR ALL
  TO authenticated
  USING (auth.uid() = user_id)
  WITH CHECK (auth.uid() = user_id);

-- 9. Practice Tests & Test Questions: readable by authenticated students
DROP POLICY IF EXISTS "Authenticated users read published tests" ON public.practice_tests;
CREATE POLICY "Authenticated users read published tests"
  ON public.practice_tests FOR SELECT
  TO authenticated
  USING (is_published = TRUE OR public.is_admin());

DROP POLICY IF EXISTS "Authenticated users read test questions" ON public.practice_test_questions;
CREATE POLICY "Authenticated users read test questions"
  ON public.practice_test_questions FOR SELECT
  TO authenticated
  USING (
    EXISTS (
      SELECT 1 FROM public.practice_tests pt
      WHERE pt.id = practice_test_questions.test_id AND pt.is_published = TRUE
    )
  );

-- 10. Test Attempts & Attempt Answers: SELECT-only for owner; scores and attempts
-- are written strictly server-side via /api/submit-test or submit-test Edge Function.
DROP POLICY IF EXISTS "Users manage own test attempts" ON public.test_attempts;
DROP POLICY IF EXISTS "Users read own test attempts" ON public.test_attempts;
CREATE POLICY "Users read own test attempts"
  ON public.test_attempts FOR SELECT
  TO authenticated
  USING (auth.uid() = user_id);

DROP POLICY IF EXISTS "Users manage own test attempt answers" ON public.test_attempt_answers;
DROP POLICY IF EXISTS "Users read own test attempt answers" ON public.test_attempt_answers;
CREATE POLICY "Users read own test attempt answers"
  ON public.test_attempt_answers FOR SELECT
  TO authenticated
  USING (auth.uid() = user_id);

-- Explicit least-privilege schema and table grants
GRANT USAGE ON SCHEMA public TO anon, authenticated, service_role;
GRANT ALL PRIVILEGES ON ALL TABLES IN SCHEMA public TO service_role;
GRANT ALL PRIVILEGES ON ALL SEQUENCES IN SCHEMA public TO service_role;
GRANT EXECUTE ON ALL FUNCTIONS IN SCHEMA public TO service_role;

REVOKE ALL ON ALL TABLES IN SCHEMA public FROM anon;
GRANT SELECT ON public.languages, public.topics TO anon;

REVOKE ALL ON ALL TABLES IN SCHEMA public FROM authenticated;
GRANT SELECT ON
  public.languages,
  public.topics,
  public.questions,
  public.test_cases,
  public.practice_tests,
  public.practice_test_questions,
  public.submissions,
  public.test_attempts,
  public.test_attempt_answers
TO authenticated;
GRANT SELECT, INSERT, UPDATE ON public.profiles TO authenticated;
GRANT SELECT, INSERT, UPDATE, DELETE ON public.saved_code, public.bookmarks TO authenticated;
GRANT INSERT, UPDATE, DELETE ON public.questions TO authenticated;
REVOKE ALL ON public.question_solutions, public.practice_test_mcq_keys FROM anon, authenticated;
GRANT EXECUTE ON FUNCTION public.current_user_role(), public.is_admin() TO authenticated, service_role;
