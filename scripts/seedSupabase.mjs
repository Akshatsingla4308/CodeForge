// ==============================================================================
// Idempotent Supabase Database Seeder (via service_role REST API)
// Safely consolidates topics, seeds 436+ verified coding problems + private keys,
// seeds 8 blueprint anchor records into practice_tests, and populates v2 tables
// (mcq_pool, mcq_pool_keys, exam_blueprints) when Migration 004 is applied.
// Usage: node scripts/seedSupabase.mjs
// ==============================================================================

import fs from "node:fs";
import path from "node:path";
import { createClient } from "@supabase/supabase-js";
import ws from "ws";
import { LANGUAGES, TOPICS } from "../src/data/curriculum.js";
import { PUBLIC_QUESTIONS } from "../src/data/publicQuestions.js";
import { PRACTICE_TESTS } from "../src/data/practiceTests.js";
import { EXAM_BLUEPRINTS } from "../src/data/examBlueprints.js";
import { MCQ_POOL } from "../src/data/mcqPool.js";
import { PRIVATE_QUESTION_SOLUTIONS, PRIVATE_TEST_MCQ_KEYS } from "../server/privateBank.js";
import { MCQ_POOL_KEYS } from "../server/packs/mcqPoolKeys.js";

function loadDotEnv() {
  const envPath = path.resolve(process.cwd(), ".env");
  if (!fs.existsSync(envPath)) return;
  for (const line of fs.readFileSync(envPath, "utf8").split(/\r?\n/)) {
    const t = line.trim();
    if (!t || t.startsWith("#") || !t.includes("=")) continue;
    const i = t.indexOf("=");
    const k = t.slice(0, i).trim();
    const v = t.slice(i + 1).trim().replace(/^["']|["']$/g, "");
    if (!process.env[k]) process.env[k] = v;
  }
}

loadDotEnv();

const supabaseUrl = process.env.SUPABASE_URL || process.env.VITE_SUPABASE_URL;
const serviceKey = process.env.SUPABASE_SERVICE_ROLE_KEY;

if (!supabaseUrl || !serviceKey || supabaseUrl.includes("your-project-ref")) {
  console.error("Missing SUPABASE_URL or SUPABASE_SERVICE_ROLE_KEY in .env.");
  process.exit(1);
}

const admin = createClient(supabaseUrl, serviceKey, {
  auth: { autoRefreshToken: false, persistSession: false },
  realtime: { transport: ws }
});

async function assertNoError(promise, label) {
  const { error } = await promise;
  if (error) {
    throw new Error(`${label} failed: ${error.message}`);
  }
}

async function chunkedUpsert(table, rows, onConflict, chunkSize = 150) {
  for (let i = 0; i < rows.length; i += chunkSize) {
    const slice = rows.slice(i, i + chunkSize);
    await assertNoError(
      admin.from(table).upsert(slice, { onConflict }),
      `${table}[${i}..${i + slice.length}]`
    );
  }
}

async function chunkedInsert(table, rows, chunkSize = 300) {
  for (let i = 0; i < rows.length; i += chunkSize) {
    const slice = rows.slice(i, i + chunkSize);
    await assertNoError(
      admin.from(table).insert(slice),
      `${table}[${i}..${i + slice.length}]`
    );
  }
}

function isMissingTableOrColumn(error) {
  if (!error) return false;
  const msg = String(error.message || "");
  return (
    String(error.code) === "42P01" ||
    String(error.code) === "PGRST204" ||
    msg.includes("Could not find the table") ||
    msg.includes("does not exist") ||
    msg.includes("column")
  );
}

async function main() {
  // Check if Migration 004 columns/tables exist
  const v2TopicsProbe = await admin.from("topics").select("id, icon").limit(1);
  const hasV2Columns = !v2TopicsProbe.error;

  const v2PoolProbe = await admin.from("mcq_pool").select("id").limit(1);
  const hasV2Pools = !v2PoolProbe.error;

  console.log(`Schema capability check -> v2Columns=${hasV2Columns}, v2Pools=${hasV2Pools}`);

  console.log("Seeding languages...");
  await chunkedUpsert(
    "languages",
    LANGUAGES.map((l) => ({
      id: l.id,
      name: l.name,
      slug: l.slug,
      judge0_id: l.judge0Id,
      version_label: l.versionLabel,
      description: l.description,
      is_active: l.isActive,
      sort_order: l.sortOrder
    })),
    "id"
  );

  console.log(`Seeding ${TOPICS.length} consolidated topics...`);
  await chunkedUpsert(
    "topics",
    TOPICS.map((t) => {
      const base = {
        id: t.id,
        language_id: t.languageId,
        name: t.name,
        slug: t.slug,
        description: t.description,
        sort_order: t.sortOrder
      };
      if (hasV2Columns) {
        base.icon = t.icon || "";
        base.difficulty_range = t.difficultyRange || "Easy - Hard";
      }
      return base;
    }),
    "id"
  );

  console.log(`Seeding ${PUBLIC_QUESTIONS.length} questions & private solutions...`);
  await chunkedUpsert(
    "questions",
    PUBLIC_QUESTIONS.map((q) => {
      const row = {
        id: q.id,
        language_id: q.languageId,
        topic_id: q.topicId,
        title: q.title,
        slug: q.id,
        difficulty: q.difficulty,
        marks: q.marks || 5,
        description: q.description,
        input_format: q.inputFormat || "",
        output_format: q.outputFormat || "",
        constraints: q.constraints || "",
        sample_input: q.sampleInput || "",
        sample_output: q.sampleOutput || q.expectedOutput || "",
        sample_explanation: q.sampleExplanation || "",
        function_signature: q.functionSignature || "",
        starter_code: q.starterCode,
        starter_codes: q.starterCodes || {},
        locked_header: q.lockedHeader || "",
        locked_footer: q.lockedFooter || "",
        driver_mode: q.driverMode || "function",
        hints: q.hints || [],
        is_published: true
      };
      if (hasV2Columns) {
        row.subtopic = q.subtopic || "";
      }
      return row;
    }),
    "id"
  );

  // Clean up obsolete superseded legacy topic IDs only after questions have been remapped
  const activeTopicIds = new Set(TOPICS.map((t) => t.id));
  const { data: existingTopics } = await admin.from("topics").select("id");
  const staleTopicIds = (existingTopics || [])
    .map((t) => t.id)
    .filter((id) => !activeTopicIds.has(id));
  if (staleTopicIds.length > 0) {
    // Only delete topics not referenced by any custom/external question
    for (const staleId of staleTopicIds) {
      const { count } = await admin
        .from("questions")
        .select("id", { count: "exact", head: true })
        .eq("topic_id", staleId);
      if ((count || 0) === 0) {
        await admin.from("topics").delete().eq("id", staleId);
      }
    }
    console.log(`Pruned ${staleTopicIds.length} superseded topic rows cleanly.`);
  }

  const solutionRows = PUBLIC_QUESTIONS.filter((q) => PRIVATE_QUESTION_SOLUTIONS[q.id]).map((q) => ({
    question_id: q.id,
    reference_solution: PRIVATE_QUESTION_SOLUTIONS[q.id].referenceSolution,
    server_driver_template: PRIVATE_QUESTION_SOLUTIONS[q.id].serverDriverTemplate || ""
  }));
  await chunkedUpsert("question_solutions", solutionRows, "question_id");

  console.log("Replacing public & hidden test cases in batches...");
  const qIds = PUBLIC_QUESTIONS.map((q) => q.id);
  for (let i = 0; i < qIds.length; i += 100) {
    await assertNoError(
      admin.from("test_cases").delete().in("question_id", qIds.slice(i, i + 100)),
      `delete test_cases[${i}]`
    );
  }

  const testCaseRows = [];
  for (const q of PUBLIC_QUESTIONS) {
    let sortOrder = 1;
    for (const tc of q.publicTestCases || []) {
      testCaseRows.push({
        question_id: q.id,
        is_hidden: false,
        stdin: tc.stdin ?? "",
        expected_output: tc.expectedOutput ?? "",
        display_input: tc.displayInput ?? tc.stdin ?? "",
        explanation: tc.explanation ?? "",
        sort_order: sortOrder++
      });
    }
    const priv = PRIVATE_QUESTION_SOLUTIONS[q.id];
    for (const hc of priv?.hiddenTestCases || []) {
      testCaseRows.push({
        question_id: q.id,
        is_hidden: true,
        stdin: hc.stdin ?? "",
        expected_output: hc.expectedOutput ?? "",
        display_input: "",
        explanation: "",
        sort_order: sortOrder++
      });
    }
  }
  await chunkedInsert("test_cases", testCaseRows, 350);

  console.log("Seeding practice tests & dynamic blueprint FK anchors...");
  const blueprintAnchorRows = EXAM_BLUEPRINTS.map((bp) => ({
    id: bp.id,
    title: bp.title,
    description: bp.description,
    // Map cleanly to 001 check constraint ('ce_style', 'topic_mini', 'mixed') if 004 DDL not yet applied
    mode:
      bp.mode === "ce_style"
        ? "ce_style"
        : bp.mode === "topic_practice" || bp.mode === "collections" || bp.mode === "oop"
        ? "topic_mini"
        : "mixed",
    language_id: bp.languageId,
    duration_minutes: bp.durationMinutes,
    total_marks: bp.totalMarks,
    instructions: bp.instructions,
    is_published: true
  }));

  await chunkedUpsert(
    "practice_tests",
    [
      ...PRACTICE_TESTS.map((t) => ({
        id: t.id,
        title: t.title,
        description: t.description,
        mode: t.mode,
        language_id: t.languageId,
        duration_minutes: t.durationMinutes,
        total_marks: t.totalMarks,
        instructions: t.instructions,
        is_published: true
      })),
      ...blueprintAnchorRows
    ],
    "id"
  );

  const ptQuestionRows = [];
  const mcqKeyRows = [];
  for (const t of PRACTICE_TESTS) {
    for (const tq of t.questions) {
      ptQuestionRows.push({
        id: tq.id,
        test_id: t.id,
        question_type: tq.questionType,
        question_id: tq.questionId || null,
        mcq_prompt: tq.mcqPrompt || "",
        mcq_options: tq.mcqOptions || [],
        marks: tq.marks,
        sort_order: tq.sortOrder
      });
      if (tq.questionType === "mcq" && PRIVATE_TEST_MCQ_KEYS[tq.id]) {
        const key = PRIVATE_TEST_MCQ_KEYS[tq.id];
        mcqKeyRows.push({
          test_question_id: tq.id,
          correct_option_index: key.correctIndex,
          explanation: key.explanation
        });
      }
    }
  }
  await chunkedUpsert("practice_test_questions", ptQuestionRows, "id");
  await chunkedUpsert("practice_test_mcq_keys", mcqKeyRows, "test_question_id");

  if (hasV2Pools) {
    console.log(`Seeding ${MCQ_POOL.length} MCQ pool items & server keys...`);
    await chunkedUpsert(
      "mcq_pool",
      MCQ_POOL.map((m) => ({
        id: m.id,
        language_id: m.languageId,
        topic_id: m.topicId,
        subtopic: m.subtopic || "",
        difficulty: m.difficulty,
        prompt: m.question,
        options: m.options,
        marks: m.marks || 1,
        is_published: true
      })),
      "id"
    );

    const v2KeyRows = MCQ_POOL.filter((m) => MCQ_POOL_KEYS[m.id]).map((m) => ({
      mcq_id: m.id,
      correct_option_index: MCQ_POOL_KEYS[m.id].correctIndex,
      explanation: MCQ_POOL_KEYS[m.id].explanation
    }));
    await chunkedUpsert("mcq_pool_keys", v2KeyRows, "mcq_id");

    await chunkedUpsert(
      "exam_blueprints",
      EXAM_BLUEPRINTS.map((bp, idx) => ({
        id: bp.id,
        mode: bp.mode,
        title: bp.title,
        description: bp.description,
        language_id: bp.languageId,
        duration_minutes: bp.durationMinutes,
        total_marks: bp.totalMarks,
        config: {
          topicIds: bp.topicIds,
          difficulty: bp.difficulty,
          mcqCount: bp.mcqCount,
          codingCount: bp.codingCount,
          codingSlots: bp.codingSlots
        },
        instructions: bp.instructions,
        sort_order: idx + 1,
        is_published: true
      })),
      "id"
    );
  } else if (isMissingTableOrColumn(v2PoolProbe.error)) {
    console.log(
      "Note: Migration 004 tables (mcq_pool, exam_blueprints) are not yet applied in Postgres; core topics, 436 coding problems, and blueprint anchors seeded into existing schema."
    );
  }

  console.log(
    `Seeded successfully: ${LANGUAGES.length} languages, ${TOPICS.length} topics, ${PUBLIC_QUESTIONS.length} questions, ${testCaseRows.length} test cases, ${MCQ_POOL.length} pool MCQs (v2=${hasV2Pools}).`
  );
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
