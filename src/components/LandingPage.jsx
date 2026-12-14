import React, { useMemo, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { ArrowRight, CheckCircle2, ChevronRight, Lock } from "lucide-react";
import { useAuth } from "../hooks/useAuth";
import { initialQuestions } from "../data/publicQuestions";
import { LANGUAGES, TOPICS } from "../data/curriculum";
import { LanguageLogo } from "./ui/LanguageLogo";
import { Button } from "./ui/Button";
import { Badge } from "./ui/Badge";

const PREVIEW_TABS = [
  {
    id: "java",
    label: "Main.java",
    lang: "Java",
    lockedHint: "Main method handles input & output",
    code: `public static ArrayList<Integer> rotateArrayList(
    ArrayList<Integer> list, int k
) {
    int n = list.size();
    if (n == 0) return list;
    k = k % n;
    ArrayList<Integer> result = new ArrayList<>();
    for (int i = n - k; i < n; i++) result.add(list.get(i));
    for (int i = 0; i < n - k; i++) result.add(list.get(i));
    return result;
}`
  },
  {
    id: "python",
    label: "solution.py",
    lang: "Python",
    lockedHint: "Starter harness handles stdin parsing",
    code: `def rotate_list(nums: list[int], k: int) -> list[int]:
    if not nums:
        return nums
    k %= len(nums)
    return nums[-k:] + nums[:-k]`
  },
  {
    id: "cpp",
    label: "solution.cpp",
    lang: "C++",
    lockedHint: "Driver executes sample & hidden cases",
    code: `vector<int> rotateArray(vector<int>& nums, int k) {
    int n = nums.size();
    if (n == 0) return nums;
    k %= n;
    rotate(nums.begin(), nums.begin() + (n - k), nums.end());
    return nums;
}`
  }
];

export const LandingPage = ({ questions = [] }) => {
  const navigate = useNavigate();
  const { user } = useAuth();
  const [previewTab, setPreviewTab] = useState("java");

  const safeQuestions =
    Array.isArray(questions) && questions.length > 0 ? questions : initialQuestions;

  // Pick 3 varied showcase problems across different topics (not repeating the preview problem)
  const featuredProblems = useMemo(() => {
    const excludedId = "java-rotate-arraylist";
    const picks = [];
    const seenTopics = new Set();
    for (const q of safeQuestions) {
      if (q.id === excludedId) continue;
      const topic = q.topicName || q.language;
      if (seenTopics.has(topic)) continue;
      seenTopics.add(topic);
      picks.push(q);
      if (picks.length === 3) break;
    }
    return picks;
  }, [safeQuestions]);

  const activePreview =
    PREVIEW_TABS.find((t) => t.id === previewTab) || PREVIEW_TABS[0];

  return (
    <div className="landing-container">
      {/* Editorial Hero */}
      <section className="hero-section">
        <div className="hero-grid-bg" aria-hidden="true" />
        <div className="hero-content">
          <h1 className="hero-title">
            Practice smarter.
            <br />
            <span className="hero-title-accent">Code with confidence.</span>
          </h1>

          <p className="hero-subtitle">
            Build your coding skills, solve topic-wise problems and prepare for your next exam.
          </p>

          <div className="hero-actions">
            <Button
              variant="primary"
              size="lg"
              onClick={() => navigate(user ? "/practice" : "/register")}
            >
              <span>Start Practicing</span>
              <ArrowRight size={15} />
            </Button>

            <Button
              variant="secondary"
              size="lg"
              onClick={() => navigate(user ? "/tests" : "/problems")}
            >
              {user ? "Practice Tests" : "Browse Problems"}
            </Button>
          </div>

          <div className="hero-lang-strip" aria-label="Supported languages">
            {LANGUAGES.map((lang) => (
              <span key={lang.id} className="hero-lang-chip">
                <LanguageLogo id={lang.id} size={15} />
                <span>{lang.name}</span>
              </span>
            ))}
            <span className="hero-lang-meta">
              {TOPICS.length} topics &middot; {safeQuestions.length} problems
            </span>
          </div>
        </div>
      </section>

      {/* Interactive Product Preview */}
      <section className="hero-ide-preview" aria-label="Interactive workspace preview">
        <div className="hero-ide-frame">
          <div className="hero-ide-chrome">
            <div className="hero-ide-tabs" role="tablist" aria-label="Preview language tabs">
              <span className="hero-ide-dots" aria-hidden="true">
                <i />
                <i />
                <i />
              </span>
              {PREVIEW_TABS.map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={previewTab === tab.id}
                  className={`hero-ide-tab ${previewTab === tab.id ? "is-active" : ""}`}
                  onClick={() => setPreviewTab(tab.id)}
                >
                  {tab.label}
                </button>
              ))}
            </div>

            <span className="hero-preview-tag" aria-label="Interactive Preview">
              <span className="hide-sm">Interactive{" "}</span>Preview
            </span>
          </div>

          <div className="hero-ide-grid">
            {/* Problem Statement Pane */}
            <div className="hero-ide-left-pane">
              <div className="hero-ide-meta-row">
                <Badge tone="medium">Medium</Badge>
                <span className="hero-ide-topic">ArrayList</span>
              </div>

              <h2 className="hero-ide-problem-title">Rotate ArrayList by K Positions</h2>
              <p className="hero-ide-problem-desc">
                Given a list of integers and a non-negative integer <code>k</code>, rotate the
                elements to the right by <code>k</code> positions and return the updated list.
              </p>

              <div className="hero-ide-example">
                <div>
                  <span>Input</span>
                  <code>list = [1, 2, 3, 4, 5], k = 2</code>
                </div>
                <div>
                  <span>Output</span>
                  <code>[4, 5, 1, 2, 3]</code>
                </div>
              </div>
            </div>

            {/* Code + Verdict Pane */}
            <div className="hero-ide-right-pane">
              <div className="hero-ide-locked-row">
                <Lock size={11} aria-hidden="true" />
                <span>Locked code &middot; {activePreview.lockedHint}</span>
              </div>

              <pre className="hero-ide-code">
                <code>{activePreview.code}</code>
              </pre>

              <div className="hero-ide-result-bar">
                <span className="hero-ide-pass">
                  <CheckCircle2 size={14} aria-hidden="true" />
                  <span>Accepted</span>
                  <span className="hero-ide-pass-sub">7/7 test cases passed</span>
                </span>
                <span className="hero-ide-runtime">Sample preview &middot; 24 ms</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Clean 3-Column Workflow Strip (No repetitive bordered boxes) */}
      <section className="landing-pillars-wrap" aria-label="Platform highlights">
        <div className="landing-pillars">
          <div className="landing-pillar">
            <span className="landing-pillar-num">01</span>
            <h3>Structured learning path</h3>
            <p>
              Progress step by step from fundamentals and OOP to collections, data structures, and
              algorithms across five languages.
            </p>
          </div>
          <div className="landing-pillar">
            <span className="landing-pillar-num">02</span>
            <h3>Focus on logic, not boilerplate</h3>
            <p>
              Write your method directly in an integrated editor while input parsing and test runners
              stay neatly tucked away.
            </p>
          </div>
          <div className="landing-pillar">
            <span className="landing-pillar-num">03</span>
            <h3>Realistic timed tests</h3>
            <p>
              Test your readiness with timed coding and multiple-choice exams featuring instant
              feedback and partial marking.
            </p>
          </div>
        </div>
      </section>

      {/* Curated Sample Problems List */}
      <section className="section-container">
        <div className="landing-problems-head">
          <div>
            <h2 className="section-title">Start with a problem</h2>
            <p className="section-desc">
              Explore challenges across topics, from core syntax to algorithms.
            </p>
          </div>
          <Link to={user ? "/problems" : "/login"} className="btn-secondary cf-btn-sm">
            <span>View all {safeQuestions.length} problems</span>
            <ChevronRight size={14} />
          </Link>
        </div>

        <div className="landing-problems-list">
          {featuredProblems.map((q) => (
            <button
              key={q.id}
              type="button"
              className="landing-problem-row"
              onClick={() => navigate(user ? `/problem/${q.id}` : "/login")}
            >
              <div className="landing-problem-main">
                <span className="landing-problem-name">{q.title}</span>
                <span className="landing-problem-topic">{q.topicName || q.language}</span>
              </div>
              <div className="landing-problem-meta">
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
                <span className="landing-problem-marks">{q.marks || 5} marks</span>
                <ChevronRight size={15} className="landing-problem-arrow" aria-hidden="true" />
              </div>
            </button>
          ))}
        </div>
      </section>
    </div>
  );
};
