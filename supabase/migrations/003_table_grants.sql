-- ==============================================================================
-- CodeForge Table & Schema Grants (Supabase Migration 003)
-- Grants explicit least-privilege table access to anon, authenticated, and
-- service_role so PostgREST & RLS policies work across all Supabase versions.
-- ==============================================================================

GRANT USAGE ON SCHEMA public TO anon, authenticated, service_role;

-- 1. Service role gets full backend access (used only server-side & in Edge Functions)
GRANT ALL PRIVILEGES ON ALL TABLES IN SCHEMA public TO service_role;
GRANT ALL PRIVILEGES ON ALL SEQUENCES IN SCHEMA public TO service_role;
GRANT EXECUTE ON ALL FUNCTIONS IN SCHEMA public TO service_role;

-- 2. Anonymous role: public catalog languages & topics only
REVOKE ALL ON ALL TABLES IN SCHEMA public FROM anon;
GRANT SELECT ON public.languages, public.topics TO anon;

-- 3. Authenticated student role: least-privilege grants (row isolation enforced by RLS)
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

-- Defense in depth: private solutions & MCQ answer keys remain strictly service_role only
REVOKE ALL ON public.question_solutions, public.practice_test_mcq_keys FROM anon, authenticated;

GRANT EXECUTE ON FUNCTION public.current_user_role(), public.is_admin() TO authenticated, service_role;
