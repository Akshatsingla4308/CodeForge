import React, { useState, useEffect, useMemo, useRef, useCallback } from "react";
import { useParams, useNavigate, useLocation, Link } from "react-router-dom";
import {
  Clock,
  CheckCircle2,
  Send,
  Play,
  Save,
  ArrowLeft,
  ClipboardCheck
} from "lucide-react";
import { getPracticeTestById } from "../data/practiceTests";
import { isQuestionHydrated, loadQuestionDetail } from "../data/questionLoader";
import {
  loadGeneratedExamAttempt,
  saveGeneratedExamDraft
} from "../services/databaseService";
import { useAuth } from "../hooks/useAuth";
import { useAppStore } from "../store/useAppStore";
import { runPublicTestCases, submitPracticeTestAttempt } from "../services/executionApi";
import { CodeEditorPanel } from "./CodeEditorPanel";
import { TestCaseResultsPanel } from "./TestCaseResultsPanel";
import { ConfirmModal } from "./ui/ConfirmModal";
import { FormattedInlineText } from "../utils/formatText";
import { SkeletonLoader } from "./ui/SkeletonLoader";
import { Button } from "./ui/Button";
import { Badge } from "./ui/Badge";

function formatClock(totalSeconds) {
  const safe = Math.max(0, Math.floor(totalSeconds));
  const mins = Math.floor(safe / 60);
  const secs = safe % 60;
  return `${String(mins).padStart(2, "0")}:${String(secs).padStart(2, "0")}`;
}

export const PracticeTestRunner = ({ questions = [] }) => {
  const { testId, attemptId } = useParams();
  const navigate = useNavigate();
  const location = useLocation();
  const { user } = useAuth();
  const recordTestAttempt = useAppStore((s) => s.recordTestAttempt);
  const loadWorkspaceData = useAppStore((s) => s.loadWorkspaceData);
  const addToast = useAppStore((s) => s.addToast);

  const staticTest = useMemo(() => (testId ? getPracticeTestById(testId) : null), [testId]);

  const [examState, setExamState] = useState(() => {
    if (attemptId && location.state?.examPayload) {
      return location.state.examPayload;
    }
    return staticTest ? { ...staticTest, items: staticTest.questions } : null;
  });
  const [loadingExam, setLoadingExam] = useState(() => Boolean(attemptId && !location.state?.examPayload));
  const [loadError, setLoadError] = useState("");
  const [started, setStarted] = useState(() => Boolean(attemptId));
  const [activeIndex, setActiveIndex] = useState(0);
  const [answers, setAnswers] = useState({});
  const [timeLeft, setTimeLeft] = useState(() =>
    examState?.remainingSeconds != null
      ? examState.remainingSeconds
      : (examState?.durationMinutes || 45) * 60
  );
  const [sampleResults, setSampleResults] = useState({});
  const [runningSample, setRunningSample] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [confirmOpen, setConfirmOpen] = useState(false);

  const hydratedRef = useRef({});
  const autoSubmittedRef = useRef(false);
  const draftSyncTimerRef = useRef(null);

  const draftStorageKey = attemptId ? `cf_exam_draft_${attemptId}` : `cf_exam_draft_${testId}`;
  const hydratedAttemptRef = useRef("");

  // Fetch immutable server-generated attempt when arriving directly or reloading page
  useEffect(() => {
    if (!attemptId || hydratedAttemptRef.current === attemptId) return;
    let active = true;

    async function hydrateFromServer() {
      try {
        const data = await loadGeneratedExamAttempt(attemptId);
        if (!active) return;
        hydratedAttemptRef.current = attemptId;

        if (data.isSubmitted && data.result) {
          navigate(`/results/${attemptId}`, {
            replace: true,
            state: { attempt: data.result }
          });
          return;
        }

        setExamState(data);
        setTimeLeft(
          typeof data.remainingSeconds === "number"
            ? data.remainingSeconds
            : (data.durationMinutes || 45) * 60
        );
        setStarted(true);

        // Merge local draft answers over server draft answers without discarding edits
        let localSaved = {};
        try {
          const raw = localStorage.getItem(draftStorageKey);
          if (raw) localSaved = JSON.parse(raw);
        } catch {
          localSaved = {};
        }

        setAnswers((prev) => {
          const merged = { ...(data.draftAnswers || {}), ...localSaved, ...prev };
          for (const item of data.items || []) {
            if (item.questionType === "coding" && !merged[item.id]) {
              merged[item.id] = { code: item.starterCode || "", saved: false };
            }
          }
          return merged;
        });
        setLoadingExam(false);
      } catch (err) {
        if (!active) return;
        setLoadError(err?.message || "Unable to restore active exam attempt.");
        setLoadingExam(false);
      }
    }

    hydrateFromServer();
    return () => {
      active = false;
    };
  }, [attemptId, draftStorageKey, navigate]);

  // Static legacy test initializer + coding question hydration
  const [hydratedStaticQuestions, setHydratedStaticQuestions] = useState({});
  useEffect(() => {
    const items = examState?.items || [];
    if (!items.length) return;
    let active = true;

    const codingIdsToLoad = items
      .filter((it) => it.questionType === "coding" && it.questionId && !isQuestionHydrated(it))
      .map((it) => it.questionId);

    if (codingIdsToLoad.length > 0) {
      Promise.all(
        codingIdsToLoad.map((qid) =>
          loadQuestionDetail(qid, questions.find((q) => q.id === qid) || null)
        )
      ).then((loadedList) => {
        if (!active) return;
        const map = {};
        for (const qObj of loadedList) {
          if (qObj?.id) map[qObj.id] = qObj;
        }
        setHydratedStaticQuestions((prev) => ({ ...prev, ...map }));
        setAnswers((prev) => {
          const next = { ...prev };
          for (const item of items) {
            if (item.questionType === "coding" && !next[item.id]?.code && map[item.questionId]?.starterCode) {
              next[item.id] = { code: map[item.questionId].starterCode, saved: false };
            }
          }
          return next;
        });
      });
    } else if (!attemptId && Object.keys(hydratedRef.current).length === 0) {
      const init = {};
      for (const it of items) {
        if (it.questionType === "coding") {
          init[it.id] = { code: it.starterCode || "", saved: false };
        }
      }
      setAnswers((prev) => ({ ...init, ...prev }));
      hydratedRef.current.done = true;
    }

    return () => {
      active = false;
    };
  }, [examState?.items, questions, attemptId]);

  // Persist drafts to localStorage + debounce sync for generated attempts
  useEffect(() => {
    if (!started || Object.keys(answers).length === 0) return;
    try {
      localStorage.setItem(draftStorageKey, JSON.stringify(answers));
    } catch {
      // ignore quota
    }
    if (attemptId) {
      clearTimeout(draftSyncTimerRef.current);
      draftSyncTimerRef.current = setTimeout(() => {
        saveGeneratedExamDraft(attemptId, answers);
      }, 2200);
    }
    return () => clearTimeout(draftSyncTimerRef.current);
  }, [answers, started, draftStorageKey, attemptId]);

  const handleFinalSubmit = useCallback(
    async (isAuto = false) => {
      if (!examState || submitting) return;
      setSubmitting(true);
      setConfirmOpen(false);
      try {
        const totalSecs = (examState.durationMinutes || 45) * 60;
        const spent = Math.max(0, totalSecs - timeLeft);
        const res = await submitPracticeTestAttempt({
          testId: examState.blueprintId || examState.testId || examState.id,
          attemptId: attemptId || "",
          answers,
          timeSpentSeconds: spent,
          autoSubmitted: isAuto
        });
        if (!res?.ok || !res.data) {
          throw new Error(res?.message || "Failed to evaluate test submission.");
        }
        const result = res.data;

        try {
          localStorage.removeItem(draftStorageKey);
        } catch {
          // ignore
        }

        if (attemptId && user?.id) {
          await loadWorkspaceData(user.id, { force: true });
        } else {
          await recordTestAttempt(user?.id, result);
        }

        addToast(
          isAuto ? "Time expired. Test submitted automatically." : "Test submitted and scored.",
          "success"
        );
        navigate(`/results/${result.id || attemptId || "latest"}`, {
          replace: true,
          state: { attempt: result }
        });
      } catch (err) {
        addToast(err.message || "Failed to evaluate test submission.", "error");
        setSubmitting(false);
      }
    },
    [
      examState,
      submitting,
      timeLeft,
      answers,
      attemptId,
      draftStorageKey,
      user,
      loadWorkspaceData,
      recordTestAttempt,
      addToast,
      navigate
    ]
  );

  // Live exam countdown timer
  useEffect(() => {
    if (!started || !examState || submitting) return;
    const timer = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          clearInterval(timer);
          if (!autoSubmittedRef.current) {
            autoSubmittedRef.current = true;
            handleFinalSubmit(true);
          }
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => clearInterval(timer);
  }, [started, examState, submitting, handleFinalSubmit]);

  const items = examState?.items || [];
  const currentItem = items[activeIndex];

  const resolveItemQuestionObj = useCallback(
    (item) => {
      if (!item || item.questionType !== "coding") return null;
      if (isQuestionHydrated(item)) return item;
      if (hydratedStaticQuestions[item.questionId]) return hydratedStaticQuestions[item.questionId];
      const fromList = questions.find((q) => q.id === item.questionId);
      return isQuestionHydrated(fromList) ? fromList : null;
    },
    [hydratedStaticQuestions, questions]
  );

  const currentCodingQuestion = useMemo(
    () => resolveItemQuestionObj(currentItem),
    [resolveItemQuestionObj, currentItem]
  );

  const isItemAnswered = (item) => {
    const a = answers[item.id];
    if (!a) return false;
    if (item.questionType === "mcq") return typeof a.selectedOptionIndex === "number";
    const starter = resolveItemQuestionObj(item)?.starterCode || "";
    return Boolean(a.code && a.code.trim() && a.code.trim() !== starter.trim());
  };

  const answeredCount = items.filter(isItemAnswered).length;

  const handleRunCodingSample = async () => {
    if (!currentItem || !currentCodingQuestion) return;
    setRunningSample(true);
    try {
      const code = answers[currentItem.id]?.code ?? currentCodingQuestion.starterCode ?? "";
      const res = await runPublicTestCases({
        questionId: currentCodingQuestion.id,
        language: examState.language || currentCodingQuestion.language || "Java",
        code
      });
      if (!res?.ok) {
        throw new Error(res?.message || "Sample execution failed.");
      }
      setSampleResults((prev) => ({ ...prev, [currentItem.id]: res.data }));
    } catch (err) {
      addToast(err.message || "Sample execution failed.", "error");
    } finally {
      setRunningSample(false);
    }
  };

  if (loadingExam) {
    return (
      <div className="problems-page-container" style={{ padding: "24px" }}>
        <SkeletonLoader rows={4} height="96px" />
      </div>
    );
  }

  if (loadError || !examState) {
    return (
      <div className="problems-page-container">
        <div className="cf-panel" style={{ padding: "2rem" }}>
          <h1 style={{ fontSize: "1.15rem", fontWeight: 600 }}>
            {loadError ? "Unable to Load Test" : "Practice Test Not Found"}
          </h1>
          <p style={{ color: "var(--text-muted)", marginTop: "0.4rem" }}>
            {loadError || "Choose any practice test mode to begin a new attempt."}
          </p>
          <Link to="/tests" className="btn-primary cf-btn-sm" style={{ marginTop: "1rem" }}>
            Back to Practice Tests
          </Link>
        </div>
      </div>
    );
  }

  // Instructions Screen for non-started static mocks
  if (!started) {
    const mcqTotal = items.filter((q) => q.questionType === "mcq").length;
    const codingTotal = items.filter((q) => q.questionType === "coding").length;

    return (
      <div className="problems-page-container" style={{ maxWidth: "780px" }}>
        <Link to="/tests" className="btn-secondary cf-btn-sm" style={{ width: "fit-content" }}>
          <ArrowLeft size={14} aria-hidden="true" /> Practice Tests
        </Link>

        <div className="cf-panel" style={{ padding: "2rem" }}>
          <div style={{ display: "flex", alignItems: "center", gap: "0.65rem", marginBottom: "0.65rem" }}>
            <Badge tone="lang">{examState.modeLabel || examState.mode}</Badge>
            <Badge>{examState.totalMarks} Total Marks</Badge>
            <Badge>{examState.durationMinutes} Minutes</Badge>
          </div>

          <h1 className="cf-test-intro-title">{examState.title}</h1>
          <p className="cf-test-intro-desc">{examState.description}</p>

          <div className="cf-test-summary-strip">
            <div>
              <strong>{mcqTotal} MCQs</strong> &middot; {codingTotal} Coding Questions
            </div>
            <div>Partial marking applies across hidden test cases</div>
          </div>

          <div className="cf-instructions-block">
            <h2>Before You Start</h2>
            <ul>
              {(examState.instructions || []).map((inst, idx) => (
                <li key={idx}>{inst}</li>
              ))}
            </ul>
          </div>

          <div className="cf-test-start-actions">
            <Button variant="primary" size="lg" onClick={() => setStarted(true)}>
              <Play size={16} aria-hidden="true" /> Start Practice Test
            </Button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="exam-shell">
      <header className="exam-topbar">
        <div className="exam-topbar-left">
          <ClipboardCheck size={17} color="#f97316" aria-hidden="true" />
          <span className="exam-title-truncate">{examState.title}</span>
        </div>

        <div className="exam-topbar-right">
          <div className="exam-progress-pill">
            {`Answered: ${answeredCount}/${items.length}`} &middot;{" "}
            {examState.totalMarks} marks
          </div>

          <div
            className={`exam-timer ${timeLeft < 300 ? "warning" : ""}`}
            aria-label="Remaining time"
            aria-live="off"
          >
            <Clock size={14} aria-hidden="true" />
            <span>{formatClock(timeLeft)}</span>
          </div>

          <Button
            variant="primary"
            size="sm"
            disabled={submitting}
            onClick={() => setConfirmOpen(true)}
          >
            <Send size={13} aria-hidden="true" />{" "}
            {submitting ? "Scoring..." : "Submit Test"}
          </Button>
        </div>
      </header>

      <div className="exam-body">
        <aside className="exam-nav-panel" aria-label="Question navigator">
          <div className="exam-nav-title">Questions</div>
          <div className="exam-q-grid">
            {items.map((item, idx) => {
              const answered = isItemAnswered(item);
              const saved = Boolean(answers[item.id]?.saved);
              const active = idx === activeIndex;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setActiveIndex(idx)}
                  className={`exam-q-btn ${active ? "active" : ""} ${
                    answered ? "answered" : ""
                  }`}
                >
                  <span>
                    Q{idx + 1} &middot; {item.questionType === "mcq" ? "MCQ" : "Code"}
                  </span>
                  <span style={{ fontSize: "0.7rem", opacity: 0.85 }}>
                    {saved ? "Saved" : `${item.marks}m`}
                  </span>
                </button>
              );
            })}
          </div>
        </aside>

        <main className="exam-main-stage">
          {currentItem?.questionType === "mcq" ? (
            <div className="exam-mcq-card">
              <div className="exam-q-header">
                <div style={{ display: "flex", alignItems: "center", gap: "0.55rem" }}>
                  <Badge tone="lang">Question {activeIndex + 1} &middot; MCQ</Badge>
                  <Badge>{currentItem.marks} Mark{currentItem.marks === 1 ? "" : "s"}</Badge>
                </div>
              </div>

              <h2 className="exam-mcq-prompt">
                <FormattedInlineText text={currentItem.mcqPrompt} />
              </h2>

              <div className="exam-mcq-options" role="radiogroup" aria-label="Answer options">
                {(currentItem.mcqOptions || []).map((opt, optIdx) => {
                  const chosen = answers[currentItem.id]?.selectedOptionIndex === optIdx;
                  return (
                    <button
                      key={optIdx}
                      type="button"
                      role="radio"
                      aria-checked={chosen}
                      className={`exam-mcq-option ${chosen ? "selected" : ""}`}
                      onClick={() =>
                        setAnswers((prev) => ({
                          ...prev,
                          [currentItem.id]: {
                            ...prev[currentItem.id],
                            selectedOptionIndex: optIdx,
                            saved: true
                          }
                        }))
                      }
                    >
                      <span className="exam-option-letter">
                        {String.fromCharCode(65 + optIdx)}
                      </span>
                      <span className="exam-option-text">{opt}</span>
                      {chosen && <CheckCircle2 size={16} color="#f97316" aria-hidden="true" />}
                    </button>
                  );
                })}
              </div>

              <div className="exam-stage-actions">
                <Button
                  variant="secondary"
                  size="sm"
                  disabled={activeIndex === 0}
                  onClick={() => setActiveIndex((i) => Math.max(0, i - 1))}
                >
                  Previous
                </Button>
                <Button
                  variant="primary"
                  size="sm"
                  onClick={() => {
                    setAnswers((prev) => ({
                      ...prev,
                      [currentItem.id]: { ...prev[currentItem.id], saved: true }
                    }));
                    if (activeIndex < items.length - 1) setActiveIndex((i) => i + 1);
                  }}
                >
                  <Save size={13} aria-hidden="true" />{" "}
                  {activeIndex < items.length - 1 ? "Save & Next" : "Save Answer"}
                </Button>
              </div>
            </div>
          ) : (
            <div className="exam-coding-stage">
              <div className="exam-coding-problem">
                <div className="exam-q-header">
                  <Badge tone="lang">
                    Question {activeIndex + 1} &middot; Coding
                  </Badge>
                  <Badge>{currentItem?.marks} Marks</Badge>
                </div>

                {currentCodingQuestion ? (
                  <>
                    <h2 style={{ fontSize: "1.1rem", marginBottom: "0.6rem", color: "var(--text-main)" }}>
                      {currentCodingQuestion.title}
                    </h2>
                    <div className="cf-desc-body" style={{ fontSize: "0.88rem" }}>
                      <FormattedInlineText text={currentCodingQuestion.description} />
                    </div>

                    {currentCodingQuestion.constraints && (
                      <div className="cf-constraints-box" style={{ marginTop: "0.75rem" }}>
                        <div className="cf-section-label">Constraints</div>
                        <p>{currentCodingQuestion.constraints}</p>
                      </div>
                    )}

                    <div style={{ marginTop: "1rem", display: "flex", flexDirection: "column", gap: "0.65rem" }}>
                      {(currentCodingQuestion.publicTestCases || []).map((tc, i) => (
                        <div key={i} className="sample-case-card">
                          <div className="cf-sample-label">Sample Case {i + 1}</div>
                          <div className="sample-case-grid">
                            <div>
                              <span className="sample-lbl">Input</span>
                              <pre>{tc.displayInput || tc.stdin || "None"}</pre>
                            </div>
                            <div>
                              <span className="sample-lbl">Expected</span>
                              <pre>{tc.expectedOutput}</pre>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </>
                ) : (
                  <SkeletonLoader rows={3} height="76px" />
                )}
              </div>

              <div className="exam-coding-editor">
                {currentCodingQuestion ? (
                  <>
                    <CodeEditorPanel
                      question={currentCodingQuestion}
                      language={examState.language || currentCodingQuestion.language || "Java"}
                      code={answers[currentItem.id]?.code ?? currentCodingQuestion.starterCode ?? ""}
                      onChange={(newVal) =>
                        setAnswers((prev) => ({
                          ...prev,
                          [currentItem.id]: {
                            ...prev[currentItem.id],
                            code: newVal,
                            saved: false
                          }
                        }))
                      }
                      onReset={() =>
                        setAnswers((prev) => ({
                          ...prev,
                          [currentItem.id]: {
                            code: currentCodingQuestion.starterCode || "",
                            saved: false
                          }
                        }))
                      }
                    />

                    <div className="exam-coding-toolbar">
                      <Button
                        variant="secondary"
                        size="sm"
                        disabled={runningSample}
                        onClick={handleRunCodingSample}
                      >
                        <Play size={13} aria-hidden="true" />{" "}
                        {runningSample ? "Running..." : "Run Sample Cases"}
                      </Button>

                      <Button
                        variant="primary"
                        size="sm"
                        onClick={() => {
                          setAnswers((prev) => ({
                            ...prev,
                            [currentItem.id]: {
                              ...prev[currentItem.id],
                              saved: true
                            }
                          }));
                          addToast(`Saved Question ${activeIndex + 1}`, "success", 1800);
                          if (activeIndex < items.length - 1) setActiveIndex((i) => i + 1);
                        }}
                      >
                        <Save size={13} aria-hidden="true" />{" "}
                        {activeIndex < items.length - 1 ? "Save & Next" : "Save Answer"}
                      </Button>
                    </div>

                    {sampleResults[currentItem.id] && (
                      <div style={{ maxHeight: "200px", overflowY: "auto", borderTop: "1px solid var(--border)" }}>
                        <TestCaseResultsPanel runResult={sampleResults[currentItem.id]} isRunning={false} />
                      </div>
                    )}
                  </>
                ) : (
                  <SkeletonLoader rows={2} height="160px" />
                )}
              </div>
            </div>
          )}
        </main>
      </div>

      <ConfirmModal
        isOpen={confirmOpen}
        title="Submit Practice Test?"
        message={`You have answered ${answeredCount} of ${items.length} questions (${items.length - answeredCount} unanswered). Final marks will be graded immediately across all test cases.`}
        confirmLabel="Submit Test"
        onConfirm={() => handleFinalSubmit(false)}
        onCancel={() => setConfirmOpen(false)}
      />
    </div>
  );
};
