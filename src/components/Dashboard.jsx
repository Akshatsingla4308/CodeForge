import React, { useMemo } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  ArrowRight,
  Bookmark,
  ChevronRight,
  ClipboardCheck,
  Flame,
  Play
} from "lucide-react";
import { useAuth } from "../hooks/useAuth";
import { useAppStore } from "../store/useAppStore";
import { useDashboardStats } from "../hooks/useDashboardStats";
import { LANGUAGES, TOPICS } from "../data/curriculum";
import { EXAM_BLUEPRINTS } from "../data/examBlueprints";
import { SkeletonLoader } from "./ui/SkeletonLoader";
import { EmptyState } from "./ui/EmptyState";
import { ActivityHeatmap } from "./ui/ActivityHeatmap";
import { ProgressBar } from "./ui/ProgressBar";
import { LanguageLogo } from "./ui/LanguageLogo";
import { SubmissionTable } from "./ui/SubmissionTable";
import { Button } from "./ui/Button";
import { Badge } from "./ui/Badge";

export const Dashboard = ({ questions = [], languages = LANGUAGES, topics = TOPICS }) => {
  const navigate = useNavigate();
  const { user } = useAuth();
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

  const recommendedTopics = useMemo(() => {
    const javaTopics = stats.topicStats.filter((t) => t.languageId === "java");
    const inProgress = javaTopics.filter((t) => t.solvedQuestions > 0 && t.solvedQuestions < t.totalQuestions);
    const untouched = javaTopics.filter((t) => t.solvedQuestions === 0);
    return [...inProgress, ...untouched].slice(0, 4);
  }, [stats.topicStats]);

  const nextPracticeQuestion = stats.continuePracticingQuestions[0] || questions[0];
  const hasActivity = stats.totalSubmissions > 0 || stats.completedTestsCount > 0;
  const quickExams = EXAM_BLUEPRINTS.slice(0, 3);

  return (
    <div className="dashboard-container">
      {/* Focused Student Header & Next Action */}
      <header className="cf-dash-header">
        <div>
          <h1 className="dashboard-welcome-title">
            Welcome back, {user?.name || "Student"}
          </h1>
          <p className="dashboard-welcome-sub">
            {hasActivity
              ? `${stats.solvedCount} of ${stats.totalQuestions} problems solved across ${stats.completedTestsCount} practice test${stats.completedTestsCount === 1 ? "" : "s"}.`
              : "Pick a language topic or start a timed practice assessment."}
          </p>
        </div>

        <div className="dashboard-quick-actions">
          {nextPracticeQuestion && (
            <Button
              variant="primary"
              onClick={() => navigate(`/problem/${nextPracticeQuestion.id}`)}
            >
              <Play size={14} aria-hidden="true" />
              <span>Continue Learning</span>
            </Button>
          )}
          <Button variant="secondary" onClick={() => navigate("/tests")}>
            <ClipboardCheck size={14} aria-hidden="true" />
            <span>Practice Tests</span>
          </Button>
        </div>
      </header>

      {/* Compact 4-Metric Student Summary */}
      {workspaceLoading ? (
        <SkeletonLoader rows={1} height="76px" />
      ) : (
        <section aria-label="Learning summary" className="cf-stat-strip">
          <div className="cf-stat-cell">
            <span className="cf-stat-label">Problems solved</span>
            <div className="cf-stat-row">
              <strong className="cf-stat-value">{stats.solvedCount}</strong>
              <span className="cf-stat-meta">of {stats.totalQuestions}</span>
            </div>
          </div>

          <div className="cf-stat-cell">
            <span className="cf-stat-label">Submission accuracy</span>
            <div className="cf-stat-row">
              <strong className="cf-stat-value">{stats.accuracyPercentage}%</strong>
              <span className="cf-stat-meta">{stats.totalSubmissions} runs</span>
            </div>
          </div>

          <div className="cf-stat-cell">
            <span className="cf-stat-label">Practice tests</span>
            <div className="cf-stat-row">
              <strong className="cf-stat-value">{stats.completedTestsCount}</strong>
              <span className="cf-stat-meta">
                {stats.averageTestScorePct > 0 ? `${stats.averageTestScorePct}% avg` : "Ready"}
              </span>
            </div>
          </div>

          <div className="cf-stat-cell">
            <span className="cf-stat-label">Active streak</span>
            <div className="cf-stat-row">
              <strong className="cf-stat-value" style={{ display: "inline-flex", alignItems: "center", gap: "0.3rem" }}>
                <Flame size={15} color="#f97316" aria-hidden="true" />
                {stats.streak}
              </strong>
              <span className="cf-stat-meta">day{stats.streak === 1 ? "" : "s"}</span>
            </div>
          </div>
        </section>
      )}

      {/* Primary Learning Bento */}
      <div className="cf-dash-bento">
        <div style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
          {/* Continue Learning / Recommended Problems */}
          <section className="cf-dash-panel">
            <div className="cf-dash-panel-head">
              <h2 className="cf-dash-panel-title">
                {hasActivity ? "Recommended Next Problems" : "Recommended Starting Problems"}
              </h2>
              <Link to="/problems" className="dashboard-link-sub">
                All problems <ArrowRight size={13} aria-hidden="true" />
              </Link>
            </div>

            <div className="cf-next-grid">
              {stats.continuePracticingQuestions.slice(0, 4).map((q) => (
                <button
                  key={q.id}
                  type="button"
                  className="cf-next-card"
                  onClick={() => navigate(`/problem/${q.id}`)}
                >
                  <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: "0.4rem" }}>
                    <span style={{ fontSize: "0.75rem", color: "var(--text-dim)" }}>
                      {q.language ? `${q.language} · ${q.topicName}` : q.topicName}
                    </span>
                    <Badge tone={String(q.difficulty || "easy").toLowerCase()}>
                      {q.difficulty}
                    </Badge>
                  </div>
                  <div style={{ fontSize: "0.88rem", fontWeight: 600, color: "var(--text-main)", lineHeight: 1.35 }}>
                    {q.title}
                  </div>
                  <div style={{ fontSize: "0.75rem", color: "var(--orange-400)", display: "inline-flex", alignItems: "center", gap: "0.25rem" }}>
                    <span>Open workspace</span>
                    <ChevronRight size={12} aria-hidden="true" />
                  </div>
                </button>
              ))}
            </div>
          </section>

          {/* Active & Recommended Topics */}
          <section className="cf-dash-panel">
            <div className="cf-dash-panel-head">
              <h2 className="cf-dash-panel-title">Focus Topics</h2>
              <Link to="/practice/java" className="dashboard-link-sub">
                All Java topics <ChevronRight size={13} aria-hidden="true" />
              </Link>
            </div>

            <div className="cf-next-grid">
              {recommendedTopics.map((t) => (
                <button
                  key={t.id}
                  type="button"
                  className="cf-next-card"
                  onClick={() => navigate(`/practice/java/${t.slug}`)}
                >
                  <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: "0.4rem" }}>
                    <span style={{ fontSize: "0.86rem", fontWeight: 600, color: "var(--text-main)" }}>
                      {t.name}
                    </span>
                    <span style={{ fontSize: "0.75rem", color: "var(--text-muted)" }}>
                      {t.solvedQuestions}/{t.totalQuestions}
                    </span>
                  </div>
                  <ProgressBar
                    percent={t.progressPct}
                    color={t.progressPct === 100 ? "#22c55e" : "#f97316"}
                    height={4}
                  />
                </button>
              ))}
            </div>
          </section>
        </div>

        {/* Right Column: Language Progress, Activity Heatmap & Assessments */}
        <div style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
          <section className="cf-dash-panel">
            <div className="cf-dash-panel-head">
              <h2 className="cf-dash-panel-title">Languages</h2>
              <Link to="/practice" className="dashboard-link-sub">
                Explore <ChevronRight size={13} aria-hidden="true" />
              </Link>
            </div>

            <div style={{ display: "flex", flexDirection: "column", gap: "0.3rem" }}>
              {stats.languageStats.map((lang) => (
                <button
                  key={lang.id}
                  type="button"
                  className="cf-lang-mini-row"
                  onClick={() => navigate(`/practice/${lang.slug}`)}
                  style={{ textAlign: "left" }}
                >
                  <div className="cf-lang-mini-top">
                    <span style={{ display: "inline-flex", alignItems: "center", gap: "0.45rem", fontWeight: 500, color: "var(--text-main)" }}>
                      <LanguageLogo id={lang.id} size={15} />
                      {lang.name}
                    </span>
                    <span style={{ color: "var(--text-dim)", fontSize: "0.76rem" }}>
                      {lang.solvedQuestions}/{lang.totalQuestions}
                    </span>
                  </div>
                  <ProgressBar
                    percent={lang.progressPct}
                    color={lang.progressPct === 100 ? "#22c55e" : "#f97316"}
                    height={4}
                  />
                </button>
              ))}
            </div>
          </section>

          <section className="cf-dash-panel">
            <ActivityHeatmap
              activityHeatmap={stats.activityHeatmap}
              maxDailyActivity={stats.maxDailyActivity}
              activeDaysCount={stats.activeDaysCount}
            />
          </section>

          <section className="cf-dash-panel">
            <div className="cf-dash-panel-head">
              <h2 className="cf-dash-panel-title">Practice Assessments</h2>
              <Link to="/tests" className="dashboard-link-sub">
                All 8 modes <ChevronRight size={13} aria-hidden="true" />
              </Link>
            </div>
            <div style={{ display: "flex", flexDirection: "column", gap: "0.5rem" }}>
              {quickExams.map((bp) => (
                <button
                  key={bp.id}
                  type="button"
                  className="cf-next-card"
                  onClick={() => navigate(`/tests?blueprint=${bp.id}`)}
                >
                  <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: "0.5rem" }}>
                    <span style={{ fontWeight: 600, fontSize: "0.84rem", color: "var(--text-main)" }}>
                      {bp.title}
                    </span>
                    <span style={{ fontSize: "0.74rem", color: "var(--text-dim)" }}>
                      {bp.durationMinutes} min
                    </span>
                  </div>
                </button>
              ))}
            </div>
          </section>
        </div>
      </div>

      {/* Recent Submissions */}
      <section className="cf-dash-panel">
        <div className="cf-dash-panel-head">
          <h2 className="cf-dash-panel-title">Recent Submissions</h2>
          <div style={{ display: "flex", alignItems: "center", gap: "0.85rem" }}>
            <Link to="/bookmarks" className="dashboard-link-sub">
              <Bookmark size={12} aria-hidden="true" /> Bookmarks ({stats.bookmarksCount})
            </Link>
            <Link to="/submissions" className="dashboard-link-sub">
              View all <ChevronRight size={13} aria-hidden="true" />
            </Link>
          </div>
        </div>

        {submissions.length > 0 ? (
          <SubmissionTable submissions={stats.recentActivity} />
        ) : (
          <EmptyState
            title="No submissions recorded yet"
            description="Submit any coding problem to track test pass rates and execution history here."
            actionLabel="Start First Problem"
            onAction={() => nextPracticeQuestion && navigate(`/problem/${nextPracticeQuestion.id}`)}
          />
        )}
      </section>
    </div>
  );
};
