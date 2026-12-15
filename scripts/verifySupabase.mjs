// ==============================================================================
// Verifies live Supabase connectivity, table counts, idempotent seed integrity,
// RLS protection on hidden test cases/solutions/MCQ keys, and two-user isolation.
// Usage: node scripts/verifySupabase.mjs
// ==============================================================================

import fs from "node:fs";
import path from "node:path";
import { createClient } from "@supabase/supabase-js";
import ws from "ws";

function loadDotEnv() {
  const envPath = path.resolve(process.cwd(), ".env");
  if (!fs.existsSync(envPath)) return;
  const raw = fs.readFileSync(envPath, "utf8");
  for (const line of raw.split(/\r?\n/)) {
    const trimmed = line.trim();
    if (!trimmed || trimmed.startsWith("#")) continue;
    const eqIdx = trimmed.indexOf("=");
    if (eqIdx === -1) continue;
    const key = trimmed.slice(0, eqIdx).trim();
    const val = trimmed.slice(eqIdx + 1).trim().replace(/^["']|["']$/g, "");
    if (!process.env[key]) process.env[key] = val;
  }
}

loadDotEnv();

const supabaseUrl = process.env.SUPABASE_URL || process.env.VITE_SUPABASE_URL;
const anonKey = process.env.VITE_SUPABASE_ANON_KEY;
const serviceKey = process.env.SUPABASE_SERVICE_ROLE_KEY;

if (!supabaseUrl || !anonKey || !serviceKey || supabaseUrl.includes("your-project-ref")) {
  console.error("Missing live Supabase credentials in .env (SUPABASE_URL, VITE_SUPABASE_ANON_KEY, SUPABASE_SERVICE_ROLE_KEY).");
  process.exit(1);
}

const admin = createClient(supabaseUrl, serviceKey, {
  auth: { autoRefreshToken: false, persistSession: false },
  realtime: { transport: ws }
});
const anonClient = createClient(supabaseUrl, anonKey, {
  auth: { autoRefreshToken: false, persistSession: false },
  realtime: { transport: ws }
});

async function main() {
  console.log("1. Checking all 20 tables & record counts with service_role...");
  const tables = [
    "profiles",
    "languages",
    "topics",
    "questions",
    "test_cases",
    "question_solutions",
    "submissions",
    "saved_code",
    "bookmarks",
    "practice_tests",
    "practice_test_questions",
    "practice_test_mcq_keys",
    "test_attempts",
    "test_attempt_answers",
    "mcq_pool",
    "mcq_pool_keys",
    "exam_blueprints",
    "generated_exam_attempts",
    "generated_exam_items",
    "question_exposure"
  ];
  const counts = {};
  for (const table of tables) {
    const { count, error, status } = await admin.from(table).select("*", { count: "exact" }).limit(1);
    if (error) throw new Error(`Count failed on ${table} (HTTP ${status}): ${error.message || error.code}`);
    counts[table] = count;
  }
  const [{ count: pubCount }, { count: hidCount }] = await Promise.all([
    admin.from("test_cases").select("id", { count: "exact" }).eq("is_hidden", false).limit(1),
    admin.from("test_cases").select("id", { count: "exact" }).eq("is_hidden", true).limit(1)
  ]);
  counts.public_test_cases = pubCount;
  counts.hidden_test_cases = hidCount;
  console.log("Record counts:", counts);

  console.log("2. Checking RLS blocks anon access to protected & v2 exam tables...");
  const [hiddenRes, solRes, mcqRes, mcqPoolKeyRes, genAttRes, genItemRes, expRes] = await Promise.all([
    anonClient.from("test_cases").select("id").eq("is_hidden", true),
    anonClient.from("question_solutions").select("question_id"),
    anonClient.from("practice_test_mcq_keys").select("test_question_id"),
    anonClient.from("mcq_pool_keys").select("mcq_id"),
    anonClient.from("generated_exam_attempts").select("id"),
    anonClient.from("generated_exam_items").select("id"),
    anonClient.from("question_exposure").select("item_ref_id")
  ]);

  if (
    (hiddenRes.data || []).length > 0 ||
    (solRes.data || []).length > 0 ||
    (mcqRes.data || []).length > 0 ||
    (mcqPoolKeyRes.data || []).length > 0 ||
    (genAttRes.data || []).length > 0 ||
    (genItemRes.data || []).length > 0 ||
    (expRes.data || []).length > 0
  ) {
    throw new Error("SECURITY FAILURE: Anon client was able to read protected rows!");
  }
  console.log("PASS: Anon client blocked from hidden test cases, solutions, MCQ keys, and v2 exam attempts.");

  console.log("3. Creating two disposable auth users to verify cross-user isolation & score-forgery prevention...");
  const suffix = Date.now();
  const emailA = `rls_user_a_${suffix}@codeforge-test.example`;
  const emailB = `rls_user_b_${suffix}@codeforge-test.example`;
  const pwd = `CfTest!${suffix}`;

  const { data: uA, error: errA } = await admin.auth.admin.createUser({ email: emailA, password: pwd, email_confirm: true, user_metadata: { full_name: "RLS User A" } });
  const { data: uB, error: errB } = await admin.auth.admin.createUser({ email: emailB, password: pwd, email_confirm: true, user_metadata: { full_name: "RLS User B" } });
  if (errA || errB) throw new Error(`Failed creating test users: ${errA?.message || errB?.message}`);

  try {
    const clientA = createClient(supabaseUrl, anonKey, { auth: { persistSession: false }, realtime: { transport: ws } });
    const clientB = createClient(supabaseUrl, anonKey, { auth: { persistSession: false }, realtime: { transport: ws } });
    await clientA.auth.signInWithPassword({ email: emailA, password: pwd });
    await clientB.auth.signInWithPassword({ email: emailB, password: pwd });

    // User A creates a bookmark and a saved draft; User B must not see either or User A's profile
    await clientA.from("bookmarks").insert({ user_id: uA.user.id, question_id: "java-second-largest-arraylist", note: "Private A" });
    await clientA.from("saved_code").insert({ user_id: uA.user.id, question_id: "java-second-largest-arraylist", language: "Java", code: "// private A" });

    const [{ data: bSeesA }, { data: scSeesA }, { data: profSeesA }] = await Promise.all([
      clientB.from("bookmarks").select("*").eq("user_id", uA.user.id),
      clientB.from("saved_code").select("*").eq("user_id", uA.user.id),
      clientB.from("profiles").select("*").eq("id", uA.user.id)
    ]);
    if ((bSeesA || []).length > 0 || (scSeesA || []).length > 0 || (profSeesA || []).length > 0) {
      throw new Error("SECURITY FAILURE: User B read User A's private records!");
    }

    // User A tries to escalate own role to 'admin'
    const { error: roleEscErr } = await clientA
      .from("profiles")
      .update({ role: "admin" })
      .eq("id", uA.user.id);
    if (!roleEscErr) {
      throw new Error("SECURITY FAILURE: Student was able to escalate own role to admin!");
    }

    // User A tries to read hidden test cases, reference solutions, or MCQ answer keys directly
    const [{ data: authHidden }, solAuthRes, mcqAuthRes, mcqPoolKeyAuthRes] = await Promise.all([
      clientA.from("test_cases").select("*").eq("is_hidden", true),
      clientA.from("question_solutions").select("*"),
      clientA.from("practice_test_mcq_keys").select("*"),
      clientA.from("mcq_pool_keys").select("*")
    ]);
    if (
      (authHidden || []).length > 0 ||
      (solAuthRes.data || []).length > 0 ||
      (mcqAuthRes.data || []).length > 0 ||
      (mcqPoolKeyAuthRes.data || []).length > 0
    ) {
      throw new Error("SECURITY FAILURE: Authenticated student accessed hidden test cases, reference solutions, or MCQ keys!");
    }

    // User A reads public v2 pools & questions cleanly
    const [{ count: authMcqCount, error: authMcqErr }, { count: authBpCount, error: authBpErr }, { count: authQCount, error: authQErr }] =
      await Promise.all([
        clientA.from("mcq_pool").select("id", { count: "exact", head: true }),
        clientA.from("exam_blueprints").select("id", { count: "exact", head: true }),
        clientA.from("questions").select("id", { count: "exact", head: true })
      ]);
    if (authMcqErr || authBpErr || authQErr || authMcqCount !== 132 || authBpCount !== 8 || authQCount < 436) {
      throw new Error(`Authenticated catalog read mismatch: mcq=${authMcqCount}, blueprints=${authBpCount}, questions=${authQCount}`);
    }

    // User A tries to directly forge submissions, v1/v2 attempts, items, or exposure rows via Supabase client
    const [{ error: forgeSubErr }, { error: forgeAttErr }, { error: forgeAnsErr }, { error: forgeGenAttErr }, { error: forgeExpErr }] = await Promise.all([
      clientA.from("submissions").insert({
        user_id: uA.user.id,
        question_id: "java-second-largest-arraylist",
        language: "Java",
        submitted_code: "forged",
        status: "Accepted",
        passed: true
      }),
      clientA.from("test_attempts").insert({
        user_id: uA.user.id,
        test_id: "ce-java-mock-1",
        status: "submitted",
        earned_marks: 25,
        total_marks: 25,
        percentage: 100
      }),
      clientA.from("test_attempt_answers").insert({
        attempt_id: "00000000-0000-0000-0000-000000000000",
        user_id: uA.user.id,
        test_question_id: "ce1-mcq-1",
        awarded_marks: 10
      }),
      clientA.from("generated_exam_attempts").insert({
        user_id: uA.user.id,
        blueprint_id: "bp-ce-style",
        mode: "ce_style",
        title: "Forged",
        language_id: "java",
        total_marks: 25,
        earned_marks: 25
      }),
      clientA.from("question_exposure").insert({
        user_id: uA.user.id,
        item_type: "coding",
        item_ref_id: "java-second-largest-arraylist",
        exposure_count: 1
      })
    ]);
    if (!forgeSubErr || !forgeAttErr || !forgeAnsErr || !forgeGenAttErr || !forgeExpErr) {
      throw new Error("SECURITY FAILURE: Authenticated student bypassed server and forged score/submission/attempt/exposure!");
    }

    // Verify User B cannot read or tamper with User A's server-created v2 attempt
    const { data: srvAtt } = await admin
      .from("generated_exam_attempts")
      .insert({
        user_id: uA.user.id,
        blueprint_id: "bp-ce-style",
        mode: "ce_style",
        title: "RLS V2 Attempt",
        language_id: "java",
        total_marks: 25
      })
      .select("id")
      .single();
    const { data: aOwnGen } = await clientA.from("generated_exam_attempts").select("id").eq("id", srvAtt.id);
    const { data: bOtherGen } = await clientB.from("generated_exam_attempts").select("id").eq("id", srvAtt.id);
    if ((aOwnGen || []).length !== 1 || (bOtherGen || []).length !== 0) {
      throw new Error("SECURITY FAILURE: Cross-user isolation failed on generated_exam_attempts!");
    }

    console.log("PASS: Cross-user isolation, role escalation prevention, v2 pool reads, hidden test/solution/MCQ protection, and client score-forgery blocking all verified!");
  } finally {
    await admin.auth.admin.deleteUser(uA.user.id);
    await admin.auth.admin.deleteUser(uB.user.id);
  }
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
