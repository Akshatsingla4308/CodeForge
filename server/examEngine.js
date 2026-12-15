// ==============================================================================
// Server-Side Dynamic Examination Generator & Exposure Tracker
// Guarantees:
// - Trusted server-side random selection from verified coding + MCQ pools
// - Zero duplicate questions inside a single exam
// - Anti-repetition prioritization against recently attempted / exposed items
// - Fixed persistent snapshot per attemptId across browser reloads
// - Never exposes MCQ answer keys or hidden test cases pre-submission
// ==============================================================================

import crypto from "node:crypto";
import { LANGUAGES, TOPICS } from "../src/data/curriculum.js";
import { PUBLIC_QUESTIONS } from "../src/data/publicQuestions.js";
import { MCQ_POOL } from "../src/data/mcqPool.js";
import { EXAM_BLUEPRINT_MAP } from "../src/data/examBlueprints.js";
import { PRIVATE_QUESTION_SOLUTIONS } from "./privateBank.js";
import { MCQ_POOL_KEYS } from "./packs/mcqPoolKeys.js";

const LANGUAGE_MAP = Object.fromEntries(LANGUAGES.map((l) => [l.id, l]));
const PUBLIC_MAP = Object.fromEntries(PUBLIC_QUESTIONS.map((q) => [q.id, q]));
const IN_MEMORY_ATTEMPTS = new Map();

export function markMemoryAttemptSubmitted(attemptId, record) {
  const cur = IN_MEMORY_ATTEMPTS.get(attemptId);
  if (cur) {
    IN_MEMORY_ATTEMPTS.set(attemptId, {
      ...cur,
      status: record.status,
      isSubmitted: true,
      result: record
    });
  }
}

function shuffleArray(items, rng = Math.random) {
  const arr = items.slice();
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(rng() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

/**
 * Picks up to `count` items from `candidates`, strongly preferring unexposed
 * items and spreading picks evenly across distinct topics before falling back
 * to previously attempted items (never repeating within one attempt).
 */
function pickBalancedUnique({
  candidates,
  count,
  alreadySelectedIds,
  recentIdsSet,
  topicWeights = null,
  rng = Math.random
}) {
  const available = candidates.filter((item) => !alreadySelectedIds.has(item.id));
  if (available.length === 0 || count <= 0) {
    return { picked: [], usedExhaustedFallback: false };
  }

  const freshPool = available.filter((item) => !recentIdsSet.has(item.id));
  const stalePool = available.filter((item) => recentIdsSet.has(item.id));

  const pickFromTier = (pool, needed) => {
    if (needed <= 0 || pool.length === 0) return [];
    const byTopic = new Map();
    for (const item of shuffleArray(pool, rng)) {
      const k = item.topicId || "general";
      if (!byTopic.has(k)) byTopic.set(k, []);
      byTopic.get(k).push(item);
    }
    const topicKeys = shuffleArray([...byTopic.keys()], rng);
    if (topicWeights) {
      topicKeys.sort((a, b) => (topicWeights.get(a) || 0) - (topicWeights.get(b) || 0));
    }

    const result = [];
    let madeProgress = true;
    while (result.length < needed && madeProgress) {
      madeProgress = false;
      for (const tk of topicKeys) {
        if (result.length >= needed) break;
        const bucket = byTopic.get(tk);
        if (bucket && bucket.length > 0) {
          result.push(bucket.pop());
          madeProgress = true;
        }
      }
    }
    return result;
  };

  const pickedFresh = pickFromTier(freshPool, count);
  let pickedStale = [];
  let usedExhaustedFallback = false;
  if (pickedFresh.length < count && stalePool.length > 0) {
    pickedStale = pickFromTier(stalePool, count - pickedFresh.length);
    if (pickedStale.length > 0) usedExhaustedFallback = true;
  }

  const combined = [...pickedFresh, ...pickedStale];
  for (const item of combined) alreadySelectedIds.add(item.id);
  return { picked: combined, usedExhaustedFallback };
}

export function normalizeExamConfig(blueprintId = "bp-ce-style", rawConfig = {}) {
  const bp = EXAM_BLUEPRINT_MAP[blueprintId] || EXAM_BLUEPRINT_MAP["bp-ce-style"];
  const languageId = LANGUAGE_MAP[rawConfig.languageId]?.id || bp.languageId || "java";
  const langObj = LANGUAGE_MAP[languageId];

  const validLangTopics = new Set(
    TOPICS.filter((t) => t.languageId === languageId).map((t) => t.id)
  );
  const requestedTopics = Array.isArray(rawConfig.topicIds)
    ? rawConfig.topicIds.filter((tid) => validLangTopics.has(tid))
    : [];
  const topicIds =
    requestedTopics.length > 0
      ? requestedTopics
      : bp.topicIds.filter((tid) => validLangTopics.has(tid));

  const allowedDifficulties = new Set(["Mixed", "Easy", "Medium", "Hard"]);
  const difficulty = allowedDifficulties.has(rawConfig.difficulty)
    ? rawConfig.difficulty
    : bp.difficulty || "Mixed";

  let codingCount = Number.isFinite(Number(rawConfig.codingCount))
    ? Math.max(0, Math.min(8, Math.round(Number(rawConfig.codingCount))))
    : bp.codingCount;
  let mcqCount = Number.isFinite(Number(rawConfig.mcqCount))
    ? Math.max(0, Math.min(12, Math.round(Number(rawConfig.mcqCount))))
    : bp.mcqCount;

  // MCQs currently exist for Java pool only; zero out cleanly for non-Java custom tests
  if (languageId !== "java") {
    mcqCount = 0;
  }
  if (codingCount === 0 && mcqCount === 0) {
    codingCount = 1;
  }

  let codingSlots = Array.isArray(bp.codingSlots) && !rawConfig.codingCount ? bp.codingSlots : null;
  if (!codingSlots || codingSlots.length !== codingCount) {
    codingSlots = [];
    for (let i = 0; i < codingCount; i++) {
      if (difficulty !== "Mixed") {
        codingSlots.push({
          marks: difficulty === "Hard" ? 10 : 5,
          difficulties: [difficulty]
        });
      } else if (codingCount >= 3 && i === codingCount - 1) {
        codingSlots.push({ marks: 10, difficulties: ["Hard", "Medium"] });
      } else if (i % 2 === 0) {
        codingSlots.push({ marks: 5, difficulties: ["Easy", "Medium"] });
      } else {
        codingSlots.push({ marks: 5, difficulties: ["Medium", "Easy"] });
      }
    }
  }

  const durationMinutes = Number.isFinite(Number(rawConfig.durationMinutes))
    ? Math.max(10, Math.min(180, Math.round(Number(rawConfig.durationMinutes))))
    : bp.durationMinutes || 45;

  const customTitle =
    typeof rawConfig.title === "string" && rawConfig.title.trim()
      ? rawConfig.title.trim().slice(0, 80)
      : null;

  const title =
    bp.mode === "topic_practice" && topicIds.length === 1
      ? `${langObj.name} Topic Test: ${TOPICS.find((t) => t.id === topicIds[0])?.name || topicIds[0]}`
      : bp.mode === "coding_sprint" && languageId !== "java"
      ? `${langObj.name} Coding Sprint`
      : customTitle || bp.title;

  return {
    blueprintId: bp.id,
    mode: bp.mode,
    title,
    languageId,
    language: langObj.name,
    topicIds,
    difficulty,
    mcqCount,
    codingCount,
    codingSlots,
    durationMinutes
  };
}

/**
 * Pure deterministic/injectable pool selector for both production API and Jest tests.
 */
export function selectQuestionsFromPool({
  blueprintId = "bp-ce-style",
  config = {},
  recentQuestionIds = [],
  recentMcqIds = [],
  publicQuestions = PUBLIC_QUESTIONS,
  mcqPool = MCQ_POOL,
  privateSolutions = PRIVATE_QUESTION_SOLUTIONS,
  mcqKeys = MCQ_POOL_KEYS,
  rng = Math.random
}) {
  const norm = normalizeExamConfig(blueprintId, config);
  const recentQSet = new Set(recentQuestionIds);
  const recentMcqSet = new Set(recentMcqIds);
  const warnings = [];

  // 1. Eligible verified coding questions
  let codingCandidates = publicQuestions.filter(
    (q) =>
      q.languageId === norm.languageId &&
      Boolean(privateSolutions[q.id]?.hiddenTestCases?.length) &&
      (norm.topicIds.length === 0 || norm.topicIds.includes(q.topicId))
  );

  // Relax topic filter only if strictly empty (e.g. misconfigured custom input)
  if (codingCandidates.length === 0 && norm.topicIds.length > 0) {
    warnings.push("No coding questions matched all topic filters; expanded to language pool.");
    codingCandidates = publicQuestions.filter(
      (q) =>
        q.languageId === norm.languageId &&
        Boolean(privateSolutions[q.id]?.hiddenTestCases?.length)
    );
  }

  const chosenCodingIds = new Set();
  const codingItems = [];
  const topicUsage = new Map();
  let usedCodingExhaustedFallback = false;

  for (let slotIdx = 0; slotIdx < norm.codingSlots.length; slotIdx++) {
    const slot = norm.codingSlots[slotIdx];
    const diffPrefs =
      norm.difficulty !== "Mixed"
        ? [norm.difficulty]
        : Array.isArray(slot.difficulties) && slot.difficulties.length
        ? slot.difficulties
        : ["Medium", "Easy", "Hard"];

    let pickedSlot = null;
    for (const targetDiff of diffPrefs) {
      const pool = codingCandidates.filter((q) => q.difficulty === targetDiff);
      const res = pickBalancedUnique({
        candidates: pool,
        count: 1,
        alreadySelectedIds: chosenCodingIds,
        recentIdsSet: recentQSet,
        topicWeights: topicUsage,
        rng
      });
      if (res.picked.length > 0) {
        pickedSlot = res.picked[0];
        if (res.usedExhaustedFallback) usedCodingExhaustedFallback = true;
        break;
      }
    }

    // Fallback to any remaining difficulty in eligible pool if requested difficulty exhausted
    if (!pickedSlot) {
      const res = pickBalancedUnique({
        candidates: codingCandidates,
        count: 1,
        alreadySelectedIds: chosenCodingIds,
        recentIdsSet: recentQSet,
        topicWeights: topicUsage,
        rng
      });
      if (res.picked.length > 0) {
        pickedSlot = res.picked[0];
        if (res.usedExhaustedFallback) usedCodingExhaustedFallback = true;
        warnings.push(`Slot ${slotIdx + 1}: fell back to nearest available difficulty in pool.`);
      }
    }

    if (pickedSlot) {
      topicUsage.set(pickedSlot.topicId, (topicUsage.get(pickedSlot.topicId) || 0) + 1);
      codingItems.push({
        question: pickedSlot,
        marks: slot.marks
      });
    }
  }

  if (codingItems.length < norm.codingCount) {
    warnings.push(
      `Only ${codingItems.length} of ${norm.codingCount} requested coding problems exist in the selected filter pool.`
    );
  }

  // 2. Eligible verified MCQs (strictly strips answer keys/explanations)
  let mcqItems = [];
  let usedMcqExhaustedFallback = false;
  if (norm.mcqCount > 0) {
    let mcqCandidates = mcqPool.filter(
      (m) =>
        Boolean(mcqKeys[m.id]) &&
        (norm.topicIds.length === 0 || norm.topicIds.includes(m.topicId)) &&
        (norm.difficulty === "Mixed" || m.difficulty === norm.difficulty)
    );
    if (mcqCandidates.length < norm.mcqCount && norm.difficulty !== "Mixed") {
      mcqCandidates = mcqPool.filter(
        (m) =>
          Boolean(mcqKeys[m.id]) &&
          (norm.topicIds.length === 0 || norm.topicIds.includes(m.topicId))
      );
    }
    if (mcqCandidates.length < norm.mcqCount && norm.topicIds.length > 0) {
      // Top up with full Java MCQ pool only after topic MCQs are exhausted
      const chosenMcqIds = new Set();
      const firstPass = pickBalancedUnique({
        candidates: mcqCandidates,
        count: norm.mcqCount,
        alreadySelectedIds: chosenMcqIds,
        recentIdsSet: recentMcqSet,
        rng
      });
      mcqItems = firstPass.picked;
      if (firstPass.usedExhaustedFallback) usedMcqExhaustedFallback = true;

      if (mcqItems.length < norm.mcqCount) {
        const broaderPool = mcqPool.filter((m) => Boolean(mcqKeys[m.id]));
        const secondPass = pickBalancedUnique({
          candidates: broaderPool,
          count: norm.mcqCount - mcqItems.length,
          alreadySelectedIds: chosenMcqIds,
          recentIdsSet: recentMcqSet,
          rng
        });
        mcqItems.push(...secondPass.picked);
        if (secondPass.usedExhaustedFallback) usedMcqExhaustedFallback = true;
      }
    } else {
      const chosenMcqIds = new Set();
      const res = pickBalancedUnique({
        candidates: mcqCandidates,
        count: norm.mcqCount,
        alreadySelectedIds: chosenMcqIds,
        recentIdsSet: recentMcqSet,
        rng
      });
      mcqItems = res.picked;
      usedMcqExhaustedFallback = res.usedExhaustedFallback;
    }
  }

  if (usedCodingExhaustedFallback || usedMcqExhaustedFallback) {
    warnings.push(
      "Unattempted pool partially exhausted for this selection; included older problems without repeating within this test."
    );
  }

  // 3. Assemble normalized snapshot items (MCQs first, then Coding)
  let order = 1;
  const items = [];
  for (const m of mcqItems) {
    items.push({
      id: `item-${m.id}-${order}`,
      sortOrder: order++,
      questionType: "mcq",
      mcqId: m.id,
      topicId: m.topicId,
      difficulty: m.difficulty,
      marks: m.marks || 1,
      mcqPrompt: m.question,
      mcqOptions: m.options
    });
  }
  for (const c of codingItems) {
    const q = c.question;
    items.push({
      id: `item-${q.id}-${order}`,
      sortOrder: order++,
      questionType: "coding",
      questionId: q.id,
      title: q.title,
      topicId: q.topicId,
      topicName: q.topicName,
      difficulty: q.difficulty,
      marks: c.marks,
      starterCode: q.starterCode,
      lockedHeader: q.lockedHeader,
      lockedFooter: q.lockedFooter,
      description: q.description,
      inputFormat: q.inputFormat,
      outputFormat: q.outputFormat,
      constraints: q.constraints,
      functionSignature: q.functionSignature,
      hints: q.hints || [],
      publicTestCases: q.publicTestCases || []
    });
  }

  const totalMarks = items.reduce((acc, it) => acc + (Number(it.marks) || 0), 0);

  return {
    config: norm,
    items,
    totalMarks,
    poolExhaustedFallback: usedCodingExhaustedFallback || usedMcqExhaustedFallback,
    warnings
  };
}

/**
 * Formats an attempt payload safely for the client (strips any internal answer keys
 * unless already submitted).
 */
export function formatClientExamPayload(row, isV2Table = false) {
  if (!row) return null;
  if (isV2Table) {
    const expiresMs = row.expires_at ? new Date(row.expires_at).getTime() : Date.now();
    return {
      attemptId: row.id,
      testId: row.blueprint_id,
      blueprintId: row.blueprint_id,
      mode: row.mode,
      title: row.title,
      languageId: row.language_id,
      language: LANGUAGE_MAP[row.language_id]?.name || "Java",
      durationMinutes: row.duration_minutes,
      totalMarks: Number(row.total_marks || 0),
      status: row.status,
      startedAt: row.started_at,
      expiresAt: row.expires_at,
      remainingSeconds: Math.max(0, Math.floor((expiresMs - Date.now()) / 1000)),
      items: row.items || [],
      draftAnswers: row.breakdown?.draftAnswers || {},
      warnings: row.config?.warnings || [],
      isSubmitted: row.status !== "in_progress",
      result:
        row.status !== "in_progress"
          ? {
              ...(row.breakdown || {}),
              id: row.id,
              testId: row.blueprint_id,
              testTitle: row.title,
              mode: row.mode,
              status: row.status,
              earnedMarks: Number(row.earned_marks || 0),
              totalMarks: Number(row.total_marks || 0),
              percentage: Number(row.percentage || 0),
              timeSpentSeconds: Number(row.time_spent_seconds || 0),
              submittedAt: row.submitted_at
            }
          : null
    };
  }

  const bd = row.breakdown || {};
  const expiresMs = bd.expiresAt ? new Date(bd.expiresAt).getTime() : Date.now();
  return {
    attemptId: row.id,
    testId: row.test_id,
    blueprintId: bd.blueprintId || row.test_id,
    mode: bd.mode || "ce_style",
    title: bd.testTitle || "Practice Test",
    languageId: bd.languageId || "java",
    language: bd.language || "Java",
    durationMinutes: bd.durationMinutes || 45,
    totalMarks: Number(row.total_marks || bd.totalMarks || 0),
    status: row.status,
    startedAt: row.started_at,
    expiresAt: bd.expiresAt,
    remainingSeconds: Math.max(0, Math.floor((expiresMs - Date.now()) / 1000)),
    items: (bd.items || []).map((it) => {
      if (it.questionType === "coding" && !it.description && PUBLIC_MAP[it.questionId]) {
        const pub = PUBLIC_MAP[it.questionId];
        return {
          ...it,
          title: pub.title,
          description: pub.description,
          inputFormat: pub.inputFormat,
          outputFormat: pub.outputFormat,
          constraints: pub.constraints,
          functionSignature: pub.functionSignature,
          starterCode: pub.starterCode,
          lockedHeader: pub.lockedHeader,
          lockedFooter: pub.lockedFooter,
          hints: pub.hints || [],
          publicTestCases: pub.publicTestCases || []
        };
      }
      return it;
    }),
    draftAnswers: bd.draftAnswers || {},
    warnings: bd.warnings || [],
    isSubmitted: row.status !== "in_progress",
    result: row.status !== "in_progress" ? { ...bd, id: row.id, earnedMarks: Number(row.earned_marks || 0), totalMarks: Number(row.total_marks || 0), percentage: Number(row.percentage || 0), status: row.status, submittedAt: row.submitted_at } : null
  };
}

function isMissingRelationErr(err) {
  if (!err) return false;
  const code = String(err.code || "");
  const msg = String(err.message || "");
  return code === "42P01" || msg.includes("does not exist") || msg.includes("Could not find the table");
}

export async function fetchRecentUserExposure(admin, userId) {
  const recentQuestionIds = new Set();
  const recentMcqIds = new Set();
  if (!admin || !userId) return { recentQuestionIds: [], recentMcqIds: [] };

  try {
    const [expRes, subRes, attRes] = await Promise.all([
      admin
        .from("question_exposure")
        .select("item_type, item_ref_id")
        .eq("user_id", userId)
        .order("last_exposed_at", { ascending: false })
        .limit(80),
      admin
        .from("submissions")
        .select("question_id")
        .eq("user_id", userId)
        .order("created_at", { ascending: false })
        .limit(60),
      admin
        .from("test_attempts")
        .select("breakdown")
        .eq("user_id", userId)
        .order("started_at", { ascending: false })
        .limit(12)
    ]);

    if (!expRes.error && Array.isArray(expRes.data)) {
      for (const row of expRes.data) {
        if (row.item_type === "mcq") recentMcqIds.add(row.item_ref_id);
        else recentQuestionIds.add(row.item_ref_id);
      }
    }
    if (!subRes.error && Array.isArray(subRes.data)) {
      for (const row of subRes.data) {
        if (row.question_id) recentQuestionIds.add(row.question_id);
      }
    }
    if (!attRes.error && Array.isArray(attRes.data)) {
      for (const att of attRes.data) {
        const items = att?.breakdown?.items || att?.breakdown?.questionResults || [];
        for (const it of items) {
          if (it.questionId) recentQuestionIds.add(it.questionId);
          if (it.mcqId) recentMcqIds.add(it.mcqId);
          if (it.testQuestionId && it.questionType === "mcq") {
            const cleanId = String(it.testQuestionId).replace(/^item-/, "").replace(/-\d+$/, "");
            recentMcqIds.add(cleanId);
          }
        }
      }
    }
  } catch {
    // Graceful fallback if exposure table absent
  }

  return {
    recentQuestionIds: [...recentQuestionIds],
    recentMcqIds: [...recentMcqIds]
  };
}

export async function recordUserExposure(admin, userId, items = []) {
  if (!admin || !userId || !items.length) return;
  try {
    const keys = [];
    for (const it of items) {
      if (it.questionType === "mcq" && it.mcqId) {
        keys.push({ item_type: "mcq", item_ref_id: it.mcqId });
      } else if (it.questionType === "coding" && it.questionId) {
        keys.push({ item_type: "coding", item_ref_id: it.questionId });
      }
    }
    if (keys.length === 0) return;

    const refIds = [...new Set(keys.map((k) => k.item_ref_id))];
    const { data: existingRows } = await admin
      .from("question_exposure")
      .select("item_type, item_ref_id, exposure_count")
      .eq("user_id", userId)
      .in("item_ref_id", refIds);

    const prevCountMap = new Map();
    for (const r of existingRows || []) {
      prevCountMap.set(`${r.item_type}:${r.item_ref_id}`, Number(r.exposure_count || 0));
    }

    const now = new Date().toISOString();
    const seenInBatch = new Set();
    const rows = [];
    for (const k of keys) {
      const mapKey = `${k.item_type}:${k.item_ref_id}`;
      if (seenInBatch.has(mapKey)) continue;
      seenInBatch.add(mapKey);
      rows.push({
        user_id: userId,
        item_type: k.item_type,
        item_ref_id: k.item_ref_id,
        exposure_count: (prevCountMap.get(mapKey) || 0) + 1,
        last_exposed_at: now
      });
    }
    if (rows.length > 0) {
      await admin.from("question_exposure").upsert(rows, { onConflict: "user_id,item_type,item_ref_id" });
    }
  } catch {
    // Ignore when 004 exposure table not yet migrated
  }
}

export async function createDynamicExamAttempt({
  admin,
  user,
  blueprintId,
  config = {}
}) {
  const { recentQuestionIds, recentMcqIds } = await fetchRecentUserExposure(admin, user?.id);
  const generated = selectQuestionsFromPool({
    blueprintId,
    config,
    recentQuestionIds,
    recentMcqIds
  });

  if (generated.items.length === 0) {
    return {
      statusCode: 400,
      payload: {
        error: "No verified questions matched the selected language and topics."
      }
    };
  }

  const nowMs = Date.now();
  const startedAt = new Date(nowMs).toISOString();
  const expiresAt = new Date(nowMs + generated.config.durationMinutes * 60_000).toISOString();
  const attemptId = crypto.randomUUID();

  const itemsWithIds = generated.items.map((it) => ({
    ...it,
    id: crypto.randomUUID()
  }));

  // Strip full descriptions from persisted JSON if we want ultra-compact rows, OR keep clean compact IDs
  const compactItems = itemsWithIds.map((it) =>
    it.questionType === "mcq"
      ? it
      : {
          id: it.id,
          sortOrder: it.sortOrder,
          questionType: "coding",
          questionId: it.questionId,
          title: it.title,
          topicId: it.topicId,
          topicName: it.topicName,
          difficulty: it.difficulty,
          marks: it.marks
        }
  );

  let persisted = false;
  if (admin && user) {
    // Try v2 schema table first (`generated_exam_attempts`)
    try {
      const v2Attempt = await admin
        .from("generated_exam_attempts")
        .insert({
          id: attemptId,
          user_id: user.id,
          blueprint_id: generated.config.blueprintId,
          title: generated.config.title,
          mode: generated.config.mode,
          language_id: generated.config.languageId,
          duration_minutes: generated.config.durationMinutes,
          total_marks: generated.totalMarks,
          status: "in_progress",
          started_at: startedAt,
          expires_at: expiresAt,
          config: { ...generated.config, warnings: generated.warnings },
          breakdown: { draftAnswers: {} }
        })
        .select("id")
        .single();

      if (!v2Attempt.error && v2Attempt.data?.id) {
        const v2Items = compactItems.map((it) => ({
          id: it.id,
          attempt_id: attemptId,
          item_type: it.questionType,
          source_question_id: it.questionType === "coding" ? it.questionId : null,
          source_mcq_id: it.questionType === "mcq" ? it.mcqId : null,
          marks: it.marks,
          item_order: it.sortOrder,
          prompt_snapshot:
            it.questionType === "mcq"
              ? { mcqPrompt: it.mcqPrompt, mcqOptions: it.mcqOptions, topicId: it.topicId, difficulty: it.difficulty }
              : { title: it.title, topicId: it.topicId, topicName: it.topicName, difficulty: it.difficulty }
        }));
        const itemsRes = await admin.from("generated_exam_items").insert(v2Items);
        if (itemsRes.error) throw itemsRes.error;
        await recordUserExposure(admin, user.id, compactItems);
        persisted = true;
      } else if (v2Attempt.error && !isMissingRelationErr(v2Attempt.error)) {
        throw v2Attempt.error;
      }
    } catch {
      // Fallback below
    }

    // Backward-compatible storage inside `test_attempts` (always guaranteed when 001 is present)
    if (!persisted) {
      // Ensure FK target practice_tests row exists (or fallback to ce-java-mock-1)
      let fkTestId = generated.config.blueprintId;
      const checkFk = await admin.from("practice_tests").select("id").eq("id", fkTestId).maybeSingle();
      if (!checkFk.data?.id) {
        const fallbackFk = await admin.from("practice_tests").select("id").limit(1).maybeSingle();
        fkTestId = fallbackFk.data?.id || "ce-java-mock-1";
      }

      const v1Res = await admin.from("test_attempts").insert({
        id: attemptId,
        user_id: user.id,
        test_id: fkTestId,
        status: "in_progress",
        started_at: startedAt,
        total_marks: generated.totalMarks,
        earned_marks: 0,
        percentage: 0,
        breakdown: {
          isGenerated: true,
          blueprintId: generated.config.blueprintId,
          testTitle: generated.config.title,
          mode: generated.config.mode,
          languageId: generated.config.languageId,
          language: generated.config.language,
          durationMinutes: generated.config.durationMinutes,
          startedAt,
          expiresAt,
          totalMarks: generated.totalMarks,
          warnings: generated.warnings,
          items: compactItems,
          draftAnswers: {}
        }
      });
      if (!v1Res.error) {
        persisted = true;
      }
    }
  }

  const responsePayload = {
    attemptId,
    persisted,
    testId: generated.config.blueprintId,
    blueprintId: generated.config.blueprintId,
    mode: generated.config.mode,
    title: generated.config.title,
    languageId: generated.config.languageId,
    language: generated.config.language,
    durationMinutes: generated.config.durationMinutes,
    totalMarks: generated.totalMarks,
    status: "in_progress",
    startedAt,
    expiresAt,
    remainingSeconds: generated.config.durationMinutes * 60,
    items: itemsWithIds,
    draftAnswers: {},
    warnings: generated.warnings,
    isSubmitted: false
  };

  if (!admin) {
    IN_MEMORY_ATTEMPTS.set(attemptId, responsePayload);
  }

  return {
    statusCode: 200,
    payload: responsePayload
  };
}

export async function loadGeneratedAttempt({ admin, user, attemptId }) {
  if (!attemptId) return null;
  if (!admin) {
    const mem = IN_MEMORY_ATTEMPTS.get(attemptId);
    if (!mem) return null;
    const rem = Math.max(0, Math.floor((new Date(mem.expiresAt).getTime() - Date.now()) / 1000));
    return {
      source: "memory",
      row: mem,
      clientPayload: { ...mem, remainingSeconds: rem }
    };
  }
  if (!user) return null;

  // Check v2 generated_exam_attempts first
  try {
    const { data: v2Row, error } = await admin
      .from("generated_exam_attempts")
      .select("*")
      .eq("id", attemptId)
      .maybeSingle();

    if (!error && v2Row) {
      if (v2Row.user_id !== user.id) return { forbidden: true };
      const { data: itemRows } = await admin
        .from("generated_exam_items")
        .select("*")
        .eq("attempt_id", attemptId)
        .order("item_order", { ascending: true });

      const hydratedItems = (itemRows || []).map((ir) => {
        const snap = ir.prompt_snapshot || {};
        if (ir.item_type === "mcq") {
          return {
            id: ir.id,
            sortOrder: ir.item_order,
            questionType: "mcq",
            mcqId: ir.source_mcq_id,
            topicId: snap.topicId,
            difficulty: snap.difficulty,
            marks: ir.marks,
            mcqPrompt: snap.mcqPrompt,
            mcqOptions: snap.mcqOptions
          };
        }
        const pub = PUBLIC_MAP[ir.source_question_id] || {};
        return {
          id: ir.id,
          sortOrder: ir.item_order,
          questionType: "coding",
          questionId: ir.source_question_id,
          title: pub.title || snap.title || ir.source_question_id,
          topicId: pub.topicId || snap.topicId,
          topicName: pub.topicName || snap.topicName,
          difficulty: pub.difficulty || snap.difficulty,
          marks: ir.marks,
          description: pub.description || "",
          inputFormat: pub.inputFormat || "",
          outputFormat: pub.outputFormat || "",
          constraints: pub.constraints || "",
          functionSignature: pub.functionSignature || "",
          starterCode: pub.starterCode || "",
          lockedHeader: pub.lockedHeader || "",
          lockedFooter: pub.lockedFooter || "",
          hints: pub.hints || [],
          publicTestCases: pub.publicTestCases || []
        };
      });
      return {
        source: "v2",
        row: v2Row,
        clientPayload: formatClientExamPayload({ ...v2Row, items: hydratedItems }, true)
      };
    }
  } catch {
    // Fallback below
  }

  // Fallback to test_attempts
  const { data: v1Row, error: v1Err } = await admin
    .from("test_attempts")
    .select("*")
    .eq("id", attemptId)
    .maybeSingle();

  if (v1Err || !v1Row) return null;
  if (v1Row.user_id !== user.id) return { forbidden: true };
  if (!v1Row.breakdown?.isGenerated) return null;

  return {
    source: "v1",
    row: v1Row,
    clientPayload: formatClientExamPayload(v1Row, false)
  };
}
