import React, { useState, useEffect, useRef, useMemo } from "react";
import { NavLink, Link, useNavigate, useLocation } from "react-router-dom";
import {
  LayoutDashboard,
  Code2,
  BookOpen,
  ClipboardCheck,
  History,
  FileCode2,
  Bookmark,
  Shield,
  LogOut,
  User,
  Search,
  ChevronUp,
  Menu,
  X,
  PanelLeftClose,
  PanelLeftOpen
} from "lucide-react";
import { useAuth } from "../hooks/useAuth";
import { useAppStore } from "../store/useAppStore";
import { LANGUAGES, TOPICS } from "../data/curriculum";
import { CodeForgeLogo } from "./ui/CodeForgeLogo";

const STORAGE_COLLAPSE_KEY = "cf_sidebar_collapsed";

function getInitials(name = "") {
  const parts = String(name || "").trim().split(/\s+/).filter(Boolean);
  if (parts.length >= 2) return `${parts[0][0]}${parts[1][0]}`.toUpperCase();
  if (parts[0]) return parts[0].slice(0, 2).toUpperCase();
  return "CF";
}

function resolvePageBreadcrumb(pathname) {
  if (pathname === "/dashboard") return "Dashboard";
  if (pathname.startsWith("/practice/")) {
    const parts = pathname.split("/").filter(Boolean);
    const langNames = {
      java: "Java",
      python: "Python",
      cpp: "C++",
      c: "C",
      javascript: "JavaScript"
    };
    const langLabel = langNames[(parts[1] || "java").toLowerCase()] || parts[1] || "Java";
    if (parts.length >= 3) return `Practice / ${langLabel} / Topic`;
    return `Practice / ${langLabel}`;
  }
  if (pathname === "/practice") return "Practice";
  if (pathname === "/problems") return "Problems";
  if (pathname === "/tests/history") return "Test History";
  if (pathname.startsWith("/tests")) return "Practice Tests";
  if (pathname.startsWith("/results")) return "Test Results";
  if (pathname === "/submissions") return "Submissions";
  if (pathname === "/bookmarks") return "Bookmarks";
  if (pathname === "/profile") return "Profile";
  if (pathname === "/admin") return "Admin";
  return "CodeForge";
}

const CommandMenuInner = ({
  onClose,
  questions = [],
  topics = TOPICS,
  onSelectQuestion,
  onSelectTopic
}) => {
  const [query, setQuery] = useState("");
  const [selectedIndex, setSelectedIndex] = useState(0);
  const inputRef = useRef(null);

  useEffect(() => {
    const t = setTimeout(() => inputRef.current?.focus(), 20);
    return () => clearTimeout(t);
  }, []);

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    const matchedProblems = (q
      ? questions.filter(
          (item) =>
            item.title.toLowerCase().includes(q) ||
            (item.topicName || "").toLowerCase().includes(q) ||
            (item.subtopic || "").toLowerCase().includes(q) ||
            (item.language || "").toLowerCase().includes(q)
        )
      : questions
    ).slice(0, 8);

    const matchedTopics = q
      ? topics.filter((t) => t.name.toLowerCase().includes(q)).slice(0, 4)
      : [];

    return [
      ...matchedTopics.map((t) => ({ kind: "topic", item: t })),
      ...matchedProblems.map((p) => ({ kind: "question", item: p }))
    ];
  }, [query, questions, topics]);

  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === "Escape") {
        onClose();
      } else if (e.key === "ArrowDown") {
        e.preventDefault();
        setSelectedIndex((i) => Math.min(results.length - 1, i + 1));
      } else if (e.key === "ArrowUp") {
        e.preventDefault();
        setSelectedIndex((i) => Math.max(0, i - 1));
      } else if (e.key === "Enter" && results[selectedIndex]) {
        e.preventDefault();
        const picked = results[selectedIndex];
        if (picked.kind === "topic") onSelectTopic?.(picked.item);
        else onSelectQuestion?.(picked.item);
        onClose();
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [results, selectedIndex, onClose, onSelectQuestion, onSelectTopic]);

  return (
    <div className="cmd-backdrop" role="dialog" aria-modal="true" aria-label="Quick search" onClick={onClose}>
      <div className="cmd-modal" onClick={(e) => e.stopPropagation()}>
        <div className="cmd-input-wrap">
          <Search size={15} color="#71717a" aria-hidden="true" />
          <input
            ref={inputRef}
            className="cmd-input"
            placeholder="Jump to problem or topic..."
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setSelectedIndex(0);
            }}
          />
          <kbd className="cmd-kbd">ESC</kbd>
        </div>
        <div className="cmd-list">
          {results.length === 0 ? (
            <div style={{ padding: "1.5rem", textAlign: "center", color: "var(--text-dim)", fontSize: "0.84rem" }}>
              No matching problems or topics found.
            </div>
          ) : (
            results.map((entry, idx) => {
              const active = idx === selectedIndex;
              if (entry.kind === "topic") {
                return (
                  <button
                    key={`t-${entry.item.id}`}
                    type="button"
                    className={`cmd-item ${active ? "active" : ""}`}
                    onClick={() => {
                      onSelectTopic?.(entry.item);
                      onClose();
                    }}
                  >
                    <BookOpen size={14} aria-hidden="true" />
                    <span className="cmd-item-title">{entry.item.name}</span>
                    <span className="cmd-item-meta">Topic</span>
                  </button>
                );
              }
              return (
                <button
                  key={`q-${entry.item.id}`}
                  type="button"
                  className={`cmd-item ${active ? "active" : ""}`}
                  onClick={() => {
                    onSelectQuestion?.(entry.item);
                    onClose();
                  }}
                >
                  <Code2 size={14} aria-hidden="true" />
                  <span className="cmd-item-title">{entry.item.title}</span>
                  <span className="cmd-item-meta">
                    {entry.item.language} &middot; {entry.item.difficulty}
                  </span>
                </button>
              );
            })
          )}
        </div>
      </div>
    </div>
  );
};

export const CommandMenu = ({ isOpen, ...props }) =>
  isOpen ? <CommandMenuInner {...props} /> : null;

export const AppShell = ({
  children,
  isAdminUnlocked = false,
  questions = [],
  languages = LANGUAGES,
  topics = TOPICS,
  footer = null
}) => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const sidebarOpen = useAppStore((s) => s.sidebarOpen);
  const setSidebarOpen = useAppStore((s) => s.setSidebarOpen);

  const [collapsed, setCollapsed] = useState(() => {
    try {
      return localStorage.getItem(STORAGE_COLLAPSE_KEY) === "1";
    } catch {
      return false;
    }
  });
  const [accountOpen, setAccountOpen] = useState(false);
  const [cmdOpen, setCmdOpen] = useState(false);
  const accountRef = useRef(null);

  const canAccessAdmin = Boolean(user && (user.role === "admin" || isAdminUnlocked));

  const navGroups = useMemo(() => {
    const groups = [
      {
        title: "Learn",
        items: [
          { to: "/dashboard", label: "Dashboard", icon: LayoutDashboard, end: true },
          { to: "/practice", label: "Practice", icon: Code2, end: false },
          { to: "/problems", label: "Problems", icon: BookOpen, end: true }
        ]
      },
      {
        title: "Assess",
        items: [
          { to: "/tests", label: "Practice Tests", icon: ClipboardCheck, end: true },
          { to: "/tests/history", label: "Test History", icon: History, end: true }
        ]
      },
      {
        title: "Personal",
        items: [
          { to: "/submissions", label: "Submissions", icon: FileCode2, end: true },
          { to: "/bookmarks", label: "Bookmarks", icon: Bookmark, end: true }
        ]
      }
    ];
    if (canAccessAdmin) {
      groups.push({
        title: "Manage",
        items: [{ to: "/admin", label: "Admin", icon: Shield, end: true }]
      });
    }
    return groups;
  }, [canAccessAdmin]);

  const toggleCollapse = () => {
    setCollapsed((prev) => {
      const next = !prev;
      try {
        localStorage.setItem(STORAGE_COLLAPSE_KEY, next ? "1" : "0");
      } catch {
        // ignore storage errors
      }
      return next;
    });
  };

  useEffect(() => {
    const handleGlobalKeys = (e) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setCmdOpen((v) => !v);
      } else if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "b" && user) {
        e.preventDefault();
        toggleCollapse();
      }
    };
    window.addEventListener("keydown", handleGlobalKeys);
    return () => window.removeEventListener("keydown", handleGlobalKeys);
  }, [user]);

  useEffect(() => {
    if (!accountOpen) return;
    const onOutside = (e) => {
      if (accountRef.current && !accountRef.current.contains(e.target)) {
        setAccountOpen(false);
      }
    };
    document.addEventListener("mousedown", onOutside);
    return () => document.removeEventListener("mousedown", onOutside);
  }, [accountOpen]);

  const handleLogout = async () => {
    setAccountOpen(false);
    setSidebarOpen(false);
    await logout();
    navigate("/");
  };

  // Public Minimal Top Navbar (Landing / Login / Signup)
  if (!user) {
    return (
      <div className="app-container">
        <header className="navbar">
          <div className="navbar-inner">
            <div className="navbar-left">
              <Link to="/" className="nav-brand" aria-label="CodeForge Home">
                <CodeForgeLogo size={24} />
              </Link>
              <nav className="nav-links hide-mobile" aria-label="Primary navigation">
                <Link to="/problems" className="nav-btn">Problems</Link>
                <Link to="/tests" className="nav-btn">Practice Tests</Link>
              </nav>
            </div>

            <div className="nav-auth">
              <Link to="/login" className="btn-secondary cf-btn-sm">
                Sign In
              </Link>
              <Link to="/register" className="btn-primary cf-btn-sm">
                Get Started
              </Link>
            </div>
          </div>
        </header>

        <main className="cf-content-wrap">{children}</main>
        {footer}
      </div>
    );
  }

  const renderSidebarContent = (isMobileDrawer = false) => {
    const isRail = !isMobileDrawer && collapsed;
    return (
      <>
        <div className="cf-sidebar-head">
          <Link to="/dashboard" aria-label="CodeForge Dashboard">
            <CodeForgeLogo size={24} showWordmark={!isRail} />
          </Link>
          {isMobileDrawer ? (
            <button
              type="button"
              className="cf-collapse-btn"
              onClick={() => setSidebarOpen(false)}
              aria-label="Close navigation drawer"
            >
              <X size={16} />
            </button>
          ) : (
            <button
              type="button"
              className="cf-collapse-btn"
              onClick={toggleCollapse}
              aria-label={isRail ? "Expand sidebar" : "Collapse sidebar"}
              title={isRail ? "Expand sidebar (Ctrl+B)" : "Collapse sidebar (Ctrl+B)"}
            >
              {isRail ? <PanelLeftOpen size={15} /> : <PanelLeftClose size={15} />}
            </button>
          )}
        </div>

        <nav className="cf-sidebar-scroll" aria-label="Sidebar navigation">
          {navGroups.map((group) => (
            <div key={group.title} className="cf-nav-group">
              <div className="cf-nav-group-title">{group.title}</div>
              {group.items.map((item) => {
                const Icon = item.icon;
                return (
                  <NavLink
                    key={item.to}
                    to={item.to}
                    end={item.end}
                    className={({ isActive }) => `cf-nav-link ${isActive ? "active" : ""}`}
                    title={isRail ? item.label : undefined}
                    onClick={() => {
                      if (isMobileDrawer) setSidebarOpen(false);
                    }}
                  >
                    <Icon size={16} aria-hidden="true" />
                    <span className="cf-nav-label">{item.label}</span>
                  </NavLink>
                );
              })}
            </div>
          ))}
        </nav>

        <div className="cf-sidebar-footer" ref={isMobileDrawer ? undefined : accountRef}>
          {accountOpen && (
            <div className="cf-account-popover" role="menu">
              <button
                type="button"
                className="cf-account-pop-btn"
                role="menuitem"
                onClick={() => {
                  setAccountOpen(false);
                  navigate("/profile");
                }}
              >
                <User size={14} aria-hidden="true" />
                <span>Profile & Settings</span>
              </button>
              <button
                type="button"
                className="cf-account-pop-btn danger"
                role="menuitem"
                onClick={handleLogout}
              >
                <LogOut size={14} aria-hidden="true" />
                <span>Sign Out</span>
              </button>
            </div>
          )}

          <button
            type="button"
            className="cf-account-trigger"
            onClick={() => setAccountOpen((v) => !v)}
            aria-expanded={accountOpen}
            aria-label="Account menu"
            title={isRail ? user.name || user.email : undefined}
          >
            <span className="cf-account-avatar">{getInitials(user.name)}</span>
            <span className="cf-account-meta">
              <span className="cf-account-name">{user.name || "Student"}</span>
              <span className="cf-account-sub">{user.rollNumber || user.email}</span>
            </span>
            <ChevronUp size={14} color="#71717a" className="cf-account-chev" aria-hidden="true" />
          </button>
        </div>
      </>
    );
  };

  return (
    <div className="cf-shell">
      <aside className={`cf-sidebar ${collapsed ? "is-collapsed" : ""}`}>
        {renderSidebarContent(false)}
      </aside>

      {sidebarOpen && (
        <div
          className="cf-mobile-backdrop"
          onClick={() => setSidebarOpen(false)}
          role="presentation"
        >
          <aside className="cf-mobile-drawer" onClick={(e) => e.stopPropagation()}>
            {renderSidebarContent(true)}
          </aside>
        </div>
      )}

      <div className="cf-main">
        <header className="cf-topbar">
          <div className="cf-topbar-left">
            <button
              type="button"
              className="cf-mobile-menu-btn"
              onClick={() => setSidebarOpen(true)}
              aria-label="Open navigation menu"
            >
              <Menu size={16} />
            </button>
            <span className="cf-topbar-title">{resolvePageBreadcrumb(location.pathname)}</span>
          </div>

          <button
            type="button"
            className="cf-topbar-search"
            onClick={() => setCmdOpen(true)}
            aria-label="Open quick search"
          >
            <Search size={13} aria-hidden="true" />
            <span className="hide-mobile">Search problems or topics...</span>
            <kbd className="cmd-kbd">Ctrl+K</kbd>
          </button>
        </header>

        <main className="cf-content-wrap">{children}</main>
        {footer}
      </div>

      <CommandMenu
        isOpen={cmdOpen}
        onClose={() => setCmdOpen(false)}
        questions={questions}
        topics={topics}
        onSelectQuestion={(q) => navigate(`/problem/${q.id}`)}
        onSelectTopic={(t) => {
          const langObj = languages.find((l) => l.id === t.languageId);
          navigate(`/practice/${langObj?.slug || "java"}/${t.slug || t.id}`);
        }}
      />
    </div>
  );
};

export const Navbar = AppShell;
