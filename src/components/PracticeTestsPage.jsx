import React, { useMemo, useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import {
  ClipboardCheck,
  Clock,
  Play,
  CheckCircle2,
  ChevronRight
} from "lucide-react";
import { PRACTICE_TESTS } from "../data/practiceTests";
import { useAppStore } from "../store/useAppStore";
import { AnimatedTabs } from "./ui/AnimatedTabs";
import { Badge } from "./ui/Badge";
import { Button } from "./ui/Button";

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
      <div className="cf-page-head">
        <div>
          <h1 className="problems-title">Practice Tests</h1>
          <p className="problems-subtitle">
            Timed assessments combining multiple-choice and coding problems with partial marking.
          </p>
        </div>

        <AnimatedTabs
          small
          label="Practice test mode filter"
          items={[
            { id: "all", label: "All" },
            { id: "ce_style", label: "25-Mark Tests" },
            { id: "topic_mini", label: "Topic Mini" },
            { id: "mixed", label: "Mixed" }
          ]}
          value={modeFilter}
          onChange={setModeFilter}
        />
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
                <div className="cf-test-card-top">
                  <span className="cf-test-mode-label">{test.modeLabel}</span>
                  <Badge tone="lang">{test.totalMarks} Marks</Badge>
                </div>

                <h2 className="cf-test-card-title">{test.title}</h2>
                <p className="cf-test-card-desc">{test.description}</p>

                <div className="test-meta-chips">
                  <span>
                    <Clock size={13} aria-hidden="true" /> {test.durationMinutes} min
                  </span>
                  <span>
                    <ClipboardCheck size={13} aria-hidden="true" /> {mcqCount} MCQs &middot;{" "}
                    {codingCount} Coding
                  </span>
                </div>
              </div>

              <div className="cf-test-card-foot">
                {bestAttempt && (
                  <div className="best-score-strip">
                    <span style={{ display: "inline-flex", alignItems: "center", gap: "0.35rem" }}>
                      <CheckCircle2 size={14} color="#22c55e" />
                      Best: <strong>{bestAttempt.earnedMarks}/{bestAttempt.totalMarks}</strong> (
                      {bestAttempt.percentage}%)
                    </span>
                    <Link to={`/results/${bestAttempt.id}`} className="dashboard-link-sub">
                      Test Results
                    </Link>
                  </div>
                )}

                <Button
                  variant="secondary"
                  className="cf-test-start-btn"
                  onClick={() => navigate(`/tests/${test.id}`)}
                >
                  <span style={{ display: "inline-flex", alignItems: "center", gap: "0.45rem" }}>
                    <Play size={13} aria-hidden="true" />
                    <span>{bestAttempt ? "Retake Test" : "Start Test"}</span>
                  </span>
                  <ChevronRight size={15} aria-hidden="true" />
                </Button>
              </div>
            </div>
          );
        })}
      </div>

      {/* Recent Test Attempts */}
      {testAttempts.length > 0 && (
        <section className="cf-panel" style={{ marginTop: "0.25rem" }}>
          <div className="dashboard-panel-header">
            <h2 className="dashboard-panel-title">
              Completed Attempts ({testAttempts.length})
            </h2>
          </div>
          <div className="cf-row-list">
            {testAttempts.slice(0, 6).map((att) => (
              <div key={att.id} className="dashboard-problem-item">
                <div>
                  <div className="dashboard-problem-title">{att.testTitle || att.testId}</div>
                  <div className="activity-item-meta">
                    <span>
                      {att.earnedMarks}/{att.totalMarks} marks ({att.percentage}%)
                    </span>
                    <span>&middot;</span>
                    <span>{att.status === "auto_submitted" ? "Auto-submitted" : "Submitted"}</span>
                    <span>&middot;</span>
                    <span>{new Date(att.submittedAt).toLocaleString()}</span>
                  </div>
                </div>
                <Link to={`/results/${att.id}`} className="btn-secondary cf-btn-sm">
                  View Results
                </Link>
              </div>
            ))}
          </div>
        </section>
      )}
    </div>
  );
};
