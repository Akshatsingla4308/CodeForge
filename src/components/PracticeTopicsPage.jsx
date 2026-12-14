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

const DIFFICULTY_RANK = { Easy: 1, Medium: 2, Hard: 3 };
const PAGE_SIZE = 8;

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
        <div style={{ display: "flex", alignItems: "center", gap: "0.75rem", flexWrap: "wrap" }}>
          <Link to="/practice" className="btn-secondary" style={{ padding: "0.4rem 0.75rem", fontSize: "0.82rem", textDecoration: "none" }}>
            <ArrowLeft size={14} />
            All Languages
          </Link>
          {selectedTopic && (
            <button
              type="button"
              className="btn-secondary"
              onClick={() => navigate(`/practice/${activeLang.slug}`)}
              style={{ padding: "0.4rem 0.75rem", fontSize: "0.82rem" }}
            >
              All {activeLang.name} Topics
            </button>
          )}
        </div>

        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end", flexWrap: "wrap", gap: "1rem" }}>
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
      </div>

      {/* Topic Selector Grid */}
      <section aria-label="Language topics">
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: "0.85rem" }}>
          <h2 style={{ fontSize: "1.05rem", fontWeight: 700, color: "#fff", display: "flex", alignItems: "center", gap: "0.45rem" }}>
            <Layers size={16} color="#ff6a00" />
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

        <div className="topics-compact-grid">
          {topicCards.map((t) => {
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
                <div style={{ marginTop: "0.45rem", width: "100%" }}>
                  <ProgressBar percent={t.pct} height={6} />
                </div>
              </button>
            );
          })}
        </div>
      </section>

      {/* Search, Animated Pill Difficulty Filter, Status & Sort Controls */}
      <div className="problems-filter-bar">
        <div className="search-box">
          <Search size={16} color="var(--text-dim)" />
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

        <div style={{ display: "flex", alignItems: "center", gap: "0.65rem", flexWrap: "wrap" }}>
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
            style={{ padding: "0.45rem 0.7rem", fontSize: "0.82rem" }}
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
            <ArrowUpDown size={14} color="var(--text-dim)" />
            <select
              aria-label="Sort questions"
              className="form-select"
              style={{ padding: "0.45rem 0.7rem", fontSize: "0.82rem" }}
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
        <div style={{ color: "var(--text-muted)", fontSize: "0.88rem" }}>
          Showing <strong>{filteredQuestions.length}</strong> question{filteredQuestions.length === 1 ? "" : "s"}
          {selectedTopic ? ` in ${selectedTopic.name}` : ""}
        </div>
        <div style={{ color: "var(--text-dim)", fontSize: "0.82rem" }}>
          Page {safePage} of {totalPages}
        </div>
      </div>

      {/* Paginated Question List */}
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
                        <CheckCircle2 size={12} /> Solved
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
                      {isBookmarked ? <BookmarkCheck size={16} color="#ff6a00" /> : <Bookmark size={16} />}
                    </button>
                  </div>
                </div>

                <p className="problem-card-desc">{q.description}</p>

                <div className="problem-card-action-bar">
                  <span style={{ fontSize: "0.8rem", color: "var(--text-dim)", fontFamily: "var(--font-mono)" }}>
                    {q.functionSignature || "public static void main(String[] args)"}
                  </span>

                  <button
                    type="button"
                    className="btn-primary"
                    onClick={() => navigate(`/problem/${q.id}?lang=${encodeURIComponent(activeLang.name)}`)}
                    style={{ padding: "0.48rem 1rem", fontSize: "0.86rem" }}
                  >
                    <Play size={13} fill="#fff" />
                    <span>Solve Question</span>
                    <ChevronRight size={15} />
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
            <ChevronLeft size={15} /> Previous
          </button>
          <span style={{ fontSize: "0.86rem", color: "var(--text-muted)" }}>
            Page {safePage} of {totalPages}
          </span>
          <button
            type="button"
            className="btn-secondary"
            disabled={safePage === totalPages}
            onClick={() => setCurrentPage((p) => Math.min(totalPages, p + 1))}
          >
            Next <ChevronRight size={15} />
          </button>
        </div>
      )}
    </div>
  );
};
