import { checkRateLimit, evaluateCodeSubmission } from "../server/executionEngine.js";

export default async function handler(req, res) {
  if (req.method !== "POST") {
    return res.status(405).json({ error: "Method not allowed" });
  }

  const clientIp = req.headers["x-forwarded-for"] || req.socket?.remoteAddress || "anon";
  if (!checkRateLimit(String(clientIp), 45, 60_000)) {
    return res.status(429).json({ error: "Too many execution requests. Please wait a moment and retry." });
  }

  try {
    const authHeader = req.headers.authorization || "";
    const authToken = authHeader.startsWith("Bearer ") ? authHeader.slice(7) : "";
    const { questionId, language, code, customQuestion } = req.body || {};

    const result = await evaluateCodeSubmission({
      mode: "run",
      questionId,
      language,
      code,
      customQuestion,
      authToken
    });
    return res.status(result.statusCode).json(result.payload);
  } catch (err) {
    return res.status(502).json({ error: err.message || "Code execution service unavailable." });
  }
}
