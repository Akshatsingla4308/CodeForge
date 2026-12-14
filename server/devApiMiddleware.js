// ==============================================================================
// Vite Dev Middleware for /api/execute, /api/submit, and /api/submit-test
// Runs the exact same trusted server-side engine used in Vercel production.
// ==============================================================================

import {
  checkRateLimit,
  evaluateCodeSubmission,
  evaluatePracticeTestSubmission
} from "./executionEngine.js";

function readJsonBody(req) {
  return new Promise((resolve, reject) => {
    let raw = "";
    req.on("data", (chunk) => {
      raw += chunk;
      if (raw.length > 1_000_000) {
        reject(new Error("Request payload too large"));
      }
    });
    req.on("end", () => {
      try {
        resolve(raw ? JSON.parse(raw) : {});
      } catch {
        reject(new Error("Invalid JSON request body"));
      }
    });
    req.on("error", reject);
  });
}

function sendJson(res, statusCode, payload) {
  res.statusCode = statusCode;
  res.setHeader("Content-Type", "application/json");
  res.end(JSON.stringify(payload));
}

export function codeforgeApiPlugin() {
  return {
    name: "codeforge-dev-api",
    configureServer(server) {
      server.middlewares.use(async (req, res, next) => {
        const url = req.url?.split("?")[0];
        if (url !== "/api/execute" && url !== "/api/submit" && url !== "/api/submit-test") {
          return next();
        }

        if (req.method !== "POST") {
          return sendJson(res, 405, { error: "Method not allowed" });
        }

        const clientKey = req.socket?.remoteAddress || "dev-local";
        if (!checkRateLimit(clientKey, 60, 60_000)) {
          return sendJson(res, 429, { error: "Rate limit exceeded. Please wait before retrying." });
        }

        try {
          const body = await readJsonBody(req);
          const authHeader = req.headers.authorization || "";
          const authToken = authHeader.startsWith("Bearer ") ? authHeader.slice(7) : "";

          if (url === "/api/execute" || url === "/api/submit") {
            const result = await evaluateCodeSubmission({
              mode: url === "/api/submit" ? "submit" : "run",
              questionId: body.questionId,
              language: body.language,
              code: body.code,
              customQuestion: body.customQuestion,
              authToken
            });
            return sendJson(res, result.statusCode, result.payload);
          }

          if (url === "/api/submit-test") {
            const result = await evaluatePracticeTestSubmission({
              testId: body.testId,
              answers: body.answers,
              timeSpentSeconds: body.timeSpentSeconds,
              autoSubmitted: body.autoSubmitted,
              authToken
            });
            return sendJson(res, result.statusCode, result.payload);
          }
        } catch (err) {
          return sendJson(res, 502, {
            error: err?.message || "Server execution proxy failed."
          });
        }
      });
    }
  };
}
