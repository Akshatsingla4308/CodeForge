import React from "react";
import { useParams, useLocation, Link } from "react-router-dom";
import { CheckCircle2, XCircle, ArrowLeft, Clock, Lock } from "lucide-react";
import { useAppStore } from "../store/useAppStore";
import { getPracticeTestById } from "../data/practiceTests";
import { GlassCard } from "./ui/GlassCard";
import { PerformanceGauge } from "./ui/PerformanceGauge";
import { AnimatedCounter } from "./ui/AnimatedCounter";

export const TestResultsPage = () => {
  const { attemptId } = useParams();
  const location = useLocation();
  const testAttempts = useAppStore((s) => s.testAttempts);

  const attempt =
    location.state?.attempt ||
    testAttempts.find((a) => a.id === attemptId) ||
    testAttempts[0] ||
    null;

  if (!attempt) {
    return (
      <div className="problems-page-container">
        <GlassCard className="dashboard-panel" style={{ padding: "2.5rem", textAlign: "center" }}>
          <h1 style={{ fontSize: "1.4rem", color: "#fff" }}>Attempt Result Not Found</h1>
          <p style={{ color: "var(--text-muted)", marginTop: "0.5rem" }}>
            Complete a practice test to inspect its score breakdown.
          </p>
          <Link to="/tests" className="btn-primary" style={{ marginTop: "1.25rem", textDecoration: "none" }}>
            Go to Practice Tests
          </Link>
        </GlassCard>
      </div>
    );
  }

  const breakdown = attempt.breakdown || {};
  const questionResults = Array.isArray(breakdown.questionResults) ? breakdown.questionResults : [];
  const mins = Math.floor((attempt.timeSpentSeconds || 0) / 60);
  const secs = (attempt.timeSpentSeconds || 0) % 60;

  return (
    <div className="problems-page-container" style={{ maxWidth: "1060px" }}>
      <Link to="/tests" className="btn-secondary" style={{ width: "fit-content", textDecoration: "none" }}>
        <ArrowLeft size={15} /> Back to Practice Tests
      </Link>

      {/* Score Banner with Corbel Performance Gauge */}
      <GlassCard className="profile-header-card" delayIndex={0}>
        <div className="cf-results-hero-grid">
          <div>
            <span className="dashboard-pill">
              {attempt.status === "auto_submitted" ? "Auto-Submitted on Timer Expiry" : "Practice Examination Report"}
            </span>
            <h1 style={{ fontSize: "1.6rem", fontWeight: 700, letterSpacing: "-0.025em", color: "var(--text-main)" }}>
              {attempt.testTitle || getPracticeTestById(attempt.testId)?.title || attempt.testId}
            </h1>
            <p style={{ color: "var(--text-muted)", fontSize: "0.86rem", marginTop: "0.35rem", display: "flex", alignItems: "center", gap: "0.6rem" }}>
              <Clock size={14} color="#f97316" />
              Time Spent: {mins}m {secs}s &bull; Submitted {new Date(attempt.submittedAt).toLocaleString()}
            </p>

            <div className="profile-stats-bar" style={{ marginTop: "1.25rem" }}>
              <div className="profile-stat-box">
                <span className="profile-stat-num">
                  <AnimatedCounter value={attempt.earnedMarks} duration={0.8} /> / {attempt.totalMarks}
                </span>
                <span className="profile-stat-lbl">Total Score</span>
              </div>
              <div className="profile-stat-box">
                <span className="profile-stat-num">
                  <AnimatedCounter value={breakdown.mcqMarksEarned ?? 0} duration={0.8} />/{breakdown.mcqMaxMarks ?? 0}
                </span>
                <span className="profile-stat-lbl">MCQ Marks</span>
              </div>
              <div className="profile-stat-box">
                <span className="profile-stat-num">
                  <AnimatedCounter value={breakdown.codingMarksEarned ?? 0} duration={0.8} />/{breakdown.codingMaxMarks ?? 0}
                </span>
                <span className="profile-stat-lbl">Coding Marks (Hidden Cases)</span>
              </div>
            </div>
          </div>

          <div
            style={{
              padding: "1rem",
              borderRadius: "10px",
              background: "var(--bg-black)",
              border: "1px solid var(--border)"
            }}
          >
            <PerformanceGauge
              score={attempt.percentage}
              unit="%"
              caption={`${attempt.earnedMarks} / ${attempt.totalMarks} Marks`}
              title="Examination Score"
              ariaLabel={`${attempt.percentage}% Overall Score`}
            />
          </div>
        </div>
      </GlassCard>

      {/* Question Breakdown */}
      <GlassCard className="dashboard-panel" delayIndex={1}>
        <div className="dashboard-panel-header">
          <h2 className="dashboard-panel-title">Question-by-Question Evaluation</h2>
        </div>

        <div className="dashboard-problems-list">
          {questionResults.map((qr, idx) => (
            <div key={qr.testQuestionId || idx} className="result-breakdown-card">
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", gap: "0.75rem" }}>
                <div style={{ display: "flex", alignItems: "center", flexWrap: "wrap", gap: "0.55rem", flex: "1 1 240px", minWidth: 0 }}>
                  <span className="problem-index">Q{idx + 1}</span>
                  <span className="badge badge-soon">{qr.questionType === "mcq" ? "MCQ" : "Coding"}</span>
                  <strong style={{ color: "var(--text-main)", fontSize: "0.94rem", fontWeight: 600 }}>
                    {qr.questionType === "mcq" ? qr.prompt : qr.title}
                  </strong>
                </div>

                <span
                  className={`badge ${qr.awardedMarks === qr.maxMarks ? "badge-easy" : qr.awardedMarks > 0 ? "badge-medium" : "badge-hard"}`}
                  style={{ flexShrink: 0 }}
                >
                  {qr.awardedMarks} / {qr.maxMarks} Marks
                </span>
              </div>

              {qr.questionType === "mcq" ? (
                <div style={{ marginTop: "0.65rem", fontSize: "0.84rem", color: "var(--text-muted)" }}>
                  <div style={{ display: "flex", alignItems: "center", gap: "0.4rem", color: qr.isCorrect ? "#22c55e" : "#ef4444", fontWeight: 600 }}>
                    {qr.isCorrect ? <CheckCircle2 size={14} /> : <XCircle size={14} />}
                    {qr.isCorrect
                      ? "Correct option selected"
                      : qr.selectedOptionIndex === null
                      ? "Unanswered"
                      : `Incorrect (Selected Option ${String.fromCharCode(65 + qr.selectedOptionIndex)}, Correct Option ${String.fromCharCode(65 + qr.correctOptionIndex)})`}
                  </div>
                  {qr.explanation && (
                    <p style={{ marginTop: "0.35rem", color: "var(--text-dim)" }}>
                      Explanation: {qr.explanation}
                    </p>
                  )}
                </div>
              ) : (
                <div style={{ marginTop: "0.65rem" }}>
                  <div style={{ display: "flex", alignItems: "center", gap: "0.6rem", flexWrap: "wrap", fontSize: "0.84rem", color: "var(--text-muted)" }}>
                    <span>Status: <strong style={{ color: "#fff" }}>{qr.status}</strong></span>
                    <span>&bull;</span>
                    <span>Hidden Test Cases Passed: <strong>{qr.passedHidden}/{qr.totalHidden}</strong></span>
                  </div>

                  {qr.compileError && (
                    <pre className="code-box" style={{ marginTop: "0.5rem", color: "#fca5a5" }}>
                      {qr.compileError}
                    </pre>
                  )}

                  {Array.isArray(qr.caseResults) && qr.caseResults.length > 0 && (
                    <div style={{ display: "flex", gap: "0.45rem", flexWrap: "wrap", marginTop: "0.6rem" }}>
                      {qr.caseResults.map((c, cIdx) => (
                        <span key={cIdx} className={`badge ${c.passed ? "badge-easy" : "badge-hard"}`}>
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
      </GlassCard>
    </div>
  );
};
