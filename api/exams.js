// ==============================================================================
// Dynamic Exam Blueprints, Generation, Attempt Resume & History Endpoint
// ==============================================================================

import { EXAM_BLUEPRINTS } from "../src/data/examBlueprints.js";
import {
  checkRateLimit,
  getSupabaseAdmin,
  verifyAuthenticatedUser
} from "../server/executionEngine.js";
import {
  createDynamicExamAttempt,
  loadGeneratedAttempt
} from "../server/examEngine.js";

export async function handleExamsRequest({ method, query = {}, body = {}, authToken = "", clientKey = "local" }) {
  if (!checkRateLimit(`exams:${clientKey}`, 40, 60_000)) {
    return { statusCode: 429, payload: { error: "Too many exam requests. Please retry shortly." } };
  }

  const admin = getSupabaseAdmin();

  if (method === "GET") {
    const attemptId = query.attemptId || "";
    if (!attemptId) {
      return { statusCode: 200, payload: { blueprints: EXAM_BLUEPRINTS } };
    }

    const authCheck = await verifyAuthenticatedUser(admin, authToken);
    if (authCheck.authRequired && !authCheck.user) {
      return { statusCode: 401, payload: { error: authCheck.error } };
    }

    const loaded = await loadGeneratedAttempt({
      admin,
      user: authCheck.user,
      attemptId
    });
    if (loaded?.forbidden) {
      return { statusCode: 403, payload: { error: "Forbidden: attempt belongs to another student." } };
    }
    if (!loaded) {
      return { statusCode: 404, payload: { error: "Examination attempt not found." } };
    }
    return { statusCode: 200, payload: loaded.clientPayload };
  }

  if (method === "POST") {
    const authCheck = await verifyAuthenticatedUser(admin, authToken);
    if (authCheck.authRequired && !authCheck.user) {
      return { statusCode: 401, payload: { error: authCheck.error } };
    }

    const action = body.action || "start";
    if (action === "draft" && body.attemptId) {
      const loaded = await loadGeneratedAttempt({
        admin,
        user: authCheck.user,
        attemptId: body.attemptId
      });
      if (!loaded || loaded.forbidden) {
        return { statusCode: loaded?.forbidden ? 403 : 404, payload: { error: "Attempt unavailable." } };
      }
      if (loaded.clientPayload?.isSubmitted) {
        return { statusCode: 409, payload: { error: "Attempt already submitted." } };
      }
      if (admin && authCheck.user) {
        if (loaded.source === "v2") {
          const prevBd = loaded.row.breakdown || {};
          await admin
            .from("generated_exam_attempts")
            .update({ breakdown: { ...prevBd, draftAnswers: body.answers || {} } })
            .eq("id", body.attemptId)
            .eq("user_id", authCheck.user.id);
        } else if (loaded.source === "v1") {
          const prevBd = loaded.row.breakdown || {};
          await admin
            .from("test_attempts")
            .update({ breakdown: { ...prevBd, draftAnswers: body.answers || {} } })
            .eq("id", body.attemptId)
            .eq("user_id", authCheck.user.id);
        }
      }
      return { statusCode: 200, payload: { ok: true } };
    }

    const { blueprintId = "bp-ce-style", config = {} } = body;
    return await createDynamicExamAttempt({
      admin,
      user: authCheck.user,
      blueprintId,
      config
    });
  }

  return { statusCode: 405, payload: { error: "Method not allowed" } };
}

export default async function handler(req, res) {
  try {
    const authHeader = req.headers.authorization || "";
    const authToken = authHeader.startsWith("Bearer ") ? authHeader.slice(7) : "";
    const clientKey = String(req.headers["x-forwarded-for"] || req.socket?.remoteAddress || "anon");
    const result = await handleExamsRequest({
      method: req.method,
      query: req.query || {},
      body: req.body || {},
      authToken,
      clientKey
    });
    return res.status(result.statusCode).json(result.payload);
  } catch (err) {
    return res.status(502).json({ error: err?.message || "Exam endpoint failed." });
  }
}
