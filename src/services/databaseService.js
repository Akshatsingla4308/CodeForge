// ==============================================================================
// Unified Data Access Service (Supabase PostgreSQL + Local Evaluation Preview)
// Guarantees hidden test cases and reference solutions are never read on client.
// ==============================================================================

import { supabase, isSupabaseConfigured } from "../lib/supabaseClient";
import { LANGUAGES, TOPICS } from "../data/curriculum";
import { PUBLIC_QUESTIONS } from "../data/publicQuestions";
import { PRACTICE_TESTS, getPracticeTestById } from "../data/practiceTests";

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

export async function fetchCurriculumAndQuestions(localCustomQuestions = []) {
  if (!isSupabaseConfigured || !supabase) {
    return {
      backendMode: "local_preview",
      languages: LANGUAGES,
      topics: TOPICS,
      questions: [...localCustomQuestions, ...PUBLIC_QUESTIONS]
    };
  }

  try {
    const { data: sessionData } = await supabase.auth.getSession();
    const isAuthenticated = Boolean(sessionData?.session?.user);

    const [{ data: langs }, { data: topics }] = await Promise.all([
      supabase.from("languages").select("*").eq("is_active", true).order("sort_order"),
      supabase.from("topics").select("*").order("sort_order")
    ]);

    if (!isAuthenticated) {
      return {
        backendMode: "supabase_anon",
        languages: langs?.length ? langs.map(mapLanguageRow) : LANGUAGES,
        topics: topics?.length ? topics.map(mapTopicRow) : TOPICS,
        questions: [...localCustomQuestions, ...PUBLIC_QUESTIONS]
      };
    }

    const [{ data: questions }, { data: pubCases }] = await Promise.all([
      supabase.from("questions").select("*").eq("is_published", true).order("created_at", { ascending: false }),
      supabase.from("test_cases").select("id, question_id, stdin, display_input, expected_output, explanation, sort_order").eq("is_hidden", false).order("sort_order")
    ]);

    if (!questions?.length) {
      return {
        backendMode: "supabase_empty_seed",
        languages: langs?.length ? langs.map(mapLanguageRow) : LANGUAGES,
        topics: topics?.length ? topics.map(mapTopicRow) : TOPICS,
        questions: [...localCustomQuestions, ...PUBLIC_QUESTIONS]
      };
    }

    const casesByQ = (pubCases || []).reduce((acc, tc) => {
      if (!acc[tc.question_id]) acc[tc.question_id] = [];
      acc[tc.question_id].push({
        id: tc.id,
        stdin: tc.stdin,
        displayInput: tc.display_input || tc.stdin,
        expectedOutput: tc.expected_output,
        explanation: tc.explanation
      });
      return acc;
    }, {});

    const langMap = Object.fromEntries((langs || []).map((l) => [l.id, l]));
    const topicMap = Object.fromEntries((topics || []).map((t) => [t.id, t]));

    const mappedQuestions = questions.map((q) => ({
      id: q.id,
      title: q.title,
      languageId: q.language_id,
      language: langMap[q.language_id]?.name || "Java",
      topicId: q.topic_id,
      topicName: topicMap[q.topic_id]?.name || "General",
      difficulty: q.difficulty,
      marks: q.marks,
      driverMode: q.driver_mode,
      description: q.description,
      inputFormat: q.input_format,
      outputFormat: q.output_format,
      constraints: q.constraints,
      sampleInput: q.sample_input,
      sampleOutput: q.sample_output,
      expectedOutput: q.sample_output,
      sampleExplanation: q.sample_explanation,
      functionSignature: q.function_signature,
      starterCode: q.starter_code,
      starterCodes: q.starter_codes || {},
      lockedHeader: q.locked_header,
      lockedFooter: q.locked_footer,
      hints: Array.isArray(q.hints) ? q.hints : [],
      publicTestCases: casesByQ[q.id] || []
    }));

    return {
      backendMode: "supabase",
      languages: langs?.length ? langs.map(mapLanguageRow) : LANGUAGES,
      topics: topics?.length ? topics.map(mapTopicRow) : TOPICS,
      questions: mappedQuestions
    };
  } catch {
    return {
      backendMode: "supabase_error",
      languages: LANGUAGES,
      topics: TOPICS,
      questions: [...localCustomQuestions, ...PUBLIC_QUESTIONS]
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
    monacoLang: local?.monacoLang || row.id,
    priority: local?.priority || "Track"
  };
}

function mapTopicRow(row) {
  return {
    id: row.id,
    languageId: row.language_id,
    name: row.name,
    slug: row.slug,
    description: row.description,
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

  const [subRes, bmRes, scRes, taRes] = await Promise.all([
    supabase
      .from("submissions")
      .select("*")
      .eq("user_id", userId)
      .order("created_at", { ascending: false })
      .limit(100),
    supabase.from("bookmarks").select("*").eq("user_id", userId).order("created_at", { ascending: false }),
    supabase.from("saved_code").select("*").eq("user_id", userId).order("updated_at", { ascending: false }),
    supabase.from("test_attempts").select("*").eq("user_id", userId).order("started_at", { ascending: false })
  ]);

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
    testAttempts: (taRes.data || []).map((t) => ({
      id: t.id,
      testId: t.test_id,
      testTitle: getPracticeTestById(t.test_id)?.title || t.test_id,
      status: t.status,
      startedAt: t.started_at,
      submittedAt: t.submitted_at,
      timeSpentSeconds: t.time_spent_seconds,
      earnedMarks: Number(t.earned_marks),
      totalMarks: Number(t.total_marks),
      percentage: Number(t.percentage),
      breakdown: t.breakdown || {}
    }))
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
