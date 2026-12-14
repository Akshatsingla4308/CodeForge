import React, { useState, useMemo } from "react";
import { useNavigate } from "react-router-dom";
import {
  Search,
  CheckCircle2,
  Circle,
  ChevronRight,
  ChevronLeft,
  Bookmark,
  BookmarkCheck,
  ArrowUpDown,
  Minus
} from "lucide-react";
import { initialQuestions } from "../data/publicQuestions";
import { LANGUAGES } from "../data/curriculum";
import { useAuth } from "../hooks/useAuth";
import { useAppStore } from "../store/useAppStore";
import { useDebounce } from "../hooks/useDebounce";
import { EmptyState } from "./ui/EmptyState";
import { AnimatedTabs } from "./ui/AnimatedTabs";

const DIFFICULTY_ORDER = { Easy: 1, Medium: 2, Hard: 3 };
const PAGE_SIZE = 12;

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
          <h1 className="problems-title">Problem Archive</h1>
          <p className="problems-subtitle">
            Search, filter, sort, and bookmark verified function-based and multi-language coding problems.
          </p>
        </div>

        <div className="problems-filter-bar">
          <div className="search-box">
            <Search size={15} color="var(--text-dim)" />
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

          <div style={{ display: "flex", alignItems: "center", gap: "0.6rem", flexWrap: "wrap" }}>
            <select
              aria-label="Filter by language"
              className="form-select"
              style={{ padding: "0.35rem 0.65rem", fontSize: "0.8rem" }}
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
              <ArrowUpDown size={13} color="var(--text-dim)" />
              <select
                aria-label="Sort questions"
                className="form-select"
                style={{ padding: "0.35rem 0.65rem", fontSize: "0.8rem" }}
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
        <div style={{ color: "var(--text-muted)", fontSize: "0.84rem" }}>
          Showing <strong>{filteredQuestions.length}</strong> of <strong>{safeQuestions.length}</strong> problems
        </div>
        <div style={{ display: "flex", gap: "1rem", fontSize: "0.8rem", color: "var(--text-muted)" }}>
          <span style={{ display: "inline-flex", alignItems: "center", gap: "0.35rem" }}>
            <span style={{ width: "7px", height: "7px", borderRadius: "50%", background: "var(--green)" }} />
            Solved: {solvedIds.size}
          </span>
          <span style={{ display: "inline-flex", alignItems: "center", gap: "0.35rem" }}>
            <span style={{ width: "7px", height: "7px", borderRadius: "50%", background: "var(--orange-500)" }} />
            Attempted: {attemptedIds.size}
          </span>
        </div>
      </div>

      {/* Professional Question Table */}
      {paginatedQuestions.length > 0 ? (
        <div className="dashboard-panel" style={{ overflow: "hidden" }}>
          <div className="cf-table-scroll">
            <table className="cf-table">
              <thead>
                <tr>
                  <th scope="col" style={{ width: "56px" }}>Status</th>
                  <th scope="col">Question</th>
                  <th scope="col" style={{ width: "110px" }}>Difficulty</th>
                  <th scope="col">Topic</th>
                  <th scope="col" style={{ width: "80px", textAlign: "right" }}>Marks</th>
                  <th scope="col" style={{ width: "72px", textAlign: "right" }}>Bookmark</th>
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
                      key={q.id || idx}
                      tabIndex={0}
                      className="is-clickable"
                      onClick={() => navigate(`/problem/${q.id}`)}
                      onKeyDown={(e) => {
                        if (e.key === "Enter" || e.key === " ") {
                          e.preventDefault();
                          navigate(`/problem/${q.id}`);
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
                        <div style={{ display: "flex", alignItems: "baseline", gap: "0.5rem" }}>
                          <span className="problem-index">{num}.</span>
                          <span style={{ fontWeight: 600, color: "var(--text-main)" }}>{q.title}</span>
                        </div>
                        <div style={{ fontSize: "0.74rem", color: "var(--text-dim)", fontFamily: "var(--font-mono)", marginTop: "2px" }}>
                          {q.language} &bull; {q.functionSignature || "main()"}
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

                      <td style={{ color: "var(--text-muted)", fontSize: "0.82rem" }}>
                        {q.topicName || q.language}
                      </td>

                      <td style={{ textAlign: "right", fontFamily: "var(--font-mono)", fontSize: "0.8rem", color: "var(--text-muted)" }}>
                        {q.marks || 5}
                      </td>

                      <td style={{ textAlign: "right" }}>
                        <button
                          type="button"
                          className="btn-icon-subtle"
                          onClick={(e) => {
                            e.stopPropagation();
                            if (user?.id) toggleBookmark(user.id, q.id);
                          }}
                          aria-label={isBookmarked ? "Remove bookmark" : "Bookmark question"}
                          title={isBookmarked ? "Remove bookmark" : "Bookmark question"}
                        >
                          {isBookmarked ? <BookmarkCheck size={15} color="#f97316" /> : <Bookmark size={15} />}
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
            <ChevronLeft size={14} /> Previous
          </button>
          <span style={{ fontSize: "0.82rem", color: "var(--text-muted)" }}>
            Page {safePage} of {totalPages}
          </span>
          <button
            type="button"
            className="btn-secondary"
            disabled={safePage === totalPages}
            onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
          >
            Next <ChevronRight size={14} />
          </button>
        </div>
      )}
    </div>
  );
};
