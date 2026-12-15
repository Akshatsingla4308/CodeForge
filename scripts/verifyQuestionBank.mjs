// ==============================================================================
// Fast & Authentic Batch Judge0 CE Question Bank Verifier
// Verifies EVERY public & hidden test case of EVERY question using
// real sandboxed Judge0 CE execution (POST /submissions/batch in chunks of 20).
// Usage:
//   node scripts/verifyQuestionBank.mjs                  (all questions)
//   node scripts/verifyQuestionBank.mjs java-lists       (filter by id or topic)
//   node scripts/verifyQuestionBank.mjs --summary        (print distribution only)
// ==============================================================================

import fs from "node:fs";
import path from "node:path";
import { PUBLIC_QUESTIONS } from "../src/data/publicQuestions.js";
import { PRIVATE_QUESTION_SOLUTIONS } from "../server/privateBank.js";
import {
  JUDGE0_LANGUAGE_IDS,
  normalizeOutput,
  reconstructTrustedProgram
} from "../server/executionEngine.js";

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

const BASE_URL = (process.env.JUDGE0_API_URL || "https://ce.judge0.com").replace(/\/+$/, "");
const API_KEY = process.env.JUDGE0_API_KEY || "";
const API_HOST = process.env.JUDGE0_API_HOST || "";

function buildHeaders() {
  const h = { "Content-Type": "application/json" };
  if (API_KEY) h["X-RapidAPI-Key"] = API_KEY;
  if (API_HOST) h["X-RapidAPI-Host"] = API_HOST;
  return h;
}

async function submitBatchWithRetry(submissions, maxRetries = 4) {
  for (let attempt = 0; attempt <= maxRetries; attempt++) {
    try {
      const res = await fetch(`${BASE_URL}/submissions/batch?base64_encoded=false`, {
        method: "POST",
        headers: buildHeaders(),
        body: JSON.stringify({ submissions })
      });
      if (res.status === 429 || res.status >= 500) {
        if (attempt < maxRetries) {
          await new Promise((r) => setTimeout(r, 1500 * (attempt + 1)));
          continue;
        }
        throw new Error(`Judge0 batch POST HTTP ${res.status}`);
      }
      if (!res.ok) {
        const txt = await res.text().catch(() => "");
        throw new Error(`Judge0 batch POST (${res.status}): ${txt}`);
      }
      const tokens = await res.json();
      if (!Array.isArray(tokens) || tokens.length !== submissions.length) {
        throw new Error("Unexpected batch token payload");
      }
      const tokenStr = tokens.map((t) => t.token).join(",");

      for (let poll = 0; poll < 25; poll++) {
        await new Promise((r) => setTimeout(r, poll === 0 ? 900 : 800));
        const gRes = await fetch(
          `${BASE_URL}/submissions/batch?base64_encoded=false&tokens=${tokenStr}&fields=stdout,stderr,compile_output,status,time`,
          { headers: buildHeaders() }
        );
        if (gRes.status === 429 || gRes.status >= 500) {
          await new Promise((r) => setTimeout(r, 1200));
          continue;
        }
        if (!gRes.ok) continue;
        const gJson = await gRes.json();
        const subs = gJson?.submissions || [];
        if (subs.length === submissions.length && subs.every((s) => s?.status?.id >= 3)) {
          return subs;
        }
      }
      throw new Error("Timed out polling Judge0 batch results");
    } catch (err) {
      if (attempt >= maxRetries) throw err;
      await new Promise((r) => setTimeout(r, 1500 * (attempt + 1)));
    }
  }
  return [];
}

function printDistribution(questions) {
  const byLang = {};
  const byTopic = {};
  const byDiff = { Easy: 0, Medium: 0, Hard: 0 };
  for (const q of questions) {
    byLang[q.language] = (byLang[q.language] || 0) + 1;
    byTopic[q.topicId] = (byTopic[q.topicId] || 0) + 1;
    byDiff[q.difficulty] = (byDiff[q.difficulty] || 0) + 1;
  }
  console.log("\nQuestion Bank Distribution:");
  console.log("Total:", questions.length);
  console.log("By Language:", byLang);
  console.log("By Difficulty:", byDiff);
  console.log("By Topic:", byTopic);
}

async function main() {
  const arg = process.argv[2] || "";
  if (arg === "--summary") {
    printDistribution(PUBLIC_QUESTIONS);
    return;
  }

  const questions = arg
    ? PUBLIC_QUESTIONS.filter(
        (q) => q.id === arg || q.topicId === arg || q.languageId === arg || q.id.startsWith(arg)
      )
    : PUBLIC_QUESTIONS;

  if (!questions.length) {
    console.error(`No questions matched filter "${arg}".`);
    process.exit(1);
  }

  // Structural integrity & uniqueness check
  const seenIds = new Set();
  const flatItems = [];
  const structuralFailures = [];

  for (const q of questions) {
    if (seenIds.has(q.id)) {
      structuralFailures.push({ id: q.id, reason: "Duplicate question id" });
      continue;
    }
    seenIds.add(q.id);

    const priv = PRIVATE_QUESTION_SOLUTIONS[q.id];
    if (!priv) {
      structuralFailures.push({ id: q.id, reason: "Missing private solution entry" });
      continue;
    }

    const source = reconstructTrustedProgram(priv.referenceSolution, q.id, q.language);
    const languageId = JUDGE0_LANGUAGE_IDS[q.language] || 91;
    const allCases = [
      ...(q.publicTestCases || []).map((tc, i) => ({ ...tc, label: `pub-${i + 1}` })),
      ...(priv.hiddenTestCases || []).map((hc, i) => ({ ...hc, label: `hid-${i + 1}` }))
    ];
    if (allCases.length === 0) {
      structuralFailures.push({ id: q.id, reason: "Zero test cases" });
      continue;
    }

    for (const tc of allCases) {
      flatItems.push({
        qId: q.id,
        qTitle: q.title,
        caseLabel: tc.label,
        expectedOutput: tc.expectedOutput,
        submission: {
          language_id: languageId,
          source_code: source,
          stdin: tc.stdin === "None" ? "" : String(tc.stdin ?? ""),
          cpu_time_limit: 5,
          wall_time_limit: 10
        }
      });
    }
  }

  if (structuralFailures.length) {
    console.error("Structural failures:", JSON.stringify(structuralFailures, null, 2));
    process.exit(1);
  }

  console.log(
    `Batch-verifying ${questions.length} questions (${flatItems.length} total public + hidden test cases) via Judge0 CE...`
  );

  const BATCH_SIZE = 20;
  const failures = [];
  const perQuestion = new Map();
  for (const q of questions) {
    perQuestion.set(q.id, { passed: 0, total: 0 });
  }

  for (let i = 0; i < flatItems.length; i += BATCH_SIZE) {
    const chunk = flatItems.slice(i, i + BATCH_SIZE);
    const batchNum = Math.floor(i / BATCH_SIZE) + 1;
    const totalBatches = Math.ceil(flatItems.length / BATCH_SIZE);
    const results = await submitBatchWithRetry(chunk.map((item) => item.submission));

    for (let j = 0; j < chunk.length; j++) {
      const meta = chunk[j];
      const exec = results[j] || {};
      const stats = perQuestion.get(meta.qId);
      stats.total++;

      const actual = normalizeOutput(exec.stdout);
      const expected = normalizeOutput(meta.expectedOutput);
      const cErr = (exec.compile_output || "").trim();
      const rErr = (exec.stderr || "").trim();

      if (!cErr && !rErr && exec.status?.id === 3 && actual === expected) {
        stats.passed++;
      } else {
        failures.push({
          id: meta.qId,
          case: meta.caseLabel,
          expected,
          actual,
          compileError: cErr,
          runtimeError: rErr,
          status: exec.status?.description
        });
      }
    }

    if (batchNum % 10 === 0 || batchNum === totalBatches) {
      console.log(`Progress: batch ${batchNum}/${totalBatches} (${Math.min(i + BATCH_SIZE, flatItems.length)}/${flatItems.length} cases, failures: ${failures.length})`);
    }
    await new Promise((r) => setTimeout(r, 250));
  }

  let verifiedQuestions = 0;
  let totalPassedCases = 0;
  for (const [qId, st] of perQuestion.entries()) {
    totalPassedCases += st.passed;
    if (st.total > 0 && st.passed === st.total) {
      verifiedQuestions++;
    } else if (!arg) {
      console.log(`FAIL [${qId}] ${st.passed}/${st.total}`);
    } else {
      console.log(`${st.passed === st.total ? "PASS" : "FAIL"} [${qId}] ${st.passed}/${st.total}`);
    }
  }

  printDistribution(questions);
  console.log(
    `\nSummary: ${totalPassedCases}/${flatItems.length} test cases passed across ${verifiedQuestions}/${questions.length} verified questions.`
  );

  if (failures.length > 0) {
    console.error("Failures (first 20):", JSON.stringify(failures.slice(0, 20), null, 2));
    process.exit(1);
  }
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
