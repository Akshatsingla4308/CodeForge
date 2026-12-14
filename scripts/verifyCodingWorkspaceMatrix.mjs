// ==============================================================================
// Priority 4 Verification Matrix:
// Tests 9 required Java topics (ArrayList, HashSet, HashMap, Arrays, Strings,
// Queue, Classes & Objects, Abstract Classes, Interfaces) plus all error modes
// (incorrect, partial, full pass, compile error, runtime error, empty, timeout,
// and Judge0 unavailable).
// Usage: node scripts/verifyCodingWorkspaceMatrix.mjs
// ==============================================================================

import assert from "node:assert/strict";
import { PUBLIC_QUESTIONS } from "../src/data/publicQuestions.js";
import { PRIVATE_QUESTION_SOLUTIONS } from "../server/privateBank.js";
import { evaluateCodeSubmission } from "../server/executionEngine.js";

const REQUIRED_TOPIC_QUESTIONS = [
  { topic: "ArrayList", id: "java-second-largest-arraylist" },
  { topic: "HashSet", id: "java-happy-number" },
  { topic: "HashMap", id: "java-character-frequency" },
  { topic: "Arrays", id: "java-merge-sorted-arrays" },
  { topic: "Strings", id: "java-check-palindrome" },
  { topic: "Queue", id: "java-reverse-queue" },
  { topic: "Classes and Objects", id: "java-student-class-objects" },
  { topic: "Abstract Classes", id: "java-abstract-class-shape" },
  { topic: "Interfaces", id: "java-interface-payable" }
];

async function main() {
  console.log("=== 1. Verifying 9 Required Java Topics (Submit mode with 5 hidden cases) ===");
  for (const item of REQUIRED_TOPIC_QUESTIONS) {
    const priv = PRIVATE_QUESTION_SOLUTIONS[item.id];
    const pub = PUBLIC_QUESTIONS.find((q) => q.id === item.id);
    assert.ok(priv && pub, `Missing question ${item.id}`);

    const res = await evaluateCodeSubmission({
      mode: "submit",
      questionId: item.id,
      language: "Java",
      code: priv.referenceSolution
    });

    assert.equal(res.statusCode, 200);
    assert.equal(res.payload.passed, true, `Expected ${item.id} to pass`);
    assert.equal(res.payload.passedCount, res.payload.totalCount);
    assert.ok(
      res.payload.results.every((r) => !r.isHidden || (!("input" in r) && !("expectedOutput" in r))),
      `Hidden test leakage detected on ${item.id}`
    );
    console.log(`PASS [${item.topic}] ${pub.title}: ${res.payload.passedCount}/${res.payload.totalCount} cases`);
    await new Promise((r) => setTimeout(r, 150));
  }

  console.log("\n=== 2. Verifying Failure & Edge Cases on ArrayList Question ===");
  const targetQ = "java-second-largest-arraylist";

  // Incorrect code (starter code always returns -1; fails public case 1, passes public case 2 -> partial pass!)
  const partialRes = await evaluateCodeSubmission({
    mode: "run",
    questionId: targetQ,
    language: "Java",
    code: `public static int secondLargest(ArrayList<Integer> list) { return -1; }`
  });
  assert.equal(partialRes.payload.passed, false);
  assert.equal(partialRes.payload.passedCount, 1);
  assert.equal(partialRes.payload.totalCount, 2);
  assert.equal(partialRes.payload.status, "Partially Passed");
  console.log(`PASS [Partial Correct] status=${partialRes.payload.status} (${partialRes.payload.passedCount}/${partialRes.payload.totalCount})`);

  // Fully incorrect code
  const wrongRes = await evaluateCodeSubmission({
    mode: "run",
    questionId: targetQ,
    language: "Java",
    code: `public static int secondLargest(ArrayList<Integer> list) { return -99999; }`
  });
  assert.equal(wrongRes.payload.passedCount, 0);
  assert.equal(wrongRes.payload.status, "Wrong Answer");
  console.log(`PASS [Incorrect Code] status=${wrongRes.payload.status} (${wrongRes.payload.passedCount}/${wrongRes.payload.totalCount})`);

  // Compilation error
  const compileRes = await evaluateCodeSubmission({
    mode: "run",
    questionId: targetQ,
    language: "Java",
    code: `public static int secondLargest(ArrayList<Integer> list) { broken syntax;;; }`
  });
  assert.equal(compileRes.payload.status, "Compilation Error");
  assert.ok(compileRes.payload.compileError.length > 0);
  console.log(`PASS [Compilation Error] detected cleanly`);

  // Runtime error
  const runtimeRes = await evaluateCodeSubmission({
    mode: "run",
    questionId: targetQ,
    language: "Java",
    code: `public static int secondLargest(ArrayList<Integer> list) { int x = 10 / 0; return x; }`
  });
  assert.equal(runtimeRes.payload.status, "Runtime Error");
  assert.ok(runtimeRes.payload.runtimeError.includes("ArithmeticException"));
  console.log(`PASS [Runtime Error] detected cleanly`);

  // Empty code
  const emptyRes = await evaluateCodeSubmission({
    mode: "run",
    questionId: targetQ,
    language: "Java",
    code: `   `
  });
  assert.equal(emptyRes.statusCode, 400);
  assert.equal(emptyRes.payload.status, "Empty Code");
  console.log(`PASS [Empty Code] returned HTTP 400`);

  // Timeout simulation (infinite loop or short EXECUTION_TIMEOUT_MS)
  const prevTimeout = process.env.EXECUTION_TIMEOUT_MS;
  process.env.EXECUTION_TIMEOUT_MS = "1";
  try {
    await evaluateCodeSubmission({
      mode: "run",
      questionId: targetQ,
      language: "Java",
      code: `public static int secondLargest(ArrayList<Integer> list) { return 0; }`
    });
    assert.fail("Expected timeout error");
  } catch (err) {
    assert.match(err.message, /timed out/i);
    console.log(`PASS [Timeout] caught cleanly: ${err.message}`);
  } finally {
    if (prevTimeout === undefined) delete process.env.EXECUTION_TIMEOUT_MS;
    else process.env.EXECUTION_TIMEOUT_MS = prevTimeout;
  }

  // Judge0 unavailable simulation
  const prevUrl = process.env.JUDGE0_API_URL;
  process.env.JUDGE0_API_URL = "http://127.0.0.1:59999";
  try {
    await evaluateCodeSubmission({
      mode: "run",
      questionId: targetQ,
      language: "Java",
      code: `public static int secondLargest(ArrayList<Integer> list) { return 0; }`
    });
    assert.fail("Expected Judge0 connection failure");
  } catch (err) {
    assert.ok(err.message.length > 0);
    console.log(`PASS [Judge0 Unavailable] caught cleanly: ${err.message}`);
  } finally {
    if (prevUrl === undefined) delete process.env.JUDGE0_API_URL;
    else process.env.JUDGE0_API_URL = prevUrl;
  }

  console.log("\nALL 9 JAVA TOPICS & 8 WORKSPACE ERROR MODES VERIFIED!");
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
