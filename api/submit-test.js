import { checkRateLimit, evaluatePracticeTestSubmission } from "../server/executionEngine.js";

export default async function handler(req, res) {
  if (req.method !== "POST") {
    return res.status(405).json({ error: "Method not allowed" });
  }

  const clientIp = req.headers["x-forwarded-for"] || req.socket?.remoteAddress || "anon";
  if (!checkRateLimit(String(clientIp), 15, 60_000)) {
    return res.status(429).json({ error: "Too many test submissions. Please retry shortly." });
  }

  try {
    const authHeader = req.headers.authorization || "";
    const authToken = authHeader.startsWith("Bearer ") ? authHeader.slice(7) : "";
    const { testId, attemptId, answers, timeSpentSeconds, autoSubmitted } = req.body || {};

    const result = await evaluatePracticeTestSubmission({
      testId,
      attemptId,
      answers,
      timeSpentSeconds,
      autoSubmitted,
      authToken
    });
    return res.status(result.statusCode).json(result.payload);
  } catch (err) {
    return res.status(502).json({ error: err.message || "Practice test evaluation failed." });
  }
}
