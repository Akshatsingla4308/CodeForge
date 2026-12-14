import React from "react";
import { useNavigate } from "react-router-dom";
import {
  ArrowRight,
  Code2,
  ChevronRight,
  CheckCircle2,
  Terminal,
  ClipboardCheck,
  Lock,
  Cpu,
  ShieldCheck,
  Layers
} from "lucide-react";
import { useAuth } from "../hooks/useAuth";
import { initialQuestions } from "../data/publicQuestions";
import { LANGUAGES, TOPICS } from "../data/curriculum";
import { FormattedInlineText } from "../utils/formatText";

export const LandingPage = ({ questions = [] }) => {
  const navigate = useNavigate();
  const { user } = useAuth();
  const safeQuestions = Array.isArray(questions) && questions.length > 0 ? questions : initialQuestions;

  return (
    <div className="landing-container">
      {/* Minimal Developer Hero */}
      <section className="hero-section">
        <div className="hero-badge">
          <Terminal size={13} color="#f97316" />
          <span>Built for Chitkara University coding preparation</span>
        </div>

        <h1 className="hero-title">
          Master Coding. <span className="hero-gradient-text">Ace Your Exams.</span>
        </h1>

        <p className="hero-subtitle">
          Practice curated function-based questions, write logic inside locked main-method harnesses,
          execute real code on Judge0, and take timed 25-mark CE-style mock exams.
        </p>

        <div className="hero-actions">
          <button
            type="button"
            className="btn-primary"
            onClick={() => navigate(user ? "/practice" : "/register")}
            style={{ padding: "0.62rem 1.25rem", fontSize: "0.9rem" }}
          >
            Start Practicing
            <ArrowRight size={15} />
          </button>

          <button
            type="button"
            className="btn-secondary"
            onClick={() => navigate(user ? "/tests" : "/login")}
            style={{ padding: "0.62rem 1.15rem", fontSize: "0.9rem" }}
          >
            {user ? "Practice Examinations" : "Sign In"}
          </button>
        </div>

        {/* Supported Languages Bar */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            flexWrap: "wrap",
            gap: "0.5rem",
            marginTop: "1.75rem"
          }}
        >
          {LANGUAGES.map((lang) => (
            <span
              key={lang.id}
              style={{
                padding: "0.26rem 0.65rem",
                borderRadius: "6px",
                border: "1px solid var(--border)",
                background: "var(--bg-surface)",
                color: "var(--text-muted)",
                fontSize: "0.75rem",
                fontWeight: 500,
                fontFamily: "'JetBrains Mono', monospace"
              }}
            >
              {lang.name}
            </span>
          ))}
          <span
            style={{
              padding: "0.26rem 0.65rem",
              fontSize: "0.75rem",
              color: "var(--text-dim)"
            }}
          >
            {TOPICS.length} topics &middot; {safeQuestions.length} verified challenges
          </span>
        </div>
      </section>

      {/* Realistic Workspace Preview */}
      <section className="hero-ide-preview" aria-label="CodeForge workspace preview">
        <div className="hero-ide-frame">
          <div className="hero-ide-chrome">
            <div style={{ display: "inline-flex", alignItems: "center", gap: "0.55rem" }}>
              <span style={{ display: "inline-flex", gap: "5px" }} aria-hidden="true">
                <i style={{ width: 9, height: 9, borderRadius: "50%", background: "#3f3f46", display: "block" }} />
                <i style={{ width: 9, height: 9, borderRadius: "50%", background: "#3f3f46", display: "block" }} />
                <i style={{ width: 9, height: 9, borderRadius: "50%", background: "#3f3f46", display: "block" }} />
              </span>
              <span style={{ fontFamily: "'JetBrains Mono', monospace", color: "var(--text-main)", fontWeight: 500 }}>
                Main.java
              </span>
              <span className="badge badge-lang">Java 17</span>
            </div>

            <div style={{ display: "inline-flex", alignItems: "center", gap: "0.6rem" }}>
              <span className="hide-sm" style={{ fontSize: "0.72rem", color: "var(--text-dim)" }}>
                Locked Driver Enforced
              </span>
              <span className="badge badge-easy">Judge0 Ready</span>
            </div>
          </div>

          <div className="hero-ide-grid">
            {/* Preview Left Problem Pane */}
            <div className="hero-ide-left-pane">
              <div style={{ display: "flex", alignItems: "center", gap: "0.45rem", marginBottom: "0.65rem" }}>
                <span className="badge badge-easy">Easy</span>
                <span className="badge badge-lang">ArrayList</span>
                <span className="badge badge-soon">5 Marks</span>
              </div>

              <div style={{ fontSize: "1rem", fontWeight: 600, color: "var(--text-main)", letterSpacing: "-0.015em" }}>
                Find Second Largest in ArrayList
              </div>
              <p style={{ fontSize: "0.8rem", color: "var(--text-muted)", lineHeight: 1.55, marginTop: "0.5rem" }}>
                Given an ArrayList of integers, return the second largest distinct element. Return{" "}
                <code style={{ fontFamily: "'JetBrains Mono', monospace", color: "var(--text-main)" }}>-1</code> if no second largest distinct integer exists.
              </p>

              <div
                style={{
                  marginTop: "0.9rem",
                  padding: "0.65rem 0.75rem",
                  borderRadius: "6px",
                  border: "1px solid var(--border)",
                  background: "var(--bg-body)",
                  fontFamily: "'JetBrains Mono', monospace",
                  fontSize: "0.74rem",
                  color: "var(--text-muted)",
                  lineHeight: 1.5
                }}
              >
                <div><span style={{ color: "var(--text-dim)" }}>Input:</span> list = [12, 35, 1, 10, 34]</div>
                <div><span style={{ color: "var(--text-dim)" }}>Output:</span> <span style={{ color: "var(--text-main)" }}>34</span></div>
              </div>
            </div>

            {/* Preview Right Editor + Console Pane */}
            <div style={{ display: "flex", flexDirection: "column", background: "#09090b", minWidth: 0 }}>
              <div
                style={{
                  padding: "0.45rem 0.9rem",
                  borderBottom: "1px solid var(--border)",
                  background: "#0d0d10",
                  display: "flex",
                  alignItems: "center",
                  gap: "0.45rem",
                  fontSize: "0.72rem",
                  color: "var(--text-dim)",
                  fontFamily: "'JetBrains Mono', monospace",
                  overflow: "hidden"
                }}
              >
                <Lock size={11} color="#f97316" style={{ flexShrink: 0 }} />
                <span style={{ overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>
                  Locked Header: import java.util.*; public class Solution &#123;
                </span>
              </div>

              <pre
                style={{
                  margin: 0,
                  padding: "0.95rem 1.05rem",
                  fontFamily: "'JetBrains Mono', monospace",
                  fontSize: "0.76rem",
                  lineHeight: 1.65,
                  color: "#e4e4e7",
                  overflowX: "auto"
                }}
              >
                <code>{`public static int secondLargest(ArrayList<Integer> list) {
    int max1 = Integer.MIN_VALUE, max2 = Integer.MIN_VALUE;
    for (int x : list) {
        if (x > max1) { max2 = max1; max1 = x; }
        else if (x > max2 && x < max1) { max2 = x; }
    }
    return max2 == Integer.MIN_VALUE ? -1 : max2;
}`}</code>
              </pre>

              <div
                style={{
                  padding: "0.45rem 0.9rem",
                  borderTop: "1px solid var(--border)",
                  background: "#0d0d10",
                  display: "flex",
                  alignItems: "center",
                  gap: "0.45rem",
                  fontSize: "0.72rem",
                  color: "var(--text-dim)",
                  fontFamily: "'JetBrains Mono', monospace",
                  overflow: "hidden"
                }}
              >
                <Lock size={11} color="#71717a" style={{ flexShrink: 0 }} />
                <span style={{ overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>
                  Locked Driver: public static void main(String[] args) &bull; server-reconstructed
                </span>
              </div>

              <div
                style={{
                  padding: "0.55rem 0.95rem",
                  borderTop: "1px solid var(--border)",
                  background: "rgba(34, 197, 94, 0.08)",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  flexWrap: "wrap",
                  gap: "0.5rem",
                  fontSize: "0.76rem"
                }}
              >
                <span style={{ display: "inline-flex", alignItems: "center", gap: "0.4rem", color: "#4ade80", fontWeight: 600 }}>
                  <CheckCircle2 size={14} />
                  Accepted — 7/7 test cases passed
                </span>
                <span style={{ color: "var(--text-dim)", fontFamily: "'JetBrains Mono', monospace", fontSize: "0.72rem" }}>
                  2 Public &middot; 5 Hidden &middot; 24 ms
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Core Platform Capabilities */}
      <section className="features-grid" aria-label="Platform capabilities">
        <div className="feature-card">
          <div className="feature-icon-wrapper">
            <Layers size={17} />
          </div>
          <h3>Topic-Wise Structured Practice</h3>
          <p>
            Work through 32 organized Java topics across Fundamentals, OOP, Collections Framework, Data Structures, and Algorithms.
          </p>
        </div>

        <div className="feature-card">
          <div className="feature-icon-wrapper">
            <Code2 size={17} />
          </div>
          <h3>Five Programming Languages</h3>
          <p>
            Switch seamlessly between Java, Python, C++, C, and JavaScript with dedicated starter harnesses and test suites.
          </p>
        </div>

        <div className="feature-card">
          <div className="feature-icon-wrapper">
            <Lock size={17} />
          </div>
          <h3>Locked Main Methods</h3>
          <p>
            Focus strictly on implementing core functions and classes while server-enforced templates parse standard I/O.
          </p>
        </div>

        <div className="feature-card">
          <div className="feature-icon-wrapper">
            <Cpu size={17} />
          </div>
          <h3>Real Judge0 Code Execution</h3>
          <p>
            Compile and run genuine programs in isolated cloud containers with accurate runtime, stderr, and status feedback.
          </p>
        </div>

        <div className="feature-card">
          <div className="feature-icon-wrapper">
            <ShieldCheck size={17} />
          </div>
          <h3>Hidden Test Case Evaluation</h3>
          <p>
            Debug fast on public sample inputs, then submit against server-protected hidden edge cases before earning full credit.
          </p>
        </div>

        <div className="feature-card">
          <div className="feature-icon-wrapper">
            <ClipboardCheck size={17} />
          </div>
          <h3>Chitkara-Style Practice Tests</h3>
          <p>
            Take timed 25-mark examinations featuring MCQs and partial-mark coding questions scored automatically on submission.
          </p>
        </div>
      </section>

      {/* Curated Sample Problems */}
      <section className="section-container">
        <div className="section-header" style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end", gap: "1rem", flexWrap: "wrap" }}>
          <div>
            <h2 className="section-title">Featured Java Examination Problems</h2>
            <p className="section-desc">
              Function-based and OOP challenges modeled for university coding evaluations.
            </p>
          </div>
          <button
            type="button"
            className="btn-secondary"
            onClick={() => navigate(user ? "/problems" : "/login")}
            style={{ fontSize: "0.82rem", padding: "0.42rem 0.85rem" }}
          >
            Browse All {safeQuestions.length} Questions
            <ChevronRight size={14} />
          </button>
        </div>

        <div className="problem-cards-grid">
          {safeQuestions.slice(0, 3).map((q) => (
            <div key={q.id} className="problem-card">
              <div>
                <div className="problem-card-top">
                  <span className={`badge ${q.difficulty === "Easy" ? "badge-easy" : q.difficulty === "Medium" ? "badge-medium" : "badge-hard"}`}>
                    {q.difficulty}
                  </span>
                  <span className="badge badge-lang">{q.topicName || q.language}</span>
                </div>
                <h3 className="problem-title">{q.title}</h3>
                <p className="problem-desc">
                  <FormattedInlineText text={q.description} />
                </p>
              </div>

              <button
                type="button"
                className="btn-secondary"
                onClick={() => navigate(user ? `/problem/${q.id}` : "/login")}
                style={{ width: "100%", justifyContent: "space-between", marginTop: "1rem" }}
              >
                <span>Open Challenge</span>
                <ChevronRight size={15} />
              </button>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};
