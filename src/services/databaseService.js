// ==============================================================================
// Unified Data Access Service (Supabase PostgreSQL + Local Evaluation Preview)
// Guarantees hidden test cases and reference solutions are never read on client.
// ==============================================================================

import { supabase, isSupabaseConfigured } from "../lib/supabaseClient";
import { LANGUAGES, TOPICS, resolveSubtopicHint, resolveTopicId } from "../data/curriculum";
import { CATALOG_META } from "../data/catalogMeta";
import { PRACTICE_TESTS, getPracticeTestById } from "../data/practiceTests";
import { EXAM_BLUEPRINTS, EXAM_BLUEPRINT_MAP } from "../data/examBlueprints";

const localKey = (userId, suffix) => `codeforge_v2_${suffix}_${userId || "anon"}`;

function readLocalJson(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
}

function writeLocalJson(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // Ignore quota errors cleanly
  }
}

const META_MAP = Object.fromEntries(CATALOG_META.map((q) => [q.id, q]));
let catalogCacheKey = null;
let catalogCachePromise = null;

export async function fetchCurriculumAndQuestions(localCustomQuestions = []) {
  const customNormalized = (localCustomQuestions || []).map((q) => {
    const tid = resolveTopicId(q.topicId);
    return {
      ...q,
      topicId: tid,
      topicName: TOPICS.find((t) => t.id === tid)?.name || q.topicName || "General",
      subtopic: q.subtopic || resolveSubtopicHint(q.topicId) || "Core"
    };
  });

  if (!isSupabaseConfigured || !supabase) {
    return {
      backendMode: "local_preview",
      languages: LANGUAGES,
      topics: TOPICS,
      questions: [...customNormalized, ...CATALOG_META]
    };
  }

  try {
    const { data: sessionData } = await supabase.auth.getSession();
    const userId = sessionData?.session?.user?.id || "anon";

    if (userId === "anon") {
      return {
        backendMode: "supabase_anon",
        languages: LANGUAGES,
        topics: TOPICS,
        questions: [...customNormalized, ...CATALOG_META]
      };
    }

    const nextKey = `${userId}:${customNormalized.map((q) => q.id).join(",")}`;
    if (catalogCacheKey === nextKey && catalogCachePromise) {
      return await catalogCachePromise;
    }

    catalogCacheKey = nextKey;
    catalogCachePromise = (async () => {
      const [{ data: langs }, { data: topics }, { data: questions }] = await Promise.all([
        supabase.from("languages").select("id, name, slug, judge0_id, version_label, description, is_active, sort_order").eq("is_active", true).order("sort_order"),
        supabase.from("topics").select("id, language_id, name, slug, description, sort_order").order("sort_order"),
        supabase.from("questions").select("id, title, language_id, topic_id, difficulty, marks").eq("is_published", true).order("created_at", { ascending: false })
      ]);

      const mergedTopics =
        topics?.length && topics.some((t) => t.id === "java-functions-recursion")
          ? topics.map(mapTopicRow)
          : TOPICS;

      if (!questions?.length) {
        return {
          backendMode: "supabase_empty_seed",
          languages: langs?.length ? langs.map(mapLanguageRow) : LANGUAGES,
          topics: mergedTopics,
          questions: [...customNormalized, ...CATALOG_META]
        };
      }

      const langMap = Object.fromEntries((langs || []).map((l) => [l.id, l]));
      const topicMap = Object.fromEntries(mergedTopics.map((t) => [t.id, t]));

      const mappedQuestions = questions.map((q) => {
        const normalizedTid = resolveTopicId(q.topic_id);
        const meta = META_MAP[q.id];
        return {
          id: q.id,
          title: q.title,
          languageId: q.language_id,
          language: langMap[q.language_id]?.name || meta?.language || "Java",
          topicId: normalizedTid,
          topicName: topicMap[normalizedTid]?.name || meta?.topicName || "General",
          subtopic: meta?.subtopic || resolveSubtopicHint(q.topic_id) || topicMap[normalizedTid]?.name || "Core",
          difficulty: q.difficulty,
          marks: q.marks || 5
        };
      });

      return {
        backendMode: "supabase",
        languages: langs?.length ? langs.map(mapLanguageRow) : LANGUAGES,
        topics: mergedTopics,
        questions: [...customNormalized, ...mappedQuestions]
      };
    })();

    return await catalogCachePromise;
  } catch {
    catalogCachePromise = null;
    return {
      backendMode: "supabase_error",
      languages: LANGUAGES,
      topics: TOPICS,
      questions: [...customNormalized, ...CATALOG_META]
    };
  }
}

function mapLanguageRow(row) {
  const local = LANGUAGES.find((l) => l.id === row.id);
  return {
    id: row.id,
    name: row.name,
    slug: row.slug,
    judge0Id: row.judge0_id,
    versionLabel: row.version_label,
    description: row.description,
    isActive: row.is_active,
    sortOrder: row.sort_order,
    fileExtension: local?.fileExtension || "Main.java",
    monacoLang: local?.monacoLang || row.id
  };
}

function mapTopicRow(row) {
  const local = TOPICS.find((t) => t.id === row.id);
  return {
    id: row.id,
    languageId: row.language_id,
    name: row.name,
    slug: row.slug,
    description: row.description,
    icon: row.icon || local?.icon || "code",
    difficultyRange: row.difficulty_range || local?.difficultyRange || "Easy - Hard",
    sortOrder: row.sort_order
  };
}

export async function fetchUserWorkspaceData(userId) {
  if (!userId) {
    return { submissions: [], bookmarks: [], savedCode: [], testAttempts: [] };
  }

  if (!isSupabaseConfigured || !supabase) {
    return {
      submissions: readLocalJson(localKey(userId, "submissions"), []),
      bookmarks: readLocalJson(localKey(userId, "bookmarks"), []),
      savedCode: readLocalJson(localKey(userId, "saved_code"), []),
      testAttempts: readLocalJson(localKey(userId, "test_attempts"), [])
    };
  }

  const [subRes, bmRes, scRes, taRes, gaRes] = await Promise.all([
    supabase
      .from("submissions")
      .select("*")
      .eq("user_id", userId)
      .order("created_at", { ascending: false })
      .limit(100),
    supabase.from("bookmarks").select("*").eq("user_id", userId).order("created_at", { ascending: false }),
    supabase.from("saved_code").select("*").eq("user_id", userId).order("updated_at", { ascending: false }),
    supabase.from("test_attempts").select("*").eq("user_id", userId).order("started_at", { ascending: false }),
    supabase
      .from("generated_exam_attempts")
      .select("*")
      .eq("user_id", userId)
      .order("started_at", { ascending: false })
      .then((res) => res)
      .catch(() => ({ data: [], error: null }))
  ]);

  const v1Attempts = (taRes.data || []).map((t) => ({
    id: t.id,
    testId: t.test_id,
    blueprintId: t.breakdown?.blueprintId || t.test_id,
    testTitle:
      t.breakdown?.testTitle ||
      EXAM_BLUEPRINT_MAP[t.breakdown?.blueprintId]?.title ||
      getPracticeTestById(t.test_id)?.title ||
      EXAM_BLUEPRINT_MAP[t.test_id]?.title ||
      t.test_id,
    mode: t.breakdown?.mode || getPracticeTestById(t.test_id)?.mode || "ce_style",
    isGenerated: Boolean(t.breakdown?.isGenerated),
    status: t.status,
    startedAt: t.started_at,
    submittedAt: t.submitted_at,
    timeSpentSeconds: t.time_spent_seconds,
    earnedMarks: Number(t.earned_marks),
    totalMarks: Number(t.total_marks),
    percentage: Number(t.percentage),
    breakdown: t.breakdown || {}
  }));

  const v2Attempts = (!gaRes?.error && Array.isArray(gaRes?.data) ? gaRes.data : []).map((g) => ({
    id: g.id,
    testId: g.blueprint_id,
    blueprintId: g.blueprint_id,
    testTitle: g.title || EXAM_BLUEPRINT_MAP[g.blueprint_id]?.title || g.blueprint_id,
    mode: g.mode || "ce_style",
    isGenerated: true,
    status: g.status,
    startedAt: g.started_at,
    submittedAt: g.submitted_at,
    timeSpentSeconds: g.time_spent_seconds,
    earnedMarks: Number(g.earned_marks || 0),
    totalMarks: Number(g.total_marks || 0),
    percentage: Number(g.percentage || 0),
    breakdown: g.breakdown || {}
  }));

  const mergedAttemptsMap = new Map();
  for (const att of [...v2Attempts, ...v1Attempts]) {
    if (!mergedAttemptsMap.has(att.id)) {
      mergedAttemptsMap.set(att.id, att);
    }
  }
  const mergedTestAttempts = [...mergedAttemptsMap.values()].sort(
    (a, b) => new Date(b.startedAt || 0).getTime() - new Date(a.startedAt || 0).getTime()
  );

  return {
    submissions: (subRes.data || []).map((s) => ({
      id: s.id,
      questionId: s.question_id,
      language: s.language,
      submittedCode: s.submitted_code,
      status: s.status,
      passed: s.passed,
      passedCount: s.passed_count,
      totalCount: s.total_count,
      executionTimeMs: s.execution_time_ms,
      memoryKb: s.memory_kb,
      compileError: s.compile_error,
      runtimeError: s.runtime_error,
      results: s.test_results || [],
      createdAt: s.created_at
    })),
    bookmarks: (bmRes.data || []).map((b) => ({
      id: b.id,
      questionId: b.question_id,
      note: b.note || "",
      createdAt: b.created_at
    })),
    savedCode: (scRes.data || []).map((c) => ({
      id: c.id,
      questionId: c.question_id,
      language: c.language,
      code: c.code,
      updatedAt: c.updated_at
    })),
    testAttempts: mergedTestAttempts
  };
}

export async function recordLocalOrRemoteSubmission(userId, submission) {
  const entry = {
    id: submission.id || `sub-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
    questionId: submission.questionId,
    questionTitle: submission.questionTitle || "",
    language: submission.language,
    submittedCode: submission.submittedCode,
    status: submission.status,
    passed: Boolean(submission.passed),
    passedCount: submission.passedCount || 0,
    totalCount: submission.totalCount || 0,
    executionTimeMs: submission.executionTimeMs || 0,
    memoryKb: submission.memoryKb || 0,
    compileError: submission.compileError || "",
    runtimeError: submission.runtimeError || "",
    results: submission.results || [],
    createdAt: submission.createdAt || new Date().toISOString()
  };

  if (isSupabaseConfigured && supabase && userId) {
    // Submissions are written strictly server-side by /api/submit or Edge Function
    // using service_role after Judge0 evaluation (RLS blocks forged client inserts).
    return entry;
  }

  if (!isSupabaseConfigured && userId) {
    const existing = readLocalJson(localKey(userId, "submissions"), []);
    writeLocalJson(localKey(userId, "submissions"), [entry, ...existing].slice(0, 150));
  }
  return entry;
}

export async function upsertSavedCodeDraft(userId, { questionId, language, code }) {
  const now = new Date().toISOString();
  if (isSupabaseConfigured && supabase && userId) {
    const { data, error } = await supabase
      .from("saved_code")
      .upsert(
        { user_id: userId, question_id: questionId, language, code, updated_at: now },
        { onConflict: "user_id,question_id,language" }
      )
      .select()
      .single();
    if (error) throw error;
    return {
      id: data.id,
      questionId: data.question_id,
      language: data.language,
      code: data.code,
      updatedAt: data.updated_at
    };
  }

  const key = localKey(userId, "saved_code");
  const list = readLocalJson(key, []);
  const idx = list.findIndex((item) => item.questionId === questionId && item.language === language);
  const record = {
    id: idx >= 0 ? list[idx].id : `draft-${Date.now()}`,
    questionId,
    language,
    code,
    updatedAt: now
  };
  const updated = idx >= 0 ? list.map((x, i) => (i === idx ? record : x)) : [record, ...list];
  writeLocalJson(key, updated);
  return record;
}

export async function deleteSavedCodeDraft(userId, { questionId, language }) {
  if (isSupabaseConfigured && supabase && userId) {
    const { error } = await supabase
      .from("saved_code")
      .delete()
      .eq("user_id", userId)
      .eq("question_id", questionId)
      .eq("language", language);
    if (error) throw error;
    return true;
  }

  const key = localKey(userId, "saved_code");
  const list = readLocalJson(key, []);
  writeLocalJson(
    key,
    list.filter((item) => !(item.questionId === questionId && item.language === language))
  );
  return true;
}

export async function toggleQuestionBookmark(userId, { questionId, note = "", shouldRemove = false }) {
  if (isSupabaseConfigured && supabase && userId) {
    if (shouldRemove) {
      const { error } = await supabase
        .from("bookmarks")
        .delete()
        .eq("user_id", userId)
        .eq("question_id", questionId);
      if (error) throw error;
      return { removed: true, questionId };
    }
    const { data, error } = await supabase
      .from("bookmarks")
      .upsert(
        { user_id: userId, question_id: questionId, note },
        { onConflict: "user_id,question_id" }
      )
      .select()
      .single();
    if (error) throw error;
    return {
      removed: false,
      bookmark: { id: data.id, questionId: data.question_id, note: data.note || "", createdAt: data.created_at }
    };
  }

  const key = localKey(userId, "bookmarks");
  const list = readLocalJson(key, []);
  if (shouldRemove) {
    writeLocalJson(key, list.filter((b) => b.questionId !== questionId));
    return { removed: true, questionId };
  }
  const existingIdx = list.findIndex((b) => b.questionId === questionId);
  const record = {
    id: existingIdx >= 0 ? list[existingIdx].id : `bm-${Date.now()}`,
    questionId,
    note,
    createdAt: new Date().toISOString()
  };
  const updated = existingIdx >= 0 ? list.map((b, i) => (i === existingIdx ? record : b)) : [record, ...list];
  writeLocalJson(key, updated);
  return { removed: false, bookmark: record };
}

export async function saveTestAttemptResult(userId, attempt) {
  const entry = {
    ...attempt,
    id: attempt.id || `att-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`
  };
  if (!isSupabaseConfigured && userId) {
    const key = localKey(userId, "test_attempts");
    const list = readLocalJson(key, []);
    writeLocalJson(key, [entry, ...list]);
  }
  return entry;
}

export async function fetchPracticeTestsCatalog() {
  if (!isSupabaseConfigured || !supabase) {
    return PRACTICE_TESTS;
  }
  try {
    const { data: sessionData } = await supabase.auth.getSession();
    if (!sessionData?.session?.user) {
      return PRACTICE_TESTS;
    }
    const [{ data: tests }, { data: tQuestions }] = await Promise.all([
      supabase.from("practice_tests").select("*").eq("is_published", true),
      supabase.from("practice_test_questions").select("*").order("sort_order")
    ]);
    if (!tests?.length) return PRACTICE_TESTS;
    const byTest = (tQuestions || []).reduce((acc, q) => {
      if (!acc[q.test_id]) acc[q.test_id] = [];
      acc[q.test_id].push({
        id: q.id,
        questionType: q.question_type,
        questionId: q.question_id,
        mcqPrompt: q.mcq_prompt,
        mcqOptions: q.mcq_options || [],
        marks: q.marks,
        sortOrder: q.sort_order
      });
      return acc;
    }, {});
    return tests.map((t) => {
      const localMatch = getPracticeTestById(t.id);
      return {
        id: t.id,
        title: t.title,
        description: localMatch?.description || t.description,
        mode: t.mode,
        modeLabel:
          t.mode === "ce_style"
            ? "25-Mark Practice Test"
            : t.mode === "topic_mini"
            ? "Topic Mini"
            : "Mixed Topic",
        languageId: t.language_id,
        language: t.language_id === "java" ? "Java" : t.language_id,
        durationMinutes: t.duration_minutes,
        totalMarks: t.total_marks,
        instructions: localMatch?.instructions?.length ? localMatch.instructions : t.instructions || [],
        questions: byTest[t.id] || []
      };
    });
  } catch {
    return PRACTICE_TESTS;
  }
}

async function buildApiHeaders() {
  const headers = { "Content-Type": "application/json" };
  if (isSupabaseConfigured && supabase) {
    try {
      const { data } = await supabase.auth.getSession();
      const token = data?.session?.access_token;
      if (token) headers.Authorization = `Bearer ${token}`;
    } catch {
      // Ignore header resolution error
    }
  }
  return headers;
}

function getExamsApiUrl() {
  const apiBase = (import.meta.env.VITE_EXECUTION_API_URL || "/api").replace(/\/+$/, "");
  return apiBase.endsWith("/api") || apiBase.includes("/functions/v1")
    ? `${apiBase}/exams`
    : `${apiBase}/api/exams`;
}

export async function startGeneratedExam(blueprintId, config = {}) {
  const headers = await buildApiHeaders();
  const res = await fetch(getExamsApiUrl(), {
    method: "POST",
    headers,
    body: JSON.stringify({ action: "start", blueprintId, config })
  });
  const data = await res.json().catch(() => ({}));
  if (!res.ok) throw new Error(data.error || "Unable to generate examination.");
  return data;
}

export async function loadGeneratedExamAttempt(attemptId) {
  const headers = await buildApiHeaders();
  const res = await fetch(`${getExamsApiUrl()}?attemptId=${encodeURIComponent(attemptId)}`, {
    method: "GET",
    headers
  });
  const data = await res.json().catch(() => ({}));
  if (!res.ok) throw new Error(data.error || "Unable to load active examination.");
  return data;
}

export async function saveGeneratedExamDraft(attemptId, answers) {
  try {
    const headers = await buildApiHeaders();
    await fetch(getExamsApiUrl(), {
      method: "POST",
      headers,
      body: JSON.stringify({ action: "draft", attemptId, answers })
    });
  } catch {
    // Non-blocking background draft sync
  }
}

export { EXAM_BLUEPRINTS };
