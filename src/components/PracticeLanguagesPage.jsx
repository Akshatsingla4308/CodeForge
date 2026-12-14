import React, { useMemo } from "react";
import { Link, useNavigate } from "react-router-dom";
import { ChevronRight, Layers, CheckCircle2, Search, Terminal, Cpu, Braces, FileCode2 } from "lucide-react";
import { motion, useReducedMotion } from "motion/react";
import { LANGUAGES, TOPICS } from "../data/curriculum";
import { useAppStore } from "../store/useAppStore";
import { ProgressBar } from "./ui/ProgressBar";

const EXPO = [0.16, 1, 0.3, 1];

const LANG_META = {
  java: { icon: Terminal, color: "#ff8526", tint: "rgba(255, 106, 0, 0.14)" },
  python: { icon: Braces, color: "#38bdf8", tint: "rgba(56, 189, 248, 0.14)" },
  cpp: { icon: Cpu, color: "#a855f7", tint: "rgba(168, 85, 247, 0.14)" },
  c: { icon: FileCode2, color: "#22c55e", tint: "rgba(34, 197, 94, 0.14)" },
  javascript: { icon: Braces, color: "#facc15", tint: "rgba(250, 204, 21, 0.14)" }
};

export const PracticeLanguagesPage = ({ questions = [], languages = LANGUAGES, topics = TOPICS }) => {
  const navigate = useNavigate();
  const reduce = useReducedMotion();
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
          <span className="dashboard-pill">Structured Practice Tracks</span>
          <h1 className="problems-title">Select a Programming Language</h1>
          <p className="problems-subtitle">
            Browse curated topics and function-based examination questions compiled on Judge0. Java includes all 32 Chitkara evaluation topics.
          </p>
        </div>

        <Link to="/problems" className="btn-secondary" style={{ textDecoration: "none" }}>
          <Search size={15} />
          Search All {questions.length} Problems
        </Link>
      </div>

      <div className="languages-grid">
        {languageCards.map((lang, idx) => {
          const meta = LANG_META[lang.id] || { icon: Terminal, color: "#ff8526", tint: "rgba(255,106,0,0.14)" };
          const LangIcon = meta.icon;

          return (
            <motion.div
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
              initial={reduce ? false : { opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, ease: EXPO, delay: idx * 0.06 }}
              whileHover={reduce ? undefined : { y: -4, transition: { duration: 0.25 } }}
            >
              <div>
                <div className="language-card-top">
                  <div
                    className="language-badge-icon"
                    style={{ background: meta.tint, color: meta.color, borderColor: "rgba(255,255,255,0.1)" }}
                  >
                    <LangIcon size={18} aria-hidden="true" />
                  </div>
                  <span className={`badge ${lang.id === "java" ? "badge-lang" : "badge-soon"}`}>
                    {lang.priority}
                  </span>
                </div>

                <div style={{ marginTop: "0.9rem" }}>
                  <h2 className="language-card-name">{lang.name}</h2>
                  <span className="language-card-version">{lang.versionLabel}</span>
                </div>

                <p className="language-card-desc" style={{ marginTop: "0.65rem" }}>
                  {lang.description}
                </p>
              </div>

              <div style={{ display: "flex", flexDirection: "column", gap: "0.65rem" }}>
                <div style={{ display: "flex", justifyContent: "space-between", fontSize: "0.8rem", color: "var(--text-muted)" }}>
                  <span style={{ display: "inline-flex", alignItems: "center", gap: "0.3rem" }}>
                    <Layers size={13} color="#ff6a00" aria-hidden="true" /> {lang.topicCount} Topics
                  </span>
                  <span style={{ display: "inline-flex", alignItems: "center", gap: "0.3rem" }}>
                    <CheckCircle2 size={13} color="#22c55e" aria-hidden="true" /> {lang.solvedCount}/{lang.questionCount} Solved
                  </span>
                </div>

                <ProgressBar percent={lang.pct} color={meta.color} delay={idx * 0.05} />

                <div className="btn-language-action">
                  <span>{lang.solvedCount > 0 ? `Continue ${lang.name} Topics` : `Explore ${lang.name} Topics`}</span>
                  <ChevronRight size={15} />
                </div>
              </div>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
};
