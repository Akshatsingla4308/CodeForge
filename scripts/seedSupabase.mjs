// ==============================================================================
// Idempotent Supabase Database Seeder (via service_role REST API)
// Run AFTER 001_initial_schema.sql and 002_rls_policies.sql are applied.
// Usage: node scripts/seedSupabase.mjs
// ==============================================================================

import fs from "node:fs";
import path from "node:path";
import { createClient } from "@supabase/supabase-js";
import ws from "ws";
import { LANGUAGES, TOPICS } from "../src/data/curriculum.js";
import { PUBLIC_QUESTIONS } from "../src/data/publicQuestions.js";
import { PRACTICE_TESTS } from "../src/data/practiceTests.js";
import { PRIVATE_QUESTION_SOLUTIONS, PRIVATE_TEST_MCQ_KEYS } from "../server/privateBank.js";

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

async function main() {
  console.log("Seeding languages...");
  await assertNoError(
    admin.from("languages").upsert(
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
      { onConflict: "id" }
    ),
    "languages"
  );

  console.log("Seeding topics...");
  await assertNoError(
    admin.from("topics").upsert(
      TOPICS.map((t) => ({
        id: t.id,
        language_id: t.languageId,
        name: t.name,
        slug: t.slug,
        description: t.description,
        sort_order: t.sortOrder
      })),
      { onConflict: "id" }
    ),
    "topics"
  );

  console.log("Seeding questions & private solutions...");
  await assertNoError(
    admin.from("questions").upsert(
      PUBLIC_QUESTIONS.map((q) => ({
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
      })),
      { onConflict: "id" }
    ),
    "questions"
  );

  const solutionRows = PUBLIC_QUESTIONS.filter((q) => PRIVATE_QUESTION_SOLUTIONS[q.id]).map((q) => ({
    question_id: q.id,
    reference_solution: PRIVATE_QUESTION_SOLUTIONS[q.id].referenceSolution,
    server_driver_template: PRIVATE_QUESTION_SOLUTIONS[q.id].serverDriverTemplate || ""
  }));
  await assertNoError(
    admin.from("question_solutions").upsert(solutionRows, { onConflict: "question_id" }),
    "question_solutions"
  );

  console.log("Replacing public & hidden test cases cleanly...");
  const qIds = PUBLIC_QUESTIONS.map((q) => q.id);
  await assertNoError(admin.from("test_cases").delete().in("question_id", qIds), "delete test_cases");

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
  await assertNoError(admin.from("test_cases").insert(testCaseRows), "insert test_cases");

  console.log("Seeding practice tests & MCQ keys...");
  await assertNoError(
    admin.from("practice_tests").upsert(
      PRACTICE_TESTS.map((t) => ({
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
      { onConflict: "id" }
    ),
    "practice_tests"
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

  await assertNoError(
    admin.from("practice_test_questions").upsert(ptQuestionRows, { onConflict: "id" }),
    "practice_test_questions"
  );
  await assertNoError(
    admin.from("practice_test_mcq_keys").upsert(mcqKeyRows, { onConflict: "test_question_id" }),
    "practice_test_mcq_keys"
  );

  console.log(
    `Seeded successfully: ${LANGUAGES.length} languages, ${TOPICS.length} topics, ${PUBLIC_QUESTIONS.length} questions, ${testCaseRows.length} test cases, ${PRACTICE_TESTS.length} practice tests.`
  );
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
