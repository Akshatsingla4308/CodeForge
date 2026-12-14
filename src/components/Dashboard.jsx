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
  Award,
  Gauge as GaugeIcon
} from "lucide-react";
import { useAuth } from "../hooks/useAuth";
import { useAppStore } from "../store/useAppStore";
import { useDashboardStats } from "../hooks/useDashboardStats";
import { LANGUAGES, TOPICS } from "../data/curriculum";
import { SkeletonLoader } from "./ui/SkeletonLoader";
import { EmptyState } from "./ui/EmptyState";
import { GlassCard } from "./ui/GlassCard";
import { MetricCard, MiniBarsViz, MiniRingViz } from "./ui/MetricCard";
import { PerformanceGauge } from "./ui/PerformanceGauge";
import { CodingActivityChart } from "./ui/CodingActivityChart";
import { ActivityHeatmap } from "./ui/ActivityHeatmap";
import { DifficultyDonut } from "./ui/DifficultyDonut";
import { ProgressBar } from "./ui/ProgressBar";
import { SubmissionTable } from "./ui/SubmissionTable";
import { FormattedInlineText } from "../utils/formatText";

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

  const last4DailyTotals = stats.dailyActivity.slice(-4).map((d) => d.total);
  const overallSolvedPct =
    stats.totalQuestions > 0 ? Math.round((stats.solvedCount / stats.totalQuestions) * 100) : 0;

  return (
    <div className="dashboard-container">
      {/* Developer Greeting Header */}
      <GlassCard className="dashboard-welcome-banner" delayIndex={0}>
        <div>
          <span className="dashboard-pill">
            {user?.university || "Chitkara University"} &bull; {user?.semester || "3rd Semester"}
          </span>
          <h1 className="dashboard-welcome-title">
            Welcome back, {user?.name || "Student"}
          </h1>
          <p className="dashboard-welcome-sub">
            {isSupabaseConfigured
              ? "Progress, submissions, and practice examination results are synchronized with Supabase."
              : "Local Preview active. Metrics reflect recorded submissions and practice test results."}
          </p>
        </div>

        <div className="dashboard-quick-actions">
          <Link to="/practice/java" className="btn-primary">
            <Play size={14} />
            Java Practice (32 Topics)
          </Link>
          <Link to="/tests" className="btn-secondary">
            <ClipboardCheck size={14} />
            Practice Tests
          </Link>
          <Link to="/bookmarks" className="btn-secondary">
            <Bookmark size={14} />
            Bookmarks ({stats.bookmarksCount})
          </Link>
        </div>
      </GlassCard>

      {/* Four Refined KPI Cards */}
      {workspaceLoading ? (
        <SkeletonLoader rows={2} height="108px" />
      ) : (
        <section aria-label="Student analytics metrics" className="cf-kpi-grid">
          <MetricCard
            index={0}
            tone="emerald"
            icon={CheckCircle2}
            label="Questions Solved"
            value={stats.solvedCount}
            subtitle={`of ${stats.totalQuestions} published`}
            actionLabel="Browse problems"
            actionTo="/problems"
            visualization={<MiniRingViz pct={overallSolvedPct} accent="#22c55e" />}
          />

          <MetricCard
            index={1}
            tone="orange"
            icon={Activity}
            label="Submissions"
            value={stats.totalSubmissions}
            subtitle={`${stats.successfulSubmissions} accepted`}
            actionLabel="Submission history"
            actionTo="/submissions"
            visualization={<MiniBarsViz values={last4DailyTotals} accent="#f97316" />}
          />

          <MetricCard
            index={2}
            tone="neutral"
            icon={Code2}
            label="Accuracy Rate"
            value={stats.accuracyPercentage}
            format={(n) => `${Math.round(n)}%`}
            subtitle={
              stats.totalSubmissions > 0
                ? `${stats.successfulSubmissions} / ${stats.totalSubmissions} submissions`
                : "No submissions yet"
            }
            actionLabel="Practice Java"
            actionTo="/practice/java"
            visualization={<MiniRingViz pct={stats.accuracyPercentage} accent="#f97316" />}
          />

          <MetricCard
            index={3}
            tone="neutral"
            icon={Award}
            label="Practice Tests"
            value={stats.completedTestsCount}
            subtitle={
              stats.completedTestsCount > 0
                ? `Avg score: ${stats.averageTestScorePct}%`
                : "No tests attempted yet"
            }
            actionLabel="Open exams"
            actionTo="/tests"
            visualization={
              <MiniRingViz
                pct={stats.completedTestsCount > 0 ? stats.averageTestScorePct : 0}
                accent="#22c55e"
              />
            }
          />
        </section>
      )}

      {/* Coding Activity & Performance Row */}
      <div className="cf-dashboard-bento">
        <GlassCard
          className="cf-col-4"
          delayIndex={1}
          style={{ padding: "1.15rem 1.25rem", display: "flex", flexDirection: "column" }}
          ariaLabel="Coding Performance Gauge"
        >
          <div className="cf-card-head">
            <h2 className="cf-card-title">
              <GaugeIcon size={16} color="#a1a1aa" aria-hidden="true" />
              Coding Performance
            </h2>
            <span style={{ fontSize: "0.75rem", color: "var(--text-dim)" }}>Submission accuracy</span>
          </div>
          <div style={{ flex: 1, display: "flex", alignItems: "center" }}>
            <PerformanceGauge
              score={stats.accuracyPercentage}
              unit="%"
              caption={
                stats.totalSubmissions > 0
                  ? `${stats.successfulSubmissions} accepted runs`
                  : "0 submissions yet"
              }
              title={stats.performanceNote.title}
              subtitle={stats.performanceNote.subtitle}
              ariaLabel={`Submission accuracy ${stats.accuracyPercentage}%`}
            />
          </div>
        </GlassCard>

        <GlassCard
          className="cf-col-8"
          delayIndex={2}
          style={{ padding: "1.15rem 1.25rem" }}
          ariaLabel="Coding Activity Chart"
        >
          <CodingActivityChart
            dailyActivity={stats.dailyActivity}
            weeklyActivity={stats.weeklyActivity}
          />
        </GlassCard>

        <GlassCard
          className="cf-col-7"
          delayIndex={3}
          style={{ padding: "1.15rem 1.25rem" }}
          ariaLabel="Activity Heatmap"
        >
          <ActivityHeatmap
            activityHeatmap={stats.activityHeatmap}
            maxDailyActivity={stats.maxDailyActivity}
            activeDaysCount={stats.activeDaysCount}
          />
        </GlassCard>

        <GlassCard
          className="cf-col-5"
          delayIndex={4}
          style={{ padding: "1.15rem 1.25rem" }}
          ariaLabel="Difficulty Distribution"
        >
          <DifficultyDonut
            difficultyBreakdown={stats.difficultyBreakdown}
            solvedCount={stats.solvedCount}
          />
        </GlassCard>
      </div>

      {/* Language & Topic Mastery */}
      <div className="dashboard-two-cols">
        <GlassCard className="dashboard-panel" delayIndex={3}>
          <div className="dashboard-panel-header">
            <div style={{ display: "flex", alignItems: "center", gap: "0.5rem" }}>
              <Code2 size={16} color="#a1a1aa" />
              <h2 className="dashboard-panel-title">Language-Wise Progress</h2>
            </div>
            <Link to="/practice" className="dashboard-link-sub">All Languages</Link>
          </div>
          <div style={{ padding: "1rem 1.15rem", display: "flex", flexDirection: "column", gap: "0.85rem" }}>
            {stats.languageStats.map((lang, idx) => (
              <div key={lang.id}>
                <div style={{ display: "flex", justifyContent: "space-between", fontSize: "0.83rem", marginBottom: "0.35rem" }}>
                  <Link to={`/practice/${lang.slug}`} style={{ color: "var(--text-main)", fontWeight: 500 }}>
                    {lang.name}
                  </Link>
                  <span style={{ color: "var(--text-muted)" }}>
                    {lang.solvedQuestions}/{lang.totalQuestions} solved ({lang.progressPct}%)
                  </span>
                </div>
                <ProgressBar percent={lang.progressPct} delay={idx * 0.03} />
              </div>
            ))}
          </div>
        </GlassCard>

        <GlassCard className="dashboard-panel" delayIndex={4}>
          <div className="dashboard-panel-header">
            <div style={{ display: "flex", alignItems: "center", gap: "0.5rem" }}>
              <Layers size={16} color="#a1a1aa" />
              <h2 className="dashboard-panel-title">Topic Mastery</h2>
            </div>
            <Link to="/practice/java" className="dashboard-link-sub">All 32 Topics</Link>
          </div>
          <div style={{ padding: "1rem 1.15rem", display: "flex", flexDirection: "column", gap: "0.8rem" }}>
            {stats.topicStats
              .filter((t) => t.languageId === "java")
              .slice(0, 6)
              .map((topic, idx) => (
                <div key={topic.id}>
                  <div style={{ display: "flex", justifyContent: "space-between", fontSize: "0.83rem", marginBottom: "0.3rem" }}>
                    <Link to={`/practice/java/${topic.id}`} style={{ color: "var(--text-main)", fontWeight: 500 }}>
                      {topic.name}
                    </Link>
                    <span style={{ color: "var(--text-muted)" }}>
                      {topic.solvedQuestions}/{topic.totalQuestions}
                    </span>
                  </div>
                  <ProgressBar
                    percent={topic.progressPct}
                    color="#22c55e"
                    delay={idx * 0.03}
                  />
                </div>
              ))}
          </div>
        </GlassCard>
      </div>

      {/* Continue Practicing & Recent Submissions */}
      <div className="dashboard-two-cols">
        <GlassCard className="dashboard-panel" delayIndex={4}>
          <div className="dashboard-panel-header">
            <div style={{ display: "flex", alignItems: "center", gap: "0.5rem" }}>
              <BookOpen size={16} color="#a1a1aa" />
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
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <div style={{ display: "flex", alignItems: "center", gap: "0.45rem", marginBottom: "0.25rem", flexWrap: "wrap" }}>
                      <span className={`badge ${q.difficulty === "Easy" ? "badge-easy" : q.difficulty === "Medium" ? "badge-medium" : "badge-hard"}`}>
                        {q.difficulty}
                      </span>
                      <span className="badge badge-soon">{q.topicName || q.language}</span>
                    </div>
                    <div className="dashboard-problem-title">{q.title}</div>
                    <div className="dashboard-problem-desc">
                      <FormattedInlineText text={q.description} />
                    </div>
                  </div>
                  <button
                    type="button"
                    className="btn-secondary"
                    onClick={() => navigate(`/problem/${q.id}`)}
                    style={{ padding: "0.38rem 0.75rem", fontSize: "0.8rem" }}
                  >
                    <Play size={12} />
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
        </GlassCard>

        <div style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
          <GlassCard className="dashboard-panel" delayIndex={5}>
            <div className="dashboard-panel-header">
              <div style={{ display: "flex", alignItems: "center", gap: "0.5rem" }}>
                <Clock size={16} color="#a1a1aa" />
                <h2 className="dashboard-panel-title">Recent Submissions</h2>
              </div>
              <Link to="/submissions" className="dashboard-link-sub">All Submissions</Link>
            </div>

            {stats.recentActivity.length > 0 ? (
              <SubmissionTable rows={stats.recentActivity.slice(0, 6)} compact />
            ) : (
              <div style={{ padding: "0.75rem" }}>
                <EmptyState
                  title="No submissions recorded yet"
                  description="Open any Java question and click Submit Code to run hidden test cases."
                  actionLabel="Start Java Practice"
                  actionTo="/practice/java"
                />
              </div>
            )}
          </GlassCard>

          {testAttempts.length > 0 && (
            <GlassCard className="dashboard-panel" delayIndex={6}>
              <div className="dashboard-panel-header">
                <div style={{ display: "flex", alignItems: "center", gap: "0.5rem" }}>
                  <ClipboardCheck size={16} color="#22c55e" />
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
            </GlassCard>
          )}
        </div>
      </div>
    </div>
  );
};
