// ==============================================================================
// Supabase Edge Function: execute-code
// Evaluates student code securely using server-side question drivers & Judge0,
// keeps hidden test cases private, and persists submissions/test attempt scores.
// ==============================================================================

import { createClient } from "https://esm.sh/@supabase/supabase-js@2";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
  "Access-Control-Allow-Methods": "POST, OPTIONS"
};

const LANGUAGE_MAP: Record<string, number> = {
  Java: 91,
  Python: 92,
  C: 103,
  "C++": 105,
  JavaScript: 102
};

function normalizeOutput(value: string | null | undefined): string {
  return String(value ?? "")
    .replace(/\r\n/g, "\n")
    .replace(/\r/g, "")
    .split("\n")
    .map((line) => line.replace(/\s+$/g, ""))
    .join("\n")
    .trim();
}

function buildExecutableSource(
  studentCode: string,
  driverTemplate: string,
  language: string
): string {
  if (driverTemplate && driverTemplate.includes("{{STUDENT_CODE}}")) {
    return driverTemplate.replace("{{STUDENT_CODE}}", studentCode);
  }
  if (language === "Java" && !/\bclass\s+Main\b/.test(studentCode)) {
    return `import java.util.*;\n\n${studentCode}`;
  }
  return studentCode;
}

async function runSingleJudge0(
  sourceCode: string,
  languageId: number,
  stdin: string
) {
  const judge0Url = Deno.env.get("JUDGE0_API_URL") || "https://ce.judge0.com";
  const judge0Key = Deno.env.get("JUDGE0_API_KEY") || "";
  const judge0Host = Deno.env.get("JUDGE0_API_HOST") || "";
  const timeoutMs = Number(Deno.env.get("EXECUTION_TIMEOUT_MS") || "15000");

  const headers: Record<string, string> = { "Content-Type": "application/json" };
  if (judge0Key) headers["X-RapidAPI-Key"] = judge0Key;
  if (judge0Host) headers["X-RapidAPI-Host"] = judge0Host;

  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeoutMs);

  try {
    const res = await fetch(`${judge0Url}/submissions?base64_encoded=false&wait=true`, {
      method: "POST",
      headers,
      signal: controller.signal,
      body: JSON.stringify({
        source_code: sourceCode,
        language_id: languageId,
        stdin: stdin === "None" ? "" : stdin,
        cpu_time_limit: 5,
        wall_time_limit: 10
      })
    });

    if (!res.ok) {
      throw new Error(`Judge0 HTTP ${res.status}`);
    }
    return await res.json();
  } finally {
    clearTimeout(timer);
  }
}

Deno.serve(async (req) => {
  if (req.method === "OPTIONS") {
    return new Response("ok", { headers: corsHeaders });
  }

  try {
    const supabaseUrl = Deno.env.get("SUPABASE_URL") ?? "";
    const serviceRoleKey = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY") ?? "";
    if (!supabaseUrl || !serviceRoleKey) {
      return new Response(
        JSON.stringify({ error: "Supabase service credentials not configured on Edge Function." }),
        { status: 500, headers: { ...corsHeaders, "Content-Type": "application/json" } }
      );
    }

    const authHeader = req.headers.get("Authorization") ?? "";
    const adminClient = createClient(supabaseUrl, serviceRoleKey);
    const userClient = createClient(supabaseUrl, Deno.env.get("SUPABASE_ANON_KEY") ?? serviceRoleKey, {
      global: { headers: { Authorization: authHeader } }
    });

    const { data: userData } = await userClient.auth.getUser();
    const user = userData?.user;
    if (!user) {
      return new Response(JSON.stringify({ error: "Unauthorized" }), {
        status: 401,
        headers: { ...corsHeaders, "Content-Type": "application/json" }
      });
    }

    const body = await req.json();
    const { mode = "run", questionId, language = "Java", code = "" } = body;

    if (!code || !String(code).trim()) {
      return new Response(
        JSON.stringify({
          success: false,
          status: "Empty Submission",
          passed: false,
          passedCount: 0,
          totalCount: 0,
          results: [],
          error: "Code editor cannot be empty."
        }),
        { status: 400, headers: { ...corsHeaders, "Content-Type": "application/json" } }
      );
    }

    const [{ data: question }, { data: solutionRow }, { data: testCases }] = await Promise.all([
      adminClient.from("questions").select("id, title, driver_mode").eq("id", questionId).single(),
      adminClient.from("question_solutions").select("server_driver_template").eq("question_id", questionId).maybeSingle(),
      adminClient
        .from("test_cases")
        .select("id, is_hidden, stdin, expected_output, display_input, sort_order")
        .eq("question_id", questionId)
        .order("sort_order", { ascending: true })
    ]);

    if (!question || !testCases?.length) {
      return new Response(JSON.stringify({ error: "Question or test cases not found." }), {
        status: 404,
        headers: { ...corsHeaders, "Content-Type": "application/json" }
      });
    }

    const selectedCases = mode === "submit"
      ? testCases
      : testCases.filter((tc) => !tc.is_hidden);

    const languageId = LANGUAGE_MAP[language] ?? 91;
    const finalSource = buildExecutableSource(
      String(code),
      solutionRow?.server_driver_template ?? "",
      language
    );

    const results = [];
    let passedCount = 0;
    let maxTimeMs = 0;
    let maxMemoryKb = 0;
    let compileError = "";
    let runtimeError = "";

    for (let i = 0; i < selectedCases.length; i++) {
      const tc = selectedCases[i];
      const exec = await runSingleJudge0(finalSource, languageId, tc.stdin);
      const timeMs = exec.time ? Math.round(parseFloat(exec.time) * 1000) : 0;
      const memKb = exec.memory || 0;
      maxTimeMs = Math.max(maxTimeMs, timeMs);
      maxMemoryKb = Math.max(maxMemoryKb, memKb);

      const cErr = (exec.compile_output || "").trim();
      const rErr = (exec.stderr || "").trim();
      if (cErr) {
        compileError = cErr;
        results.push({
          index: i + 1,
          isHidden: tc.is_hidden,
          label: tc.is_hidden ? `Hidden Test Case ${i + 1}` : `Public Test Case ${i + 1}`,
          passed: false,
          status: "Compilation Error",
          executionTimeMs: timeMs
        });
        break;
      }

      const actual = normalizeOutput(exec.stdout);
      const expected = normalizeOutput(tc.expected_output);
      const isPass = !rErr && actual === expected;
      if (isPass) passedCount++;
      if (rErr && !runtimeError) runtimeError = rErr;

      // Never return hidden test case input/expected output to client
      results.push(
        tc.is_hidden
          ? {
              index: i + 1,
              isHidden: true,
              label: `Hidden Test Case`,
              passed: isPass,
              status: rErr ? exec.status?.description || "Runtime Error" : isPass ? "Passed" : "Wrong Answer",
              executionTimeMs: timeMs
            }
          : {
              index: i + 1,
              isHidden: false,
              label: `Public Test Case ${i + 1}`,
              passed: isPass,
              status: rErr ? exec.status?.description || "Runtime Error" : isPass ? "Passed" : "Wrong Answer",
              input: tc.display_input || tc.stdin,
              expectedOutput: tc.expected_output,
              actualOutput: rErr || exec.stdout || "(No output)",
              executionTimeMs: timeMs
            }
      );
    }

    const totalCount = selectedCases.length;
    const allPassed = !compileError && passedCount === totalCount && totalCount > 0;
    const status = compileError
      ? "Compilation Error"
      : runtimeError && passedCount === 0
      ? "Runtime Error"
      : allPassed
      ? "Accepted"
      : "Wrong Answer";

    if (mode === "submit") {
      await adminClient.from("submissions").insert({
        user_id: user.id,
        question_id: questionId,
        language,
        submitted_code: code,
        status,
        passed: allPassed,
        passed_count: passedCount,
        total_count: totalCount,
        execution_time_ms: maxTimeMs,
        memory_kb: maxMemoryKb,
        compile_error: compileError,
        runtime_error: runtimeError,
        test_results: results
      });
    }

    return new Response(
      JSON.stringify({
        success: !compileError,
        mode,
        status,
        passed: allPassed,
        passedCount,
        totalCount,
        executionTimeMs: maxTimeMs,
        memoryKb: maxMemoryKb,
        compileError,
        runtimeError,
        results
      }),
      { status: 200, headers: { ...corsHeaders, "Content-Type": "application/json" } }
    );
  } catch (err) {
    return new Response(
      JSON.stringify({ error: err instanceof Error ? err.message : "Execution error" }),
      { status: 500, headers: { ...corsHeaders, "Content-Type": "application/json" } }
    );
  }
});
