// ==============================================================================
// Supabase Edge Function: submit-test
// Scores MCQs + coding questions against hidden test cases server-side and
// records the attempt + per-question answers in PostgreSQL.
// ==============================================================================

import { createClient } from "https://esm.sh/@supabase/supabase-js@2";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
  "Access-Control-Allow-Methods": "POST, OPTIONS"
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

async function runSingleJudge0(sourceCode: string, languageId: number, stdin: string) {
  const judge0Url = Deno.env.get("JUDGE0_API_URL") || "https://ce.judge0.com";
  const res = await fetch(`${judge0Url}/submissions?base64_encoded=false&wait=true`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      source_code: sourceCode,
      language_id: languageId,
      stdin: stdin === "None" ? "" : stdin,
      cpu_time_limit: 5,
      wall_time_limit: 10
    })
  });
  if (!res.ok) throw new Error(`Judge0 HTTP ${res.status}`);
  return await res.json();
}

Deno.serve(async (req) => {
  if (req.method === "OPTIONS") return new Response("ok", { headers: corsHeaders });

  try {
    const supabaseUrl = Deno.env.get("SUPABASE_URL") ?? "";
    const serviceRoleKey = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY") ?? "";
    const adminClient = createClient(supabaseUrl, serviceRoleKey);
    const userClient = createClient(supabaseUrl, Deno.env.get("SUPABASE_ANON_KEY") ?? serviceRoleKey, {
      global: { headers: { Authorization: req.headers.get("Authorization") ?? "" } }
    });

    const { data: userData } = await userClient.auth.getUser();
    if (!userData?.user) {
      return new Response(JSON.stringify({ error: "Unauthorized" }), {
        status: 401,
        headers: { ...corsHeaders, "Content-Type": "application/json" }
      });
    }

    const { testId, answers = {}, timeSpentSeconds = 0, autoSubmitted = false } = await req.json();

    const [{ data: test }, { data: testQuestions }] = await Promise.all([
      adminClient.from("practice_tests").select("*").eq("id", testId).single(),
      adminClient
        .from("practice_test_questions")
        .select("*")
        .eq("test_id", testId)
        .order("sort_order", { ascending: true })
    ]);

    if (!test || !testQuestions?.length) {
      return new Response(JSON.stringify({ error: "Practice test not found" }), {
        status: 404,
        headers: { ...corsHeaders, "Content-Type": "application/json" }
      });
    }

    let totalEarned = 0;
    let mcqMarksEarned = 0;
    let mcqMaxMarks = 0;
    let codingMarksEarned = 0;
    let codingMaxMarks = 0;
    const questionResults = [];

    for (const tq of testQuestions) {
      const ans = answers[tq.id] || {};
      if (tq.question_type === "mcq") {
        mcqMaxMarks += tq.marks;
        const { data: key } = await adminClient
          .from("practice_test_mcq_keys")
          .select("*")
          .eq("test_question_id", tq.id)
          .single();
        const selected = typeof ans.selectedOptionIndex === "number" ? ans.selectedOptionIndex : null;
        const isCorrect = key && selected === key.correct_option_index;
        const awarded = isCorrect ? tq.marks : 0;
        mcqMarksEarned += awarded;
        totalEarned += awarded;
        questionResults.push({
          testQuestionId: tq.id,
          questionType: "mcq",
          prompt: tq.mcq_prompt,
          selectedOptionIndex: selected,
          correctOptionIndex: key?.correct_option_index ?? null,
          explanation: key?.explanation || "",
          isCorrect: Boolean(isCorrect),
          awardedMarks: awarded,
          maxMarks: tq.marks
        });
      } else {
        codingMaxMarks += tq.marks;
        const code = String(ans.code ?? "");
        const [{ data: qRow }, { data: sol }, { data: hiddenCases }] = await Promise.all([
          adminClient.from("questions").select("starter_code").eq("id", tq.question_id).maybeSingle(),
          adminClient.from("question_solutions").select("server_driver_template").eq("question_id", tq.question_id).maybeSingle(),
          adminClient.from("test_cases").select("stdin, expected_output").eq("question_id", tq.question_id).eq("is_hidden", true).order("sort_order")
        ]);

        let passedHidden = 0;
        let compileError = "";
        let runtimeError = "";
        const caseResults = [];
        const totalHidden = hiddenCases?.length || 0;
        const isUnmodifiedStarter =
          Boolean(qRow?.starter_code) && normalizeOutput(code) === normalizeOutput(qRow.starter_code);

        if (code.trim() && !isUnmodifiedStarter && totalHidden > 0) {
          const finalSrc = sol?.server_driver_template?.includes("{{STUDENT_CODE}}")
            ? sol.server_driver_template.replace("{{STUDENT_CODE}}", code)
            : code;

          for (let i = 0; i < hiddenCases!.length; i++) {
            const tc = hiddenCases![i];
            const exec = await runSingleJudge0(finalSrc, 91, tc.stdin);
            const cErr = (exec.compile_output || "").trim();
            const rErr = (exec.stderr || "").trim();
            if (cErr) {
              compileError = cErr;
              caseResults.push({ index: i + 1, label: `Hidden Case ${i + 1}`, passed: false, status: "Compilation Error" });
              break;
            }
            const pass = !rErr && exec.status?.id === 3 && normalizeOutput(exec.stdout) === normalizeOutput(tc.expected_output);
            if (pass) passedHidden++;
            if (rErr && !runtimeError) runtimeError = rErr;
            caseResults.push({ index: i + 1, label: `Hidden Case ${i + 1}`, passed: pass, status: pass ? "Passed" : "Failed" });
          }
        }

        const awarded = totalHidden > 0 ? Math.round((passedHidden / totalHidden) * tq.marks * 100) / 100 : 0;
        codingMarksEarned += awarded;
        totalEarned += awarded;

        questionResults.push({
          testQuestionId: tq.id,
          questionType: "coding",
          questionId: tq.question_id,
          passedHidden,
          totalHidden,
          awardedMarks: awarded,
          maxMarks: tq.marks,
          compileError,
          runtimeError,
          caseResults
        });
      }
    }

    const earnedMarks = Math.round(totalEarned * 100) / 100;
    const percentage = test.total_marks > 0 ? Math.round((earnedMarks / test.total_marks) * 10000) / 100 : 0;
    const breakdown = { mcqMarksEarned, mcqMaxMarks, codingMarksEarned, codingMaxMarks, questionResults };

    const { data: attempt } = await adminClient
      .from("test_attempts")
      .insert({
        user_id: userData.user.id,
        test_id: test.id,
        status: autoSubmitted ? "auto_submitted" : "submitted",
        submitted_at: new Date().toISOString(),
        time_spent_seconds: timeSpentSeconds,
        earned_marks: earnedMarks,
        total_marks: test.total_marks,
        percentage,
        breakdown
      })
      .select()
      .single();

    if (attempt?.id) {
      const answerRows = questionResults.map((qr) => {
        const rawAns = answers[qr.testQuestionId] || {};
        return {
          attempt_id: attempt.id,
          user_id: userData.user.id,
          test_question_id: qr.testQuestionId,
          selected_option_index: qr.questionType === "mcq" ? qr.selectedOptionIndex : null,
          submitted_code: qr.questionType === "coding" ? String(rawAns.code ?? "") : "",
          passed_test_cases: qr.questionType === "coding" ? qr.passedHidden || 0 : qr.isCorrect ? 1 : 0,
          total_test_cases: qr.questionType === "coding" ? qr.totalHidden || 0 : 1,
          awarded_marks: qr.awardedMarks,
          evaluation_details: qr
        };
      });
      if (answerRows.length > 0) {
        await adminClient.from("test_attempt_answers").insert(answerRows);
      }
    }

    return new Response(
      JSON.stringify({
        id: attempt?.id,
        testId: test.id,
        testTitle: test.title,
        status: attempt?.status || "submitted",
        earnedMarks,
        totalMarks: test.total_marks,
        percentage,
        timeSpentSeconds,
        submittedAt: attempt?.submitted_at || new Date().toISOString(),
        breakdown
      }),
      { status: 200, headers: { ...corsHeaders, "Content-Type": "application/json" } }
    );
  } catch (err) {
    return new Response(
      JSON.stringify({ error: err instanceof Error ? err.message : "Test evaluation failed" }),
      { status: 500, headers: { ...corsHeaders, "Content-Type": "application/json" } }
    );
  }
});
