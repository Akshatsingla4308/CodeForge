import React, { useState, useMemo } from "react";
import { useParams, useNavigate, Link } from "react-router-dom";
import {
  ArrowLeft,
  ArrowUpDown,
  Bookmark,
  BookmarkCheck,
  Boxes,
  Braces,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Circle,
  CircleDot,
  Code2,
  Cpu,
  FunctionSquare,
  Grid3X3,
  Layers,
  List,
  Minus,
  Play,
  ShieldAlert,
  Sparkles,
  Terminal,
  Type
} from "lucide-react";
import { LANGUAGES, TOPICS } from "../data/curriculum";
import { useAppStore } from "../store/useAppStore";
import { useAuth } from "../hooks/useAuth";
import { useDebounce } from "../hooks/useDebounce";
import { EmptyState } from "./ui/EmptyState";
import { AnimatedTabs } from "./ui/AnimatedTabs";
import { SearchInput } from "./ui/SearchInput";
import { ProgressBar } from "./ui/ProgressBar";
import { LanguageLogo } from "./ui/LanguageLogo";
import { Select } from "./ui/Input";
import { Button } from "./ui/Button";
import { Badge } from "./ui/Badge";

const DIFFICULTY_RANK = { Easy: 1, Medium: 2, Hard: 3 };
const PAGE_SIZE = 20;

const ICON_MAP = {
  terminal: Terminal,
  "function-square": FunctionSquare,
  grid: Grid3X3,
  type: Type,
  boxes: Boxes,
  list: List,
  "circle-dot": CircleDot,
  braces: Braces,
  layers: Layers,
  "arrow-up-down": ArrowUpDown,
  sparkles: Sparkles,
  "shield-alert": ShieldAlert,
  cpu: Cpu,
  code: Code2
};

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
  const debouncedSearch = useDebounce(searchInput, 200);
  const [subtopicFilter, setSubtopicFilter] = useState("All");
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

  const languageQuestions = useMemo(
    () =>
      questions.filter(
        (q) =>
          q.languageId === activeLang.id ||
          (q.starterCodes && Object.prototype.hasOwnProperty.call(q.starterCodes, activeLang.name))
      ),
    [questions, activeLang]
  );

  const topicCards = useMemo(() => {
    return languageTopics.map((t) => {
      const qs = languageQuestions.filter((q) => q.topicId === t.id);
      const solved = qs.filter((q) => solvedIds.has(q.id)).length;
      const attempted = qs.filter((q) => attemptedIds.has(q.id)).length;
      const pct = qs.length > 0 ? Math.round((solved / qs.length) * 100) : 0;
      return { ...t, count: qs.length, solved, attempted, pct };
    });
  }, [languageTopics, languageQuestions, solvedIds, attemptedIds]);

  const langSolvedTotal = useMemo(
    () => languageQuestions.filter((q) => solvedIds.has(q.id)).length,
    [languageQuestions, solvedIds]
  );
  const langPct =
    languageQuestions.length > 0
      ? Math.round((langSolvedTotal / languageQuestions.length) * 100)
      : 0;

  // Dedicated Topic Question List Logic (strictly scoped to selectedTopic)
  const topicScopedQuestions = useMemo(() => {
    if (!selectedTopic) return [];
    return languageQuestions.filter((q) => q.topicId === selectedTopic.id);
  }, [languageQuestions, selectedTopic]);

  const subtopicsInTopic = useMemo(() => {
    const set = new Set(topicScopedQuestions.map((q) => q.subtopic).filter(Boolean));
    return ["All", ...Array.from(set)];
  }, [topicScopedQuestions]);

  const filteredQuestions = useMemo(() => {
    if (!selectedTopic) return [];
    const term = debouncedSearch.trim().toLowerCase();
    const list = topicScopedQuestions.filter((q) => {
      if (subtopicFilter !== "All" && q.subtopic !== subtopicFilter) return false;
      if (difficultyFilter !== "All" && q.difficulty !== difficultyFilter) return false;
      if (statusFilter === "Solved" && !solvedIds.has(q.id)) return false;
      if (statusFilter === "Unsolved" && solvedIds.has(q.id)) return false;
      if (term) {
        const hay = `${q.title} ${q.subtopic || ""}`.toLowerCase();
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
    selectedTopic,
    topicScopedQuestions,
    subtopicFilter,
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

  // View A: Consolidated Major Topic Cards Grid (/practice/:language)
  if (!selectedTopic) {
    return (
      <div className="problems-page-container">
        <nav className="cf-breadcrumbs" aria-label="Breadcrumb">
          <Link to="/practice">Practice</Link>
          <ChevronRight size={13} aria-hidden="true" />
          <strong>{activeLang.name}</strong>
        </nav>

        <section className="cf-topic-hero">
          <div className="cf-topic-hero-left">
            <div className="language-badge-icon">
              <LanguageLogo id={activeLang.id} size={26} />
            </div>
            <div>
              <h1 className="problems-title">{activeLang.name} Topics</h1>
              <p className="problems-subtitle">
                {languageTopics.length} major categories &middot; {languageQuestions.length} verified problems
              </p>
            </div>
          </div>

          <div className="cf-topic-hero-stats">
            <div style={{ minWidth: "160px" }}>
              <div className="cf-lang-progress-meta" style={{ marginBottom: "0.3rem" }}>
                <span>
                  {langSolvedTotal} / {languageQuestions.length} solved
                </span>
                <span className="cf-lang-pct">{langPct}%</span>
              </div>
              <ProgressBar
                percent={langPct}
                color={langPct === 100 ? "#22c55e" : "#f97316"}
                height={5}
              />
            </div>

            <Button
              variant="secondary"
              size="sm"
              onClick={() => navigate(`/problems?lang=${encodeURIComponent(activeLang.name)}`)}
            >
              All {activeLang.name} Problems
            </Button>
          </div>
        </section>

        <section aria-label={`${activeLang.name} topic categories`} className="cf-topic-cards-grid">
          {topicCards.map((topic) => {
            const TopicIcon = ICON_MAP[topic.icon] || Code2;
            const inProgress = topic.attempted > 0 && topic.solved < topic.count;
            const isComplete = topic.count > 0 && topic.solved === topic.count;

            return (
              <button
                key={topic.id}
                type="button"
                aria-label={`${topic.name} (${topic.count} problems, ${topic.solved} solved)`}
                className={`cf-topic-card-v2 ${inProgress ? "is-active" : ""}`}
                onClick={() => navigate(`/practice/${activeLang.slug}/${topic.slug}`)}
              >
                <div>
                  <div className="cf-topic-card-top">
                    <div className="cf-topic-icon-box">
                      <TopicIcon size={17} aria-hidden="true" />
                    </div>
                    {isComplete ? (
                      <Badge tone="easy">Completed</Badge>
                    ) : inProgress ? (
                      <Badge tone="medium">In Progress</Badge>
                    ) : (
                      <Badge tone="neutral">{topic.difficultyRange || "Easy - Hard"}</Badge>
                    )}
                  </div>

                  <h2 className="cf-topic-card-name" style={{ marginTop: "0.8rem" }}>
                    {topic.name}
                  </h2>
                </div>

                <div style={{ display: "flex", flexDirection: "column", gap: "0.45rem" }}>
                  <div className="cf-topic-card-meta">
                    <span>
                      <strong>{topic.solved}</strong> / {topic.count} solved
                    </span>
                    <span style={{ display: "inline-flex", alignItems: "center", gap: "0.2rem", color: "var(--text-main)" }}>
                      {topic.pct}%
                      <ChevronRight size={13} aria-hidden="true" />
                    </span>
                  </div>
                  <ProgressBar
                    percent={topic.pct}
                    color={isComplete ? "#22c55e" : "#f97316"}
                    height={4}
                  />
                </div>
              </button>
            );
          })}
        </section>
      </div>
    );
  }

  // View B: Dedicated Topic Problem List (/practice/:language/:topic)
  const solvedInTopic = topicScopedQuestions.filter((q) => solvedIds.has(q.id)).length;
  const topicPct =
    topicScopedQuestions.length > 0
      ? Math.round((solvedInTopic / topicScopedQuestions.length) * 100)
      : 0;

  return (
    <div className="problems-page-container">
      <nav className="cf-breadcrumbs" aria-label="Breadcrumb">
        <Link to="/practice">Practice</Link>
        <ChevronRight size={13} aria-hidden="true" />
        <Link to={`/practice/${activeLang.slug}`}>{activeLang.name}</Link>
        <ChevronRight size={13} aria-hidden="true" />
        <strong>{selectedTopic.name}</strong>
      </nav>

      <div className="cf-page-head">
        <div>
          <div style={{ display: "flex", alignItems: "center", gap: "0.65rem", marginBottom: "0.35rem" }}>
            <Button
              variant="secondary"
              size="sm"
              onClick={() => navigate(`/practice/${activeLang.slug}`)}
            >
              <ArrowLeft size={14} aria-hidden="true" />
              All {activeLang.name} Topics
            </Button>
            <Badge tone="neutral">{selectedTopic.difficultyRange || "Easy - Hard"}</Badge>
          </div>
          <h1 className="problems-title">{selectedTopic.name}</h1>
          <p className="problems-subtitle">
            {solvedInTopic} of {topicScopedQuestions.length} solved ({topicPct}%)
          </p>
        </div>

        <Button
          variant="primary"
          size="sm"
          onClick={() =>
            navigate(
              `/tests?blueprint=bp-topic-practice&lang=${encodeURIComponent(activeLang.id)}&topic=${encodeURIComponent(selectedTopic.id)}`
            )
          }
        >
          <Play size={14} aria-hidden="true" />
          Topic Practice Test
        </Button>
      </div>

      {subtopicsInTopic.length > 2 && (
        <div className="cf-subtopic-strip" role="group" aria-label="Subtopic filter">
          {subtopicsInTopic.map((sub) => (
            <button
              key={sub}
              type="button"
              className={`cf-subtopic-chip ${subtopicFilter === sub ? "active" : ""}`}
              onClick={() => {
                setSubtopicFilter(sub);
                setCurrentPage(1);
              }}
            >
              {sub}
            </button>
          ))}
        </div>
      )}

      <div className="problems-filter-bar">
        <SearchInput
          ariaLabel="Search topic problems"
          placeholder={`Search inside ${selectedTopic.name}...`}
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

          <Select
            size="sm"
            aria-label="Filter by completion status"
            className="cf-filter-select"
            value={statusFilter}
            onChange={(e) => {
              setStatusFilter(e.target.value);
              setCurrentPage(1);
            }}
          >
            <option value="All">All Statuses</option>
            <option value="Solved">Solved</option>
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
              setCurrentPage(1);
            }}
          >
            <option value="default">Default Order</option>
            <option value="diff-asc">Difficulty: Easy to Hard</option>
            <option value="diff-desc">Difficulty: Hard to Easy</option>
            <option value="title-asc">Title: A to Z</option>
          </Select>
        </div>
      </div>

      <div className="problems-meta-bar">
        <div style={{ color: "var(--text-muted)", fontSize: "0.84rem" }}>
          Showing <strong>{filteredQuestions.length}</strong> problem
          {filteredQuestions.length === 1 ? "" : "s"} in {selectedTopic.name}
        </div>
      </div>

      {paginatedQuestions.length > 0 ? (
        <div className="cf-panel" style={{ overflow: "hidden" }}>
          <div className="cf-table-scroll">
            <table className="cf-table">
              <thead>
                <tr>
                  <th scope="col" style={{ width: "52px" }}>Status</th>
                  <th scope="col">Problem</th>
                  <th scope="col" style={{ width: "92px" }}>Difficulty</th>
                  <th scope="col" className="hide-sm-col">Focus</th>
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
                          <span className="cf-table-primary">{q.title}</span>
                        </div>
                      </td>

                      <td>
                        <Badge tone={String(q.difficulty || "easy").toLowerCase()}>
                          {q.difficulty}
                        </Badge>
                      </td>

                      <td className="cf-table-muted hide-sm-col">
                        {q.subtopic || selectedTopic.name}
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
          title="No matching problems in this topic"
          description="Try clearing your search or difficulty filters."
          actionLabel="Reset Filters"
          onAction={() => {
            setSearchInput("");
            setSubtopicFilter("All");
            setDifficultyFilter("All");
            setStatusFilter("All");
            setSortBy("default");
            setCurrentPage(1);
          }}
        />
      )}

      {totalPages > 1 && (
        <div className="pagination-bar">
          <Button
            variant="secondary"
            size="sm"
            disabled={safePage === 1}
            onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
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
            onClick={() => setCurrentPage((p) => Math.min(totalPages, p + 1))}
          >
            Next <ChevronRight size={14} aria-hidden="true" />
          </Button>
        </div>
      )}
    </div>
  );
};
