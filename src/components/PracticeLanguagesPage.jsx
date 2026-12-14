import React, { useMemo } from "react";
import { Link, useNavigate } from "react-router-dom";
import { ChevronRight, Search } from "lucide-react";
import { LANGUAGES, TOPICS } from "../data/curriculum";
import { useAppStore } from "../store/useAppStore";
import { ProgressBar } from "./ui/ProgressBar";
import { LanguageLogo } from "./ui/LanguageLogo";

export const PracticeLanguagesPage = ({
  questions = [],
  languages = LANGUAGES,
  topics = TOPICS
}) => {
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
      const pct =
        langQuestions.length > 0
          ? Math.round((solvedCount / langQuestions.length) * 100)
          : 0;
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
      <div className="cf-page-head">
        <div>
          <h1 className="problems-title">Practice by Language</h1>
          <p className="problems-subtitle">
            Choose a language to open its topic roadmap and practice problems.
          </p>
        </div>

        <Link to="/problems" className="btn-secondary cf-btn-sm">
          <Search size={14} />
          <span>Browse All {questions.length} Problems</span>
        </Link>
      </div>

      <div className="languages-grid">
        {languageCards.map((lang) => (
          <button
            key={lang.id}
            type="button"
            className="language-card"
            onClick={() => navigate(`/practice/${lang.slug}`)}
          >
            <div className="language-card-top">
              <div className="cf-lang-identity">
                <div className="language-badge-icon">
                  <LanguageLogo id={lang.id} size={26} />
                </div>
                <div style={{ textAlign: "left" }}>
                  <h2 className="language-card-name">{lang.name}</h2>
                  <div className="cf-lang-counts">
                    {lang.topicCount} topics &middot; {lang.questionCount} problems
                  </div>
                </div>
              </div>

              <ChevronRight size={16} className="cf-row-arrow" aria-hidden="true" />
            </div>

            <div className="cf-lang-progress">
              <div className="cf-lang-progress-meta">
                <span>
                  {lang.solvedCount} of {lang.questionCount} solved
                </span>
                <span className="cf-lang-pct">{lang.pct}%</span>
              </div>
              <ProgressBar
                percent={lang.pct}
                color={lang.pct === 100 ? "#22c55e" : "#f97316"}
                height={5}
              />
            </div>

            <span className="sr-only">Explore {lang.name} Topics</span>
          </button>
        ))}
      </div>
    </div>
  );
};
