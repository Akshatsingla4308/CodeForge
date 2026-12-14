// ==============================================================================
// Generates supabase/seed.sql directly from the verified JS catalog & private bank
// Usage: node scripts/generateSeedSql.mjs
// ==============================================================================

import fs from "node:fs";
import path from "node:path";
import { LANGUAGES, TOPICS } from "../src/data/curriculum.js";
import { PUBLIC_QUESTIONS } from "../src/data/publicQuestions.js";
import { PRACTICE_TESTS } from "../src/data/practiceTests.js";
import { PRIVATE_QUESTION_SOLUTIONS, PRIVATE_TEST_MCQ_KEYS } from "../server/privateBank.js";

function sqlStr(val) {
  if (val === null || val === undefined) return "NULL";
  return `'${String(val).replace(/'/g, "''")}'`;
}

function sqlJson(val) {
  return `${sqlStr(JSON.stringify(val ?? {}))}::jsonb`;
}

const lines = [
  "-- ==============================================================================",
  "-- CodeForge Seed Data (Generated from verified curriculum & question bank)",
  "-- Includes 5 languages, 41 topics (32 Java + multi-lang), 53 coding questions,",
  "-- public + hidden test cases, private reference solutions, and 4 practice tests.",
  "-- ==============================================================================",
  "",
  "BEGIN;",
  ""
];

lines.push("-- 1. Languages");
for (const lang of LANGUAGES) {
  lines.push(
    `INSERT INTO public.languages (id, name, slug, judge0_id, version_label, description, is_active, sort_order) VALUES (${sqlStr(lang.id)}, ${sqlStr(lang.name)}, ${sqlStr(lang.slug)}, ${lang.judge0Id}, ${sqlStr(lang.versionLabel)}, ${sqlStr(lang.description)}, ${lang.isActive}, ${lang.sortOrder}) ON CONFLICT (id) DO UPDATE SET name = EXCLUDED.name, judge0_id = EXCLUDED.judge0_id, version_label = EXCLUDED.version_label, description = EXCLUDED.description;`
  );
}

lines.push("", "-- 2. Topics");
for (const topic of TOPICS) {
  lines.push(
    `INSERT INTO public.topics (id, language_id, name, slug, description, sort_order) VALUES (${sqlStr(topic.id)}, ${sqlStr(topic.languageId)}, ${sqlStr(topic.name)}, ${sqlStr(topic.slug)}, ${sqlStr(topic.description)}, ${topic.sortOrder}) ON CONFLICT (id) DO UPDATE SET name = EXCLUDED.name, description = EXCLUDED.description, sort_order = EXCLUDED.sort_order;`
  );
}

lines.push("", "-- 3. Questions & Private Solutions & Test Cases");
for (const q of PUBLIC_QUESTIONS) {
  const priv = PRIVATE_QUESTION_SOLUTIONS[q.id];
  lines.push(
    `INSERT INTO public.questions (id, language_id, topic_id, title, slug, difficulty, marks, description, input_format, output_format, constraints, sample_input, sample_output, sample_explanation, function_signature, starter_code, starter_codes, locked_header, locked_footer, driver_mode, hints, is_published) VALUES (${sqlStr(q.id)}, ${sqlStr(q.languageId)}, ${sqlStr(q.topicId)}, ${sqlStr(q.title)}, ${sqlStr(q.id)}, ${sqlStr(q.difficulty)}, ${q.marks || 5}, ${sqlStr(q.description)}, ${sqlStr(q.inputFormat || "")}, ${sqlStr(q.outputFormat || "")}, ${sqlStr(q.constraints || "")}, ${sqlStr(q.sampleInput || "")}, ${sqlStr(q.sampleOutput || q.expectedOutput || "")}, ${sqlStr(q.sampleExplanation || "")}, ${sqlStr(q.functionSignature || "")}, ${sqlStr(q.starterCode)}, ${sqlJson(q.starterCodes || {})}, ${sqlStr(q.lockedHeader || "")}, ${sqlStr(q.lockedFooter || "")}, ${sqlStr(q.driverMode || "function")}, ${sqlJson(q.hints || [])}, TRUE) ON CONFLICT (id) DO UPDATE SET title = EXCLUDED.title, difficulty = EXCLUDED.difficulty, marks = EXCLUDED.marks, description = EXCLUDED.description, starter_code = EXCLUDED.starter_code, locked_header = EXCLUDED.locked_header, locked_footer = EXCLUDED.locked_footer;`
  );

  if (priv) {
    lines.push(
      `INSERT INTO public.question_solutions (question_id, reference_solution, server_driver_template) VALUES (${sqlStr(q.id)}, ${sqlStr(priv.referenceSolution)}, ${sqlStr(priv.serverDriverTemplate || "")}) ON CONFLICT (question_id) DO UPDATE SET reference_solution = EXCLUDED.reference_solution, server_driver_template = EXCLUDED.server_driver_template;`
    );
  }

  lines.push(`DELETE FROM public.test_cases WHERE question_id = ${sqlStr(q.id)};`);
  let order = 1;
  for (const tc of q.publicTestCases || []) {
    lines.push(
      `INSERT INTO public.test_cases (question_id, is_hidden, stdin, expected_output, display_input, explanation, sort_order) VALUES (${sqlStr(q.id)}, FALSE, ${sqlStr(tc.stdin ?? "")}, ${sqlStr(tc.expectedOutput ?? "")}, ${sqlStr(tc.displayInput ?? tc.stdin ?? "")}, ${sqlStr(tc.explanation ?? "")}, ${order++});`
    );
  }
  for (const hc of priv?.hiddenTestCases || []) {
    lines.push(
      `INSERT INTO public.test_cases (question_id, is_hidden, stdin, expected_output, display_input, explanation, sort_order) VALUES (${sqlStr(q.id)}, TRUE, ${sqlStr(hc.stdin ?? "")}, ${sqlStr(hc.expectedOutput ?? "")}, '', '', ${order++});`
    );
  }
}

lines.push("", "-- 4. Practice Tests & Questions & Protected MCQ Answer Keys");
for (const test of PRACTICE_TESTS) {
  lines.push(
    `INSERT INTO public.practice_tests (id, title, description, mode, language_id, duration_minutes, total_marks, instructions, is_published) VALUES (${sqlStr(test.id)}, ${sqlStr(test.title)}, ${sqlStr(test.description)}, ${sqlStr(test.mode)}, ${sqlStr(test.languageId)}, ${test.durationMinutes}, ${test.totalMarks}, ${sqlJson(test.instructions)}, TRUE) ON CONFLICT (id) DO UPDATE SET title = EXCLUDED.title, duration_minutes = EXCLUDED.duration_minutes, total_marks = EXCLUDED.total_marks;`
  );

  for (const tq of test.questions) {
    lines.push(
      `INSERT INTO public.practice_test_questions (id, test_id, question_type, question_id, mcq_prompt, mcq_options, marks, sort_order) VALUES (${sqlStr(tq.id)}, ${sqlStr(test.id)}, ${sqlStr(tq.questionType)}, ${tq.questionId ? sqlStr(tq.questionId) : "NULL"}, ${sqlStr(tq.mcqPrompt || "")}, ${sqlJson(tq.mcqOptions || [])}, ${tq.marks}, ${tq.sortOrder}) ON CONFLICT (id) DO UPDATE SET mcq_prompt = EXCLUDED.mcq_prompt, mcq_options = EXCLUDED.mcq_options, marks = EXCLUDED.marks;`
    );

    if (tq.questionType === "mcq" && PRIVATE_TEST_MCQ_KEYS[tq.id]) {
      const key = PRIVATE_TEST_MCQ_KEYS[tq.id];
      lines.push(
        `INSERT INTO public.practice_test_mcq_keys (test_question_id, correct_option_index, explanation) VALUES (${sqlStr(tq.id)}, ${key.correctIndex}, ${sqlStr(key.explanation)}) ON CONFLICT (test_question_id) DO UPDATE SET correct_option_index = EXCLUDED.correct_option_index, explanation = EXCLUDED.explanation;`
      );
    }
  }
}

lines.push("", "COMMIT;", "");

const outPath = path.resolve(process.cwd(), "supabase/seed.sql");
fs.writeFileSync(outPath, lines.join("\n"), "utf8");
console.log(
  `Generated ${outPath}: ${LANGUAGES.length} languages, ${TOPICS.length} topics, ${PUBLIC_QUESTIONS.length} questions, ${PRACTICE_TESTS.length} practice tests.`
);
