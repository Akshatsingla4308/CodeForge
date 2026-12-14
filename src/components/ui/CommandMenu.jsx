import React, { useEffect, useMemo, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  Search,
  LayoutDashboard,
  Code2,
  ListChecks,
  ClipboardCheck,
  History,
  Bookmark,
  User,
  ArrowRight,
  FileCode2,
  Layers
} from "lucide-react";

const NAV_COMMANDS = [
  { id: "nav-dashboard", group: "Navigation", label: "Dashboard", hint: "Overview", to: "/dashboard", icon: LayoutDashboard },
  { id: "nav-practice", group: "Navigation", label: "Practice", hint: "Choose language", to: "/practice", icon: Code2 },
  { id: "nav-problems", group: "Navigation", label: "Problems", hint: "Browse all problems", to: "/problems", icon: ListChecks },
  { id: "nav-tests", group: "Navigation", label: "Practice Tests", hint: "Timed assessments", to: "/tests", icon: ClipboardCheck },
  { id: "nav-submissions", group: "Navigation", label: "Submissions", hint: "Past runs", to: "/submissions", icon: History },
  { id: "nav-bookmarks", group: "Navigation", label: "Bookmarks", hint: "Saved problems", to: "/bookmarks", icon: Bookmark },
  { id: "nav-profile", group: "Navigation", label: "Profile & Settings", hint: "Account", to: "/profile", icon: User }
];

const CommandMenuInner = ({
  onClose,
  questions = [],
  languages = [],
  topics = []
}) => {
  const navigate = useNavigate();
  const [query, setQuery] = useState("");
  const [activeIdx, setActiveIdx] = useState(0);
  const inputRef = useRef(null);

  useEffect(() => {
    const timer = setTimeout(() => inputRef.current?.focus(), 20);
    const onKeyDown = (e) => {
      if (e.key === "Escape") onClose?.();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      clearTimeout(timer);
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [onClose]);

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    const list = [];

    for (const item of NAV_COMMANDS) {
      if (!q || `${item.label} ${item.hint}`.toLowerCase().includes(q)) {
        list.push(item);
      }
    }

    for (const lang of languages) {
      if (!q || lang.name.toLowerCase().includes(q)) {
        list.push({
          id: `lang-${lang.id}`,
          group: "Languages",
          label: `${lang.name} Practice`,
          hint: "Topics",
          to: `/practice/${lang.slug}`,
          icon: Code2
        });
      }
    }

    const matchingTopics = topics
      .filter((t) => !q || `${t.name} ${t.languageId}`.toLowerCase().includes(q))
      .slice(0, q ? 6 : 3);

    for (const topic of matchingTopics) {
      list.push({
        id: `topic-${topic.id}`,
        group: "Topics",
        label: topic.name,
        hint: topic.languageId,
        to: `/practice/${topic.languageId}/${topic.id}`,
        icon: Layers
      });
    }

    const matchingQuestions = questions
      .filter((item) =>
        !q
          ? false
          : `${item.title} ${item.topicName || ""} ${item.language || ""}`.toLowerCase().includes(q)
      )
      .slice(0, 8);

    for (const prob of matchingQuestions) {
      list.push({
        id: `q-${prob.id}`,
        group: "Problems",
        label: prob.title,
        hint: `${prob.difficulty} · ${prob.topicName || prob.language}`,
        to: `/problem/${prob.id}`,
        icon: FileCode2
      });
    }

    return list;
  }, [query, languages, topics, questions]);

  const safeIdx = Math.max(0, Math.min(results.length - 1, activeIdx));

  const runSelection = (item) => {
    if (!item) return;
    navigate(item.to);
    onClose?.();
  };

  return (
    <div
      className="modal-backdrop cf-cmd-backdrop"
      role="dialog"
      aria-modal="true"
      aria-label="Quick command menu"
      onClick={onClose}
    >
      <div className="cf-cmd-card" onClick={(e) => e.stopPropagation()}>
        <div className="cf-cmd-input-row">
          <Search size={16} className="cf-search-icon" aria-hidden="true" />
          <input
            ref={inputRef}
            type="text"
            className="cf-cmd-input"
            placeholder="Jump to problem, topic, language, or page..."
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setActiveIdx(0);
            }}
            onKeyDown={(e) => {
              if (e.key === "ArrowDown") {
                e.preventDefault();
                setActiveIdx((i) => Math.min(results.length - 1, i + 1));
              } else if (e.key === "ArrowUp") {
                e.preventDefault();
                setActiveIdx((i) => Math.max(0, i - 1));
              } else if (e.key === "Enter" && results[safeIdx]) {
                e.preventDefault();
                runSelection(results[safeIdx]);
              }
            }}
          />
          <kbd className="cf-kbd">Esc</kbd>
        </div>

        <div className="cf-cmd-list" role="listbox" aria-label="Search results">
          {results.length > 0 ? (
            results.map((item, idx) => {
              const Icon = item.icon;
              const isSelected = idx === safeIdx;
              return (
                <button
                  key={item.id}
                  type="button"
                  role="option"
                  aria-selected={isSelected}
                  className={`cf-cmd-item ${isSelected ? "is-selected" : ""}`}
                  onMouseEnter={() => setActiveIdx(idx)}
                  onClick={() => runSelection(item)}
                >
                  <span className="cf-cmd-item-left">
                    <Icon size={15} aria-hidden="true" />
                    <span className="cf-cmd-item-label">{item.label}</span>
                  </span>
                  <span className="cf-cmd-item-right">
                    <span className="cf-cmd-item-hint">{item.hint}</span>
                    <ArrowRight size={13} aria-hidden="true" />
                  </span>
                </button>
              );
            })
          ) : (
            <div className="cf-cmd-empty">No matching problems, topics, or pages.</div>
          )}
        </div>
      </div>
    </div>
  );
};

export const CommandMenu = ({ isOpen, ...props }) => {
  if (!isOpen) return null;
  return <CommandMenuInner {...props} />;
};
