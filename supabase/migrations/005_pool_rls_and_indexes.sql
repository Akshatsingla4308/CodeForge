-- ==============================================================================
-- CodeForge PostgreSQL Migration 005
-- Strict RLS policies for MCQ pools, server-generated exams, and exposure logs,
-- plus composite performance indexes for fast topic browsing & pool sampling.
-- Safe to run repeatedly (idempotent).
-- ==============================================================================

BEGIN;

ALTER TABLE public.mcq_pool ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.mcq_pool_keys ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.exam_blueprints ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.generated_exam_attempts ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.generated_exam_items ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.question_exposure ENABLE ROW LEVEL SECURITY;

-- 1. MCQ Pool: authenticated users can browse published prompts (never answers)
DROP POLICY IF EXISTS "Authenticated users read published mcqs" ON public.mcq_pool;
CREATE POLICY "Authenticated users read published mcqs"
  ON public.mcq_pool FOR SELECT
  TO authenticated
  USING (is_published = TRUE OR public.is_admin());

DROP POLICY IF EXISTS "Admins manage mcq pool" ON public.mcq_pool;
CREATE POLICY "Admins manage mcq pool"
  ON public.mcq_pool FOR ALL
  TO authenticated
  USING (public.is_admin())
  WITH CHECK (public.is_admin());

-- 2. MCQ Pool Keys: ZERO client policies (service_role only)

-- 3. Exam Blueprints: readable by authenticated students; admins manage
DROP POLICY IF EXISTS "Authenticated users read published blueprints" ON public.exam_blueprints;
CREATE POLICY "Authenticated users read published blueprints"
  ON public.exam_blueprints FOR SELECT
  TO authenticated
  USING (is_published = TRUE OR public.is_admin());

DROP POLICY IF EXISTS "Admins manage blueprints" ON public.exam_blueprints;
CREATE POLICY "Admins manage blueprints"
  ON public.exam_blueprints FOR ALL
  TO authenticated
  USING (public.is_admin())
  WITH CHECK (public.is_admin());

-- 4. Generated Exam Attempts & Items & Exposure: strictly SELECT-only for owner.
-- Creation and grading execute strictly on backend endpoints with service_role.
DROP POLICY IF EXISTS "Users read own generated attempts" ON public.generated_exam_attempts;
CREATE POLICY "Users read own generated attempts"
  ON public.generated_exam_attempts FOR SELECT
  TO authenticated
  USING (auth.uid() = user_id);

DROP POLICY IF EXISTS "Users read own generated exam items" ON public.generated_exam_items;
CREATE POLICY "Users read own generated exam items"
  ON public.generated_exam_items FOR SELECT
  TO authenticated
  USING (
    EXISTS (
      SELECT 1 FROM public.generated_exam_attempts ga
      WHERE ga.id = generated_exam_items.attempt_id
        AND ga.user_id = auth.uid()
    )
  );

DROP POLICY IF EXISTS "Users read own question exposure" ON public.question_exposure;
CREATE POLICY "Users read own question exposure"
  ON public.question_exposure FOR SELECT
  TO authenticated
  USING (auth.uid() = user_id);

-- 5. Least-privilege grants mirroring 003_table_grants.sql
GRANT ALL PRIVILEGES ON TABLE
  public.mcq_pool,
  public.mcq_pool_keys,
  public.exam_blueprints,
  public.generated_exam_attempts,
  public.generated_exam_items,
  public.question_exposure
TO service_role;

REVOKE ALL ON TABLE
  public.mcq_pool,
  public.mcq_pool_keys,
  public.exam_blueprints,
  public.generated_exam_attempts,
  public.generated_exam_items,
  public.question_exposure
FROM anon;

GRANT SELECT ON TABLE public.mcq_pool TO authenticated;
GRANT SELECT ON TABLE public.exam_blueprints TO authenticated;
GRANT SELECT ON TABLE public.generated_exam_attempts TO authenticated;
GRANT SELECT ON TABLE public.generated_exam_items TO authenticated;
GRANT SELECT ON TABLE public.question_exposure TO authenticated;

REVOKE ALL ON TABLE public.mcq_pool_keys FROM anon, authenticated;

-- 6. Performance Indexes for Topic Filtering, Pool Sampling & History Queries
CREATE INDEX IF NOT EXISTS idx_questions_pub_lang_topic_diff
  ON public.questions(language_id, topic_id, difficulty, is_published)
  WHERE is_published = TRUE;

CREATE INDEX IF NOT EXISTS idx_questions_subtopic
  ON public.questions(topic_id, subtopic);

CREATE INDEX IF NOT EXISTS idx_test_cases_public_order
  ON public.test_cases(question_id, sort_order)
  WHERE is_hidden = FALSE;

CREATE INDEX IF NOT EXISTS idx_mcq_pool_lookup
  ON public.mcq_pool(language_id, topic_id, difficulty, is_published)
  WHERE is_published = TRUE;

CREATE INDEX IF NOT EXISTS idx_gen_attempts_user_started
  ON public.generated_exam_attempts(user_id, started_at DESC);

CREATE INDEX IF NOT EXISTS idx_gen_items_attempt_order
  ON public.generated_exam_items(attempt_id, item_order);

CREATE INDEX IF NOT EXISTS idx_exposure_user_recent
  ON public.question_exposure(user_id, item_type, last_exposed_at DESC);

COMMIT;
