import React, { useMemo } from "react";
import { Link, useNavigate } from "react-router-dom";
import { ChevronRight, Layers, CheckCircle2, Search } from "lucide-react";
import { LANGUAGES, TOPICS } from "../data/curriculum";
import { useAppStore } from "../store/useAppStore";
import { ProgressBar } from "./ui/ProgressBar";

function LanguageMark({ id }) {
  if (id === "java") {
    return (
      <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="#f97316" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M17 8h1a3 3 0 0 1 0 6h-1" />
        <path d="M5 8h12v6a5 5 0 0 1-5 5h-2a5 5 0 0 1-5-5V8Z" />
        <path d="M9 2v2M13 2v2" />
      </svg>
    );
  }
  if (id === "python") {
    return (
      <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="#38bdf8" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M12 3c-3 0-3 1.5-3 3v2h5v1H7c-2 0-3.5 1.5-3.5 3.5S5 16 7 16h2v-2c0-1.5 1-2.5 2.5-2.5h4c1.5 0 2.5-1 2.5-2.5V6c0-1.5-1-3-3-3h-3Z" />
        <path d="M12 21c3 0 3-1.5 3-3v-2h-5v-1h7c2 0 3.5-1.5 3.5-3.5S19 8 17 8h-2v2c0 1.5-1 2.5-2.5 2.5h-4C7 12.5 6 13.5 6 15v3c0 1.5 1 3 3 3h3Z" />
      </svg>
    );
  }
  const label = id === "cpp" ? "C++" : id === "c" ? "C" : "JS";
  const color = id === "cpp" ? "#a855f7" : id === "c" ? "#22c55e" : "#eab308";
  return (
    <span style={{ fontFamily: "var(--font-mono)", fontSize: "0.75rem", fontWeight: 700, color }}>
      {label}
    </span>
  );
}

export const PracticeLanguagesPage = ({ questions = [], languages = LANGUAGES, topics = TOPICS }) => {
  const navigate = useNavigate();
  const submissions = useAppStore((s) => s.submissions);

  const solvedIds = useMemo(
    () => new Set(submissions.filter((s) => s.passed).map((s) => s.questionId)),
    [submissions]
  );

  const languageCards = useMemo(() => {
    return languages.map((lang) => {
      const langTopics = topics.filter((t) => t.languageId === lang.id);
      const langQuestions = questions.filter(
        (q) =>
          q.languageId === lang.id ||
          (q.starterCodes && Object.prototype.hasOwnProperty.call(q.starterCodes, lang.name))
      );
      const solvedCount = langQuestions.filter((q) => solvedIds.has(q.id)).length;
      const pct = langQuestions.length > 0 ? Math.round((solvedCount / langQuestions.length) * 100) : 0;
      return {
        ...lang,
        topicCount: langTopics.length,
        questionCount: langQuestions.length,
        solvedCount,
        pct
      };
    });
  }, [languages, topics, questions, solvedIds]);

  return (
    <div className="problems-page-container">
      <div
        className="problems-header"
        style={{ flexDirection: "row", justifyContent: "space-between", alignItems: "flex-end", flexWrap: "wrap", gap: "1rem" }}
      >
        <div>
          <span className="dashboard-pill">Curriculum Tracks</span>
          <h1 className="problems-title">Select a Programming Language</h1>
          <p className="problems-subtitle">
            Browse structured topics and function-based coding questions compiled on Judge0. Java covers all 32 Chitkara evaluation topics.
          </p>
        </div>

        <Link to="/problems" className="btn-secondary">
          <Search size={14} />
          Search All {questions.length} Problems
        </Link>
      </div>

      <div className="languages-grid">
        {languageCards.map((lang) => (
          <div
            key={lang.id}
            role="button"
            tabIndex={0}
            className={`language-card ${lang.id === "java" ? "language-card-featured" : ""}`}
            onClick={() => navigate(`/practice/${lang.slug}`)}
            onKeyDown={(e) => {
              if (e.key === "Enter" || e.key === " ") {
                e.preventDefault();
                navigate(`/practice/${lang.slug}`);
              }
            }}
          >
            <div>
              <div className="language-card-top">
                <div className="language-badge-icon">
                  <LanguageMark id={lang.id} />
                </div>
                <span className={`badge ${lang.id === "java" ? "badge-lang" : "badge-soon"}`}>
                  {lang.priority}
                </span>
              </div>

              <div style={{ marginTop: "0.85rem" }}>
                <h2 className="language-card-name">{lang.name}</h2>
                <span className="language-card-version">{lang.versionLabel}</span>
              </div>

              <p className="language-card-desc" style={{ marginTop: "0.55rem" }}>
                {lang.description}
              </p>
            </div>

            <div style={{ display: "flex", flexDirection: "column", gap: "0.6rem" }}>
              <div style={{ display: "flex", justifyContent: "space-between", fontSize: "0.78rem", color: "var(--text-muted)" }}>
                <span style={{ display: "inline-flex", alignItems: "center", gap: "0.3rem" }}>
                  <Layers size={13} color="#a1a1aa" aria-hidden="true" /> {lang.topicCount} Topics
                </span>
                <span style={{ display: "inline-flex", alignItems: "center", gap: "0.3rem" }}>
                  <CheckCircle2 size={13} color="#22c55e" aria-hidden="true" /> {lang.solvedCount}/{lang.questionCount} Solved
                </span>
              </div>

              <ProgressBar
                percent={lang.pct}
                color={lang.id === "java" ? "#f97316" : "#22c55e"}
              />

              <div className="btn-language-action">
                <span>Explore {lang.name} Topics</span>
                <ChevronRight size={14} color="#a1a1aa" />
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
