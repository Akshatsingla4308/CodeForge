import React, { useMemo } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  ArrowRight,
  Bookmark,
  CheckCircle2,
  ChevronRight,
  ClipboardCheck,
  Code2,
  Play
} from "lucide-react";
import { useAuth } from "../hooks/useAuth";
import { useAppStore } from "../store/useAppStore";
import { useDashboardStats } from "../hooks/useDashboardStats";
import { LANGUAGES, TOPICS } from "../data/curriculum";
import { PRACTICE_TESTS } from "../data/practiceTests";
import { SkeletonLoader } from "./ui/SkeletonLoader";
import { EmptyState } from "./ui/EmptyState";
import { ActivityHeatmap } from "./ui/ActivityHeatmap";
import { ProgressBar } from "./ui/ProgressBar";
import { SubmissionTable } from "./ui/SubmissionTable";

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

  // Prioritize started/unfinished topics, then foundational Java topics
  const recommendedTopics = useMemo(() => {
    const javaTopics = stats.topicStats.filter((t) => t.languageId === "java");
    const inProgress = javaTopics.filter((t) => t.solvedQuestions > 0 && t.solvedQuestions < t.totalQuestions);
    const untouched = javaTopics.filter((t) => t.solvedQuestions === 0);
    return [...inProgress, ...untouched].slice(0, 5);
  }, [stats.topicStats]);

  const nextPracticeQuestion = stats.continuePracticingQuestions[0] || questions[0];
  const recommendedTest = PRACTICE_TESTS[0];
  const hasActivity = stats.totalSubmissions > 0 || stats.completedTestsCount > 0;

  return (
    <div className="dashboard-container">
      {/* Focused Student Greeting & Primary Action */}
      <header className="cf-dash-header">
        <div>
          <h1 className="dashboard-welcome-title">
            Welcome back, {user?.name || "Student"}
          </h1>
          <p className="dashboard-welcome-sub">
            {hasActivity
              ? `${stats.solvedCount} of ${stats.totalQuestions} problems solved. Pick up where you left off.`
              : "Choose a problem or topic below to start practicing."}
          </p>
        </div>

        <div className="dashboard-quick-actions">
          {nextPracticeQuestion && (
            <button
              type="button"
              className="btn-primary"
              onClick={() => navigate(`/problem/${nextPracticeQuestion.id}`)}
            >
              <Play size={14} />
              <span>Continue Practicing</span>
            </button>
          )}
          <Link to="/practice" className="btn-secondary">
            <Code2 size={14} />
            <span>Practice</span>
          </Link>
          <Link to="/tests" className="btn-secondary">
            <ClipboardCheck size={14} />
            <span>Tests</span>
          </Link>
        </div>
      </header>

      {/* Compact Horizontal Summary Strip */}
      {workspaceLoading ? (
        <SkeletonLoader rows={1} height="76px" />
      ) : (
        <section aria-label="Practice summary" className="cf-stat-strip">
          <div className="cf-stat-cell">
            <span className="cf-stat-label">Problems solved</span>
            <div className="cf-stat-row">
              <strong className="cf-stat-value">{stats.solvedCount}</strong>
              <span className="cf-stat-meta">of {stats.totalQuestions}</span>
            </div>
          </div>

          <div className="cf-stat-cell">
            <span className="cf-stat-label">Accuracy</span>
            <div className="cf-stat-row">
              <strong className="cf-stat-value">{stats.accuracyPercentage}%</strong>
              <span className="cf-stat-meta">
                {stats.totalSubmissions > 0
                  ? `${stats.successfulSubmissions}/${stats.totalSubmissions} accepted`
                  : stats.performanceNote.title}
              </span>
            </div>
          </div>

          <div className="cf-stat-cell">
            <span className="cf-stat-label">Practice tests</span>
            <div className="cf-stat-row">
              <strong className="cf-stat-value">{stats.completedTestsCount}</strong>
              <span className="cf-stat-meta">
                {stats.completedTestsCount > 0
                  ? `${stats.averageTestScorePct}% average`
                  : "None taken yet"}
              </span>
            </div>
          </div>

          <div className="cf-stat-cell">
            <span className="cf-stat-label">Coding activity</span>
            <div className="cf-stat-row">
              <strong className="cf-stat-value">{stats.activeDaysCount}</strong>
              <span className="cf-stat-meta">
                active day{stats.activeDaysCount === 1 ? "" : "s"} &middot; {stats.bookmarksCount} saved
              </span>
            </div>
          </div>
        </section>
      )}

      {/* Primary Two-Column Student Workflow */}
      <div className="cf-dash-main-grid">
        {/* Left Column: Continue Practicing + Recommended Topics */}
        <div className="cf-dash-col">
          <section className="cf-panel">
            <div className="dashboard-panel-header">
              <h2 className="dashboard-panel-title">Continue Practicing</h2>
              <Link to="/problems" className="dashboard-link-sub">
                All {stats.totalQuestions} problems
              </Link>
            </div>

            {stats.continuePracticingQuestions.length > 0 ? (
              <div className="cf-row-list">
                {stats.continuePracticingQuestions.map((q) => {
                  const isAttempted = stats.attemptedQuestionIds.includes(q.id);
                  return (
                    <button
                      key={q.id}
                      type="button"
                      className="cf-list-row"
                      onClick={() => navigate(`/problem/${q.id}`)}
                    >
                      <div className="cf-list-row-main">
                        <div className="cf-list-row-title">
                          <span>{q.title}</span>
                          {isAttempted && <span className="cf-dot-amber" title="In progress" />}
                        </div>
                        <div className="cf-list-row-sub">
                          <span>{q.topicName || q.language}</span>
                          <span>&middot;</span>
                          <span>{q.marks || 5} marks</span>
                        </div>
                      </div>

                      <div className="cf-list-row-right">
                        <span
                          className={`badge ${
                            q.difficulty === "Easy"
                              ? "badge-easy"
                              : q.difficulty === "Medium"
                              ? "badge-medium"
                              : "badge-hard"
                          }`}
                        >
                          {q.difficulty}
                        </span>
                        <ChevronRight size={15} className="cf-row-arrow" aria-hidden="true" />
                      </div>
                    </button>
                  );
                })}
              </div>
            ) : (
              <div className="cf-panel-empty">
                <CheckCircle2 size={18} color="#22c55e" />
                <span>You have solved every problem in the catalog. Try a timed practice test next.</span>
              </div>
            )}
          </section>

          <section className="cf-panel">
            <div className="dashboard-panel-header">
              <h2 className="dashboard-panel-title">Recommended Topics</h2>
              <Link to="/practice/java" className="dashboard-link-sub">
                All topics
              </Link>
            </div>

            <div className="cf-topic-rows">
              {recommendedTopics.map((topic) => (
                <Link
                  key={topic.id}
                  to={`/practice/${topic.languageId}/${topic.id}`}
                  className="cf-topic-progress-row"
                >
                  <div className="cf-topic-progress-top">
                    <span className="cf-topic-progress-name">{topic.name}</span>
                    <span className="cf-topic-progress-count">
                      {topic.solvedQuestions}/{topic.totalQuestions}
                    </span>
                  </div>
                  <ProgressBar
                    percent={topic.progressPct}
                    color={topic.progressPct === 100 ? "#22c55e" : "#f97316"}
                    height={4}
                  />
                </Link>
              ))}
            </div>
          </section>
        </div>

        {/* Right Column: Activity, Recent Submissions & Practice Opportunities */}
        <div className="cf-dash-col">
          {hasActivity ? (
            <section className="cf-panel" style={{ padding: "1rem 1.15rem" }}>
              <ActivityHeatmap
                activityHeatmap={stats.activityHeatmap}
                maxDailyActivity={stats.maxDailyActivity}
                activeDaysCount={stats.activeDaysCount}
              />
            </section>
          ) : (
            <section className="cf-panel" style={{ padding: "1.1rem 1.15rem" }}>
              <div className="cf-card-head" style={{ marginBottom: "0.75rem" }}>
                <h2 className="dashboard-panel-title">Get Started</h2>
                <span className="cf-stat-meta">{stats.performanceNote.title}</span>
              </div>

              <div className="cf-onboarding-steps">
                <Link to="/practice" className="cf-onboarding-step">
                  <span className="cf-step-num">1</span>
                  <div className="cf-step-text">
                    <strong>Pick a language</strong>
                    <span>Start with Java, Python, C++, C, or JavaScript</span>
                  </div>
                  <ArrowRight size={14} className="cf-row-arrow" />
                </Link>

                <Link
                  to={nextPracticeQuestion ? `/problem/${nextPracticeQuestion.id}` : "/problems"}
                  className="cf-onboarding-step"
                >
                  <span className="cf-step-num">2</span>
                  <div className="cf-step-text">
                    <strong>Solve your first problem</strong>
                    <span>Run sample cases and submit your solution</span>
                  </div>
                  <ArrowRight size={14} className="cf-row-arrow" />
                </Link>

                <Link to="/tests" className="cf-onboarding-step">
                  <span className="cf-step-num">3</span>
                  <div className="cf-step-text">
                    <strong>Take a practice test</strong>
                    <span>Check exam readiness with timed questions</span>
                  </div>
                  <ArrowRight size={14} className="cf-row-arrow" />
                </Link>
              </div>
            </section>
          )}

          {/* Difficulty Breakdown + Language Summary */}
          <section className="cf-panel">
            <div className="dashboard-panel-header">
              <h2 className="dashboard-panel-title">Progress by Difficulty</h2>
              <Link to="/bookmarks" className="dashboard-link-sub">
                <Bookmark size={12} style={{ verticalAlign: "-1px", marginRight: "4px" }} />
                Bookmarks ({stats.bookmarksCount})
              </Link>
            </div>
            <div className="cf-diff-summary-row">
              {stats.difficultyBreakdown.map((d) => (
                <div key={d.difficulty} className="cf-diff-summary-item">
                  <span
                    className={`cf-diff-dot ${
                      d.difficulty === "Easy"
                        ? "is-easy"
                        : d.difficulty === "Medium"
                        ? "is-medium"
                        : "is-hard"
                    }`}
                  />
                  <span className="cf-diff-name">{d.difficulty}</span>
                  <span className="cf-diff-ratio">
                    {d.solved}/{d.total}
                  </span>
                </div>
              ))}
            </div>
          </section>

          {/* Recent Submissions */}
          <section className="cf-panel">
            <div className="dashboard-panel-header">
              <h2 className="dashboard-panel-title">Recent Submissions</h2>
              <Link to="/submissions" className="dashboard-link-sub">
                View all
              </Link>
            </div>

            {stats.recentActivity.length > 0 ? (
              <SubmissionTable rows={stats.recentActivity.slice(0, 5)} compact />
            ) : (
              <div style={{ padding: "0.9rem" }}>
                <EmptyState
                  title="No submissions recorded yet"
                  description="Open any problem and submit your solution to view results here."
                  actionLabel="Browse Problems"
                  actionTo="/problems"
                />
              </div>
            )}
          </section>

          {/* Practice Test Results or Next Practice Test */}
          {testAttempts.length > 0 ? (
            <section className="cf-panel">
              <div className="dashboard-panel-header">
                <h2 className="dashboard-panel-title">Recent Test Scores</h2>
                <Link to="/tests" className="dashboard-link-sub">
                  All tests
                </Link>
              </div>
              <div className="cf-row-list">
                {testAttempts.slice(0, 3).map((att) => (
                  <Link key={att.id} to={`/results/${att.id}`} className="cf-list-row">
                    <div className="cf-list-row-main">
                      <div className="cf-list-row-title">{att.testTitle || att.testId}</div>
                      <div className="cf-list-row-sub">
                        <span>
                          {att.earnedMarks}/{att.totalMarks} marks
                        </span>
                        <span>&middot;</span>
                        <span>{att.percentage}%</span>
                      </div>
                    </div>
                    <ChevronRight size={15} className="cf-row-arrow" aria-hidden="true" />
                  </Link>
                ))}
              </div>
            </section>
          ) : (
            recommendedTest && (
              <section className="cf-panel">
                <div className="dashboard-panel-header">
                  <h2 className="dashboard-panel-title">Practice Test Ready</h2>
                  <Link to="/tests" className="dashboard-link-sub">
                    All tests
                  </Link>
                </div>
                <Link to={`/tests/${recommendedTest.id}`} className="cf-list-row">
                  <div className="cf-list-row-main">
                    <div className="cf-list-row-title">{recommendedTest.title}</div>
                    <div className="cf-list-row-sub">
                      <span>{recommendedTest.durationMinutes} min</span>
                      <span>&middot;</span>
                      <span>{recommendedTest.totalMarks} marks</span>
                    </div>
                  </div>
                  <ChevronRight size={15} className="cf-row-arrow" aria-hidden="true" />
                </Link>
              </section>
            )
          )}
        </div>
      </div>
    </div>
  );
};
