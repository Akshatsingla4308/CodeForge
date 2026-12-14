import React, { useState, useMemo } from "react";
import { useNavigate } from "react-router-dom";
import {
  Search,
  Play,
  CheckCircle2,
  ChevronRight,
  ChevronLeft,
  Bookmark,
  BookmarkCheck,
  ArrowUpDown
} from "lucide-react";
import { initialQuestions } from "../data/publicQuestions";
import { LANGUAGES } from "../data/curriculum";
import { useAuth } from "../hooks/useAuth";
import { useAppStore } from "../store/useAppStore";
import { useDebounce } from "../hooks/useDebounce";
import { EmptyState } from "./ui/EmptyState";
import { AnimatedTabs } from "./ui/AnimatedTabs";

const DIFFICULTY_ORDER = { Easy: 1, Medium: 2, Hard: 3 };
const PAGE_SIZE = 10;

export const Problems = ({ questions = [] }) => {
  const navigate = useNavigate();
  const { user, userProgress } = useAuth();
  const bookmarks = useAppStore((s) => s.bookmarks);
  const toggleBookmark = useAppStore((s) => s.toggleBookmark);

  const safeQuestions =
    Array.isArray(questions) && questions.length > 0 ? questions : initialQuestions;

  const [searchTerm, setSearchTerm] = useState("");
  const debouncedSearch = useDebounce(searchTerm, 220);
  const [languageFilter, setLanguageFilter] = useState("All");
  const [difficultyFilter, setDifficultyFilter] = useState("All");
  const [statusFilter, setStatusFilter] = useState("All");
  const [sortBy, setSortBy] = useState("default");
  const [page, setPage] = useState(1);

  const solvedIds = useMemo(
    () => new Set(userProgress?.solvedQuestions || []),
    [userProgress?.solvedQuestions]
  );
  const attemptedIds = useMemo(
    () => new Set(userProgress?.attemptedQuestions || []),
    [userProgress?.attemptedQuestions]
  );
  const bookmarkedIds = useMemo(
    () => new Set(bookmarks.map((b) => b.questionId)),
    [bookmarks]
  );

  const filteredQuestions = useMemo(() => {
    const query = debouncedSearch.trim().toLowerCase();
    const list = safeQuestions.filter((q) => {
      const matchesSearch =
        !query ||
        q.title.toLowerCase().includes(query) ||
        q.description.toLowerCase().includes(query) ||
        (q.topicName || "").toLowerCase().includes(query);

      const matchesLang =
        languageFilter === "All" ||
        q.language === languageFilter ||
        Boolean(q.starterCodes && q.starterCodes[languageFilter]);

      const matchesDifficulty =
        difficultyFilter === "All" ||
        q.difficulty.toLowerCase() === difficultyFilter.toLowerCase();

      const matchesStatus =
        statusFilter === "All" ||
        (statusFilter === "Solved" && solvedIds.has(q.id)) ||
        (statusFilter === "Unsolved" && !solvedIds.has(q.id));

      return matchesSearch && matchesLang && matchesDifficulty && matchesStatus;
    });

    if (sortBy === "diff-asc") {
      return [...list].sort(
        (a, b) => (DIFFICULTY_ORDER[a.difficulty] || 9) - (DIFFICULTY_ORDER[b.difficulty] || 9)
      );
    }
    if (sortBy === "diff-desc") {
      return [...list].sort(
        (a, b) => (DIFFICULTY_ORDER[b.difficulty] || 0) - (DIFFICULTY_ORDER[a.difficulty] || 0)
      );
    }
    if (sortBy === "title-asc") {
      return [...list].sort((a, b) => a.title.localeCompare(b.title));
    }
    return list;
  }, [safeQuestions, debouncedSearch, languageFilter, difficultyFilter, statusFilter, sortBy, solvedIds]);

  const totalPages = Math.max(1, Math.ceil(filteredQuestions.length / PAGE_SIZE));
  const safePage = Math.min(page, totalPages);
  const paginatedQuestions = useMemo(() => {
    const start = (safePage - 1) * PAGE_SIZE;
    return filteredQuestions.slice(start, start + PAGE_SIZE);
  }, [filteredQuestions, safePage]);

  return (
    <div className="problems-page-container">
      <div className="problems-header">
        <div>
          <span className="dashboard-pill">Curated Practice Catalog</span>
          <h1 className="problems-title">Problem Archive</h1>
          <p className="problems-subtitle">
            Search, filter, sort, and bookmark verified function-based and multi-language coding problems.
          </p>
        </div>

        <div className="problems-filter-bar">
          <div className="search-box">
            <Search size={16} color="var(--text-dim)" />
            <input
              type="text"
              aria-label="Search challenges"
              placeholder="Search challenges by title, topic, or description..."
              value={searchTerm}
              onChange={(e) => {
                setSearchTerm(e.target.value);
                setPage(1);
              }}
              className="search-input"
            />
          </div>

          <div style={{ display: "flex", alignItems: "center", gap: "0.65rem", flexWrap: "wrap" }}>
            <select
              aria-label="Filter by language"
              className="form-select"
              style={{ padding: "0.45rem 0.75rem", fontSize: "0.84rem" }}
              value={languageFilter}
              onChange={(e) => {
                setLanguageFilter(e.target.value);
                setPage(1);
              }}
            >
              <option value="All">All Languages</option>
              {LANGUAGES.map((l) => (
                <option key={l.id} value={l.name}>
                  {l.name}
                </option>
              ))}
            </select>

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
                setPage(1);
              }}
            />

            <AnimatedTabs
              small
              label="Completion filter"
              items={[
                { id: "All", label: "All" },
                { id: "Solved", label: "Solved" },
                { id: "Unsolved", label: "Unsolved" }
              ]}
              value={statusFilter}
              onChange={(st) => {
                setStatusFilter(st);
                setPage(1);
              }}
            />

            <div style={{ display: "inline-flex", alignItems: "center", gap: "0.35rem" }}>
              <ArrowUpDown size={14} color="var(--text-dim)" />
              <select
                aria-label="Sort questions"
                className="form-select"
                style={{ padding: "0.45rem 0.75rem", fontSize: "0.84rem" }}
                value={sortBy}
                onChange={(e) => {
                  setSortBy(e.target.value);
                  setPage(1);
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
      </div>

      <div className="problems-meta-bar">
        <div style={{ color: "var(--text-muted)", fontSize: "0.9rem" }}>
          Showing <strong>{filteredQuestions.length}</strong> of <strong>{safeQuestions.length}</strong> problems
        </div>
        <div style={{ display: "flex", gap: "1rem", fontSize: "0.85rem", color: "var(--text-muted)" }}>
          <span style={{ display: "flex", alignItems: "center", gap: "0.35rem" }}>
            <span style={{ width: "8px", height: "8px", borderRadius: "50%", background: "#22c55e" }} />
            Solved: {solvedIds.size}
          </span>
          <span style={{ display: "flex", alignItems: "center", gap: "0.35rem" }}>
            <span style={{ width: "8px", height: "8px", borderRadius: "50%", background: "#ff8526" }} />
            Attempted: {attemptedIds.size}
          </span>
        </div>
      </div>

      {paginatedQuestions.length > 0 ? (
        <div className="problems-list-grid">
          {paginatedQuestions.map((q, idx) => {
            const isSolved = solvedIds.has(q.id);
            const isAttempted = attemptedIds.has(q.id);
            const isBookmarked = bookmarkedIds.has(q.id);
            const num = (safePage - 1) * PAGE_SIZE + idx + 1;

            return (
              <div key={q.id || idx} className={`problem-expanded-card ${isSolved ? "is-solved" : ""}`}>
                <div className="problem-card-top-row">
                  <div style={{ display: "flex", alignItems: "center", gap: "0.6rem", flexWrap: "wrap" }}>
                    <span className="problem-index">#{num}</span>
                    <h2 className="problem-card-title">{q.title}</h2>
                    {q.topicName && <span className="badge badge-soon">{q.topicName}</span>}
                  </div>

                  <div style={{ display: "flex", alignItems: "center", gap: "0.5rem" }}>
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

                    <button
                      type="button"
                      className="btn-icon-subtle"
                      onClick={() => user?.id && toggleBookmark(user.id, q.id)}
                      aria-label={isBookmarked ? "Remove bookmark" : "Bookmark question"}
                    >
                      {isBookmarked ? <BookmarkCheck size={16} color="#ff6a00" /> : <Bookmark size={16} />}
                    </button>
                  </div>
                </div>

                <p className="problem-card-desc">{q.description}</p>

                <div className="problem-card-specs">
                  <div className="spec-item">
                    <span className="spec-label">Language / Topic</span>
                    <span className="spec-val">{q.language} &bull; {q.topicName || "General"}</span>
                  </div>
                  <div className="spec-item">
                    <span className="spec-label">Marks</span>
                    <span className="spec-val">{q.marks || 5} Marks</span>
                  </div>
                  <div className="spec-item">
                    <span className="spec-label">Sample Input</span>
                    <code>{q.sampleInput || "None"}</code>
                  </div>
                  <div className="spec-item">
                    <span className="spec-label">Expected Output</span>
                    <code>{q.expectedOutput || q.sampleOutput}</code>
                  </div>
                </div>

                <div className="problem-card-action-bar">
                  <span style={{ fontSize: "0.8rem", color: "var(--text-dim)", fontFamily: "var(--font-mono)" }}>
                    {q.functionSignature || "public static void main(String[] args)"}
                  </span>

                  <button
                    type="button"
                    className="btn-primary"
                    onClick={() => navigate(`/problem/${q.id}`)}
                    style={{ padding: "0.5rem 1.15rem", fontSize: "0.88rem" }}
                  >
                    <Play size={14} fill="#fff" />
                    <span>Solve Challenge</span>
                    <ChevronRight size={15} />
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      ) : (
        <EmptyState
          title="No matching challenges found"
          description="Try adjusting your search query, language filter, or difficulty filter."
          actionLabel="Reset Filters"
          onAction={() => {
            setSearchTerm("");
            setLanguageFilter("All");
            setDifficultyFilter("All");
            setStatusFilter("All");
            setSortBy("default");
          }}
        />
      )}

      {totalPages > 1 && (
        <div className="pagination-bar">
          <button
            type="button"
            className="btn-secondary"
            disabled={safePage === 1}
            onClick={() => setPage((p) => Math.max(1, p - 1))}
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
            onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
          >
            Next <ChevronRight size={15} />
          </button>
        </div>
      )}
    </div>
  );
};
