import React, { useState, useMemo } from "react";
import { useParams, useNavigate, Link } from "react-router-dom";
import {
  ArrowLeft,
  CheckCircle2,
  Circle,
  Bookmark,
  BookmarkCheck,
  ChevronRight,
  ChevronLeft,
  ArrowUpDown,
  Minus
} from "lucide-react";
import { LANGUAGES, TOPICS } from "../data/curriculum";
import { useAppStore } from "../store/useAppStore";
import { useAuth } from "../hooks/useAuth";
import { useDebounce } from "../hooks/useDebounce";
import { EmptyState } from "./ui/EmptyState";
import { AnimatedTabs } from "./ui/AnimatedTabs";
import { SearchInput } from "./ui/SearchInput";
import { LanguageLogo } from "./ui/LanguageLogo";

const DIFFICULTY_RANK = { Easy: 1, Medium: 2, Hard: 3 };
const PAGE_SIZE = 10;

const JAVA_TOPIC_CATEGORIES = [
  { step: "01", label: "Fundamentals", sortOrders: [1, 2, 3, 4, 5, 18] },
  { step: "02", label: "Object-Oriented Programming", sortOrders: [11, 12, 13, 14, 15, 16, 17] },
  { step: "03", label: "Collections", sortOrders: [19, 20, 21, 22, 23, 24, 25, 30] },
  { step: "04", label: "Data Structures", sortOrders: [6, 7, 26, 27, 28, 29] },
  { step: "05", label: "Algorithms", sortOrders: [8, 9, 10, 31, 32] }
];

export const PracticeTopicsPage = ({
  questions = [],
  languages = LANGUAGES,
  topics = TOPICS
}) => {
  const { language: langParam, topic: topicParam } = useParams();
  const navigate = useNavigate();
  const { user } = useAuth();
  const submissions = useAppStore((s) => s.submissions);
  const bookmarks = useAppStore((s) => s.bookmarks);
  const toggleBookmark = useAppStore((s) => s.toggleBookmark);

  const activeLang = useMemo(
    () =>
      languages.find(
        (l) =>
          l.slug === (langParam || "java").toLowerCase() ||
          l.id === (langParam || "java").toLowerCase()
      ) || languages[0],
    [languages, langParam]
  );

  const languageTopics = useMemo(
    () =>
      topics
        .filter((t) => t.languageId === activeLang.id)
        .sort((a, b) => a.sortOrder - b.sortOrder),
    [topics, activeLang.id]
  );

  const selectedTopic = useMemo(() => {
    if (!topicParam) return null;
    return languageTopics.find((t) => t.id === topicParam || t.slug === topicParam) || null;
  }, [languageTopics, topicParam]);

  const [searchInput, setSearchInput] = useState("");
  const debouncedSearch = useDebounce(searchInput, 220);
  const [difficultyFilter, setDifficultyFilter] = useState("All");
  const [statusFilter, setStatusFilter] = useState("All");
  const [sortBy, setSortBy] = useState("default");
  const [currentPage, setCurrentPage] = useState(1);

  const solvedIds = useMemo(
    () => new Set(submissions.filter((s) => s.passed).map((s) => s.questionId)),
    [submissions]
  );
  const attemptedIds = useMemo(
    () => new Set(submissions.map((s) => s.questionId)),
    [submissions]
  );
  const bookmarkedIds = useMemo(
    () => new Set(bookmarks.map((b) => b.questionId)),
    [bookmarks]
  );

  const languageQuestions = useMemo(() => {
    return questions.filter(
      (q) =>
        q.languageId === activeLang.id ||
        (q.starterCodes && Object.prototype.hasOwnProperty.call(q.starterCodes, activeLang.name))
    );
  }, [questions, activeLang]);

  const topicCards = useMemo(() => {
    return languageTopics.map((t) => {
      const qs = languageQuestions.filter((q) => q.topicId === t.id);
      const solved = qs.filter((q) => solvedIds.has(q.id)).length;
      const attempted = qs.filter((q) => attemptedIds.has(q.id)).length;
      const pct = qs.length > 0 ? Math.round((solved / qs.length) * 100) : 0;
      return { ...t, count: qs.length, solved, attempted, pct };
    });
  }, [languageTopics, languageQuestions, solvedIds, attemptedIds]);

  const inProgressTopics = useMemo(
    () => topicCards.filter((t) => t.attempted > 0 && t.solved < t.count),
    [topicCards]
  );

  const groupedTopics = useMemo(() => {
    if (activeLang.id !== "java") {
      return [{ step: "01", label: `${activeLang.name} Topics`, items: topicCards }];
    }
    const categorizedOrders = new Set(JAVA_TOPIC_CATEGORIES.flatMap((c) => c.sortOrders));
    const sections = JAVA_TOPIC_CATEGORIES.map((cat) => ({
      step: cat.step,
      label: cat.label,
      items: cat.sortOrders
        .map((order) => topicCards.find((t) => t.sortOrder === order))
        .filter(Boolean)
    })).filter((s) => s.items.length > 0);

    const remaining = topicCards.filter((t) => !categorizedOrders.has(t.sortOrder));
    if (remaining.length > 0) {
      sections.push({ step: "06", label: "Additional Topics", items: remaining });
    }
    return sections;
  }, [activeLang.id, activeLang.name, topicCards]);

  const filteredQuestions = useMemo(() => {
    const term = debouncedSearch.trim().toLowerCase();
    const list = languageQuestions.filter((q) => {
      if (selectedTopic && q.topicId !== selectedTopic.id) return false;
      if (difficultyFilter !== "All" && q.difficulty !== difficultyFilter) return false;
      if (statusFilter === "Solved" && !solvedIds.has(q.id)) return false;
      if (statusFilter === "Unsolved" && solvedIds.has(q.id)) return false;
      if (term) {
        const hay = `${q.title} ${q.description} ${q.topicName || ""}`.toLowerCase();
        if (!hay.includes(term)) return false;
      }
      return true;
    });

    if (sortBy === "diff-asc") {
      return [...list].sort(
        (a, b) => (DIFFICULTY_RANK[a.difficulty] || 9) - (DIFFICULTY_RANK[b.difficulty] || 9)
      );
    }
    if (sortBy === "diff-desc") {
      return [...list].sort(
        (a, b) => (DIFFICULTY_RANK[b.difficulty] || 0) - (DIFFICULTY_RANK[a.difficulty] || 0)
      );
    }
    if (sortBy === "title-asc") {
      return [...list].sort((a, b) => a.title.localeCompare(b.title));
    }
    return list;
  }, [
    languageQuestions,
    selectedTopic,
    difficultyFilter,
    statusFilter,
    debouncedSearch,
    sortBy,
    solvedIds
  ]);

  const totalPages = Math.max(1, Math.ceil(filteredQuestions.length / PAGE_SIZE));
  const safePage = Math.min(currentPage, totalPages);
  const paginatedQuestions = useMemo(() => {
    const start = (safePage - 1) * PAGE_SIZE;
    return filteredQuestions.slice(start, start + PAGE_SIZE);
  }, [filteredQuestions, safePage]);

  const totalSolvedInLang = useMemo(
    () => languageQuestions.filter((q) => solvedIds.has(q.id)).length,
    [languageQuestions, solvedIds]
  );

  return (
    <div className="problems-page-container">
      {/* Header & Breadcrumb */}
      <div className="problems-header">
        <div className="cf-breadcrumb-row">
          <Link to="/practice" className="btn-secondary cf-btn-sm">
            <ArrowLeft size={13} />
            <span>All Languages</span>
          </Link>
          {selectedTopic && (
            <button
              type="button"
              className="btn-secondary cf-btn-sm"
              onClick={() => navigate(`/practice/${activeLang.slug}`)}
            >
              All {activeLang.name} Topics
            </button>
          )}
        </div>

        <div className="cf-topic-hero-row">
          <div className="cf-lang-identity">
            <div className="language-badge-icon">
              <LanguageLogo id={activeLang.id} size={26} />
            </div>
            <div>
              <h1 className="problems-title">
                {selectedTopic
                  ? `${activeLang.name}: ${selectedTopic.name}`
                  : `${activeLang.name} Topics & Challenges`}
              </h1>
              <p className="problems-subtitle">
                {selectedTopic
                  ? selectedTopic.description
                  : `${languageTopics.length} topics · ${languageQuestions.length} problems · ${totalSolvedInLang} solved`}
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Highlight Unfinished / Recently Practiced Topics */}
      {!selectedTopic && inProgressTopics.length > 0 && (
        <section className="cf-inprogress-strip" aria-label="In progress topics">
          <span className="cf-inprogress-label">In progress</span>
          <div className="cf-inprogress-chips">
            {inProgressTopics.slice(0, 4).map((t) => (
              <button
                key={t.id}
                type="button"
                className="cf-inprogress-chip"
                onClick={() => navigate(`/practice/${activeLang.slug}/${t.id}`)}
              >
                <span>{t.name}</span>
                <span className="cf-inprogress-count">
                  {t.solved}/{t.count}
                </span>
              </button>
            ))}
          </div>
        </section>
      )}

      {/* Categorized Curriculum Roadmap */}
      <section aria-label="Language topics" className="cf-roadmap">
        {groupedTopics.map((section) => {
          const sectionSolved = section.items.reduce((s, item) => s + item.solved, 0);
          const sectionTotal = section.items.reduce((s, item) => s + item.count, 0);
          return (
            <div key={section.label} className="cf-roadmap-stage">
              <div className="cf-roadmap-stage-head">
                <div className="cf-roadmap-stage-title-wrap">
                  <span className="cf-roadmap-step">{section.step}</span>
                  <h2 className="cf-roadmap-stage-title">{section.label}</h2>
                </div>
                <span className="cf-roadmap-stage-meta">
                  {sectionSolved}/{sectionTotal} solved
                </span>
              </div>

              <div className="cf-roadmap-grid">
                {section.items.map((t) => {
                  const isActiveTopic = selectedTopic?.id === t.id;
                  const isComplete = t.count > 0 && t.solved === t.count;
                  const isPartial = t.solved > 0 && t.solved < t.count;
                  return (
                    <button
                      key={t.id}
                      type="button"
                      className={`cf-topic-node ${isActiveTopic ? "is-active" : ""} ${
                        isComplete ? "is-complete" : ""
                      }`}
                      onClick={() => {
                        setCurrentPage(1);
                        navigate(
                          isActiveTopic
                            ? `/practice/${activeLang.slug}`
                            : `/practice/${activeLang.slug}/${t.id}`
                        );
                      }}
                    >
                      <div className="cf-topic-node-main">
                        <span className="cf-topic-status-icon" aria-hidden="true">
                          {isComplete ? (
                            <CheckCircle2 size={14} color="#22c55e" />
                          ) : isPartial ? (
                            <span className="cf-dot-amber" />
                          ) : (
                            <Circle size={13} color="#52525b" />
                          )}
                        </span>
                        <span className="topic-card-name">
                          {`${t.sortOrder}. ${t.name}`}
                        </span>
                      </div>
                      <span className="topic-card-count">
                        {t.solved}/{t.count}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          );
        })}
      </section>

      {/* Search, Difficulty, Status & Sort Controls */}
      <div className="problems-filter-bar">
        <SearchInput
          ariaLabel="Search topic questions"
          placeholder="Search problems by title or keyword..."
          value={searchInput}
          onChange={(e) => {
            setSearchInput(e.target.value);
            setCurrentPage(1);
          }}
        />

        <div className="cf-filter-controls">
          <AnimatedTabs
            small
            label="Difficulty filter"
            items={[
              { id: "All", label: "All" },
              { id: "Easy", label: "Easy" },
              { id: "Medium", label: "Medium" },
              { id: "Hard", label: "Hard" }
            ]}
            value={difficultyFilter}
            onChange={(diff) => {
              setDifficultyFilter(diff);
              setCurrentPage(1);
            }}
          />

          <select
            aria-label="Filter by completion status"
            className="form-select cf-filter-select"
            value={statusFilter}
            onChange={(e) => {
              setStatusFilter(e.target.value);
              setCurrentPage(1);
            }}
          >
            <option value="All">All Statuses</option>
            <option value="Solved">Solved</option>
            <option value="Unsolved">Unsolved</option>
          </select>

          <div style={{ display: "inline-flex", alignItems: "center", gap: "0.35rem" }}>
            <ArrowUpDown size={13} color="var(--text-dim)" aria-hidden="true" />
            <select
              aria-label="Sort questions"
              className="form-select cf-filter-select"
              value={sortBy}
              onChange={(e) => {
                setSortBy(e.target.value);
                setCurrentPage(1);
              }}
            >
              <option value="default">Default Order</option>
              <option value="diff-asc">Difficulty: Easy to Hard</option>
              <option value="diff-desc">Difficulty: Hard to Easy</option>
              <option value="title-asc">Title: A to Z</option>
            </select>
          </div>
        </div>
      </div>

      {/* Meta Count */}
      <div className="problems-meta-bar">
        <div style={{ color: "var(--text-muted)", fontSize: "0.84rem" }}>
          Showing <strong>{filteredQuestions.length}</strong> problem
          {filteredQuestions.length === 1 ? "" : "s"}
          {selectedTopic ? ` in ${selectedTopic.name}` : ""}
        </div>
        {totalPages > 1 && (
          <div style={{ color: "var(--text-dim)", fontSize: "0.78rem" }}>
            Page {safePage} of {totalPages}
          </div>
        )}
      </div>

      {/* Clean Problem Table */}
      {paginatedQuestions.length > 0 ? (
        <div className="cf-panel" style={{ overflow: "hidden" }}>
          <div className="cf-table-scroll">
            <table className="cf-table">
              <thead>
                <tr>
                  <th scope="col" style={{ width: "52px" }}>Status</th>
                  <th scope="col">Problem</th>
                  <th scope="col" style={{ width: "92px" }}>Difficulty</th>
                  <th scope="col" className="hide-sm-col">Topic</th>
                  <th scope="col" className="hide-sm-col" style={{ width: "76px", textAlign: "right" }}>Marks</th>
                  <th scope="col" style={{ width: "58px", textAlign: "right" }}>Save</th>
                </tr>
              </thead>
              <tbody>
                {paginatedQuestions.map((q, idx) => {
                  const isSolved = solvedIds.has(q.id);
                  const isAttempted = attemptedIds.has(q.id);
                  const isBookmarked = bookmarkedIds.has(q.id);
                  const num = (safePage - 1) * PAGE_SIZE + idx + 1;

                  return (
                    <tr
                      key={q.id}
                      tabIndex={0}
                      className="is-clickable"
                      onClick={() =>
                        navigate(`/problem/${q.id}?lang=${encodeURIComponent(activeLang.name)}`)
                      }
                      onKeyDown={(e) => {
                        if (e.key === "Enter" || e.key === " ") {
                          e.preventDefault();
                          navigate(`/problem/${q.id}?lang=${encodeURIComponent(activeLang.name)}`);
                        }
                      }}
                    >
                      <td>
                        {isSolved ? (
                          <CheckCircle2 size={15} color="#22c55e" aria-label="Solved" />
                        ) : isAttempted ? (
                          <Minus size={15} color="#f97316" aria-label="Attempted" />
                        ) : (
                          <Circle size={14} color="#52525b" aria-label="Unsolved" />
                        )}
                      </td>
                      <td>
                        <div className="cf-problem-cell-title">
                          <span className="problem-index">{num}.</span>
                          <div>
                            <h3 className="cf-table-heading">{q.title}</h3>
                            <div className="show-sm-only cf-table-sub">{q.topicName || activeLang.name}</div>
                          </div>
                        </div>
                      </td>
                      <td>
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
                      </td>
                      <td className="cf-table-muted hide-sm-col">{q.topicName || activeLang.name}</td>
                      <td className="cf-table-num hide-sm-col">{q.marks || 5}</td>
                      <td style={{ textAlign: "right" }}>
                        <button
                          type="button"
                          className="btn-icon-subtle"
                          onClick={(e) => {
                            e.stopPropagation();
                            if (user?.id) toggleBookmark(user.id, q.id);
                          }}
                          aria-label={isBookmarked ? "Remove bookmark" : "Bookmark problem"}
                          title={isBookmarked ? "Remove bookmark" : "Bookmark problem"}
                        >
                          {isBookmarked ? (
                            <BookmarkCheck size={15} color="#f97316" />
                          ) : (
                            <Bookmark size={15} />
                          )}
                        </button>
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
          title="No matching problems found"
          description="Try clearing your search, changing the difficulty, or switching topics."
          actionLabel="Reset Filters"
          onAction={() => {
            setSearchInput("");
            setDifficultyFilter("All");
            setStatusFilter("All");
            if (selectedTopic) navigate(`/practice/${activeLang.slug}`);
          }}
        />
      )}

      {totalPages > 1 && (
        <div className="pagination-bar">
          <button
            type="button"
            className="btn-secondary cf-btn-sm"
            disabled={safePage === 1}
            onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
          >
            <ChevronLeft size={14} /> Previous
          </button>
          <span style={{ fontSize: "0.82rem", color: "var(--text-muted)" }}>
            Page {safePage} of {totalPages}
          </span>
          <button
            type="button"
            className="btn-secondary cf-btn-sm"
            disabled={safePage === totalPages}
            onClick={() => setCurrentPage((p) => Math.min(totalPages, p + 1))}
          >
            Next <ChevronRight size={14} />
          </button>
        </div>
      )}
    </div>
  );
};
