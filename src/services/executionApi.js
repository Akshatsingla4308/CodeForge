// ==============================================================================
// CodeForge Execution & Evaluation REST API Client (Axios + AbortController)
// Communicates strictly with server-side proxy (/api/* or Supabase Edge Function).
// ==============================================================================

import axios from "axios";
import { supabase, isSupabaseConfigured } from "../lib/supabaseClient";

const apiBase = (import.meta.env.VITE_EXECUTION_API_URL || "/api").replace(/\/+$/, "");

const apiClient = axios.create({
  timeout: 25000,
  headers: {
    "Content-Type": "application/json"
  }
});

async function getAuthHeaders() {
  if (!isSupabaseConfigured || !supabase) return {};
  try {
    const { data } = await supabase.auth.getSession();
    const token = data?.session?.access_token;
    return token ? { Authorization: `Bearer ${token}` } : {};
  } catch {
    return {};
  }
}

function formatAxiosError(error, fallbackMessage) {
  if (axios.isCancel(error) || error?.name === "CanceledError" || error?.code === "ERR_CANCELED") {
    return { cancelled: true, message: "Execution request was cancelled." };
  }
  const serverMsg =
    error?.response?.data?.error ||
    error?.response?.data?.runtimeError ||
    error?.message ||
    fallbackMessage;
  return {
    cancelled: false,
    status: error?.response?.status || 0,
    message: serverMsg
  };
}

function getEndpoint(action) {
  // Support Supabase Edge Function URLs if user configured VITE_EXECUTION_API_URL to functions/v1
  if (apiBase.includes("supabase.co/functions")) {
    if (action === "submit-test") return `${apiBase.replace(/\/execute-code$/, "")}/submit-test`;
    return `${apiBase.replace(/\/execute-code$/, "")}/execute-code`;
  }
  return `${apiBase}/${action}`;
}

export async function runPublicTestCases(
  { questionId, language, code, customQuestion = null },
  signal
) {
  try {
    const headers = await getAuthHeaders();
    const { data } = await apiClient.post(
      getEndpoint("execute"),
      { mode: "run", questionId, language, code, customQuestion },
      { headers, signal }
    );
    return { ok: true, data };
  } catch (err) {
    const formatted = formatAxiosError(err, "Failed to reach code execution server.");
    return { ok: false, ...formatted };
  }
}

export async function submitSolutionToJudge(
  { questionId, language, code, customQuestion = null },
  signal
) {
  try {
    const headers = await getAuthHeaders();
    const { data } = await apiClient.post(
      getEndpoint("submit"),
      { mode: "submit", questionId, language, code, customQuestion },
      { headers, signal, timeout: 45000 }
    );
    return { ok: true, data };
  } catch (err) {
    const formatted = formatAxiosError(err, "Failed to submit solution for evaluation.");
    return { ok: false, ...formatted };
  }
}

export async function submitPracticeTestAttempt(
  { testId, attemptId = "", answers, timeSpentSeconds, autoSubmitted = false },
  signal
) {
  try {
    const headers = await getAuthHeaders();
    const { data } = await apiClient.post(
      getEndpoint("submit-test"),
      { testId, attemptId, answers, timeSpentSeconds, autoSubmitted },
      { headers, signal, timeout: 90000 }
    );
    return { ok: true, data };
  } catch (err) {
    const formatted = formatAxiosError(err, "Failed to grade practice examination.");
    return { ok: false, ...formatted };
  }
}
