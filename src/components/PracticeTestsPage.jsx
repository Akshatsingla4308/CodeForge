import React, { useMemo, useState } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import {
  ClipboardCheck,
  Clock,
  Play,
  SlidersHorizontal,
  History,
  CheckCircle2,
  ArrowRight,
  RotateCcw
} from "lucide-react";
import { LANGUAGES, TOPICS } from "../data/curriculum";
import { EXAM_BLUEPRINTS } from "../data/examBlueprints";
import { PRACTICE_TESTS } from "../data/practiceTests";
import { startGeneratedExam } from "../services/databaseService";
import { useAppStore } from "../store/useAppStore";
import { AnimatedTabs } from "./ui/AnimatedTabs";
import { EmptyState } from "./ui/EmptyState";
import { Select } from "./ui/Input";
import { Badge } from "./ui/Badge";
import { Button } from "./ui/Button";

export const PracticeTestsPage = ({
  practiceTests = PRACTICE_TESTS,
  topics = TOPICS,
  questions = [],
  defaultTab = "modes"
}) => {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const testAttempts = useAppStore((s) => s.testAttempts);
  const addToast = useAppStore((s) => s.addToast);

  const [userTabChoice, setUserTabChoice] = useState(null);
  const activeTab = defaultTab === "history" ? "history" : userTabChoice || defaultTab;
  const setActiveTab = (tab) => setUserTabChoice(tab);
  const [launchingId, setLaunchingId] = useState(null);

  // Mode 2: Topic Practice Test state
  const [topicLang, setTopicLang] = useState(() => searchParams.get("lang") || "java");
  const [topicChoice, setTopicChoice] = useState(() => {
    const qTopic = searchParams.get("topic");
    if (qTopic) return qTopic;
    const qLang = searchParams.get("lang") || "java";
    return topics.find((t) => t.languageId === qLang)?.id || "java-arrays";
  });
  const [topicDiff, setTopicDiff] = useState("Mixed");

  // Mode 3: Coding Sprint language
  const [sprintLang, setSprintLang] = useState("java");

  // Mode 8: Custom Test Builder state
  const [customLang, setCustomLang] = useState("java");
  const [customTopics, setCustomTopics] = useState([]);
  const [customDiff, setCustomDiff] = useState("Mixed");
  const [customCodingCount, setCustomCodingCount] = useState(3);
  const [customMcqCount, setCustomMcqCount] = useState(3);
  const [customDuration, setCustomDuration] = useState(35);

  const topicOptionsForLang = useMemo(
    () =>
      topics
        .filter((t) => t.languageId === topicLang)
        .sort((a, b) => a.sortOrder - b.sortOrder),
    [topics, topicLang]
  );

  const customTopicOptions = useMemo(
    () =>
      topics
        .filter((t) => t.languageId === customLang)
        .sort((a, b) => a.sortOrder - b.sortOrder),
    [topics, customLang]
  );

  const topicPoolCount = useMemo(() => {
    return questions.filter(
      (q) =>
        q.languageId === topicLang &&
        q.topicId === topicChoice &&
        (topicDiff === "Mixed" || q.difficulty === topicDiff)
    ).length;
  }, [questions, topicLang, topicChoice, topicDiff]);

  const customPoolCount = useMemo(() => {
    return questions.filter(
      (q) =>
        q.languageId === customLang &&
        (customTopics.length === 0 || customTopics.includes(q.topicId)) &&
        (customDiff === "Mixed" || q.difficulty === customDiff)
    ).length;
  }, [questions, customLang, customTopics, customDiff]);

  const effectiveCustomMcq = customLang === "java" ? customMcqCount : 0;
  const estimatedCustomMarks = useMemo(() => {
    let codingMarks = 0;
    for (let i = 0; i < customCodingCount; i++) {
      if (customDiff === "Hard") codingMarks += 10;
      else if (customCodingCount >= 3 && i === customCodingCount - 1 && customDiff === "Mixed") {
        codingMarks += 10;
      } else {
        codingMarks += 5;
      }
    }
    return effectiveCustomMcq + codingMarks;
  }, [customCodingCount, customDiff, effectiveCustomMcq]);

  const handleLaunchBlueprint = async (blueprintId, config = {}) => {
    setLaunchingId(blueprintId);
    try {
      const attempt = await startGeneratedExam(blueprintId, config);
      if (Array.isArray(attempt.warnings) && attempt.warnings.length > 0) {
        addToast(attempt.warnings[0], "info", 4200);
      }
      navigate(`/tests/attempt/${attempt.attemptId}`, {
        state: { examPayload: attempt }
      });
    } catch (err) {
      addToast(err?.message || "Failed to generate practice test.", "error");
    } finally {
      setLaunchingId(null);
    }
  };

  const toggleCustomTopic = (tid) => {
    setCustomTopics((prev) =>
      prev.includes(tid) ? prev.filter((id) => id !== tid) : [...prev, tid]
    );
  };

  const sortedAttempts = useMemo(() => {
    return [...testAttempts].sort(
      (a, b) => new Date(b.startedAt || b.submittedAt || 0) - new Date(a.startedAt || a.submittedAt || 0)
    );
  }, [testAttempts]);

  const fixedModes = useMemo(
    () =>
      EXAM_BLUEPRINTS.filter(
        (bp) => bp.id !== "bp-topic-practice" && bp.id !== "bp-custom"
      ),
    []
  );

  return (
    <div className="problems-page-container">
      <div className="cf-page-head">
        <div>
          <h1 className="problems-title">Practice Tests</h1>
          <p className="problems-subtitle">
            Freshly sampled timed examinations across topics, difficulty tiers, and languages.
          </p>
        </div>

        <AnimatedTabs
          small
          label="Practice test view"
          items={[
            { id: "modes", label: "Test Modes (8)" },
            { id: "history", label: `Test History (${sortedAttempts.length})` }
          ]}
          value={activeTab}
          onChange={(tabId) => {
            setActiveTab(tabId);
            navigate(tabId === "history" ? "/tests/history" : "/tests", { replace: true });
          }}
        />
      </div>

      {activeTab === "modes" ? (
        <div style={{ display: "flex", flexDirection: "column", gap: "1.35rem" }}>
          {/* Standard Reusable Modes (Modes 1, 3, 4, 5, 6, 7) */}
          <section aria-label="Examination modes" className="cf-exam-modes-grid">
            {fixedModes.map((bp) => {
              const isBusy = launchingId === bp.id;
              const isSprint = bp.id === "bp-coding-sprint";
              const bestForMode = sortedAttempts
                .filter((a) => (a.blueprintId === bp.id || a.testId === bp.id) && a.status !== "in_progress")
                .sort((a, b) => Number(b.percentage || 0) - Number(a.percentage || 0))[0];

              return (
                <article key={bp.id} className="cf-exam-card">
                  <div>
                    <div className="cf-test-card-top">
                      <span className="cf-test-mode-label">{bp.badge}</span>
                      <Badge tone="lang">{bp.totalMarks} Marks</Badge>
                    </div>

                    <h2 className="cf-test-card-title">{bp.title}</h2>
                    <p className="cf-test-card-desc">{bp.description}</p>

                    <div className="test-meta-chips">
                      <span>
                        <Clock size={13} aria-hidden="true" /> {bp.durationMinutes} min
                      </span>
                      <span>
                        <ClipboardCheck size={13} aria-hidden="true" /> {bp.questionCountLabel}
                      </span>
                    </div>

                    {isSprint && (
                      <div style={{ marginTop: "0.75rem" }}>
                        <Select
                          size="sm"
                          aria-label="Coding sprint language"
                          value={sprintLang}
                          onChange={(e) => setSprintLang(e.target.value)}
                        >
                          {LANGUAGES.map((l) => (
                            <option key={l.id} value={l.id}>
                              {l.name}
                            </option>
                          ))}
                        </Select>
                      </div>
                    )}
                  </div>

                  <div className="cf-test-card-foot">
                    {bestForMode && (
                      <div className="best-score-strip">
                        <span style={{ display: "inline-flex", alignItems: "center", gap: "0.35rem" }}>
                          <CheckCircle2 size={14} color="#22c55e" aria-hidden="true" />
                          Best: <strong>{bestForMode.earnedMarks}/{bestForMode.totalMarks}</strong> ({bestForMode.percentage}%)
                        </span>
                      </div>
                    )}

                    <Button
                      variant="primary"
                      size="sm"
                      disabled={Boolean(launchingId)}
                      onClick={() =>
                        handleLaunchBlueprint(bp.id, isSprint ? { languageId: sprintLang } : {})
                      }
                    >
                      <Play size={13} aria-hidden="true" />
                      <span>{isBusy ? "Generating..." : "Start Test"}</span>
                    </Button>
                  </div>
                </article>
              );
            })}
          </section>

          {/* Mode 2: Topic Practice Test Configurator */}
          <section className="cf-builder-panel" aria-label="Topic Practice Test">
            <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", flexWrap: "wrap", gap: "0.75rem" }}>
              <div>
                <div style={{ display: "flex", alignItems: "center", gap: "0.5rem" }}>
                  <Badge tone="neutral">Mode 2</Badge>
                  <h2 style={{ fontSize: "1.02rem", fontWeight: 600, color: "var(--text-main)" }}>
                    Topic Practice Test
                  </h2>
                </div>
                <p style={{ fontSize: "0.82rem", color: "var(--text-muted)", marginTop: "0.2rem" }}>
                  Focus on one topic and difficulty level with freshly selected questions.
                </p>
              </div>
              <Badge tone="lang">{topicPoolCount} matching problems</Badge>
            </div>

            <div className="cf-builder-grid">
              <div className="cf-field-group">
                <label htmlFor="topic-lang-sel" className="cf-field-label">Language</label>
                <Select
                  id="topic-lang-sel"
                  size="sm"
                  value={topicLang}
                  onChange={(e) => {
                    const nextLang = e.target.value;
                    setTopicLang(nextLang);
                    const firstTopic = topics.find((t) => t.languageId === nextLang);
                    if (firstTopic) setTopicChoice(firstTopic.id);
                  }}
                >
                  {LANGUAGES.map((l) => (
                    <option key={l.id} value={l.id}>{l.name}</option>
                  ))}
                </Select>
              </div>

              <div className="cf-field-group">
                <label htmlFor="topic-pick-sel" className="cf-field-label">Topic</label>
                <Select
                  id="topic-pick-sel"
                  size="sm"
                  value={topicChoice}
                  onChange={(e) => setTopicChoice(e.target.value)}
                >
                  {topicOptionsForLang.map((t) => (
                    <option key={t.id} value={t.id}>{t.name}</option>
                  ))}
                </Select>
              </div>

              <div className="cf-field-group">
                <label htmlFor="topic-diff-sel" className="cf-field-label">Difficulty</label>
                <Select
                  id="topic-diff-sel"
                  size="sm"
                  value={topicDiff}
                  onChange={(e) => setTopicDiff(e.target.value)}
                >
                  <option value="Mixed">Mixed</option>
                  <option value="Easy">Easy</option>
                  <option value="Medium">Medium</option>
                  <option value="Hard">Hard</option>
                </Select>
              </div>

              <div className="cf-field-group" style={{ justifyContent: "flex-end" }}>
                <Button
                  variant="primary"
                  size="sm"
                  disabled={Boolean(launchingId)}
                  onClick={() =>
                    handleLaunchBlueprint("bp-topic-practice", {
                      languageId: topicLang,
                      topicIds: topicChoice ? [topicChoice] : [],
                      difficulty: topicDiff,
                      mcqCount: topicLang === "java" ? 3 : 0,
                      codingCount: 3
                    })
                  }
                >
                  <Play size={13} aria-hidden="true" />
                  <span>{launchingId === "bp-topic-practice" ? "Starting..." : "Start Topic Test"}</span>
                </Button>
              </div>
            </div>
          </section>

          {/* Mode 8: Custom Test Builder */}
          <section className="cf-builder-panel" aria-label="Custom Test Builder">
            <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", flexWrap: "wrap", gap: "0.75rem" }}>
              <div>
                <div style={{ display: "flex", alignItems: "center", gap: "0.5rem" }}>
                  <SlidersHorizontal size={15} color="#f97316" aria-hidden="true" />
                  <h2 style={{ fontSize: "1.02rem", fontWeight: 600, color: "var(--text-main)" }}>
                    Custom Test Builder
                  </h2>
                </div>
                <p style={{ fontSize: "0.82rem", color: "var(--text-muted)", marginTop: "0.2rem" }}>
                  Configure language, topics, question counts, difficulty, and duration.
                </p>
              </div>
              <Badge tone="neutral">
                Est. {estimatedCustomMarks} Marks &middot; {customPoolCount} coding in pool
              </Badge>
            </div>

            <div className="cf-builder-grid">
              <div className="cf-field-group">
                <label htmlFor="cust-lang" className="cf-field-label">Language</label>
                <Select
                  id="cust-lang"
                  size="sm"
                  value={customLang}
                  onChange={(e) => {
                    setCustomLang(e.target.value);
                    setCustomTopics([]);
                  }}
                >
                  {LANGUAGES.map((l) => (
                    <option key={l.id} value={l.id}>{l.name}</option>
                  ))}
                </Select>
              </div>

              <div className="cf-field-group">
                <label htmlFor="cust-diff" className="cf-field-label">Difficulty</label>
                <Select
                  id="cust-diff"
                  size="sm"
                  value={customDiff}
                  onChange={(e) => setCustomDiff(e.target.value)}
                >
                  <option value="Mixed">Balanced Mix</option>
                  <option value="Easy">Easy</option>
                  <option value="Medium">Medium</option>
                  <option value="Hard">Hard</option>
                </Select>
              </div>

              <div className="cf-field-group">
                <label htmlFor="cust-coding" className="cf-field-label">Coding Questions</label>
                <Select
                  id="cust-coding"
                  size="sm"
                  value={String(customCodingCount)}
                  onChange={(e) => setCustomCodingCount(Number(e.target.value))}
                >
                  {[1, 2, 3, 4, 5, 6].map((n) => (
                    <option key={n} value={n}>{n} coding</option>
                  ))}
                </Select>
              </div>

              <div className="cf-field-group">
                <label htmlFor="cust-mcq" className="cf-field-label">
                  MCQs {customLang !== "java" ? "(Java only)" : ""}
                </label>
                <Select
                  id="cust-mcq"
                  size="sm"
                  disabled={customLang !== "java"}
                  value={String(effectiveCustomMcq)}
                  onChange={(e) => setCustomMcqCount(Number(e.target.value))}
                >
                  {[0, 2, 3, 5, 8, 10].map((n) => (
                    <option key={n} value={n}>{n} MCQs</option>
                  ))}
                </Select>
              </div>
            </div>

            <div>
              <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: "0.45rem" }}>
                <span className="cf-field-label">
                  Filter Topics ({customTopics.length === 0 ? "All topics included" : `${customTopics.length} selected`})
                </span>
                {customTopics.length > 0 && (
                  <button
                    type="button"
                    style={{ fontSize: "0.75rem", color: "var(--orange-400)" }}
                    onClick={() => setCustomTopics([])}
                  >
                    Reset to All
                  </button>
                )}
              </div>
              <div className="cf-subtopic-strip">
                {customTopicOptions.map((t) => {
                  const selected = customTopics.includes(t.id);
                  return (
                    <button
                      key={t.id}
                      type="button"
                      className={`cf-subtopic-chip ${selected ? "active" : ""}`}
                      onClick={() => toggleCustomTopic(t.id)}
                    >
                      {t.name}
                    </button>
                  );
                })}
              </div>
            </div>

            <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", flexWrap: "wrap", gap: "0.75rem", paddingTop: "0.35rem", borderTop: "1px solid var(--border-subtle)" }}>
              <div style={{ display: "flex", alignItems: "center", gap: "0.6rem" }}>
                <label htmlFor="cust-dur" className="cf-field-label">Time Limit:</label>
                <Select
                  id="cust-dur"
                  size="sm"
                  value={String(customDuration)}
                  onChange={(e) => setCustomDuration(Number(e.target.value))}
                >
                  {[15, 25, 35, 45, 60, 90].map((m) => (
                    <option key={m} value={m}>{m} minutes</option>
                  ))}
                </Select>
              </div>

              <Button
                variant="primary"
                size="sm"
                disabled={Boolean(launchingId)}
                onClick={() =>
                  handleLaunchBlueprint("bp-custom", {
                    languageId: customLang,
                    topicIds: customTopics,
                    difficulty: customDiff,
                    codingCount: customCodingCount,
                    mcqCount: effectiveCustomMcq,
                    durationMinutes: customDuration,
                    title: `Custom ${LANGUAGES.find((l) => l.id === customLang)?.name || "Java"} Practice Test`
                  })
                }
              >
                <Play size={13} aria-hidden="true" />
                <span>{launchingId === "bp-custom" ? "Building Test..." : "Start Custom Test"}</span>
              </Button>
            </div>
          </section>

          {/* Preserve quick access to classic fixed mocks quietly if needed */}
          {practiceTests.length > 0 && (
            <section style={{ marginTop: "0.25rem" }}>
              <h3 style={{ fontSize: "0.84rem", fontWeight: 600, color: "var(--text-muted)", marginBottom: "0.65rem" }}>
                Standard Timed Sets
              </h3>
              <div className="cf-next-grid">
                {practiceTests
                  .filter((pt) => pt.questions && pt.questions.length > 0)
                  .slice(0, 4)
                  .map((pt) => (
                    <button
                      key={pt.id}
                      type="button"
                      className="cf-next-card"
                      onClick={() => navigate(`/tests/${pt.id}`)}
                    >
                      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: "0.4rem" }}>
                        <span style={{ fontSize: "0.85rem", fontWeight: 600, color: "var(--text-main)" }}>
                          {pt.title}
                        </span>
                        <span style={{ fontSize: "0.75rem", color: "var(--text-dim)" }}>
                          {pt.totalMarks}m &middot; {pt.durationMinutes} min
                        </span>
                      </div>
                    </button>
                  ))}
              </div>
            </section>
          )}
        </div>
      ) : sortedAttempts.length > 0 ? (
        <div className="cf-panel" style={{ overflow: "hidden" }}>
          <div className="cf-table-scroll">
            <table className="cf-table">
              <thead>
                <tr>
                  <th scope="col">Examination</th>
                  <th scope="col" className="hide-sm-col">Status</th>
                  <th scope="col" className="hide-sm-col">Date</th>
                  <th scope="col" style={{ textAlign: "right" }}>Score</th>
                  <th scope="col" style={{ textAlign: "right" }}>Action</th>
                </tr>
              </thead>
              <tbody>
                {sortedAttempts.map((att) => {
                  const inProg = att.status === "in_progress";
                  return (
                    <tr key={att.id}>
                      <td>
                        <div className="cf-table-primary">{att.testTitle}</div>
                        <div className="cf-table-sub">{att.mode || "practice"}</div>
                      </td>
                      <td className="hide-sm-col">
                        <Badge tone={inProg ? "medium" : att.percentage >= 60 ? "easy" : "neutral"}>
                          {inProg
                            ? "In Progress"
                            : att.status === "auto_submitted"
                            ? "Auto-Submitted"
                            : "Submitted"}
                        </Badge>
                      </td>
                      <td className="cf-table-muted hide-sm-col">
                        {att.submittedAt || att.startedAt
                          ? new Date(att.submittedAt || att.startedAt).toLocaleDateString()
                          : "—"}
                      </td>
                      <td className="cf-table-num">
                        {inProg ? "—" : `${att.earnedMarks}/${att.totalMarks} (${att.percentage}%)`}
                      </td>
                      <td style={{ textAlign: "right" }}>
                        {inProg ? (
                          <Button
                            variant="primary"
                            size="sm"
                            onClick={() => navigate(`/tests/attempt/${att.id}`)}
                          >
                            <RotateCcw size={13} aria-hidden="true" />
                            <span>Resume</span>
                          </Button>
                        ) : (
                          <Button
                            variant="secondary"
                            size="sm"
                            onClick={() => navigate(`/results/${att.id}`, { state: { attempt: att } })}
                          >
                            <span>Results</span>
                            <ArrowRight size={13} aria-hidden="true" />
                          </Button>
                        )}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      ) : (
        <EmptyState
          icon={History}
          title="No practice test attempts yet"
          description="Start any test mode to record scores and question-wise solutions here."
          actionLabel="Explore Test Modes"
          onAction={() => setActiveTab("modes")}
        />
      )}
    </div>
  );
};
