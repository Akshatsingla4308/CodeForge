// ==============================================================================
// Verifies EVERY question's reference solution against ALL public + hidden test
// cases via real Judge0 CE compilation & execution.
// Usage: node scripts/verifyQuestionBank.mjs
// ==============================================================================

import { PUBLIC_QUESTIONS } from "../src/data/publicQuestions.js";
import { PRIVATE_QUESTION_SOLUTIONS } from "../server/privateBank.js";
import {
  normalizeOutput,
  reconstructTrustedProgram,
  runOnJudge0
} from "../server/executionEngine.js";

async function main() {
  const onlyId = process.argv[2] || "";
  const questions = onlyId
    ? PUBLIC_QUESTIONS.filter((q) => q.id === onlyId)
    : PUBLIC_QUESTIONS;

  let totalCases = 0;
  let passedCases = 0;
  const failures = [];

  console.log(`Verifying ${questions.length} questions against Judge0 CE...`);

  for (const q of questions) {
    const priv = PRIVATE_QUESTION_SOLUTIONS[q.id];
    if (!priv) {
      failures.push({ id: q.id, reason: "Missing private solution entry" });
      continue;
    }

    const source = reconstructTrustedProgram(priv.referenceSolution, q.id, q.language);
    const allCases = [
      ...(q.publicTestCases || []).map((tc, i) => ({ ...tc, label: `pub-${i + 1}` })),
      ...(priv.hiddenTestCases || []).map((hc, i) => ({ ...hc, label: `hid-${i + 1}` }))
    ];

    let qPassed = 0;
    for (const tc of allCases) {
      totalCases++;
      try {
        const exec = await runOnJudge0({
          sourceCode: source,
          language: q.language,
          stdin: tc.stdin,
          retries: 2
        });
        const actual = normalizeOutput(exec.stdout);
        const expected = normalizeOutput(tc.expectedOutput);
        const cErr = (exec.compile_output || "").trim();
        const rErr = (exec.stderr || "").trim();

        if (!cErr && !rErr && exec.status?.id === 3 && actual === expected) {
          passedCases++;
          qPassed++;
        } else {
          failures.push({
            id: q.id,
            case: tc.label,
            expected,
            actual,
            compileError: cErr,
            runtimeError: rErr,
            status: exec.status?.description
          });
        }
      } catch (err) {
        failures.push({ id: q.id, case: tc.label, reason: err.message });
      }
      await new Promise((r) => setTimeout(r, 120));
    }

    const ok = qPassed === allCases.length;
    console.log(`${ok ? "PASS" : "FAIL"} [${q.id}] ${qPassed}/${allCases.length} cases`);
  }

  console.log(`\nSummary: ${passedCases}/${totalCases} test cases passed across ${questions.length} questions.`);
  if (failures.length > 0) {
    console.error("Failures:", JSON.stringify(failures, null, 2));
    process.exit(1);
  }
}

main();
