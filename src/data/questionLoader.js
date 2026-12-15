// ==============================================================================
// On-Demand Question Detail Loader (Zero Initial Bundle Bloat)
// Loads full descriptions, starterCode, locked wrappers & public test cases
// strictly when opening a coding workspace or unhydrated question.
// ==============================================================================

import { LANGUAGES, TOPICS, resolveSubtopicHint, resolveTopicId } from "./curriculum.js";
import { supabase, isSupabaseConfigured } from "../lib/supabaseClient.js";

const TOPIC_MAP = Object.fromEntries(TOPICS.map((t) => [t.id, t]));
const LANG_MAP = Object.fromEntries(LANGUAGES.map((l) => [l.id, l]));
const DETAIL_CACHE = new Map();
const INFLIGHT_CACHE = new Map();

function normalizeDetail(q) {
  if (!q) return null;
  const normalizedTopicId = resolveTopicId(q.topicId || q.topic_id);
  const topicObj = TOPIC_MAP[normalizedTopicId];
  const langObj = LANG_MAP[q.languageId || q.language_id];
  return {
    ...q,
    languageId: q.languageId || q.language_id || "java",
    language: q.language || langObj?.name || "Java",
    topicId: normalizedTopicId,
    topicName: topicObj?.name || q.topicName || "General",
    subtopic: q.subtopic || resolveSubtopicHint(q.topicId || q.topic_id) || topicObj?.name || "Core",
    hints: Array.isArray(q.hints) ? q.hints : [],
    publicTestCases: Array.isArray(q.publicTestCases) ? q.publicTestCases : []
  };
}

async function importPackByQuestionId(id) {
  if (id.startsWith("java-fun-") || id.startsWith("java-rec-")) {
    return (await import("./packs/javaPack1.js")).JAVA_PACK_1;
  }
  if (id.startsWith("java-arr-") || id.startsWith("java-str-")) {
    return (await import("./packs/javaPack2.js")).JAVA_PACK_2;
  }
  if (id.startsWith("java-oop-") || id.startsWith("java-adv-")) {
    return (await import("./packs/javaPack3.js")).JAVA_PACK_3;
  }
  if (id.startsWith("java-list-") || id.startsWith("java-set-") || id.startsWith("java-map-")) {
    return (await import("./packs/javaPack4.js")).JAVA_PACK_4;
  }
  if (id.startsWith("java-sq-") || id.startsWith("java-ss-") || id.startsWith("java-pat-")) {
    return (await import("./packs/javaPack5.js")).JAVA_PACK_5;
  }
  if (id.startsWith("py-")) {
    return (await import("./packs/pythonPack.js")).PYTHON_PACK;
  }
  if (id.startsWith("cpp-")) {
    return (await import("./packs/cppPack.js")).CPP_PACK;
  }
  if (id.startsWith("c-")) {
    return (await import("./packs/cPack.js")).C_PACK;
  }
  if (id.startsWith("js-")) {
    return (await import("./packs/jsPack.js")).JS_PACK;
  }

  const [coll, core, leg, multi] = await Promise.all([
    import("./javaQuestionsCollections.js"),
    import("./javaQuestionsCore.js"),
    import("./legacyQuestions.js"),
    import("./multiLangQuestions.js")
  ]);
  return [
    ...coll.JAVA_COLLECTIONS_QUESTIONS,
    ...core.JAVA_CORE_QUESTIONS,
    ...leg.LEGACY_QUESTIONS,
    ...multi.MULTI_LANG_QUESTIONS
  ];
}

export function isQuestionHydrated(q) {
  return Boolean(q && typeof q.starterCode === "string" && q.description !== undefined);
}

export async function loadQuestionDetail(questionId, candidateObj = null) {
  if (!questionId) return null;
  if (isQuestionHydrated(candidateObj) && Array.isArray(candidateObj.publicTestCases)) {
    return normalizeDetail(candidateObj);
  }
  if (DETAIL_CACHE.has(questionId)) {
    return DETAIL_CACHE.get(questionId);
  }
  if (INFLIGHT_CACHE.has(questionId)) {
    return INFLIGHT_CACHE.get(questionId);
  }

  const task = (async () => {
    try {
      if (isSupabaseConfigured && supabase) {
        const { data: sessionData } = await supabase.auth.getSession();
        if (sessionData?.session?.user) {
          const [{ data: row }, { data: pubCases }] = await Promise.all([
            supabase.from("questions").select("*").eq("id", questionId).maybeSingle(),
            supabase
              .from("test_cases")
              .select("id, stdin, display_input, expected_output, explanation, sort_order")
              .eq("question_id", questionId)
              .eq("is_hidden", false)
              .order("sort_order")
          ]);
          if (row) {
            const hydrated = normalizeDetail({
              id: row.id,
              title: row.title,
              languageId: row.language_id,
              language: LANG_MAP[row.language_id]?.name || "Java",
              topicId: row.topic_id,
              subtopic: row.subtopic || "",
              difficulty: row.difficulty,
              marks: row.marks,
              driverMode: row.driver_mode,
              description: row.description,
              inputFormat: row.input_format,
              outputFormat: row.output_format,
              constraints: row.constraints,
              sampleInput: row.sample_input,
              sampleOutput: row.sample_output,
              expectedOutput: row.sample_output,
              sampleExplanation: row.sample_explanation,
              functionSignature: row.function_signature,
              starterCode: row.starter_code,
              starterCodes: row.starter_codes || {},
              lockedHeader: row.locked_header,
              lockedFooter: row.locked_footer,
              hints: Array.isArray(row.hints) ? row.hints : [],
              publicTestCases: (pubCases || []).map((tc) => ({
                id: tc.id,
                stdin: tc.stdin,
                displayInput: tc.display_input || tc.stdin,
                expectedOutput: tc.expected_output,
                explanation: tc.explanation
              }))
            });
            DETAIL_CACHE.set(questionId, hydrated);
            return hydrated;
          }
        }
      }
    } catch {
      // Fallback to modular pack loader below
    }

    const pack = await importPackByQuestionId(questionId);
    const match = pack.find((item) => item.id === questionId);
    if (match) {
      const hydrated = normalizeDetail(match);
      DETAIL_CACHE.set(questionId, hydrated);
      return hydrated;
    }

    // Broad fallback across legacy packs if prefix heuristic missed
    const [coll, core, leg, multi] = await Promise.all([
      import("./javaQuestionsCollections.js"),
      import("./javaQuestionsCore.js"),
      import("./legacyQuestions.js"),
      import("./multiLangQuestions.js")
    ]);
    const fallbackMatch = [
      ...coll.JAVA_COLLECTIONS_QUESTIONS,
      ...core.JAVA_CORE_QUESTIONS,
      ...leg.LEGACY_QUESTIONS,
      ...multi.MULTI_LANG_QUESTIONS
    ].find((item) => item.id === questionId);
    if (fallbackMatch) {
      const hydrated = normalizeDetail(fallbackMatch);
      DETAIL_CACHE.set(questionId, hydrated);
      return hydrated;
    }

    return candidateObj ? normalizeDetail(candidateObj) : null;
  })().finally(() => {
    INFLIGHT_CACHE.delete(questionId);
  });

  INFLIGHT_CACHE.set(questionId, task);
  return task;
}
