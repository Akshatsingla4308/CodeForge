import React, { useMemo, useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import {
  ClipboardCheck,
  Clock,
  Award,
  Play,
  CheckCircle2,
  Info,
  ChevronRight
} from "lucide-react";
import { PRACTICE_TESTS } from "../data/practiceTests";
import { useAppStore } from "../store/useAppStore";

export const PracticeTestsPage = ({ practiceTests = PRACTICE_TESTS }) => {
  const navigate = useNavigate();
  const testAttempts = useAppStore((s) => s.testAttempts);
  const [modeFilter, setModeFilter] = useState("all");

  const filteredTests = useMemo(() => {
    if (modeFilter === "all") return practiceTests;
    return practiceTests.filter((t) => t.mode === modeFilter);
  }, [practiceTests, modeFilter]);

  return (
    <div className="problems-page-container">
      <div className="problems-header">
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end", flexWrap: "wrap", gap: "1rem" }}>
          <div>
            <span className="dashboard-pill">Chitkara-Inspired Assessment Prep</span>
            <h1 className="problems-title">Practice Examinations</h1>
            <p className="problems-subtitle">
              Timed practice exams combining MCQs and function-based coding questions with locked main methods and server-side hidden test grading.
            </p>
          </div>

          <div className="difficulty-tabs">
            {[
              { id: "all", label: "All Modes" },
              { id: "ce_style", label: "CE-Style (25 Marks)" },
              { id: "topic_mini", label: "Topic Mini" },
              { id: "mixed", label: "Mixed Topic" }
            ].map((tab) => (
              <button
                key={tab.id}
                type="button"
                className={`difficulty-tab-btn ${modeFilter === tab.id ? "active" : ""}`}
                onClick={() => setModeFilter(tab.id)}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        <div className="exam-disclaimer-banner">
          <Info size={16} color="#ff8526" style={{ flexShrink: 0 }} />
          <span>
            Note: These are independent practice tests designed for skill preparation and inspired by university coding assessment formats (not official Chitkara University examinations).
          </span>
        </div>
      </div>

      <div className="practice-tests-grid">
        {filteredTests.map((test) => {
          const mcqCount = test.questions.filter((q) => q.questionType === "mcq").length;
          const codingCount = test.questions.filter((q) => q.questionType === "coding").length;
          const bestAttempt = testAttempts
            .filter((a) => a.testId === test.id)
            .sort((a, b) => Number(b.earnedMarks) - Number(a.earnedMarks))[0];

          return (
            <div key={test.id} className="practice-test-card">
              <div>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: "0.5rem", flexWrap: "wrap" }}>
                  <span className={`badge ${test.mode === "ce_style" ? "badge-lang" : "badge-soon"}`}>
                    {test.modeLabel}
                  </span>
                  <span className="badge badge-easy">{test.totalMarks} Marks</span>
                </div>

                <h2 style={{ fontSize: "1.2rem", fontWeight: 800, color: "#fff", marginTop: "0.85rem" }}>
                  {test.title}
                </h2>
                <p style={{ fontSize: "0.88rem", color: "var(--text-muted)", lineHeight: 1.5, marginTop: "0.45rem" }}>
                  {test.description}
                </p>

                <div className="test-meta-chips">
                  <span><Clock size={13} color="#ff6a00" /> {test.durationMinutes} mins</span>
                  <span><ClipboardCheck size={13} color="#ff6a00" /> {mcqCount} MCQs + {codingCount} Coding</span>
                  <span><Award size={13} color="#22c55e" /> Proportional Partial Marks</span>
                </div>
              </div>

              <div style={{ display: "flex", flexDirection: "column", gap: "0.65rem", marginTop: "1rem" }}>
                {bestAttempt && (
                  <div className="best-score-strip">
                    <span style={{ display: "inline-flex", alignItems: "center", gap: "0.35rem" }}>
                      <CheckCircle2 size={14} color="#22c55e" />
                      Best Score: <strong>{bestAttempt.earnedMarks}/{bestAttempt.totalMarks}</strong> ({bestAttempt.percentage}%)
                    </span>
                    <Link to={`/results/${bestAttempt.id}`} className="dashboard-link-sub">
                      View Report
                    </Link>
                  </div>
                )}

                <button
                  type="button"
                  className="btn-primary"
                  onClick={() => navigate(`/tests/${test.id}`)}
                  style={{ width: "100%", justifyContent: "space-between" }}
                >
                  <span style={{ display: "inline-flex", alignItems: "center", gap: "0.45rem" }}>
                    <Play size={14} fill="#fff" />
                    Open Practice Exam
                  </span>
                  <ChevronRight size={16} />
                </button>
              </div>
            </div>
          );
        })}
      </div>

      {/* Recent Test Attempts */}
      {testAttempts.length > 0 && (
        <div className="dashboard-panel" style={{ marginTop: "0.5rem" }}>
          <div className="dashboard-panel-header">
            <h2 className="dashboard-panel-title">Completed Practice Test Attempts ({testAttempts.length})</h2>
          </div>
          <div className="dashboard-problems-list">
            {testAttempts.slice(0, 6).map((att) => (
              <div key={att.id} className="dashboard-problem-item">
                <div>
                  <div className="dashboard-problem-title">{att.testTitle || att.testId}</div>
                  <div className="activity-item-meta">
                    <span>Score: {att.earnedMarks}/{att.totalMarks} ({att.percentage}%)</span>
                    <span>&bull;</span>
                    <span>{att.status === "auto_submitted" ? "Auto-Submitted" : "Submitted"}</span>
                    <span>&bull;</span>
                    <span>{new Date(att.submittedAt).toLocaleString()}</span>
                  </div>
                </div>
                <Link
                  to={`/results/${att.id}`}
                  className="btn-secondary"
                  style={{ textDecoration: "none", padding: "0.4rem 0.85rem", fontSize: "0.82rem" }}
                >
                  Score Breakdown
                </Link>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};
