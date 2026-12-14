import React from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  CheckCircle2,
  Play,
  BookOpen,
  Clock,
  Activity,
  Code2,
  ClipboardCheck,
  Bookmark,
  Layers,
  Award
} from "lucide-react";
import { useAuth } from "../hooks/useAuth";
import { useAppStore } from "../store/useAppStore";
import { useDashboardStats } from "../hooks/useDashboardStats";
import { LANGUAGES, TOPICS } from "../data/curriculum";
import { SkeletonLoader } from "./ui/SkeletonLoader";
import { EmptyState } from "./ui/EmptyState";

export const Dashboard = ({ questions = [], languages = LANGUAGES, topics = TOPICS }) => {
  const navigate = useNavigate();
  const { user, isSupabaseConfigured } = useAuth();
  const submissions = useAppStore((s) => s.submissions);
  const testAttempts = useAppStore((s) => s.testAttempts);
  const bookmarks = useAppStore((s) => s.bookmarks);
  const workspaceLoading = useAppStore((s) => s.workspaceLoading);

  const stats = useDashboardStats({
    questions,
    submissions,
    testAttempts,
    bookmarks,
    topics,
    languages
  });

  return (
    <div className="dashboard-container">
      {/* Welcome Banner */}
      <div className="dashboard-welcome-banner">
        <div>
          <span className="dashboard-pill">
            {user?.university || "Chitkara University"} &bull; {user?.semester || "3rd Semester"}
          </span>
          <h1 className="dashboard-welcome-title">
            Welcome back, <span className="hero-gradient-text">{user?.name || "Student"}</span>
          </h1>
          <p className="dashboard-welcome-sub">
            {isSupabaseConfigured
              ? "Live Supabase progress tracking active across Java topics, hidden test submissions, and practice tests."
              : "Local Evaluation Preview active. All metrics below are derived from your actual recorded submissions and practice tests."}
          </p>
        </div>

        <div className="dashboard-quick-actions">
          <Link to="/practice/java" className="btn-primary" style={{ textDecoration: "none" }}>
            <Play size={15} fill="#fff" />
            Java Practice (32 Topics)
          </Link>
          <Link to="/tests" className="btn-secondary" style={{ textDecoration: "none" }}>
            <ClipboardCheck size={15} />
            CE Practice Tests
          </Link>
          <Link to="/bookmarks" className="btn-secondary" style={{ textDecoration: "none" }}>
            <Bookmark size={15} />
            Bookmarks ({stats.bookmarksCount})
          </Link>
        </div>
      </div>

      {/* Key Metrics Grid (Derived Strictly from Submissions & Attempts) */}
      {workspaceLoading ? (
        <SkeletonLoader rows={2} height="96px" />
      ) : (
        <div className="dashboard-stats-grid">
          <div className="dashboard-stat-card">
            <div className="stat-card-icon" style={{ background: "rgba(34, 197, 94, 0.12)", color: "#22c55e" }}>
              <CheckCircle2 size={20} />
            </div>
            <div>
              <div className="stat-card-label">Questions Solved</div>
              <div className="stat-card-value">{stats.solvedCount}</div>
              <div className="stat-card-sub">of {stats.totalQuestions} published</div>
            </div>
          </div>

          <div className="dashboard-stat-card">
            <div className="stat-card-icon" style={{ background: "rgba(255, 106, 0, 0.12)", color: "#ff6a00" }}>
              <Activity size={20} />
            </div>
            <div>
              <div className="stat-card-label">Submissions</div>
              <div className="stat-card-value">{stats.totalSubmissions}</div>
              <div className="stat-card-sub">{stats.successfulSubmissions} accepted</div>
            </div>
          </div>

          <div className="dashboard-stat-card">
            <div className="stat-card-icon" style={{ background: "rgba(59, 130, 246, 0.12)", color: "#3b82f6" }}>
              <Code2 size={20} />
            </div>
            <div>
              <div className="stat-card-label">Accuracy Rate</div>
              <div className="stat-card-value">{stats.accuracyPercentage}%</div>
              <div className="stat-card-sub">
                {stats.totalSubmissions > 0
                  ? `${stats.successfulSubmissions} / ${stats.totalSubmissions} submissions`
                  : "No submissions yet"}
              </div>
            </div>
          </div>

          <div className="dashboard-stat-card">
            <div className="stat-card-icon" style={{ background: "rgba(168, 85, 247, 0.12)", color: "#a855f7" }}>
              <Award size={20} />
            </div>
            <div>
              <div className="stat-card-label">Practice Tests</div>
              <div className="stat-card-value">{stats.completedTestsCount}</div>
              <div className="stat-card-sub">
                {stats.completedTestsCount > 0
                  ? `Avg score: ${stats.averageTestScorePct}%`
                  : "No tests attempted yet"}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Language-Wise & Topic-Wise Progress Bars */}
      <div className="dashboard-two-cols">
        <div className="dashboard-panel">
          <div className="dashboard-panel-header">
            <div style={{ display: "flex", alignItems: "center", gap: "0.5rem" }}>
              <Code2 size={18} color="#ff6a00" />
              <h2 className="dashboard-panel-title">Language-Wise Progress</h2>
            </div>
            <Link to="/practice" className="dashboard-link-sub">All Languages</Link>
          </div>
          <div style={{ padding: "1.15rem 1.4rem", display: "flex", flexDirection: "column", gap: "0.9rem" }}>
            {stats.languageStats.map((lang) => (
              <div key={lang.id}>
                <div style={{ display: "flex", justifyContent: "space-between", fontSize: "0.85rem", marginBottom: "0.35rem" }}>
                  <Link to={`/practice/${lang.slug}`} style={{ color: "#fff", fontWeight: 700, textDecoration: "none" }}>
                    {lang.name}
                  </Link>
                  <span style={{ color: "var(--text-muted)" }}>
                    {lang.solvedQuestions}/{lang.totalQuestions} solved ({lang.progressPct}%)
                  </span>
                </div>
                <div className="progress-track">
                  <div className="progress-fill" style={{ width: `${lang.progressPct}%` }} />
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="dashboard-panel">
          <div className="dashboard-panel-header">
            <div style={{ display: "flex", alignItems: "center", gap: "0.5rem" }}>
              <Layers size={18} color="#ff6a00" />
              <h2 className="dashboard-panel-title">Java Topic Mastery (Top Active)</h2>
            </div>
            <Link to="/practice/java" className="dashboard-link-sub">All 32 Topics</Link>
          </div>
          <div style={{ padding: "1.15rem 1.4rem", display: "flex", flexDirection: "column", gap: "0.85rem" }}>
            {stats.topicStats
              .filter((t) => t.languageId === "java")
              .slice(0, 6)
              .map((topic) => (
                <div key={topic.id}>
                  <div style={{ display: "flex", justifyContent: "space-between", fontSize: "0.84rem", marginBottom: "0.3rem" }}>
                    <Link to={`/practice/java/${topic.id}`} style={{ color: "#fff", fontWeight: 600, textDecoration: "none" }}>
                      {topic.name}
                    </Link>
                    <span style={{ color: "var(--text-muted)" }}>
                      {topic.solvedQuestions}/{topic.totalQuestions}
                    </span>
                  </div>
                  <div className="progress-track">
                    <div className="progress-fill" style={{ width: `${topic.progressPct}%` }} />
                  </div>
                </div>
              ))}
          </div>
        </div>
      </div>

      {/* Continue Practicing & Recent Activity + Test Scores */}
      <div className="dashboard-two-cols">
        {/* Left: Continue Practicing */}
        <div className="dashboard-panel">
          <div className="dashboard-panel-header">
            <div style={{ display: "flex", alignItems: "center", gap: "0.5rem" }}>
              <BookOpen size={18} color="#ff6a00" />
              <h2 className="dashboard-panel-title">Continue Practicing</h2>
            </div>
            <Link to="/problems" className="dashboard-link-sub">
              View all ({stats.totalQuestions})
            </Link>
          </div>

          <div className="dashboard-problems-list">
            {stats.continuePracticingQuestions.length > 0 ? (
              stats.continuePracticingQuestions.map((q) => (
                <div key={q.id} className="dashboard-problem-item">
                  <div style={{ flex: 1 }}>
                    <div style={{ display: "flex", alignItems: "center", gap: "0.45rem", marginBottom: "0.25rem", flexWrap: "wrap" }}>
                      <span className={`badge ${q.difficulty === "Easy" ? "badge-easy" : q.difficulty === "Medium" ? "badge-medium" : "badge-hard"}`}>
                        {q.difficulty}
                      </span>
                      <span className="badge badge-soon">{q.topicName || q.language}</span>
                    </div>
                    <div className="dashboard-problem-title">{q.title}</div>
                    <div className="dashboard-problem-desc">{q.description}</div>
                  </div>
                  <button
                    type="button"
                    className="btn-secondary"
                    onClick={() => navigate(`/problem/${q.id}`)}
                    style={{ padding: "0.45rem 0.85rem", fontSize: "0.82rem", whiteSpace: "nowrap" }}
                  >
                    <Play size={13} color="#ff6a00" />
                    Solve
                  </button>
                </div>
              ))
            ) : (
              <div style={{ padding: "1.5rem", textAlign: "center", color: "var(--text-muted)" }}>
                You have solved all available problems! Try a timed CE Practice Test next.
              </div>
            )}
          </div>
        </div>

        {/* Right: Recent Activity & Exam Scores */}
        <div style={{ display: "flex", flexDirection: "column", gap: "1.5rem" }}>
          <div className="dashboard-panel">
            <div className="dashboard-panel-header">
              <div style={{ display: "flex", alignItems: "center", gap: "0.5rem" }}>
                <Clock size={18} color="#ff6a00" />
                <h2 className="dashboard-panel-title">Recent Coding Activity</h2>
              </div>
              <Link to="/submissions" className="dashboard-link-sub">All Submissions</Link>
            </div>

            <div className="dashboard-activity-list">
              {stats.recentActivity.length > 0 ? (
                stats.recentActivity.map((act) => (
                  <div key={act.id} className="dashboard-activity-item">
                    <div
                      className="activity-status-dot"
                      style={{ background: act.passed ? "#22c55e" : "#ff8526" }}
                    />
                    <div style={{ flex: 1 }}>
                      <div className="activity-item-title">
                        <strong>{act.questionTitle || act.questionId}</strong>
                      </div>
                      <div className="activity-item-meta">
                        <span>{act.language}</span>
                        <span>&bull;</span>
                        <span style={{ color: act.passed ? "#22c55e" : "#fca5a5" }}>
                          {act.status} ({act.passedCount}/{act.totalCount})
                        </span>
                      </div>
                    </div>
                    <div className="activity-item-time">
                      {new Date(act.createdAt).toLocaleDateString()}
                    </div>
                  </div>
                ))
              ) : (
                <EmptyState
                  title="No submissions recorded yet"
                  description="Open any Java question and click Submit Code to run hidden test cases."
                  actionLabel="Start Java Practice"
                  actionTo="/practice/java"
                />
              )}
            </div>
          </div>

          {testAttempts.length > 0 && (
            <div className="dashboard-panel">
              <div className="dashboard-panel-header">
                <div style={{ display: "flex", alignItems: "center", gap: "0.5rem" }}>
                  <ClipboardCheck size={18} color="#22c55e" />
                  <h2 className="dashboard-panel-title">Practice Examination Scores</h2>
                </div>
                <Link to="/tests" className="dashboard-link-sub">Take Another</Link>
              </div>
              <div className="dashboard-problems-list">
                {testAttempts.slice(0, 4).map((att) => (
                  <div key={att.id} className="dashboard-problem-item">
                    <div>
                      <div className="dashboard-problem-title">{att.testTitle || att.testId}</div>
                      <div className="activity-item-meta">
                        <span>{att.earnedMarks}/{att.totalMarks} Marks</span>
                        <span>&bull;</span>
                        <span>{att.percentage}%</span>
                      </div>
                    </div>
                    <Link to={`/results/${att.id}`} className="dashboard-link-sub">
                      Report
                    </Link>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
