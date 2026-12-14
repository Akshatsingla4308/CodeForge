import React, { useState, useMemo } from "react";
import { useParams, useNavigate, Link } from "react-router-dom";
import {
  ArrowLeft,
  Search,
  Play,
  CheckCircle2,
  Bookmark,
  BookmarkCheck,
  ChevronRight,
  ChevronLeft,
  ArrowUpDown,
  Layers
} from "lucide-react";
import { LANGUAGES, TOPICS } from "../data/curriculum";
import { useAppStore } from "../store/useAppStore";
import { useAuth } from "../hooks/useAuth";
import { useDebounce } from "../hooks/useDebounce";
import { EmptyState } from "./ui/EmptyState";
import { AnimatedTabs } from "./ui/AnimatedTabs";
import { ProgressBar } from "./ui/ProgressBar";
import { FormattedInlineText } from "../utils/formatText";

const DIFFICULTY_RANK = { Easy: 1, Medium: 2, Hard: 3 };
const PAGE_SIZE = 8;

const JAVA_TOPIC_CATEGORIES = [
  { label: "Java Fundamentals", sortOrders: [1, 2, 3, 4, 5, 18] },
  { label: "Object-Oriented Programming", sortOrders: [11, 12, 13, 14, 15, 16, 17] },
  { label: "Collections Framework", sortOrders: [19, 20, 21, 22, 23, 24, 25, 30] },
  { label: "Data Structures", sortOrders: [6, 7, 26, 27, 28, 29] },
  { label: "Algorithms", sortOrders: [8, 9, 10, 31, 32] }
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
        (l) => l.slug === (langParam || "java").toLowerCase() || l.id === (langParam || "java").toLowerCase()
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
    return (
      languageTopics.find(
        (t) => t.id === topicParam || t.slug === topicParam
      ) || null
    );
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
      const pct = qs.length > 0 ? Math.round((solved / qs.length) * 100) : 0;
      return { ...t, count: qs.length, solved, pct };
    });
  }, [languageTopics, languageQuestions, solvedIds]);

  const groupedTopics = useMemo(() => {
    if (activeLang.id !== "java") {
      return [{ label: `${activeLang.name} Curriculum`, items: topicCards }];
    }
    const categorizedOrders = new Set(JAVA_TOPIC_CATEGORIES.flatMap((c) => c.sortOrders));
    const sections = JAVA_TOPIC_CATEGORIES.map((cat) => ({
      label: cat.label,
      items: cat.sortOrders
        .map((order) => topicCards.find((t) => t.sortOrder === order))
        .filter(Boolean)
    })).filter((s) => s.items.length > 0);

    const remaining = topicCards.filter((t) => !categorizedOrders.has(t.sortOrder));
    if (remaining.length > 0) {
      sections.push({ label: "Additional Topics", items: remaining });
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
      return [...list].sort((a, b) => (DIFFICULTY_RANK[a.difficulty] || 9) - (DIFFICULTY_RANK[b.difficulty] || 9));
    }
    if (sortBy === "diff-desc") {
      return [...list].sort((a, b) => (DIFFICULTY_RANK[b.difficulty] || 0) - (DIFFICULTY_RANK[a.difficulty] || 0));
    }
    if (sortBy === "title-asc") {
      return [...list].sort((a, b) => a.title.localeCompare(b.title));
    }
    return list;
  }, [languageQuestions, selectedTopic, difficultyFilter, statusFilter, debouncedSearch, sortBy, solvedIds]);

  const totalPages = Math.max(1, Math.ceil(filteredQuestions.length / PAGE_SIZE));
  const safePage = Math.min(currentPage, totalPages);
  const paginatedQuestions = useMemo(() => {
    const start = (safePage - 1) * PAGE_SIZE;
    return filteredQuestions.slice(start, start + PAGE_SIZE);
  }, [filteredQuestions, safePage]);

  return (
    <div className="problems-page-container">
      {/* Header & Breadcrumb */}
      <div className="problems-header">
        <div style={{ display: "flex", alignItems: "center", gap: "0.5rem", flexWrap: "wrap" }}>
          <Link to="/practice" className="btn-secondary" style={{ padding: "0.35rem 0.7rem", fontSize: "0.8rem" }}>
            <ArrowLeft size={13} />
            All Languages
          </Link>
          {selectedTopic && (
            <button
              type="button"
              className="btn-secondary"
              onClick={() => navigate(`/practice/${activeLang.slug}`)}
              style={{ padding: "0.35rem 0.7rem", fontSize: "0.8rem" }}
            >
              All {activeLang.name} Topics
            </button>
          )}
        </div>

        <div>
          <h1 className="problems-title">
            {selectedTopic ? `${activeLang.name}: ${selectedTopic.name}` : `${activeLang.name} Topics & Challenges`}
          </h1>
          <p className="problems-subtitle">
            {selectedTopic
              ? selectedTopic.description
              : `${languageTopics.length} structured topics and ${languageQuestions.length} verified practice questions (${activeLang.versionLabel}).`}
          </p>
        </div>
      </div>

      {/* Categorized Compact Topic Selector Grid */}
      <section aria-label="Language topics" style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <h2 style={{ fontSize: "0.95rem", fontWeight: 600, color: "var(--text-main)", display: "flex", alignItems: "center", gap: "0.45rem" }}>
            <Layers size={15} color="#a1a1aa" />
            {activeLang.name} Topics ({languageTopics.length})
          </h2>
          {selectedTopic && (
            <button
              type="button"
              className="dashboard-link-sub"
              onClick={() => navigate(`/practice/${activeLang.slug}`)}
            >
              Show all topics
            </button>
          )}
        </div>

        {groupedTopics.map((section) => (
          <div key={section.label} className="topic-category-section">
            <div className="topic-category-header">
              <span className="topic-category-title">{section.label}</span>
              <span style={{ fontSize: "0.72rem", color: "var(--text-dim)" }}>
                {section.items.length} topics
              </span>
            </div>

            <div className="topics-compact-grid">
              {section.items.map((t) => {
                const isActiveTopic = selectedTopic?.id === t.id;
                return (
                  <button
                    key={t.id}
                    type="button"
                    className={`topic-card-btn ${isActiveTopic ? "active" : ""}`}
                    onClick={() =>
                      navigate(
                        isActiveTopic
                          ? `/practice/${activeLang.slug}`
                          : `/practice/${activeLang.slug}/${t.id}`
                      )
                    }
                  >
                    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", width: "100%", gap: "0.5rem" }}>
                      <span className="topic-card-name">{t.sortOrder}. {t.name}</span>
                      <span className="topic-card-count">{t.solved}/{t.count}</span>
                    </div>
                    <div style={{ marginTop: "0.4rem", width: "100%" }}>
                      <ProgressBar percent={t.pct} height={4} />
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        ))}
      </section>

      {/* Search, Difficulty, Status & Sort Controls */}
      <div className="problems-filter-bar">
        <div className="search-box">
          <Search size={15} color="var(--text-dim)" />
          <input
            type="text"
            aria-label="Search topic questions"
            placeholder="Search by title, description, or topic..."
            value={searchInput}
            onChange={(e) => {
              setSearchInput(e.target.value);
              setCurrentPage(1);
            }}
            className="search-input"
          />
        </div>

        <div style={{ display: "flex", alignItems: "center", gap: "0.6rem", flexWrap: "wrap" }}>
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
            className="form-select"
            style={{ padding: "0.35rem 0.65rem", fontSize: "0.8rem" }}
            value={statusFilter}
            onChange={(e) => {
              setStatusFilter(e.target.value);
              setCurrentPage(1);
            }}
          >
            <option value="All">All Statuses</option>
            <option value="Solved">Solved Only</option>
            <option value="Unsolved">Unsolved Only</option>
          </select>

          <div style={{ display: "inline-flex", alignItems: "center", gap: "0.35rem" }}>
            <ArrowUpDown size={13} color="var(--text-dim)" />
            <select
              aria-label="Sort questions"
              className="form-select"
              style={{ padding: "0.35rem 0.65rem", fontSize: "0.8rem" }}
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
          Showing <strong>{filteredQuestions.length}</strong> question{filteredQuestions.length === 1 ? "" : "s"}
          {selectedTopic ? ` in ${selectedTopic.name}` : ""}
        </div>
        <div style={{ color: "var(--text-dim)", fontSize: "0.78rem" }}>
          Page {safePage} of {totalPages}
        </div>
      </div>

      {/* Paginated Compact Question List */}
      {paginatedQuestions.length > 0 ? (
        <div className="problems-list-grid">
          {paginatedQuestions.map((q, idx) => {
            const isSolved = solvedIds.has(q.id);
            const isAttempted = attemptedIds.has(q.id);
            const isBookmarked = bookmarkedIds.has(q.id);
            const globalIndex = (safePage - 1) * PAGE_SIZE + idx + 1;

            return (
              <div key={q.id} className={`problem-expanded-card ${isSolved ? "is-solved" : ""}`}>
                <div className="problem-card-top-row">
                  <div style={{ display: "flex", alignItems: "center", gap: "0.6rem", flexWrap: "wrap" }}>
                    <span className="problem-index">#{globalIndex}</span>
                    <h3 className="problem-card-title">{q.title}</h3>
                    <span className="badge badge-soon">{q.topicName || "General"}</span>
                  </div>

                  <div style={{ display: "flex", alignItems: "center", gap: "0.45rem", flexWrap: "wrap" }}>
                    {isSolved ? (
                      <span className="badge badge-easy">
                        <CheckCircle2 size={11} /> Solved
                      </span>
                    ) : isAttempted ? (
                      <span className="badge badge-lang">Attempted</span>
                    ) : null}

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

                    <span className="badge badge-soon">{q.marks || 5} Marks</span>

                    <button
                      type="button"
                      className="btn-icon-subtle"
                      onClick={() => user?.id && toggleBookmark(user.id, q.id)}
                      aria-label={isBookmarked ? "Remove bookmark" : "Bookmark question"}
                      title={isBookmarked ? "Remove bookmark" : "Bookmark question"}
                    >
                      {isBookmarked ? <BookmarkCheck size={15} color="#f97316" /> : <Bookmark size={15} />}
                    </button>
                  </div>
                </div>

                <p className="problem-card-desc">
                  <FormattedInlineText text={q.description} />
                </p>

                <div className="problem-card-action-bar">
                  <span style={{ fontSize: "0.78rem", color: "var(--text-dim)", fontFamily: "var(--font-mono)", overflowWrap: "anywhere" }}>
                    {q.functionSignature || "public static void main(String[] args)"}
                  </span>

                  <button
                    type="button"
                    className="btn-primary"
                    onClick={() => navigate(`/problem/${q.id}?lang=${encodeURIComponent(activeLang.name)}`)}
                    style={{ padding: "0.38rem 0.85rem", fontSize: "0.8rem" }}
                  >
                    <Play size={12} />
                    <span>Solve Question</span>
                    <ChevronRight size={14} />
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      ) : (
        <EmptyState
          title="No matching questions found"
          description="Try clearing your search input, switching difficulty, or viewing all topics."
          actionLabel="Reset Filters"
          onAction={() => {
            setSearchInput("");
            setDifficultyFilter("All");
            setStatusFilter("All");
            if (selectedTopic) navigate(`/practice/${activeLang.slug}`);
          }}
        />
      )}

      {/* Pagination Bar */}
      {totalPages > 1 && (
        <div className="pagination-bar">
          <button
            type="button"
            className="btn-secondary"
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
            className="btn-secondary"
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
