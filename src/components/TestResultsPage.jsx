import React, { useEffect, useState } from "react";
import { useParams, useLocation, Link } from "react-router-dom";
import { CheckCircle2, XCircle, ArrowLeft, Clock, Lock } from "lucide-react";
import { useAppStore } from "../store/useAppStore";
import { getPracticeTestById } from "../data/practiceTests";
import { loadGeneratedExamAttempt } from "../services/databaseService";
import { PerformanceGauge } from "./ui/PerformanceGauge";
import { AnimatedCounter } from "./ui/AnimatedCounter";
import { SkeletonLoader } from "./ui/SkeletonLoader";
import { Badge } from "./ui/Badge";
import { FormattedInlineText } from "../utils/formatText";

export const TestResultsPage = () => {
  const { attemptId } = useParams();
  const location = useLocation();
  const testAttempts = useAppStore((s) => s.testAttempts);
  const workspaceLoading = useAppStore((s) => s.workspaceLoading);
  const [fetchedState, setFetchedState] = useState({ id: null, attempt: null, done: false });

  const localAttempt =
    location.state?.attempt ||
    (fetchedState.id === attemptId ? fetchedState.attempt : null) ||
    testAttempts.find((a) => a.id === attemptId) ||
    testAttempts[0] ||
    null;

  const shouldFetch = Boolean(
    !localAttempt && attemptId && attemptId !== "latest" && !workspaceLoading && fetchedState.id !== attemptId
  );

  useEffect(() => {
    if (!shouldFetch) return;
    let active = true;
    loadGeneratedExamAttempt(attemptId)
      .then((res) => {
        if (active) setFetchedState({ id: attemptId, attempt: res?.result || null, done: true });
      })
      .catch(() => {
        if (active) setFetchedState({ id: attemptId, attempt: null, done: true });
      });
    return () => {
      active = false;
    };
  }, [shouldFetch, attemptId]);

  const attempt = localAttempt;
  const fetching = Boolean(shouldFetch && !fetchedState.done);

  if ((workspaceLoading || fetching) && !attempt) {
    return (
      <div className="problems-page-container" style={{ maxWidth: "1020px" }}>
        <SkeletonLoader rows={3} height="110px" />
      </div>
    );
  }

  if (!attempt) {
    return (
      <div className="problems-page-container">
        <div className="cf-panel" style={{ padding: "2.5rem", textAlign: "center" }}>
          <h1 style={{ fontSize: "1.25rem", color: "var(--text-main)", fontWeight: 600 }}>
            Test results not found
          </h1>
          <p style={{ color: "var(--text-muted)", marginTop: "0.45rem" }}>
            Complete a practice test to review your score and question breakdown.
          </p>
          <Link to="/tests" className="btn-primary cf-btn-sm" style={{ marginTop: "1.15rem" }}>
            Go to Practice Tests
          </Link>
        </div>
      </div>
    );
  }

  const breakdown = attempt.breakdown || {};
  const questionResults = Array.isArray(breakdown.questionResults)
    ? breakdown.questionResults
    : [];
  const mins = Math.floor((attempt.timeSpentSeconds || 0) / 60);
  const secs = (attempt.timeSpentSeconds || 0) % 60;

  return (
    <div className="problems-page-container" style={{ maxWidth: "1020px" }}>
      <Link to="/tests" className="btn-secondary cf-btn-sm" style={{ width: "fit-content" }}>
        <ArrowLeft size={14} /> Practice Tests
      </Link>

      {/* Score Summary */}
      <section className="cf-panel profile-header-card">
        <div className="cf-results-hero-grid">
          <div>
            <span className="cf-test-mode-label">
              {attempt.status === "auto_submitted" ? "Auto-Submitted" : "Test Results"}
            </span>
            <h1 className="cf-results-title">
              {attempt.testTitle || getPracticeTestById(attempt.testId)?.title || attempt.testId}
            </h1>
            <p className="cf-results-meta">
              <Clock size={13} aria-hidden="true" />
              <span>
                Time spent: {mins}m {secs}s &middot; Submitted{" "}
                {new Date(attempt.submittedAt).toLocaleString()}
              </span>
            </p>

            <div className="profile-stats-bar" style={{ marginTop: "1.15rem" }}>
              <div className="profile-stat-box">
                <span className="profile-stat-num">
                  <AnimatedCounter value={attempt.earnedMarks} duration={0.8} /> /{" "}
                  {attempt.totalMarks}
                </span>
                <span className="profile-stat-lbl">Total Score</span>
              </div>
              <div className="profile-stat-box">
                <span className="profile-stat-num">
                  <AnimatedCounter value={breakdown.mcqMarksEarned ?? 0} duration={0.8} />/
                  {breakdown.mcqMaxMarks ?? 0}
                </span>
                <span className="profile-stat-lbl">MCQ Marks</span>
              </div>
              <div className="profile-stat-box">
                <span className="profile-stat-num">
                  <AnimatedCounter value={breakdown.codingMarksEarned ?? 0} duration={0.8} />/
                  {breakdown.codingMaxMarks ?? 0}
                </span>
                <span className="profile-stat-lbl">Coding Marks</span>
              </div>
            </div>
          </div>

          <div className="cf-results-gauge-box">
            <PerformanceGauge
              score={attempt.percentage}
              unit="%"
              caption={`${attempt.earnedMarks} / ${attempt.totalMarks} marks`}
              title="Score Percentage"
              ariaLabel={`${attempt.percentage}% Overall Score`}
            />
          </div>
        </div>
      </section>

      {/* Question-Wise Results */}
      <section className="cf-panel">
        <div className="dashboard-panel-header">
          <h2 className="dashboard-panel-title">Question Results</h2>
        </div>

        <div className="dashboard-problems-list">
          {questionResults.map((qr, idx) => (
            <div key={qr.testQuestionId || idx} className="result-breakdown-card">
              <div className="cf-result-row-head">
                <div className="cf-result-row-title">
                  <span className="problem-index">Q{idx + 1}</span>
                  <Badge tone="lang">
                    {qr.questionType === "mcq" ? "MCQ" : "Coding"}
                  </Badge>
                  <strong>{qr.questionType === "mcq" ? <FormattedInlineText text={qr.prompt} /> : qr.title}</strong>
                </div>

                <Badge
                  tone={
                    qr.awardedMarks === qr.maxMarks
                      ? "easy"
                      : qr.awardedMarks > 0
                      ? "medium"
                      : "hard"
                  }
                >
                  {qr.awardedMarks} / {qr.maxMarks} Marks
                </Badge>
              </div>

              {qr.questionType === "mcq" ? (
                <div className="cf-result-detail">
                  <div
                    className={`cf-result-verdict ${qr.isCorrect ? "is-pass" : "is-fail"}`}
                  >
                    {qr.isCorrect ? <CheckCircle2 size={14} /> : <XCircle size={14} />}
                    <span>
                      {qr.isCorrect
                        ? "Correct answer"
                        : qr.selectedOptionIndex === null
                        ? "Unanswered"
                        : `Incorrect — Selected Option ${String.fromCharCode(
                            65 + qr.selectedOptionIndex
                          )}, Correct Option ${String.fromCharCode(65 + qr.correctOptionIndex)}`}
                    </span>
                  </div>
                  {qr.explanation && (
  <p className="cf-result-explanation">
    <FormattedInlineText text={qr.explanation} />
  </p>
)}
                </div>
              ) : (
                <div className="cf-result-detail">
                  <div className="cf-result-coding-meta">
                    <span>
                      Status: <strong>{qr.status}</strong>
                    </span>
                    <span>&middot;</span>
                    <span>
                      Test cases passed:{" "}
                      <strong>
                        {qr.passedHidden}/{qr.totalHidden}
                      </strong>
                    </span>
                  </div>

                  {qr.compileError && (
                    <pre className="code-box" style={{ marginTop: "0.5rem", color: "#fca5a5" }}>
                      {qr.compileError}
                    </pre>
                  )}

                  {Array.isArray(qr.caseResults) && qr.caseResults.length > 0 && (
                    <div style={{ display: "flex", gap: "0.4rem", flexWrap: "wrap", marginTop: "0.55rem" }}>
                      {qr.caseResults.map((c, cIdx) => (
                        <span
                          key={cIdx}
                          className={`badge ${c.passed ? "badge-easy" : "badge-hard"}`}
                        >
                          <Lock size={10} /> {c.label}: {c.passed ? "Passed" : "Failed"}
                        </span>
                      ))}
                    </div>
                  )}
                </div>
              )}
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};
