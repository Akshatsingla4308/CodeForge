import React, { useState, useEffect, useRef, useMemo, useCallback } from "react";
import { useParams, useLocation, Link } from "react-router-dom";
import {
  Info,
  Bookmark,
  BookmarkCheck,
  Lightbulb,
  History,
  CheckCircle2,
  ArrowLeft,
  ChevronDown,
  ChevronUp
} from "lucide-react";
import { useAuth } from "../hooks/useAuth";
import { useAppStore } from "../store/useAppStore";
import { runPublicTestCases, submitSolutionToJudge } from "../services/executionApi";
import { CodeEditorPanel } from "./CodeEditorPanel";
import { TestCaseResultsPanel } from "./TestCaseResultsPanel";
import { ConfirmModal } from "./ui/ConfirmModal";

function resolveStarterCode(question, lang) {
  if (!question) return "";
  if (question.starterCodes && question.starterCodes[lang]) {
    return question.starterCodes[lang];
  }
  if (!question.language || question.language === lang) {
    return question.starterCode || "";
  }
  if (lang === "Python") return `print("${question.expectedOutput || "Hello"}")`;
  if (lang === "C") return `#include <stdio.h>\nint main() {\n    printf("${question.expectedOutput || "Hello"}\\n");\n    return 0;\n}`;
  if (lang === "C++") return `#include <iostream>\nusing namespace std;\nint main() {\n    cout << "${question.expectedOutput || "Hello"}" << endl;\n    return 0;\n}`;
  if (lang === "JavaScript") return `console.log("${question.expectedOutput || "Hello"}");`;
  return question.starterCode || "";
}

export const ProblemWorkspace = ({ questions = [], activeQuestionId, setActiveQuestionId }) => {
  const { questionId: routeQuestionId } = useParams();
  const location = useLocation();
  const { user } = useAuth();

  const bookmarks = useAppStore((s) => s.bookmarks);
  const savedCodeMap = useAppStore((s) => s.savedCodeMap);
  const submissions = useAppStore((s) => s.submissions);
  const toggleBookmark = useAppStore((s) => s.toggleBookmark);
  const saveCodeDraft = useAppStore((s) => s.saveCodeDraft);
  const removeCodeDraft = useAppStore((s) => s.removeCodeDraft);
  const recordSubmission = useAppStore((s) => s.recordSubmission);
  const addToast = useAppStore((s) => s.addToast);

  const resolvedQuestionId = useMemo(() => {
    const params = new URLSearchParams(location.search);
    return routeQuestionId || params.get("qid") || activeQuestionId || questions[0]?.id;
  }, [routeQuestionId, location.search, activeQuestionId, questions]);

  const currentQuestion = useMemo(
    () => questions.find((q) => q.id === resolvedQuestionId) || questions[0] || null,
    [questions, resolvedQuestionId]
  );

  const supportedLanguages = useMemo(() => {
    if (!currentQuestion) return ["Java"];
    if (currentQuestion.starterCodes && Object.keys(currentQuestion.starterCodes).length > 1) {
      return Object.keys(currentQuestion.starterCodes);
    }
    return [currentQuestion.language || "Java"];
  }, [currentQuestion]);

  const [selectedLangOverride, setSelectedLangOverride] = useState(null);

  const selectedLang = useMemo(() => {
    if (selectedLangOverride && supportedLanguages.includes(selectedLangOverride)) {
      return selectedLangOverride;
    }
    const params = new URLSearchParams(location.search);
    const paramLang = params.get("lang");
    if (paramLang && supportedLanguages.includes(paramLang)) return paramLang;
    return supportedLanguages[0] || "Java";
  }, [selectedLangOverride, supportedLanguages, location.search]);

  useEffect(() => {
    if (currentQuestion?.id && typeof setActiveQuestionId === "function") {
      setActiveQuestionId(currentQuestion.id);
    }
  }, [currentQuestion?.id, setActiveQuestionId]);

  if (!currentQuestion) {
    return (
      <div className="problems-page-container">
        <p style={{ color: "var(--text-muted)" }}>No problem found.</p>
      </div>
    );
  }

  return (
    <ProblemWorkspaceInner
      key={`${currentQuestion.id}::${selectedLang}`}
      currentQuestion={currentQuestion}
      selectedLang={selectedLang}
      supportedLanguages={supportedLanguages}
      onSelectLanguage={setSelectedLangOverride}
      user={user}
      bookmarks={bookmarks}
      savedCodeMap={savedCodeMap}
      submissions={submissions}
      toggleBookmark={toggleBookmark}
      saveCodeDraft={saveCodeDraft}
      removeCodeDraft={removeCodeDraft}
      recordSubmission={recordSubmission}
      addToast={addToast}
    />
  );
};

const ProblemWorkspaceInner = ({
  currentQuestion,
  selectedLang,
  supportedLanguages,
  onSelectLanguage,
  user,
  bookmarks,
  savedCodeMap,
  submissions,
  toggleBookmark,
  saveCodeDraft,
  removeCodeDraft,
  recordSubmission,
  addToast
}) => {
  const [code, setCode] = useState(() => {
    const saved = useAppStore.getState().savedCodeMap[`${currentQuestion.id}::${selectedLang}`];
    return saved ? saved.code : resolveStarterCode(currentQuestion, selectedLang);
  });
  const [leftTab, setLeftTab] = useState("description");
  const [openHintIdx, setOpenHintIdx] = useState(-1);
  const [runResult, setRunResult] = useState(null);
  const [execError, setExecError] = useState("");
  const [isRunning, setIsRunning] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [lastAction, setLastAction] = useState("run");
  const [confirmResetOpen, setConfirmResetOpen] = useState(false);

  const abortRef = useRef(null);

  const draftKey = `${currentQuestion.id}::${selectedLang}`;
  const activeDraft = savedCodeMap[draftKey] || null;

  useEffect(() => {
    return () => {
      abortRef.current?.abort();
    };
  }, []);

  const isBookmarked = useMemo(
    () => Boolean(currentQuestion && bookmarks.some((b) => b.questionId === currentQuestion.id)),
    [bookmarks, currentQuestion]
  );

  const questionSubmissions = useMemo(
    () =>
      currentQuestion
        ? submissions.filter((s) => s.questionId === currentQuestion.id)
        : [],
    [submissions, currentQuestion]
  );

  const isSolved = useMemo(
    () => questionSubmissions.some((s) => s.passed),
    [questionSubmissions]
  );

  const handleRunOrSubmit = useCallback(
    async (mode) => {
      if (!currentQuestion) return;
      if (!code.trim()) {
        setExecError("Code editor cannot be empty. Write your solution before executing.");
        addToast("Please enter code before running.", "warning");
        return;
      }

      abortRef.current?.abort();
      const controller = new AbortController();
      abortRef.current = controller;

      setLastAction(mode);
      setExecError("");
      setRunResult(null);
      if (mode === "run") setIsRunning(true);
      else setIsSubmitting(true);

      const payload = {
        questionId: currentQuestion.id,
        language: selectedLang,
        code,
        customQuestion: currentQuestion.id.startsWith("custom-") ? currentQuestion : null
      };

      const res =
        mode === "run"
          ? await runPublicTestCases(payload, controller.signal)
          : await submitSolutionToJudge(payload, controller.signal);

      setIsRunning(false);
      setIsSubmitting(false);

      if (!res.ok) {
        if (!res.cancelled) {
          setExecError(res.message);
          addToast(res.message, "error");
        }
        return;
      }

      setRunResult(res.data);

      if (mode === "submit") {
        await recordSubmission(user?.id, {
          questionId: currentQuestion.id,
          questionTitle: currentQuestion.title,
          language: selectedLang,
          submittedCode: code,
          status: res.data.status,
          passed: res.data.passed,
          passedCount: res.data.passedCount,
          totalCount: res.data.totalCount,
          executionTimeMs: res.data.executionTimeMs,
          memoryKb: res.data.memoryKb,
          compileError: res.data.compileError,
          runtimeError: res.data.runtimeError,
          results: res.data.results,
          persistedInSupabase: res.data.persistedInSupabase
        });

        addToast(
          res.data.passed
            ? `Accepted! All ${res.data.totalCount}/${res.data.totalCount} test cases passed.`
            : `Submitted: ${res.data.passedCount}/${res.data.totalCount} test cases passed (${res.data.status}).`,
          res.data.passed ? "success" : "warning"
        );
      }
    },
    [currentQuestion, code, selectedLang, user, recordSubmission, addToast]
  );

  const handleSaveDraft = useCallback(async () => {
    if (!currentQuestion || !user) return;
    try {
      await saveCodeDraft(user.id, {
        questionId: currentQuestion.id,
        language: selectedLang,
        code
      });
      addToast("Code draft saved to your profile", "success");
    } catch {
      addToast("Failed to save code draft", "error");
    }
  }, [currentQuestion, user, saveCodeDraft, selectedLang, code, addToast]);

  const handleDeleteDraft = useCallback(async () => {
    if (!currentQuestion || !user) return;
    await removeCodeDraft(user.id, {
      questionId: currentQuestion.id,
      language: selectedLang
    });
    setCode(resolveStarterCode(currentQuestion, selectedLang));
    addToast("Saved draft removed and starter code restored", "info");
  }, [currentQuestion, user, removeCodeDraft, selectedLang, addToast]);

  return (
    <div className="workspace-layout">
      {/* Breadcrumb & Quick Back Header */}
      <div className="workspace-top-bar">
        <div style={{ display: "flex", alignItems: "center", gap: "0.75rem", flexWrap: "wrap" }}>
          <Link
            to={`/practice/${currentQuestion.languageId || "java"}/${currentQuestion.topicId || ""}`}
            className="btn-secondary"
            style={{ padding: "0.38rem 0.75rem", fontSize: "0.82rem", textDecoration: "none" }}
          >
            <ArrowLeft size={14} />
            Back to {currentQuestion.topicName || "Problems"}
          </Link>
          <span className="badge badge-lang">{currentQuestion.language}</span>
          <span className="badge badge-soon">{currentQuestion.topicName || "General"}</span>
          <span className="badge badge-soon">{currentQuestion.marks || 5} Marks</span>
        </div>

        <button
          type="button"
          className={`btn-secondary ${isBookmarked ? "is-bookmarked" : ""}`}
          onClick={() => user?.id && toggleBookmark(user.id, currentQuestion.id)}
          style={{ padding: "0.4rem 0.85rem", fontSize: "0.82rem" }}
        >
          {isBookmarked ? <BookmarkCheck size={15} color="#ff6a00" /> : <Bookmark size={15} />}
          <span>{isBookmarked ? "Bookmarked" : "Bookmark"}</span>
        </button>
      </div>

      {/* Main Split Workspace */}
      <div className="workspace-panels-wide">
        {/* Left Panel: Problem Statement, Examples, Constraints, Hints, Submissions */}
        <div className="panel-card">
          <div className="panel-header" style={{ flexWrap: "wrap", gap: "0.5rem" }}>
            <div className="tab-pills-inline">
              <button
                type="button"
                className={`tab-pill-sm ${leftTab === "description" ? "active" : ""}`}
                onClick={() => setLeftTab("description")}
              >
                <Info size={13} /> Problem
              </button>
              <button
                type="button"
                className={`tab-pill-sm ${leftTab === "hints" ? "active" : ""}`}
                onClick={() => setLeftTab("hints")}
              >
                <Lightbulb size={13} /> Hints ({currentQuestion.hints?.length || 0})
              </button>
              <button
                type="button"
                className={`tab-pill-sm ${leftTab === "submissions" ? "active" : ""}`}
                onClick={() => setLeftTab("submissions")}
              >
                <History size={13} /> History ({questionSubmissions.length})
              </button>
            </div>

            <div style={{ display: "flex", gap: "0.4rem", alignItems: "center" }}>
              {isSolved && (
                <span className="badge badge-easy">
                  <CheckCircle2 size={12} /> Solved
                </span>
              )}
              <span
                className={`badge ${
                  currentQuestion.difficulty === "Easy"
                    ? "badge-easy"
                    : currentQuestion.difficulty === "Medium"
                    ? "badge-medium"
                    : "badge-hard"
                }`}
              >
                {currentQuestion.difficulty}
              </span>
            </div>
          </div>

          <div className="panel-body">
            {leftTab === "description" && (
              <>
                <div className="detail-block">
                  <h1 style={{ fontSize: "1.3rem", fontWeight: 800, color: "#fff" }}>
                    {currentQuestion.title}
                  </h1>
                  {currentQuestion.functionSignature && (
                    <code className="signature-pill">{currentQuestion.functionSignature}</code>
                  )}
                </div>

                <div className="detail-block">
                  <div className="detail-label">Problem Statement</div>
                  <p className="detail-text">{currentQuestion.description}</p>
                </div>

                {currentQuestion.inputFormat && (
                  <div className="detail-block">
                    <div className="detail-label">Input Format</div>
                    <pre className="detail-text" style={{ whiteSpace: "pre-wrap", fontFamily: "inherit" }}>
                      {currentQuestion.inputFormat}
                    </pre>
                  </div>
                )}

                {currentQuestion.outputFormat && (
                  <div className="detail-block">
                    <div className="detail-label">Output Format</div>
                    <p className="detail-text">{currentQuestion.outputFormat}</p>
                  </div>
                )}

                {currentQuestion.constraints && (
                  <div className="detail-block">
                    <div className="detail-label">Constraints</div>
                    <div className="code-box">{currentQuestion.constraints}</div>
                  </div>
                )}

                {(currentQuestion.publicTestCases || []).map((tc, i) => (
                  <div key={tc.id || i} className="sample-example-box">
                    <div className="detail-label">Example {i + 1}</div>
                    <div style={{ fontSize: "0.82rem", color: "var(--text-muted)", marginTop: "0.35rem" }}>
                      <strong>Input:</strong>
                      <pre className="code-box" style={{ marginTop: "0.25rem" }}>{tc.displayInput || tc.stdin || "None"}</pre>
                    </div>
                    <div style={{ fontSize: "0.82rem", color: "var(--text-muted)", marginTop: "0.45rem" }}>
                      <strong>Output:</strong>
                      <pre className="code-box" style={{ marginTop: "0.25rem" }}>{tc.expectedOutput}</pre>
                    </div>
                    {tc.explanation && (
                      <div style={{ fontSize: "0.82rem", color: "var(--text-dim)", marginTop: "0.4rem" }}>
                        <strong>Explanation:</strong> {tc.explanation}
                      </div>
                    )}
                  </div>
                ))}
              </>
            )}

            {leftTab === "hints" && (
              <div style={{ display: "flex", flexDirection: "column", gap: "0.75rem" }}>
                {(currentQuestion.hints || []).length > 0 ? (
                  currentQuestion.hints.map((hint, idx) => (
                    <div key={idx} className="hint-accordion">
                      <button
                        type="button"
                        className="hint-trigger"
                        onClick={() => setOpenHintIdx(openHintIdx === idx ? -1 : idx)}
                      >
                        <span>Hint {idx + 1}</span>
                        {openHintIdx === idx ? <ChevronUp size={15} /> : <ChevronDown size={15} />}
                      </button>
                      {openHintIdx === idx && <p className="hint-body">{hint}</p>}
                    </div>
                  ))
                ) : (
                  <p style={{ color: "var(--text-dim)" }}>No hints configured for this challenge.</p>
                )}
              </div>
            )}

            {leftTab === "submissions" && (
              <div style={{ display: "flex", flexDirection: "column", gap: "0.65rem" }}>
                {questionSubmissions.length > 0 ? (
                  questionSubmissions.map((sub) => (
                    <div key={sub.id} className="submission-mini-row">
                      <div>
                        <div style={{ display: "flex", alignItems: "center", gap: "0.5rem" }}>
                          <span className={`badge ${sub.passed ? "badge-easy" : "badge-hard"}`}>
                            {sub.status}
                          </span>
                          <span style={{ fontSize: "0.78rem", color: "var(--text-muted)" }}>
                            {sub.passedCount}/{sub.totalCount} cases
                          </span>
                        </div>
                        <div style={{ fontSize: "0.75rem", color: "var(--text-dim)", marginTop: "0.25rem" }}>
                          {sub.language} &bull; {new Date(sub.createdAt).toLocaleString()}
                        </div>
                      </div>
                      <button
                        type="button"
                        className="btn-secondary"
                        onClick={() => {
                          if (sub.submittedCode) {
                            setCode(sub.submittedCode);
                            addToast("Loaded submission code into editor", "info");
                          }
                        }}
                        style={{ padding: "0.3rem 0.65rem", fontSize: "0.76rem" }}
                      >
                        Load Code
                      </button>
                    </div>
                  ))
                ) : (
                  <p style={{ color: "var(--text-dim)", textAlign: "center", padding: "1.5rem 0" }}>
                    No submissions yet for this problem. Click Submit Code to test against hidden cases.
                  </p>
                )}
              </div>
            )}
          </div>
        </div>

        {/* Right + Bottom Panel: Monaco Function Editor + Test Case Results */}
        <div className="panel-card">
          <CodeEditorPanel
            question={currentQuestion}
            language={selectedLang}
            supportedLanguages={supportedLanguages}
            onLanguageChange={onSelectLanguage}
            code={code}
            onChange={setCode}
            onRun={() => handleRunOrSubmit("run")}
            onSubmit={() => handleRunOrSubmit("submit")}
            onReset={() => setConfirmResetOpen(true)}
            onSaveDraft={handleSaveDraft}
            onDeleteDraft={handleDeleteDraft}
            hasSavedDraft={Boolean(activeDraft)}
            isRunning={isRunning}
            isSubmitting={isSubmitting}
            onCancelExecution={() => {
              abortRef.current?.abort();
              setIsRunning(false);
              setIsSubmitting(false);
              addToast("Execution cancelled", "info");
            }}
          />

          <TestCaseResultsPanel
            result={runResult}
            errorMsg={execError}
            isRunning={isRunning}
            isSubmitting={isSubmitting}
            onRetry={() => handleRunOrSubmit(lastAction)}
          />
        </div>
      </div>

      <ConfirmModal
        isOpen={confirmResetOpen}
        title="Reset Code to Starter Template?"
        message="This will replace your current editor buffer with the original starter function template."
        confirmLabel="Reset Code"
        variant="danger"
        onConfirm={() => {
          setCode(resolveStarterCode(currentQuestion, selectedLang));
          setRunResult(null);
          setExecError("");
          setConfirmResetOpen(false);
          addToast("Editor reset to starter template", "info");
        }}
        onCancel={() => setConfirmResetOpen(false)}
      />
    </div>
  );
};
