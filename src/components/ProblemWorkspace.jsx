import React, { useState, useEffect, useRef, useMemo, useCallback } from "react";
import { useParams, useLocation, Link, useNavigate } from "react-router-dom";
import {
  Info,
  Bookmark,
  BookmarkCheck,
  Lightbulb,
  History,
  CheckCircle2,
  ArrowLeft,
  ChevronDown,
  ChevronUp,
  Play,
  Send,
  RotateCcw,
  XCircle,
  User,
  LogOut,
  LayoutDashboard
} from "lucide-react";
import { useAuth } from "../hooks/useAuth";
import { useAppStore } from "../store/useAppStore";
import { runPublicTestCases, submitSolutionToJudge } from "../services/executionApi";
import { CodeEditorPanel } from "./CodeEditorPanel";
import { TestCaseResultsPanel } from "./TestCaseResultsPanel";
import { ConfirmModal } from "./ui/ConfirmModal";
import { FormattedInlineText } from "../utils/formatText";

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
  const { user, logout } = useAuth();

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
      logout={logout}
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
  logout,
  bookmarks,
  savedCodeMap,
  submissions,
  toggleBookmark,
  saveCodeDraft,
  removeCodeDraft,
  recordSubmission,
  addToast
}) => {
  const navigate = useNavigate();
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

  // Draggable split divider state (default 39% left / 61% right)
  const [leftWidthPct, setLeftWidthPct] = useState(39);
  const [isDragging, setIsDragging] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  const splitRef = useRef(null);
  const abortRef = useRef(null);

  const draftKey = `${currentQuestion.id}::${selectedLang}`;
  const activeDraft = savedCodeMap[draftKey] || null;
  const isBusy = isRunning || isSubmitting;

  useEffect(() => {
    return () => {
      abortRef.current?.abort();
    };
  }, []);

  useEffect(() => {
    if (!isDragging) return undefined;
    const onMove = (e) => {
      const box = splitRef.current?.getBoundingClientRect();
      if (!box || !box.width) return;
      const pct = ((e.clientX - box.left) / box.width) * 100;
      setLeftWidthPct(Math.max(28, Math.min(58, pct)));
    };
    const onUp = () => setIsDragging(false);
    window.addEventListener("pointermove", onMove);
    window.addEventListener("pointerup", onUp);
    return () => {
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerup", onUp);
    };
  }, [isDragging]);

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

  const backHref = currentQuestion.topicId
    ? `/practice/${currentQuestion.languageId || "java"}/${currentQuestion.topicId}`
    : "/problems";

  const userInitial = (user?.name || "S").charAt(0).toUpperCase();

  return (
    <div className="ide-workspace">
      {/* Unified Compact IDE Top Toolbar */}
      <header className="ide-topbar">
        <div className="ide-topbar-left">
          <Link to={backHref} className="ide-back-link">
            <ArrowLeft size={14} aria-hidden="true" />
            <span>{currentQuestion.topicName || "Problems"}</span>
          </Link>

          <span className="ide-divider-v" aria-hidden="true" />

          <h1 className="ide-title-crumb" title={currentQuestion.title}>
            {currentQuestion.title}
          </h1>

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

          <span className="badge badge-lang hide-sm">{selectedLang}</span>

          {isSolved && (
            <span className="badge badge-easy hide-sm">
              <CheckCircle2 size={11} /> Solved
            </span>
          )}
        </div>

        <div className="ide-topbar-actions">
          <span className="ide-save-pill hide-sm">
            {activeDraft ? "Saved draft" : `${currentQuestion.marks || 5} marks`}
          </span>

          <button
            type="button"
            className={`btn-icon-subtle ${isBookmarked ? "is-bookmarked" : ""}`}
            onClick={() => user?.id && toggleBookmark(user.id, currentQuestion.id)}
            aria-label={isBookmarked ? "Remove bookmark" : "Bookmark question"}
            title={isBookmarked ? "Bookmarked" : "Bookmark question"}
          >
            {isBookmarked ? <BookmarkCheck size={16} /> : <Bookmark size={16} />}
          </button>

          <button
            type="button"
            className="btn-secondary"
            onClick={() => setConfirmResetOpen(true)}
            disabled={isBusy}
            style={{ height: "30px", padding: "0 0.65rem", fontSize: "0.78rem" }}
            title="Reset code to starter template"
          >
            <RotateCcw size={13} />
            <span className="hide-sm">Reset</span>
          </button>

          {isBusy ? (
            <button
              type="button"
              className="btn-danger"
              onClick={() => {
                abortRef.current?.abort();
                setIsRunning(false);
                setIsSubmitting(false);
                addToast("Execution cancelled", "info");
              }}
              style={{ height: "30px", padding: "0 0.75rem", fontSize: "0.78rem" }}
            >
              <XCircle size={13} />
              <span>Cancel</span>
            </button>
          ) : (
            <>
              <button
                type="button"
                className="btn-secondary"
                onClick={() => handleRunOrSubmit("run")}
                style={{ height: "30px", padding: "0 0.75rem", fontSize: "0.78rem" }}
              >
                <Play size={13} />
                <span>Run Code</span>
              </button>

              <button
                type="button"
                className="btn-primary"
                onClick={() => handleRunOrSubmit("submit")}
                style={{ height: "30px", padding: "0 0.85rem", fontSize: "0.78rem" }}
              >
                <Send size={13} />
                <span>Submit Code</span>
              </button>
            </>
          )}

          {user && (
            <div className="cf-profile-wrap">
              <button
                type="button"
                className="cf-profile-trigger"
                onClick={() => setMenuOpen((p) => !p)}
                aria-expanded={menuOpen}
                aria-label="Account menu"
                style={{ height: "30px" }}
              >
                <span className="cf-profile-avatar">{userInitial}</span>
                <ChevronDown size={13} color="#71717a" />
              </button>
              {menuOpen && (
                <div className="cf-profile-menu" onMouseLeave={() => setMenuOpen(false)}>
                  <div className="cf-profile-menu-head">
                    <div style={{ fontWeight: 600, fontSize: "0.82rem", color: "#fafafa" }}>{user.name}</div>
                    <div style={{ fontSize: "0.72rem", color: "#71717a" }}>{user.email}</div>
                  </div>
                  <Link
                    to="/dashboard"
                    className="cf-profile-menu-item"
                    onClick={() => setMenuOpen(false)}
                  >
                    <LayoutDashboard size={14} /> Dashboard
                  </Link>
                  <Link
                    to="/profile"
                    className="cf-profile-menu-item"
                    onClick={() => setMenuOpen(false)}
                  >
                    <User size={14} /> Profile &amp; Settings
                  </Link>
                  <button
                    type="button"
                    className="cf-profile-menu-item is-danger"
                    onClick={async () => {
                      setMenuOpen(false);
                      await logout();
                      navigate("/login", { replace: true });
                    }}
                  >
                    <LogOut size={14} /> Sign Out
                  </button>
                </div>
              )}
            </div>
          )}
        </div>
      </header>

      {/* Main Split IDE Workspace */}
      <div ref={splitRef} className="ide-split-container">
        {/* Left Problem Panel (~39% default width) */}
        <section className="ide-left-pane" style={{ width: `${leftWidthPct}%` }}>
          <div className="ide-pane-tabs">
            <div className="ide-tabs-list" role="tablist" aria-label="Problem sections">
              <button
                type="button"
                role="tab"
                aria-selected={leftTab === "description"}
                className={`ide-tab-btn ${leftTab === "description" ? "active" : ""}`}
                onClick={() => setLeftTab("description")}
              >
                <Info size={13} /> Description
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={leftTab === "hints"}
                className={`ide-tab-btn ${leftTab === "hints" ? "active" : ""}`}
                onClick={() => setLeftTab("hints")}
              >
                <Lightbulb size={13} /> Hints ({currentQuestion.hints?.length || 0})
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={leftTab === "submissions"}
                className={`ide-tab-btn ${leftTab === "submissions" ? "active" : ""}`}
                onClick={() => setLeftTab("submissions")}
              >
                <History size={13} /> History ({questionSubmissions.length})
              </button>
            </div>
          </div>

          <div className="ide-scroll-body">
            {leftTab === "description" && (
              <>
                <div className="detail-block">
                  <h2 style={{ fontSize: "1.18rem", fontWeight: 600, color: "#fafafa", letterSpacing: "-0.02em" }}>
                    {currentQuestion.title}
                  </h2>
                  {currentQuestion.functionSignature && (
                    <code className="signature-pill">{currentQuestion.functionSignature}</code>
                  )}
                </div>

                <div className="detail-block">
                  <div className="detail-label">Problem Statement</div>
                  <p className="detail-text">
                    <FormattedInlineText text={currentQuestion.description} />
                  </p>
                </div>

                {currentQuestion.inputFormat && (
                  <div className="detail-block">
                    <div className="detail-label">Input Format</div>
                    <pre className="detail-text" style={{ whiteSpace: "pre-wrap", fontFamily: "inherit" }}>
                      <FormattedInlineText text={currentQuestion.inputFormat} />
                    </pre>
                  </div>
                )}

                {currentQuestion.outputFormat && (
                  <div className="detail-block">
                    <div className="detail-label">Output Format</div>
                    <p className="detail-text">
                      <FormattedInlineText text={currentQuestion.outputFormat} />
                    </p>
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
                    <div className="detail-label" style={{ marginBottom: "0.5rem" }}>
                      Example {i + 1}
                    </div>
                    <div style={{ fontSize: "0.8rem", color: "var(--text-muted)" }}>
                      <span>Input</span>
                      <pre className="code-box" style={{ marginTop: "0.25rem" }}>
                        {tc.displayInput || tc.stdin || "None"}
                      </pre>
                    </div>
                    <div style={{ fontSize: "0.8rem", color: "var(--text-muted)", marginTop: "0.5rem" }}>
                      <span>Output</span>
                      <pre className="code-box" style={{ marginTop: "0.25rem" }}>
                        {tc.expectedOutput}
                      </pre>
                    </div>
                    {tc.explanation && (
                      <div style={{ fontSize: "0.8rem", color: "var(--text-dim)", marginTop: "0.45rem" }}>
                        <FormattedInlineText text={tc.explanation} />
                      </div>
                    )}
                  </div>
                ))}
              </>
            )}

            {leftTab === "hints" && (
              <div style={{ display: "flex", flexDirection: "column", gap: "0.65rem" }}>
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
                      {openHintIdx === idx && (
                        <p className="hint-body">
                          <FormattedInlineText text={hint} />
                        </p>
                      )}
                    </div>
                  ))
                ) : (
                  <p style={{ color: "var(--text-dim)" }}>No hints configured for this challenge.</p>
                )}
              </div>
            )}

            {leftTab === "submissions" && (
              <div style={{ display: "flex", flexDirection: "column", gap: "0.6rem" }}>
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
                        <div style={{ fontSize: "0.74rem", color: "var(--text-dim)", marginTop: "0.2rem" }}>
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
                        style={{ padding: "0.28rem 0.6rem", fontSize: "0.75rem" }}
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
        </section>

        {/* Draggable Split Divider */}
        <div
          role="separator"
          aria-orientation="vertical"
          aria-label="Resize problem and editor panels"
          tabIndex={0}
          className={`ide-resizer ${isDragging ? "is-dragging" : ""}`}
          onPointerDown={() => setIsDragging(true)}
          onKeyDown={(e) => {
            if (e.key === "ArrowLeft") setLeftWidthPct((p) => Math.max(28, p - 2));
            if (e.key === "ArrowRight") setLeftWidthPct((p) => Math.min(58, p + 2));
          }}
        />

        {/* Right Panel: Editor + Collapsible Test Results Console (~61% default width) */}
        <section className="ide-right-pane" style={{ flex: 1 }}>
          <div className="ide-editor-section">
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
              editorHeight="100%"
              hideTopActions={true}
              onCancelExecution={() => {
                abortRef.current?.abort();
                setIsRunning(false);
                setIsSubmitting(false);
                addToast("Execution cancelled", "info");
              }}
            />
          </div>

          <TestCaseResultsPanel
            result={runResult}
            errorMsg={execError}
            isRunning={isRunning}
            isSubmitting={isSubmitting}
            onRetry={() => handleRunOrSubmit(lastAction)}
          />
        </section>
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
