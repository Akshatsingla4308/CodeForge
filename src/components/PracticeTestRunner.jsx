import React, { useState, useEffect, useMemo, useRef, useCallback } from "react";
import { useParams, useNavigate, Link } from "react-router-dom";
import {
  Clock,
  CheckCircle2,
  Send,
  Play,
  Save,
  ArrowLeft,
  ClipboardCheck,
  AlertTriangle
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
        <Link to="/tests" className="btn-secondary" style={{ width: "fit-content", textDecoration: "none" }}>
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
        addToast(res.message || "Failed to grade examination. Please retry.", "error");
        autoSubmittedRef.current = false;
        return;
      }

      const savedAttempt = await recordTestAttempt(user?.id, res.data);
      addToast(
        isAuto
          ? "Time expired — examination automatically submitted and scored."
          : `Examination submitted! Score: ${savedAttempt.earnedMarks}/${savedAttempt.totalMarks}`,
        "success"
      );
      navigate(`/results/${savedAttempt.id}`, { state: { attempt: savedAttempt } });
    },
    [test, isSubmittingExam, configuredMinutes, remainingSeconds, answers, recordTestAttempt, user?.id, addToast, navigate]
  );

  // Countdown timer with automatic submission on 00:00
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
    addToast(`Question ${currentIdx + 1} answer saved`, "success", 2000);
  };

  const handleRunCodingSample = async () => {
    if (!currentCodingQuestion) return;
    const code = currentAnswer.code || "";
    if (!code.trim()) {
      setExecError("Write your Java method/class logic before running.");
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

  // Pre-Test Instruction Screen
  if (!hasStarted) {
    const mcqCount = test.questions.filter((q) => q.questionType === "mcq").length;
    const codingCount = test.questions.filter((q) => q.questionType === "coding").length;

    return (
      <div className="problems-page-container" style={{ maxWidth: "860px" }}>
        <Link to="/tests" className="btn-secondary" style={{ width: "fit-content", textDecoration: "none" }}>
          <ArrowLeft size={15} /> Back to Practice Tests
        </Link>

        <div className="admin-card" style={{ marginBottom: 0 }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: "0.75rem", flexWrap: "wrap" }}>
            <span className="badge badge-lang">{test.modeLabel}</span>
            <span className="badge badge-easy">{test.totalMarks} Total Marks</span>
          </div>

          <h1 style={{ fontSize: "1.55rem", fontWeight: 700, letterSpacing: "-0.025em", color: "var(--text-main)", marginTop: "0.9rem" }}>
            {test.title}
          </h1>
          <p style={{ color: "var(--text-muted)", marginTop: "0.4rem", lineHeight: 1.55 }}>
            {test.description}
          </p>

          <div className="exam-summary-grid">
            <div className="profile-stat-box">
              <span className="profile-stat-num">{mcqCount}</span>
              <span className="profile-stat-lbl">MCQs (1 Mark each)</span>
            </div>
            <div className="profile-stat-box">
              <span className="profile-stat-num">{codingCount}</span>
              <span className="profile-stat-lbl">Coding Questions</span>
            </div>
            <div className="profile-stat-box">
              <span className="profile-stat-num">{test.totalMarks}</span>
              <span className="profile-stat-lbl">Total Marks</span>
            </div>
          </div>

          <div style={{ marginTop: "1.5rem" }}>
            <h2 style={{ fontSize: "0.95rem", fontWeight: 600, color: "var(--text-main)", marginBottom: "0.55rem" }}>
              Examination Instructions
            </h2>
            <ul className="instructions-list">
              {test.instructions.map((inst, idx) => (
                <li key={idx}>{inst}</li>
              ))}
            </ul>
          </div>

          <div style={{ marginTop: "1.5rem", display: "flex", alignItems: "center", justifyContent: "space-between", flexWrap: "wrap", gap: "1rem", paddingTop: "1.25rem", borderTop: "1px solid var(--border)" }}>
            <div style={{ display: "flex", alignItems: "center", gap: "0.65rem" }}>
              <label htmlFor="timer-config" className="form-label" style={{ marginBottom: 0 }}>
                Timer Duration:
              </label>
              <select
                id="timer-config"
                className="form-select"
                value={configuredMinutes}
                onChange={(e) => {
                  const mins = Number(e.target.value);
                  setConfiguredMinutes(mins);
                  setRemainingSeconds(mins * 60);
                }}
              >
                <option value={15}>15 Minutes (Sprint)</option>
                <option value={25}>25 Minutes</option>
                <option value={35}>35 Minutes</option>
                <option value={45}>45 Minutes (Standard CE)</option>
                <option value={60}>60 Minutes (Extended)</option>
              </select>
            </div>

            <button
              type="button"
              className="btn-primary"
              onClick={() => {
                setRemainingSeconds(configuredMinutes * 60);
                setHasStarted(true);
              }}
              style={{ padding: "0.75rem 1.75rem", fontSize: "1rem" }}
            >
              <Play size={16} fill="#fff" />
              Start Practice Test
            </button>
          </div>
        </div>
      </div>
    );
  }

  // Active Exam Interface
  return (
    <div className="workspace-layout">
      {/* Top Exam Control Bar */}
      <div className="exam-topbar">
        <div style={{ display: "flex", alignItems: "center", gap: "0.85rem", flexWrap: "wrap" }}>
          <Link
            to="/tests"
            className="btn-secondary"
            style={{ textDecoration: "none", padding: "0.35rem 0.65rem", fontSize: "0.8rem" }}
          >
            <ArrowLeft size={14} /> Exit Exam
          </Link>
          <div>
            <div style={{ fontSize: "0.72rem", color: "var(--orange-400)", fontWeight: 600 }}>
              {test.modeLabel} &bull; Independent Practice
            </div>
            <h1 style={{ fontSize: "1rem", fontWeight: 600, color: "var(--text-main)", letterSpacing: "-0.015em" }}>{test.title}</h1>
          </div>
        </div>

        <div style={{ display: "flex", alignItems: "center", gap: "0.85rem", flexWrap: "wrap" }}>
          <div className="badge badge-soon">
            <ClipboardCheck size={13} />
            Answered: {answeredCount}/{test.questions.length}
          </div>

          <div
            className={`exam-timer-pill ${isLowTime ? "timer-warning" : ""}`}
            aria-label="Remaining time"
          >
            <Clock size={15} />
            <span>{formatClock(remainingSeconds)}</span>
          </div>

          <button
            type="button"
            className="btn-primary"
            disabled={isSubmittingExam}
            onClick={() => setConfirmSubmitOpen(true)}
            style={{ padding: "0.5rem 1.1rem", fontSize: "0.86rem" }}
          >
            <Send size={14} />
            {isSubmittingExam ? "Scoring Exam..." : "Submit Examination"}
          </button>
        </div>
      </div>

      {/* Question Navigation Strip */}
      <div className="exam-nav-strip" role="navigation" aria-label="Question navigator">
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
              <span className="exam-q-type">{tq.questionType === "mcq" ? "MCQ" : `${tq.marks}M`}</span>
              {isAns && <CheckCircle2 size={12} color="#22c55e" />}
            </button>
          );
        })}
      </div>

      {/* Active Question Content */}
      {currentItem.questionType === "mcq" ? (
        <div className="panel-card" style={{ maxWidth: "860px", width: "calc(100% - 2.5rem)", margin: "1.5rem auto 0" }}>
          <div className="panel-header">
            <span className="panel-header-title">
              Question {currentIdx + 1} &bull; Multiple Choice ({currentItem.marks} Mark)
            </span>
            <span className={`badge ${isQuestionAnswered(currentItem) ? "badge-easy" : "badge-soon"}`}>
              {isQuestionAnswered(currentItem) ? "Answered" : "Unanswered"}
            </span>
          </div>

          <div className="panel-body">
            <h2 style={{ fontSize: "1.06rem", fontWeight: 600, color: "var(--text-main)", lineHeight: 1.55 }}>
              {currentItem.mcqPrompt}
            </h2>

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

            <div style={{ display: "flex", justifyContent: "space-between", marginTop: "0.75rem", flexWrap: "wrap", gap: "0.75rem" }}>
              <button
                type="button"
                className="btn-secondary"
                disabled={currentIdx === 0}
                onClick={() => setCurrentIdx((i) => Math.max(0, i - 1))}
              >
                Previous
              </button>
              <div style={{ display: "flex", gap: "0.6rem" }}>
                <button
                  type="button"
                  className="btn-secondary"
                  onClick={handleSaveCurrentAnswer}
                >
                  <Save size={14} /> Save Answer
                </button>
                {currentIdx < test.questions.length - 1 && (
                  <button
                    type="button"
                    className="btn-primary"
                    onClick={() => setCurrentIdx((i) => i + 1)}
                  >
                    Save & Next
                  </button>
                )}
              </div>
            </div>
          </div>
        </div>
      ) : (
        <div className="workspace-panels-wide">
          {/* Coding Question Left Panel */}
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
              <div className="detail-block">
                <div className="detail-label">Constraints</div>
                <div className="code-box">{currentCodingQuestion?.constraints || "Standard constraints"}</div>
              </div>
              {(currentCodingQuestion?.publicTestCases || []).map((tc, i) => (
                <div key={i} className="sample-example-box">
                  <div className="detail-label">Sample Case {i + 1}</div>
                  <pre className="code-box" style={{ marginTop: "0.3rem" }}>Input: {tc.displayInput || tc.stdin}</pre>
                  <pre className="code-box" style={{ marginTop: "0.3rem" }}>Expected: {tc.expectedOutput}</pre>
                </div>
              ))}
              <div className="exam-note-mini">
                <AlertTriangle size={14} color="#eab308" />
                <span>Final grading uses 5 hidden test cases with proportional partial marks. Click Save Answer to mark ready.</span>
              </div>
            </div>
          </div>

          {/* Coding Question Right + Bottom Editor */}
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
              saveButtonLabel={currentAnswer.saved ? "Answer Saved" : "Save Answer"}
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
              editorHeight="280px"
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
        title="Submit Practice Examination?"
        message={`You have answered ${answeredCount} of ${test.questions.length} questions. Once submitted, hidden test cases will be evaluated server-side and your final score will be recorded.`}
        confirmLabel="Submit & Score Exam"
        isBusy={isSubmittingExam}
        onConfirm={() => performExamSubmission(false)}
        onCancel={() => setConfirmSubmitOpen(false)}
      />
    </div>
  );
};
