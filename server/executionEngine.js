// ==============================================================================
// CodeForge Trusted Server-Side Execution & Evaluation Engine
// Used by Vercel Serverless Functions (/api/*) and Vite Dev Middleware.
// Never bundled into browser assets.
// ==============================================================================

import { createClient } from "@supabase/supabase-js";
import ws from "ws";
import { PUBLIC_QUESTIONS } from "../src/data/publicQuestions.js";
import { PRACTICE_TESTS } from "../src/data/practiceTests.js";
import { PRIVATE_QUESTION_SOLUTIONS, PRIVATE_TEST_MCQ_KEYS } from "./privateBank.js";
import { MCQ_POOL_KEYS } from "./packs/mcqPoolKeys.js";
import { loadGeneratedAttempt, markMemoryAttemptSubmitted, recordUserExposure } from "./examEngine.js";

const PUBLIC_QUESTION_MAP = Object.fromEntries(PUBLIC_QUESTIONS.map((q) => [q.id, q]));
const PRACTICE_TEST_MAP = Object.fromEntries(PRACTICE_TESTS.map((t) => [t.id, t]));

export const JUDGE0_LANGUAGE_IDS = {
  Java: 91,
  Python: 92,
  C: 103,
  "C++": 105,
  JavaScript: 102
};

// Lightweight in-memory sliding-window rate limiter per client key
const RATE_BUCKETS = new Map();
export function checkRateLimit(clientKey = "local", limit = 40, windowMs = 60_000) {
  const now = Date.now();
  const entry = RATE_BUCKETS.get(clientKey) || [];
  const fresh = entry.filter((ts) => now - ts < windowMs);
  if (fresh.length >= limit) {
    RATE_BUCKETS.set(clientKey, fresh);
    return false;
  }
  fresh.push(now);
  RATE_BUCKETS.set(clientKey, fresh);
  return true;
}

export function normalizeOutput(value) {
  return String(value ?? "")
    .replace(/\r\n/g, "\n")
    .replace(/\r/g, "")
    .split("\n")
    .map((line) => line.replace(/\s+$/g, ""))
    .join("\n")
    .trim();
}

export function reconstructTrustedProgram(studentCode, questionId, language) {
  const code = String(studentCode ?? "");
  const priv = PRIVATE_QUESTION_SOLUTIONS[questionId];
  const pub = PUBLIC_QUESTION_MAP[questionId];

  // If the question has a trusted server driver template AND the active language
  // matches the question's primary language (e.g., Java function/OOP mode), inject safely.
  if (priv?.serverDriverTemplate && (!pub?.language || pub.language === language)) {
    return priv.serverDriverTemplate.replace("{{STUDENT_CODE}}", code);
  }

  // Fallback for multi-language program questions (q-1..q-10 or custom program challenges)
  return code;
}

export async function runOnJudge0({ sourceCode, language = "Java", stdin = "", retries = 1 }) {
  const baseUrl = (process.env.JUDGE0_API_URL || "https://ce.judge0.com").replace(/\/+$/, "");
  const apiKey = process.env.JUDGE0_API_KEY || "";
  const apiHost = process.env.JUDGE0_API_HOST || "";
  const timeoutMs = Number(process.env.EXECUTION_TIMEOUT_MS || "15000");
  const languageId = JUDGE0_LANGUAGE_IDS[language] || 91;

  const headers = { "Content-Type": "application/json" };
  if (apiKey) headers["X-RapidAPI-Key"] = apiKey;
  if (apiHost) headers["X-RapidAPI-Host"] = apiHost;

  let lastError = null;
  for (let attempt = 0; attempt <= retries; attempt++) {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), timeoutMs);

    try {
      const response = await fetch(`${baseUrl}/submissions?base64_encoded=false&wait=true`, {
        method: "POST",
        headers,
        signal: controller.signal,
        body: JSON.stringify({
          source_code: sourceCode,
          language_id: languageId,
          stdin: stdin === "None" ? "" : String(stdin ?? ""),
          cpu_time_limit: 5,
          wall_time_limit: 10
        })
      });

      clearTimeout(timer);

      if (response.status === 429 || response.status >= 500) {
        lastError = new Error(`Execution service returned HTTP ${response.status}`);
        if (attempt < retries) {
          await new Promise((r) => setTimeout(r, 600 * (attempt + 1)));
          continue;
        }
        throw lastError;
      }

      if (!response.ok) {
        const text = await response.text().catch(() => "");
        throw new Error(`Judge0 API error (${response.status}): ${text || response.statusText}`);
      }

      return await response.json();
    } catch (err) {
      clearTimeout(timer);
      lastError = err.name === "AbortError"
        ? new Error(`Execution timed out after ${Math.round(timeoutMs / 1000)}s`)
        : err;
      if (attempt < retries) {
        await new Promise((r) => setTimeout(r, 500));
        continue;
      }
      throw lastError;
    }
  }

  throw lastError || new Error("Unknown execution error");
}

export function getSupabaseAdmin() {
  const url = process.env.SUPABASE_URL || process.env.VITE_SUPABASE_URL;
  const serviceKey = process.env.SUPABASE_SERVICE_ROLE_KEY;
  if (!url || !serviceKey || url.includes("your-project-ref")) return null;
  return createClient(url, serviceKey, {
    auth: { autoRefreshToken: false, persistSession: false },
    realtime: { transport: ws }
  });
}

export async function verifyAuthenticatedUser(admin, authToken) {
  if (!admin) return { user: null, authRequired: false };
  if (!authToken) return { user: null, authRequired: true, error: "Authentication token required." };
  try {
    const { data, error } = await admin.auth.getUser(authToken);
    if (error || !data?.user) {
      return { user: null, authRequired: true, error: "Invalid or expired authentication session." };
    }
    return { user: data.user, authRequired: true };
  } catch {
    return { user: null, authRequired: true, error: "Failed to verify user session." };
  }
}

async function resolveQuestionContext(questionId, customQuestion, allowClientCustom = true) {
  const pub = PUBLIC_QUESTION_MAP[questionId];
  const priv = PRIVATE_QUESTION_SOLUTIONS[questionId];

  if (pub && priv) {
    const publicCases = (pub.publicTestCases || []).map((tc, idx) => ({
      id: tc.id || `pub-${idx + 1}`,
      isHidden: false,
      stdin: tc.stdin ?? "",
      displayInput: tc.displayInput || tc.stdin || "None",
      expectedOutput: tc.expectedOutput ?? ""
    }));
    const hiddenCases = (priv.hiddenTestCases || []).map((tc, idx) => ({
      id: `hid-${idx + 1}`,
      isHidden: true,
      stdin: tc.stdin ?? "",
      expectedOutput: tc.expectedOutput ?? ""
    }));
    return {
      question: pub,
      publicCases,
      hiddenCases,
      serverDriverTemplate: priv.serverDriverTemplate || ""
    };
  }

  // Try Supabase if configured (for admin-published DB questions)
  const admin = getSupabaseAdmin();
  if (admin && questionId) {
    const [{ data: q }, { data: sol }, { data: cases }] = await Promise.all([
      admin.from("questions").select("*").eq("id", questionId).maybeSingle(),
      admin.from("question_solutions").select("server_driver_template").eq("question_id", questionId).maybeSingle(),
      admin.from("test_cases").select("*").eq("question_id", questionId).order("sort_order", { ascending: true })
    ]);
    if (q && cases?.length) {
      return {
        question: q,
        publicCases: cases.filter((c) => !c.is_hidden).map((c) => ({
          id: c.id,
          isHidden: false,
          stdin: c.stdin,
          displayInput: c.display_input || c.stdin,
          expectedOutput: c.expected_output
        })),
        hiddenCases: cases.filter((c) => c.is_hidden).map((c) => ({
          id: c.id,
          isHidden: true,
          stdin: c.stdin,
          expectedOutput: c.expected_output
        })),
        serverDriverTemplate: sol?.server_driver_template || ""
      };
    }
  }

  // Custom local admin-added question fallback (Local Evaluation Preview only)
  if (allowClientCustom && customQuestion) {
    return {
      question: customQuestion,
      publicCases: [
        {
          id: "custom-pub-1",
          isHidden: false,
          stdin: customQuestion.sampleInput === "None" ? "" : customQuestion.sampleInput || "",
          displayInput: customQuestion.sampleInput || "None",
          expectedOutput: customQuestion.expectedOutput || ""
        }
      ],
      hiddenCases: [],
      serverDriverTemplate: ""
    };
  }

  return null;
}

export async function evaluateCodeSubmission({
  mode = "run",
  questionId,
  language = "Java",
  code = "",
  customQuestion = null,
  authToken = ""
}) {
  const trimmed = String(code ?? "").trim();
  if (!trimmed) {
    return {
      statusCode: 400,
      payload: {
        success: false,
        mode,
        status: "Empty Code",
        passed: false,
        passedCount: 0,
        totalCount: 0,
        executionTimeMs: 0,
        memoryKb: 0,
        compileError: "",
        runtimeError: "Please write your solution before running or submitting.",
        results: []
      }
    };
  }

  const admin = getSupabaseAdmin();
  const authCheck = await verifyAuthenticatedUser(admin, authToken);
  if (authCheck.authRequired && !authCheck.user) {
    return { statusCode: 401, payload: { error: authCheck.error } };
  }

  const allowClientCustom = !admin || mode !== "submit";
  const ctx = await resolveQuestionContext(questionId, customQuestion, allowClientCustom);
  if (!ctx) {
    return {
      statusCode: 404,
      payload: { error: `Question '${questionId}' not found.` }
    };
  }

  const casesToRun =
    mode === "submit"
      ? [...ctx.publicCases, ...ctx.hiddenCases]
      : ctx.publicCases.length > 0
      ? ctx.publicCases
      : ctx.hiddenCases.slice(0, 1);

  const sourceCode = reconstructTrustedProgram(code, questionId, language);

  const results = [];
  let passedCount = 0;
  let maxTimeMs = 0;
  let maxMemoryKb = 0;
  let compileError = "";
  let runtimeError = "";

  // Execute case 1 first so compilation errors fail fast without extra Judge0 calls
  const taggedCases = casesToRun.map((tc, idx) => ({
    tc,
    orderIdx: idx + 1,
    hiddenNumber: tc.isHidden ? casesToRun.slice(0, idx + 1).filter((c) => c.isHidden).length : 0,
    publicNumber: !tc.isHidden ? casesToRun.slice(0, idx + 1).filter((c) => !c.isHidden).length : 0
  }));

  const firstItem = taggedCases[0];
  const restItems = taggedCases.slice(1);

  const runTaggedCase = async (item) => {
    const exec = await runOnJudge0({
      sourceCode,
      language,
      stdin: item.tc.stdin
    });
    return { item, exec };
  };

  const firstRes = await runTaggedCase(firstItem);
  const allExecuted = [firstRes];

  const firstCompileErr = (firstRes.exec.compile_output || "").trim();
  if (!firstCompileErr && restItems.length > 0) {
    // Run remaining cases concurrently in batches of 4 for fast evaluation
    for (let i = 0; i < restItems.length; i += 4) {
      const batch = restItems.slice(i, i + 4);
      const batchRes = await Promise.all(batch.map(runTaggedCase));
      allExecuted.push(...batchRes);
    }
  }

  for (const { item, exec } of allExecuted) {
    const { tc, orderIdx, hiddenNumber, publicNumber } = item;
    const timeMs = exec.time ? Math.round(parseFloat(exec.time) * 1000) : 0;
    const memoryKb = exec.memory || 0;
    maxTimeMs = Math.max(maxTimeMs, timeMs);
    maxMemoryKb = Math.max(maxMemoryKb, memoryKb);

    const cErr = (exec.compile_output || "").trim();
    const rErr = (exec.stderr || "").trim();
    const statusDesc = exec.status?.description || "Completed";
    const statusId = exec.status?.id || 3;

    if (cErr) {
      compileError = cErr;
      results.push({
        index: orderIdx,
        isHidden: tc.isHidden,
        label: tc.isHidden ? `Hidden Test Case ${hiddenNumber}` : `Public Test Case ${publicNumber}`,
        passed: false,
        status: "Compilation Error",
        executionTimeMs: timeMs
      });
      break;
    }

    const actualNorm = normalizeOutput(exec.stdout);
    const expectedNorm = normalizeOutput(tc.expectedOutput);
    const isRuntimeFail = Boolean(rErr) || (statusId !== 3 && statusId !== 4);
    const passed = !isRuntimeFail && actualNorm === expectedNorm;

    if (passed) passedCount++;
    if (isRuntimeFail && !runtimeError) {
      runtimeError = rErr || statusDesc;
    }

    // Security guarantee: NEVER reveal hidden test case inputs, expected outputs, or raw outputs
    if (tc.isHidden) {
      results.push({
        index: orderIdx,
        isHidden: true,
        label: `Hidden Test Case ${hiddenNumber}`,
        passed,
        status: isRuntimeFail ? statusDesc : passed ? "Passed" : "Failed",
        executionTimeMs: timeMs
      });
    } else {
      results.push({
        index: orderIdx,
        isHidden: false,
        label: `Public Test Case ${publicNumber}`,
        passed,
        status: isRuntimeFail ? statusDesc : passed ? "Passed" : "Wrong Answer",
        input: tc.displayInput || tc.stdin || "None",
        expectedOutput: tc.expectedOutput,
        actualOutput: isRuntimeFail
          ? rErr || statusDesc
          : (exec.stdout ?? "").trim() || "(No output produced)",
        executionTimeMs: timeMs
      });
    }
  }

  const totalCount = casesToRun.length;
  const allPassed = !compileError && totalCount > 0 && passedCount === totalCount;
  const overallStatus = compileError
    ? "Compilation Error"
    : runtimeError && passedCount === 0
    ? "Runtime Error"
    : allPassed
    ? "Accepted"
    : passedCount > 0
    ? "Partially Passed"
    : "Wrong Answer";

  // Persist to Supabase submissions table if admin credentials & verified user exist
  let persistedInSupabase = false;
  if (admin && authCheck.user && mode === "submit") {
    try {
      await admin.from("submissions").insert({
        user_id: authCheck.user.id,
        question_id: questionId,
        language,
        submitted_code: code,
        status: overallStatus,
        passed: allPassed,
        passed_count: passedCount,
        total_count: totalCount,
        execution_time_ms: maxTimeMs,
        memory_kb: maxMemoryKb,
        compile_error: compileError,
        runtime_error: runtimeError,
        test_results: results
      });
      persistedInSupabase = true;
    } catch {
      // Do not fail code execution response if optional DB logging fails
    }
  }

  return {
    statusCode: 200,
    payload: {
      success: !compileError,
      mode,
      questionId,
      language,
      status: overallStatus,
      passed: allPassed,
      passedCount,
      totalCount,
      executionTimeMs: maxTimeMs,
      memoryKb: maxMemoryKb,
      compileError,
      runtimeError,
      results,
      persistedInSupabase,
      apiProvider: "Judge0 Cloud Sandbox (Server Proxy)"
    }
  };
}

export function calculateProportionalMarks(passedCount, totalCount, maxMarks) {
  if (!totalCount || totalCount <= 0 || !maxMarks || maxMarks <= 0) return 0;
  const ratio = Math.max(0, Math.min(1, passedCount / totalCount));
  return Math.round(ratio * maxMarks * 100) / 100;
}

export async function evaluatePracticeTestSubmission({
  testId,
  attemptId = "",
  answers = {},
  timeSpentSeconds = 0,
  autoSubmitted = false,
  authToken = ""
}) {
  const admin = getSupabaseAdmin();
  const authCheck = await verifyAuthenticatedUser(admin, authToken);
  if (authCheck.authRequired && !authCheck.user) {
    return { statusCode: 401, payload: { error: authCheck.error } };
  }

  let loadedGenerated = null;
  let test = null;
  if (attemptId) {
    loadedGenerated = await loadGeneratedAttempt({
      admin,
      user: authCheck.user,
      attemptId
    });
    if (loadedGenerated?.forbidden) {
      return { statusCode: 403, payload: { error: "Forbidden: attempt belongs to another student." } };
    }
    if (!loadedGenerated) {
      return { statusCode: 404, payload: { error: `Exam attempt '${attemptId}' not found.` } };
    }
    if (loadedGenerated.clientPayload?.isSubmitted) {
      return { statusCode: 409, payload: { error: "This examination attempt has already been submitted." } };
    }
    const cp = loadedGenerated.clientPayload;
    test = {
      id: cp.blueprintId || cp.testId,
      title: cp.title,
      mode: cp.mode,
      language: cp.language || "Java",
      totalMarks: cp.totalMarks,
      questions: cp.items || []
    };
  } else {
    test = PRACTICE_TEST_MAP[testId];
  }

  if (!test) {
    return { statusCode: 404, payload: { error: `Practice test '${testId}' not found.` } };
  }

  const evaluatedQuestions = await Promise.all(
    test.questions.map(async (tq) => {
      const ans = answers[tq.id] || {};
      if (tq.questionType === "mcq") {
        const key = (tq.mcqId && MCQ_POOL_KEYS[tq.mcqId]) || PRIVATE_TEST_MCQ_KEYS[tq.id];
        const selected =
          typeof ans.selectedOptionIndex === "number" ? ans.selectedOptionIndex : null;
        const isCorrect = key && selected === key.correctIndex;
        const awarded = isCorrect ? tq.marks : 0;

        return {
          mcqMax: tq.marks,
          mcqEarned: awarded,
          codingMax: 0,
          codingEarned: 0,
          result: {
            testQuestionId: tq.id,
            mcqId: tq.mcqId || null,
            questionType: "mcq",
            prompt: tq.mcqPrompt,
            selectedOptionIndex: selected,
            correctOptionIndex: key?.correctIndex ?? null,
            explanation: key?.explanation || "",
            isCorrect: Boolean(isCorrect),
            awardedMarks: awarded,
            maxMarks: tq.marks
          }
        };
      }

      const code = String(ans.code ?? "");
      const qMeta = PUBLIC_QUESTION_MAP[tq.questionId];
      const priv = PRIVATE_QUESTION_SOLUTIONS[tq.questionId];
      const hiddenCases = priv?.hiddenTestCases || [];

      let passedHidden = 0;
      let status = "Not Attempted";
      let compileError = "";
      let runtimeError = "";
      const caseResults = [];

      const isUnmodifiedStarter =
        Boolean(qMeta?.starterCode) &&
        normalizeOutput(code) === normalizeOutput(qMeta.starterCode);

      if (code.trim() && !isUnmodifiedStarter && hiddenCases.length > 0) {
        const sourceCode = reconstructTrustedProgram(code, tq.questionId, test.language || "Java");
        // Run first hidden case to detect compile errors quickly, then run remaining cases in parallel
        const firstExec = await runOnJudge0({
          sourceCode,
          language: test.language || "Java",
          stdin: hiddenCases[0].stdin,
          retries: 2
        });
        const allHiddenExecs = [firstExec];
        const firstCErr = (firstExec.compile_output || "").trim();
        if (!firstCErr && hiddenCases.length > 1) {
          const restExecs = await Promise.all(
            hiddenCases.slice(1).map((tc) =>
              runOnJudge0({
                sourceCode,
                language: test.language || "Java",
                stdin: tc.stdin,
                retries: 2
              })
            )
          );
          allHiddenExecs.push(...restExecs);
        }

        for (let i = 0; i < allHiddenExecs.length; i++) {
          const tc = hiddenCases[i];
          const exec = allHiddenExecs[i];
          const cErr = (exec.compile_output || "").trim();
          const rErr = (exec.stderr || "").trim();
          if (cErr) {
            compileError = cErr;
            status = "Compilation Error";
            caseResults.push({ index: i + 1, label: `Hidden Case ${i + 1}`, passed: false, status: "Compilation Error" });
            break;
          }
          const passed =
            !rErr &&
            exec.status?.id === 3 &&
            normalizeOutput(exec.stdout) === normalizeOutput(tc.expectedOutput);
          if (passed) passedHidden++;
          if (rErr && !runtimeError) runtimeError = rErr;
          caseResults.push({
            index: i + 1,
            label: `Hidden Case ${i + 1}`,
            passed,
            status: rErr ? exec.status?.description || "Runtime Error" : passed ? "Passed" : "Failed"
          });
        }
        if (!compileError) {
          status =
            passedHidden === hiddenCases.length
              ? "Accepted"
              : passedHidden > 0
              ? "Partially Passed"
              : runtimeError
              ? "Runtime Error"
              : "Wrong Answer";
        }
      }

      const awarded = calculateProportionalMarks(passedHidden, hiddenCases.length, tq.marks);

      return {
        mcqMax: 0,
        mcqEarned: 0,
        codingMax: tq.marks,
        codingEarned: awarded,
        result: {
          testQuestionId: tq.id,
          questionType: "coding",
          questionId: tq.questionId,
          title: qMeta?.title || tq.questionId,
          status,
          passedHidden,
          totalHidden: hiddenCases.length,
          awardedMarks: awarded,
          maxMarks: tq.marks,
          compileError,
          runtimeError,
          caseResults
        }
      };
    })
  );

  let totalEarned = 0;
  let mcqMarksEarned = 0;
  let mcqMaxMarks = 0;
  let codingMarksEarned = 0;
  let codingMaxMarks = 0;
  const questionResults = [];

  for (const item of evaluatedQuestions) {
    mcqMaxMarks += item.mcqMax;
    mcqMarksEarned += item.mcqEarned;
    codingMaxMarks += item.codingMax;
    codingMarksEarned += item.codingEarned;
    totalEarned += item.mcqEarned + item.codingEarned;
    questionResults.push(item.result);
  }

  const earnedMarks = Math.round(totalEarned * 100) / 100;
  const percentage =
    test.totalMarks > 0 ? Math.round((earnedMarks / test.totalMarks) * 10000) / 100 : 0;

  const attemptRecord = {
    id: attemptId || undefined,
    testId: test.id,
    testTitle: test.title,
    mode: test.mode,
    status: autoSubmitted ? "auto_submitted" : "submitted",
    earnedMarks,
    totalMarks: test.totalMarks,
    percentage,
    timeSpentSeconds,
    submittedAt: new Date().toISOString(),
    breakdown: {
      isGenerated: Boolean(loadedGenerated),
      blueprintId: test.id,
      testTitle: test.title,
      mode: test.mode,
      languageId: loadedGenerated?.clientPayload?.languageId || "java",
      language: test.language || "Java",
      durationMinutes: loadedGenerated?.clientPayload?.durationMinutes || 45,
      totalMarks: test.totalMarks,
      mcqMarksEarned,
      mcqMaxMarks,
      codingMarksEarned: Math.round(codingMarksEarned * 100) / 100,
      codingMaxMarks,
      questionResults
    }
  };

  if (!admin && loadedGenerated?.source === "memory") {
    markMemoryAttemptSubmitted(attemptId, attemptRecord);
  }

  if (admin && authCheck.user) {
    try {
      if (loadedGenerated?.source === "v2") {
        await admin
          .from("generated_exam_attempts")
          .update({
            status: attemptRecord.status,
            submitted_at: attemptRecord.submittedAt,
            time_spent_seconds: timeSpentSeconds,
            earned_marks: earnedMarks,
            percentage,
            breakdown: attemptRecord.breakdown
          })
          .eq("id", attemptId)
          .eq("user_id", authCheck.user.id);

        await recordUserExposure(admin, authCheck.user.id, test.questions);
      } else if (loadedGenerated?.source === "v1") {
        await admin
          .from("test_attempts")
          .update({
            status: attemptRecord.status,
            submitted_at: attemptRecord.submittedAt,
            time_spent_seconds: timeSpentSeconds,
            earned_marks: earnedMarks,
            total_marks: test.totalMarks,
            percentage,
            breakdown: attemptRecord.breakdown
          })
          .eq("id", attemptId)
          .eq("user_id", authCheck.user.id);
      } else {
        const { data: insertedAttempt } = await admin
          .from("test_attempts")
          .insert({
            user_id: authCheck.user.id,
            test_id: test.id,
            status: attemptRecord.status,
            submitted_at: attemptRecord.submittedAt,
            time_spent_seconds: timeSpentSeconds,
            earned_marks: earnedMarks,
            total_marks: test.totalMarks,
            percentage,
            breakdown: attemptRecord.breakdown
          })
          .select("id")
          .single();
        if (insertedAttempt?.id) {
          attemptRecord.id = insertedAttempt.id;
          const answerRows = questionResults.map((qr) => {
            const rawAns = answers[qr.testQuestionId] || {};
            return {
              attempt_id: insertedAttempt.id,
              user_id: authCheck.user.id,
              test_question_id: qr.testQuestionId,
              selected_option_index:
                qr.questionType === "mcq" ? qr.selectedOptionIndex : null,
              submitted_code:
                qr.questionType === "coding" ? String(rawAns.code ?? "") : "",
              passed_test_cases: qr.questionType === "coding" ? qr.passedHidden || 0 : qr.isCorrect ? 1 : 0,
              total_test_cases: qr.questionType === "coding" ? qr.totalHidden || 0 : 1,
              awarded_marks: qr.awardedMarks,
              evaluation_details: qr
            };
          });
          if (answerRows.length > 0) {
            await admin.from("test_attempt_answers").insert(answerRows);
          }
        }
      }
    } catch {
      // Optional DB persistence failure does not discard evaluated score
    }
  }

  return { statusCode: 200, payload: attemptRecord };
}
