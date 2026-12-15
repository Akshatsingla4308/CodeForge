import React, { useState, useMemo } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import {
  CheckCircle2,
  Circle,
  ChevronRight,
  ChevronLeft,
  Bookmark,
  BookmarkCheck,
  ArrowUpDown,
  Minus,
  ExternalLink,
  Copy
} from "lucide-react";
import { CATALOG_META } from "../data/catalogMeta";
import { LANGUAGES, TOPICS } from "../data/curriculum";
import { useAuth } from "../hooks/useAuth";
import { useAppStore } from "../store/useAppStore";
import { useDebounce } from "../hooks/useDebounce";
import { EmptyState } from "./ui/EmptyState";
import { AnimatedTabs } from "./ui/AnimatedTabs";
import { SearchInput } from "./ui/SearchInput";
import { ContextMenu } from "./ui/ContextMenu";
import { Select } from "./ui/Input";
import { Button } from "./ui/Button";
import { Badge } from "./ui/Badge";

const DIFFICULTY_ORDER = { Easy: 1, Medium: 2, Hard: 3 };
const PAGE_SIZE = 25;

export const Problems = ({ questions = [], topics = TOPICS }) => {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const { user, userProgress } = useAuth();
  const bookmarks = useAppStore((s) => s.bookmarks);
  const toggleBookmark = useAppStore((s) => s.toggleBookmark);
  const addToast = useAppStore((s) => s.addToast);

  const safeQuestions =
    Array.isArray(questions) && questions.length > 0 ? questions : CATALOG_META;

  const [searchTerm, setSearchTerm] = useState("");
  const debouncedSearch = useDebounce(searchTerm, 200);
  const [languageFilter, setLanguageFilter] = useState(() => searchParams.get("lang") || "All");
  const [topicFilter, setTopicFilter] = useState(() => searchParams.get("topic") || "All");
  const [difficultyFilter, setDifficultyFilter] = useState("All");
  const [statusFilter, setStatusFilter] = useState("All");
  const [sortBy, setSortBy] = useState("default");
  const [page, setPage] = useState(1);
  const [ctxMenu, setCtxMenu] = useState({ open: false, x: 0, y: 0, question: null });

  const availableTopics = useMemo(() => {
    const langObj = LANGUAGES.find((l) => l.name === languageFilter);
    const list = langObj
      ? topics.filter((t) => t.languageId === langObj.id)
      : topics;
    return list.slice().sort((a, b) => a.sortOrder - b.sortOrder);
  }, [topics, languageFilter]);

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
        (q.title || "").toLowerCase().includes(query) ||
        (q.description || "").toLowerCase().includes(query) ||
        (q.subtopic || "").toLowerCase().includes(query) ||
        (q.topicName || "").toLowerCase().includes(query);

      const matchesLang =
        languageFilter === "All" ||
        q.language === languageFilter ||
        Boolean(q.starterCodes && q.starterCodes[languageFilter]);

      const matchesTopic =
        topicFilter === "All" || q.topicId === topicFilter;

      const matchesDifficulty =
        difficultyFilter === "All" ||
        q.difficulty.toLowerCase() === difficultyFilter.toLowerCase();

      const matchesStatus =
        statusFilter === "All" ||
        (statusFilter === "Solved" && solvedIds.has(q.id)) ||
        (statusFilter === "Attempted" && attemptedIds.has(q.id) && !solvedIds.has(q.id)) ||
        (statusFilter === "Unsolved" && !solvedIds.has(q.id));

      return matchesSearch && matchesLang && matchesTopic && matchesDifficulty && matchesStatus;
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
    if (sortBy === "marks-desc") {
      return [...list].sort((a, b) => (b.marks || 5) - (a.marks || 5));
    }
    if (sortBy === "title-asc") {
      return [...list].sort((a, b) => a.title.localeCompare(b.title));
    }
    return list;
  }, [
    safeQuestions,
    debouncedSearch,
    languageFilter,
    topicFilter,
    difficultyFilter,
    statusFilter,
    sortBy,
    solvedIds,
    attemptedIds
  ]);

  const totalPages = Math.max(1, Math.ceil(filteredQuestions.length / PAGE_SIZE));
  const safePage = Math.min(page, totalPages);
  const paginatedQuestions = useMemo(() => {
    const start = (safePage - 1) * PAGE_SIZE;
    return filteredQuestions.slice(start, start + PAGE_SIZE);
  }, [filteredQuestions, safePage]);

  const contextItems = ctxMenu.question
    ? [
        {
          id: "open",
          label: "Open in Editor",
          icon: ExternalLink,
          onClick: () => navigate(`/problem/${ctxMenu.question.id}`)
        },
        {
          id: "bookmark",
          label: bookmarkedIds.has(ctxMenu.question.id)
            ? "Remove Bookmark"
            : "Add Bookmark",
          icon: Bookmark,
          onClick: () => user?.id && toggleBookmark(user.id, ctxMenu.question.id)
        },
        {
          id: "copy",
          label: "Copy Problem Link",
          icon: Copy,
          onClick: () => {
            const url = `${window.location.origin}/problem/${ctxMenu.question.id}`;
            navigator.clipboard?.writeText(url).catch(() => {});
            addToast("Problem link copied", "info");
          }
        }
      ]
    : [];

  return (
    <div className="problems-page-container">
      <div className="problems-header">
        <div>
          <h1 className="problems-title">Problems</h1>
          <p className="problems-subtitle">
            Browse coding challenges by language, topic, or difficulty.
          </p>
        </div>

        <div className="problems-filter-bar">
          <SearchInput
            ariaLabel="Search problems"
            placeholder="Search by title or topic..."
            value={searchTerm}
            onChange={(e) => {
              setSearchTerm(e.target.value);
              setPage(1);
            }}
          />

          <div className="cf-filter-controls">
            <Select
              size="sm"
              aria-label="Filter by language"
              className="cf-filter-select"
              value={languageFilter}
              onChange={(e) => {
                setLanguageFilter(e.target.value);
                setTopicFilter("All");
                setPage(1);
              }}
            >
              <option value="All">All Languages</option>
              {LANGUAGES.map((l) => (
                <option key={l.id} value={l.name}>
                  {l.name}
                </option>
              ))}
            </Select>

            <Select
              size="sm"
              aria-label="Filter by topic"
              className="cf-filter-select"
              value={topicFilter}
              onChange={(e) => {
                setTopicFilter(e.target.value);
                setPage(1);
              }}
            >
              <option value="All">All Topics</option>
              {availableTopics.map((t) => (
                <option key={t.id} value={t.id}>
                  {languageFilter === "All" ? `${t.languageId.toUpperCase()} — ${t.name}` : t.name}
                </option>
              ))}
            </Select>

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

            <Select
              size="sm"
              aria-label="Filter by status"
              className="cf-filter-select"
              value={statusFilter}
              onChange={(e) => {
                setStatusFilter(e.target.value);
                setPage(1);
              }}
            >
              <option value="All">All Status</option>
              <option value="Solved">Solved</option>
              <option value="Attempted">Attempted</option>
              <option value="Unsolved">Unsolved</option>
            </Select>

            <Select
              size="sm"
              icon={ArrowUpDown}
              aria-label="Sort problems"
              className="cf-filter-select"
              value={sortBy}
              onChange={(e) => {
                setSortBy(e.target.value);
                setPage(1);
              }}
            >
              <option value="default">Default Order</option>
              <option value="diff-asc">Difficulty: Easy to Hard</option>
              <option value="diff-desc">Difficulty: Hard to Easy</option>
              <option value="marks-desc">Marks: High to Low</option>
              <option value="title-asc">Title: A to Z</option>
            </Select>
          </div>
        </div>
      </div>

      <div className="problems-meta-bar">
        <div style={{ color: "var(--text-muted)", fontSize: "0.84rem" }}>
          Showing <strong>{filteredQuestions.length}</strong> of <strong>{safeQuestions.length}</strong> problems
        </div>
        <div style={{ display: "flex", gap: "1rem", fontSize: "0.8rem", color: "var(--text-muted)" }}>
          <span style={{ display: "inline-flex", alignItems: "center", gap: "0.35rem" }}>
            <CheckCircle2 size={12} color="#22c55e" aria-hidden="true" />
            Solved: {solvedIds.size}
          </span>
          <span style={{ display: "inline-flex", alignItems: "center", gap: "0.35rem" }}>
            <Minus size={12} color="#f97316" aria-hidden="true" />
            Attempted: {attemptedIds.size}
          </span>
        </div>
      </div>

      {/* Clean Scannable Problems Table */}
      {paginatedQuestions.length > 0 ? (
        <div className="cf-panel" style={{ overflow: "hidden" }}>
          <div className="cf-table-scroll">
            <table className="cf-table">
              <thead>
                <tr>
                  <th scope="col" style={{ width: "54px" }}>Status</th>
                  <th scope="col">Problem</th>
                  <th scope="col" style={{ width: "92px" }}>Difficulty</th>
                  <th scope="col" className="hide-sm-col">Topic</th>
                  <th scope="col" className="hide-sm-col" style={{ width: "76px", textAlign: "right" }}>Marks</th>
                  <th scope="col" style={{ width: "64px", textAlign: "right" }}>Bookmark</th>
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
                      onContextMenu={(e) => {
                        e.preventDefault();
                        setCtxMenu({ open: true, x: e.clientX, y: e.clientY, question: q });
                      }}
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
                        <div className="cf-problem-cell-title">
                          <span className="problem-index">{num}.</span>
                          <div>
                            <span className="cf-table-primary">{q.title}</span>
                            {q.language && q.language !== "Java" && (
                              <span className="cf-problem-lang-tag" style={{ marginLeft: "0.45rem" }}>{q.language}</span>
                            )}
                            <div className="show-sm-only cf-table-sub">{q.topicName || q.language}</div>
                          </div>
                        </div>
                      </td>

                      <td>
                        <Badge tone={String(q.difficulty || "easy").toLowerCase()}>
                          {q.difficulty}
                        </Badge>
                      </td>

                      <td className="cf-table-muted hide-sm-col">
                        {q.topicName || q.language}
                      </td>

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
          description="Try adjusting your search query, language, or difficulty filter."
          actionLabel="Reset Filters"
          onAction={() => {
            setSearchTerm("");
            setLanguageFilter("All");
            setTopicFilter("All");
            setDifficultyFilter("All");
            setStatusFilter("All");
            setSortBy("default");
          }}
        />
      )}

      {totalPages > 1 && (
        <div className="pagination-bar">
          <Button
            variant="secondary"
            size="sm"
            disabled={safePage === 1}
            onClick={() => setPage((p) => Math.max(1, p - 1))}
          >
            <ChevronLeft size={14} aria-hidden="true" /> Previous
          </Button>
          <span style={{ fontSize: "0.82rem", color: "var(--text-muted)" }}>
            Page {safePage} of {totalPages}
          </span>
          <Button
            variant="secondary"
            size="sm"
            disabled={safePage === totalPages}
            onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
          >
            Next <ChevronRight size={14} aria-hidden="true" />
          </Button>
        </div>
      )}

      <ContextMenu
        isOpen={ctxMenu.open}
        x={ctxMenu.x}
        y={ctxMenu.y}
        items={contextItems}
        onClose={() => setCtxMenu((prev) => ({ ...prev, open: false }))}
      />
    </div>
  );
};
