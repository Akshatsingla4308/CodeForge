import React, { useState, useEffect, useMemo, useRef, useCallback } from "react";
import { useParams, useNavigate, Link } from "react-router-dom";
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
import { getPublicQuestionById } from "../data/publicQuestions";
import { useAuth } from "../hooks/useAuth";
import { useAppStore } from "../store/useAppStore";
import { runPublicTestCases, submitPracticeTestAttempt } from "../services/executionApi";
import { CodeEditorPanel } from "./CodeEditorPanel";
import { TestCaseResultsPanel } from "./TestCaseResultsPanel";
import { ConfirmModal } from "./ui/ConfirmModal";
import { FormattedInlineText } from "../utils/formatText";
import { Select } from "./ui/Input";
import { Button } from "./ui/Button";
import { Badge } from "./ui/Badge";

function formatClock(totalSeconds) {
  const safe = Math.max(0, Math.floor(totalSeconds));
  const mins = Math.floor(safe / 60);
  const secs = safe % 60;
  return `${String(mins).padStart(2, "0")}:${String(secs).padStart(2, "0")}`;
}

export const PracticeTestRunner = ({ questions = [] }) => {
  const { testId } = useParams();
  const navigate = useNavigate();
  const { user } = useAuth();
  const recordTestAttempt = useAppStore((s) => s.recordTestAttempt);
  const addToast = useAppStore((s) => s.addToast);

  const test = useMemo(() => getPracticeTestById(testId), [testId]);

  if (!test) {
    return (
      <div className="problems-page-container">
        <p style={{ color: "var(--text-muted)" }}>Practice test not found.</p>
        <Link to="/tests" className="btn-secondary" style={{ width: "fit-content" }}>
          Back to Practice Tests
        </Link>
      </div>
    );
  }

  return (
    <PracticeTestRunnerInner
      key={test.id}
      test={test}
      questions={questions}
      user={user}
      recordTestAttempt={recordTestAttempt}
      addToast={addToast}
      navigate={navigate}
    />
  );
};

function buildInitialTestAnswers(test, questions) {
  const init = {};
  test.questions.forEach((tq) => {
    if (tq.questionType === "coding") {
      const qObj =
        questions.find((q) => q.id === tq.questionId) ||
        getPublicQuestionById(tq.questionId);
      init[tq.id] = { code: qObj?.starterCode || "", saved: false };
    } else {
      init[tq.id] = { selectedOptionIndex: null, saved: false };
    }
  });
  return init;
}

const PracticeTestRunnerInner = ({
  test,
  questions,
  user,
  recordTestAttempt,
  addToast,
  navigate
}) => {
  const [hasStarted, setHasStarted] = useState(false);
  const [configuredMinutes, setConfiguredMinutes] = useState(test.durationMinutes || 45);
  const [remainingSeconds, setRemainingSeconds] = useState((test.durationMinutes || 45) * 60);
  const [currentIdx, setCurrentIdx] = useState(0);
  const [answers, setAnswers] = useState(() => buildInitialTestAnswers(test, questions));
  const [runResultByQ, setRunResultByQ] = useState({});
  const [execError, setExecError] = useState("");
  const [isRunningCode, setIsRunningCode] = useState(false);
  const [isSubmittingExam, setIsSubmittingExam] = useState(false);
  const [confirmSubmitOpen, setConfirmSubmitOpen] = useState(false);

  const autoSubmittedRef = useRef(false);
  const abortRef = useRef(null);

  const performExamSubmission = useCallback(
    async (isAuto = false) => {
      if (!test || isSubmittingExam) return;
      setIsSubmittingExam(true);
      setConfirmSubmitOpen(false);

      const totalAllocated = configuredMinutes * 60;
      const timeSpentSeconds = Math.max(0, totalAllocated - remainingSeconds);

      const res = await submitPracticeTestAttempt({
        testId: test.id,
        answers,
        timeSpentSeconds,
        autoSubmitted: isAuto
      });

      setIsSubmittingExam(false);

      if (!res.ok) {
        addToast(res.message || "Failed to score test. Please try again.", "error");
        autoSubmittedRef.current = false;
        return;
      }

      const savedAttempt = await recordTestAttempt(user?.id, res.data);
      addToast(
        isAuto
          ? "Time is up — your test was submitted automatically."
          : `Test submitted: ${savedAttempt.earnedMarks}/${savedAttempt.totalMarks} marks`,
        "success"
      );
      navigate(`/results/${savedAttempt.id}`, { state: { attempt: savedAttempt } });
    },
    [
      test,
      isSubmittingExam,
      configuredMinutes,
      remainingSeconds,
      answers,
      recordTestAttempt,
      user?.id,
      addToast,
      navigate
    ]
  );

  useEffect(() => {
    if (!hasStarted || isSubmittingExam) return undefined;
    const interval = setInterval(() => {
      setRemainingSeconds((prev) => {
        if (prev <= 1) {
          clearInterval(interval);
          if (!autoSubmittedRef.current) {
            autoSubmittedRef.current = true;
            performExamSubmission(true);
          }
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => clearInterval(interval);
  }, [hasStarted, isSubmittingExam, performExamSubmission]);

  useEffect(() => () => abortRef.current?.abort(), []);

  const currentItem = test.questions[currentIdx];
  const currentCodingQuestion =
    currentItem?.questionType === "coding"
      ? questions.find((q) => q.id === currentItem.questionId) ||
        getPublicQuestionById(currentItem.questionId)
      : null;

  const currentAnswer = answers[currentItem?.id] || {};
  const isLowTime = remainingSeconds <= 300;

  const isQuestionAnswered = (tq) => {
    const a = answers[tq.id];
    if (!a) return false;
    if (tq.questionType === "mcq") return typeof a.selectedOptionIndex === "number";
    return Boolean(a.saved);
  };

  const answeredCount = test.questions.filter(isQuestionAnswered).length;

  const handleSaveCurrentAnswer = () => {
    setAnswers((prev) => ({
      ...prev,
      [currentItem.id]: {
        ...prev[currentItem.id],
        saved: true
      }
    }));
    addToast(`Question ${currentIdx + 1} saved`, "success", 2000);
  };

  const handleRunCodingSample = async () => {
    if (!currentCodingQuestion) return;
    const code = currentAnswer.code || "";
    if (!code.trim()) {
      setExecError("Write your solution before running.");
      return;
    }

    abortRef.current?.abort();
    const controller = new AbortController();
    abortRef.current = controller;

    setIsRunningCode(true);
    setExecError("");
    const res = await runPublicTestCases(
      {
        questionId: currentCodingQuestion.id,
        language: test.language || "Java",
        code
      },
      controller.signal
    );
    setIsRunningCode(false);

    if (!res.ok) {
      if (!res.cancelled) setExecError(res.message);
      return;
    }
    setRunResultByQ((prev) => ({ ...prev, [currentItem.id]: res.data }));
  };

  // Pre-Test Overview Screen
  if (!hasStarted) {
    const mcqCount = test.questions.filter((q) => q.questionType === "mcq").length;
    const codingCount = test.questions.filter((q) => q.questionType === "coding").length;

    return (
      <div className="problems-page-container" style={{ maxWidth: "780px" }}>
        <Link to="/tests" className="btn-secondary cf-btn-sm" style={{ width: "fit-content" }}>
          <ArrowLeft size={14} /> Practice Tests
        </Link>

        <div className="cf-panel cf-test-intro-card">
          <div className="cf-test-card-top">
            <span className="cf-test-mode-label">{test.modeLabel}</span>
            <Badge tone="lang">{test.totalMarks} Total Marks</Badge>
          </div>

          <h1 className="cf-test-intro-title">{test.title}</h1>
          <p className="cf-test-intro-desc">{test.description}</p>

          <div className="exam-summary-grid">
            <div className="profile-stat-box">
              <span className="profile-stat-num">{mcqCount}</span>
              <span className="profile-stat-lbl">Multiple Choice</span>
            </div>
            <div className="profile-stat-box">
              <span className="profile-stat-num">{codingCount}</span>
              <span className="profile-stat-lbl">Coding Problems</span>
            </div>
            <div className="profile-stat-box">
              <span className="profile-stat-num">{test.totalMarks}</span>
              <span className="profile-stat-lbl">Total Marks</span>
            </div>
          </div>

          <div style={{ marginTop: "1.35rem" }}>
            <h2 className="cf-test-inst-heading">Instructions</h2>
            <ul className="instructions-list">
              {test.instructions.map((inst, idx) => (
                <li key={idx}>{inst}</li>
              ))}
            </ul>
          </div>

          <div className="cf-test-intro-footer">
            <div style={{ display: "flex", alignItems: "center", gap: "0.65rem" }}>
              <label htmlFor="timer-config" className="form-label" style={{ marginBottom: 0 }}>
                Duration
              </label>
              <Select
                id="timer-config"
                size="sm"
                className="cf-filter-select"
                value={configuredMinutes}
                onChange={(e) => {
                  const mins = Number(e.target.value);
                  setConfiguredMinutes(mins);
                  setRemainingSeconds(mins * 60);
                }}
              >
                <option value={15}>15 minutes</option>
                <option value={25}>25 minutes</option>
                <option value={35}>35 minutes</option>
                <option value={45}>45 minutes</option>
                <option value={60}>60 minutes</option>
              </Select>
            </div>

            <Button
              variant="primary"
              size="lg"
              onClick={() => {
                setRemainingSeconds(configuredMinutes * 60);
                setHasStarted(true);
              }}
            >
              <Play size={15} aria-hidden="true" />
              <span>Start Practice Test</span>
            </Button>
          </div>
        </div>
      </div>
    );
  }

  // Focused Active Test Workspace
  return (
    <div className="workspace-layout">
      <header className="exam-topbar">
        <div className="cf-exam-topbar-left">
          <Link to="/tests" className="ide-back-link">
            <ArrowLeft size={14} aria-hidden="true" />
            <span>Exit</span>
          </Link>
          <span className="ide-divider-v" aria-hidden="true" />
          <h1 className="cf-exam-title">{test.title}</h1>
        </div>

        <div className="cf-exam-topbar-right">
          <span className="cf-exam-progress-pill">
            <ClipboardCheck size={13} aria-hidden="true" />
            <span>
              Answered: {answeredCount}/{test.questions.length}
            </span>
          </span>

          <div
            className={`exam-timer-pill ${isLowTime ? "timer-warning" : ""}`}
            aria-label="Remaining time"
          >
            <Clock size={14} aria-hidden="true" />
            <span>{formatClock(remainingSeconds)}</span>
          </div>

          <button
            type="button"
            className="btn-primary cf-btn-sm"
            disabled={isSubmittingExam}
            onClick={() => setConfirmSubmitOpen(true)}
          >
            <Send size={13} />
            <span>{isSubmittingExam ? "Scoring..." : "Submit"}</span>
          </button>
        </div>
      </header>

      {/* Question Navigation Strip */}
      <nav className="exam-nav-strip" aria-label="Question navigator">
        {test.questions.map((tq, idx) => {
          const isAns = isQuestionAnswered(tq);
          const isCur = idx === currentIdx;
          return (
            <button
              key={tq.id}
              type="button"
              className={`exam-q-pill ${isCur ? "current" : ""} ${isAns ? "answered" : ""}`}
              onClick={() => {
                setCurrentIdx(idx);
                setExecError("");
              }}
            >
              <span>Q{idx + 1}</span>
              <span className="exam-q-type">
                {tq.questionType === "mcq" ? "MCQ" : `${tq.marks}M`}
              </span>
              {isAns && <CheckCircle2 size={11} color="#22c55e" aria-hidden="true" />}
            </button>
          );
        })}
      </nav>

      {/* Active Question Content */}
      {currentItem.questionType === "mcq" ? (
        <div className="panel-card cf-mcq-card">
          <div className="panel-header">
            <span className="panel-header-title">
              Question {currentIdx + 1} &middot; {currentItem.marks} Mark
              {currentItem.marks === 1 ? "" : "s"}
            </span>
            <span className={`badge ${isQuestionAnswered(currentItem) ? "badge-easy" : "badge-soon"}`}>
              {isQuestionAnswered(currentItem) ? "Answered" : "Unanswered"}
            </span>
          </div>

          <div className="panel-body">
            <h2 className="cf-mcq-prompt">{currentItem.mcqPrompt}</h2>

            <div className="mcq-options-list" role="radiogroup" aria-label={currentItem.mcqPrompt}>
              {(currentItem.mcqOptions || []).map((opt, oIdx) => {
                const isSelected = currentAnswer.selectedOptionIndex === oIdx;
                return (
                  <button
                    key={oIdx}
                    type="button"
                    role="radio"
                    aria-checked={isSelected}
                    className={`mcq-option-btn ${isSelected ? "selected" : ""}`}
                    onClick={() =>
                      setAnswers((prev) => ({
                        ...prev,
                        [currentItem.id]: { selectedOptionIndex: oIdx, saved: true }
                      }))
                    }
                  >
                    <span className="mcq-letter">{String.fromCharCode(65 + oIdx)}</span>
                    <span>{opt}</span>
                  </button>
                );
              })}
            </div>

            <div className="cf-mcq-actions">
              <button
                type="button"
                className="btn-secondary cf-btn-sm"
                disabled={currentIdx === 0}
                onClick={() => setCurrentIdx((i) => Math.max(0, i - 1))}
              >
                Previous
              </button>
              <div style={{ display: "flex", gap: "0.5rem" }}>
                <button
                  type="button"
                  className="btn-secondary cf-btn-sm"
                  onClick={handleSaveCurrentAnswer}
                >
                  <Save size={13} /> Save
                </button>
                {currentIdx < test.questions.length - 1 && (
                  <button
                    type="button"
                    className="btn-primary cf-btn-sm"
                    onClick={() => setCurrentIdx((i) => i + 1)}
                  >
                    Next Question
                  </button>
                )}
              </div>
            </div>
          </div>
        </div>
      ) : (
        <div className="workspace-panels-wide">
          <div className="panel-card">
            <div className="panel-header">
              <span className="panel-header-title">
                Q{currentIdx + 1}: {currentCodingQuestion?.title}
              </span>
              <span className="badge badge-lang">{currentItem.marks} Marks</span>
            </div>
            <div className="panel-body">
              {currentCodingQuestion?.functionSignature && (
                <code className="signature-pill">{currentCodingQuestion.functionSignature}</code>
              )}
              <p className="detail-text">
                <FormattedInlineText text={currentCodingQuestion?.description} />
              </p>
              <div className="detail-block" style={{ marginBottom: 0 }}>
                <div className="detail-label">Constraints</div>
                <div className="code-box">
                  {currentCodingQuestion?.constraints || "Standard constraints"}
                </div>
              </div>
              {(currentCodingQuestion?.publicTestCases || []).map((tc, i) => (
                <div key={i} className="sample-example-box" style={{ marginBottom: 0 }}>
                  <div className="detail-label">Example {i + 1}</div>
                  <pre className="code-box" style={{ marginTop: "0.3rem" }}>
                    Input: {tc.displayInput || tc.stdin}
                  </pre>
                  <pre className="code-box" style={{ marginTop: "0.3rem" }}>
                    Expected: {tc.expectedOutput}
                  </pre>
                </div>
              ))}
              <p className="cf-exam-partial-note">
                Partial credit is awarded proportionally across hidden test cases. Click Save Answer
                when ready.
              </p>
            </div>
          </div>

          <div className="panel-card">
            <CodeEditorPanel
              question={currentCodingQuestion}
              language={test.language || "Java"}
              supportedLanguages={[test.language || "Java"]}
              code={currentAnswer.code ?? ""}
              onChange={(val) =>
                setAnswers((prev) => ({
                  ...prev,
                  [currentItem.id]: { ...prev[currentItem.id], code: val }
                }))
              }
              onRun={handleRunCodingSample}
              onSaveDraft={handleSaveCurrentAnswer}
              saveButtonLabel={currentAnswer.saved ? "Saved" : "Save Answer"}
              onReset={() => {
                setAnswers((prev) => ({
                  ...prev,
                  [currentItem.id]: {
                    code: currentCodingQuestion?.starterCode || "",
                    saved: false
                  }
                }));
              }}
              isRunning={isRunningCode}
              showSubmitButton={false}
              editorHeight="300px"
            />

            <TestCaseResultsPanel
              result={runResultByQ[currentItem.id] || null}
              errorMsg={execError}
              isRunning={isRunningCode}
              onRetry={handleRunCodingSample}
            />
          </div>
        </div>
      )}

      <ConfirmModal
        isOpen={confirmSubmitOpen}
        title="Submit practice test?"
        message={`You have answered ${answeredCount} of ${test.questions.length} questions. Once submitted, your final score will be calculated.`}
        confirmLabel="Submit Test"
        isBusy={isSubmittingExam}
        onConfirm={() => performExamSubmission(false)}
        onCancel={() => setConfirmSubmitOpen(false)}
      />
    </div>
  );
};
