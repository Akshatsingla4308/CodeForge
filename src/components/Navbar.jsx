import React, { useCallback, useEffect, useState } from "react";
import { Link, useNavigate, useLocation } from "react-router-dom";
import {
  Code2,
  ListChecks,
  LogOut,
  User,
  ShieldCheck,
  LayoutDashboard,
  ClipboardCheck,
  Bookmark,
  History,
  Menu,
  X,
  ChevronDown,
  PanelLeftClose,
  PanelLeftOpen,
  Search
} from "lucide-react";
import { useAuth } from "../hooks/useAuth";
import { CodeForgeLogo } from "./ui/CodeForgeLogo";
import { DropdownMenu } from "./ui/DropdownMenu";
import { CommandMenu } from "./ui/CommandMenu";

function getPageLabel(pathname) {
  if (pathname.startsWith("/dashboard")) return "Dashboard";
  if (pathname.startsWith("/practice")) return "Practice";
  if (pathname.startsWith("/problems")) return "Problems";
  if (pathname.startsWith("/tests")) return "Tests";
  if (pathname.startsWith("/results")) return "Test Results";
  if (pathname.startsWith("/submissions")) return "Submissions";
  if (pathname.startsWith("/bookmarks")) return "Bookmarks";
  if (pathname.startsWith("/profile")) return "Profile";
  if (pathname.startsWith("/admin")) return "Admin";
  return "CodeForge";
}

export const AppShell = ({
  isAdminUnlocked,
  questions = [],
  languages = [],
  topics = [],
  children,
  footer
}) => {
  const navigate = useNavigate();
  const location = useLocation();
  const { user, logout, isSupabaseConfigured } = useAuth();

  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [openMobilePath, setOpenMobilePath] = useState(null);
  const [commandOpen, setCommandOpen] = useState(false);

  const mobileMenuOpen = openMobilePath === location.pathname;

  const setMobileMenuOpen = useCallback(
    (updater) => {
      setOpenMobilePath((prev) => {
        const cur = prev === location.pathname;
        const next = typeof updater === "function" ? updater(cur) : updater;
        return next ? location.pathname : null;
      });
    },
    [location.pathname]
  );

  const isAdminAuthorized = isSupabaseConfigured
    ? user?.role === "admin"
    : Boolean(isAdminUnlocked);

  useEffect(() => {
    const syncViewport = () => {
      if (typeof window !== "undefined" && window.innerWidth > 1024) {
        setOpenMobilePath(null);
      }
    };
    window.addEventListener("resize", syncViewport);
    return () => window.removeEventListener("resize", syncViewport);
  }, []);

  useEffect(() => {
    if (!user) return undefined;
    const onKeyDown = (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setCommandOpen((o) => !o);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [user]);

  const handleLogout = async () => {
    setMobileMenuOpen(false);
    await logout();
    navigate("/login", { replace: true, state: null });
  };

  const isActive = (path) => {
    if (path === "/tests") {
      return location.pathname.startsWith("/tests") || location.pathname.startsWith("/results");
    }
    return location.pathname.startsWith(path);
  };

  const navItems = [
    { to: "/dashboard", label: "Dashboard", icon: LayoutDashboard },
    { to: "/practice", label: "Practice", icon: Code2 },
    { to: "/problems", label: "Problems", icon: ListChecks },
    { to: "/tests", label: "Tests", icon: ClipboardCheck },
    { to: "/submissions", label: "Submissions", icon: History },
    { to: "/bookmarks", label: "Bookmarks", icon: Bookmark },
    ...(isAdminAuthorized
      ? [{ to: "/admin", label: "Admin", icon: ShieldCheck }]
      : [])
  ];

  // Public Top Navigation (Landing, Sign In, Register)
  if (!user) {
    return (
      <div className="app-container">
        <header className="navbar">
          <div className="navbar-inner">
            <div className="navbar-left">
              <Link to="/" className="nav-brand">
                <CodeForgeLogo size={26} />
              </Link>

              <nav className="nav-links hide-mobile" aria-label="Primary navigation">
                <Link
                  to="/problems"
                  className={`nav-btn ${isActive("/problems") ? "active" : ""}`}
                >
                  Problems
                </Link>
                <Link
                  to="/tests"
                  className={`nav-btn ${isActive("/tests") ? "active" : ""}`}
                >
                  Practice Tests
                </Link>
              </nav>
            </div>

            <nav className="nav-auth" aria-label="Account actions">
              <Link
                to="/login"
                className={`nav-btn ${location.pathname === "/login" || location.pathname === "/signin" ? "active" : ""}`}
              >
                Sign In
              </Link>
              <Link
                to="/register"
                className="btn-primary cf-btn-sm"
              >
                Get Started
              </Link>
            </nav>
          </div>
        </header>

        <main className="cf-main-area">{children}</main>
        {footer}
      </div>
    );
  }

  const userInitial = (user?.name || "S").charAt(0).toUpperCase();

  return (
    <div className="cf-shell">
      {/* Collapsible Left Navigation Sidebar */}
      <aside className={`cf-sidebar ${sidebarCollapsed ? "is-collapsed" : ""}`} aria-label="Primary sidebar">
        <div className="cf-sidebar-head">
          {!sidebarCollapsed && (
            <Link to="/dashboard" className="nav-brand">
              <CodeForgeLogo size={24} />
            </Link>
          )}

          <button
            type="button"
            className="cf-sidebar-toggle"
            onClick={() => setSidebarCollapsed((c) => !c)}
            aria-label={sidebarCollapsed ? "Expand sidebar" : "Collapse sidebar"}
            title={sidebarCollapsed ? "Expand sidebar" : "Collapse sidebar"}
          >
            {sidebarCollapsed ? <PanelLeftOpen size={15} /> : <PanelLeftClose size={15} />}
          </button>
        </div>

        <nav className="cf-sidebar-nav" aria-label="Main navigation">
          {navItems.map((item) => {
            const Icon = item.icon;
            const active = isActive(item.to);
            return (
              <Link
                key={item.to}
                to={item.to}
                title={sidebarCollapsed ? item.label : undefined}
                aria-current={active ? "page" : undefined}
                className={`cf-sidebar-link ${active ? "active" : ""}`}
              >
                <Icon size={16} aria-hidden="true" style={{ flexShrink: 0 }} />
                {!sidebarCollapsed && <span>{item.label}</span>}
              </Link>
            );
          })}
        </nav>
      </aside>

      {/* Main Content Area + Minimal Top Bar */}
      <div className="cf-shell-body">
        <header className="cf-topbar">
          <div style={{ display: "flex", alignItems: "center", gap: "0.75rem" }}>
            <button
              type="button"
              className="mobile-menu-toggle"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-label="Toggle navigation menu"
              aria-expanded={mobileMenuOpen}
            >
              {mobileMenuOpen ? <X size={18} /> : <Menu size={18} />}
            </button>

            <span className="cf-topbar-title">{getPageLabel(location.pathname)}</span>
          </div>

          <div className="nav-auth">
            <button
              type="button"
              className="cf-topbar-search hide-sm"
              onClick={() => setCommandOpen(true)}
              aria-label="Open command menu"
            >
              <Search size={13} aria-hidden="true" />
              <span>Search</span>
              <kbd className="cf-kbd">Ctrl K</kbd>
            </button>

            <DropdownMenu
              trigger={({ open, toggle }) => (
                <button
                  type="button"
                  className="cf-profile-trigger"
                  onClick={toggle}
                  aria-expanded={open}
                  aria-haspopup="menu"
                  aria-label="Account menu"
                >
                  <span className="cf-profile-avatar">{userInitial}</span>
                  <span className="hide-sm">{user.name}</span>
                  <ChevronDown size={13} color="#71717a" aria-hidden="true" />
                </button>
              )}
            >
              {({ close }) => (
                <>
                  <div className="cf-profile-menu-head">
                    <div className="cf-menu-user-name">{user.name}</div>
                    <div className="cf-menu-user-email">{user.email}</div>
                  </div>
                  <Link
                    to="/profile"
                    role="menuitem"
                    className="cf-profile-menu-item"
                    onClick={close}
                  >
                    <User size={14} aria-hidden="true" />
                    <span>Profile</span>
                  </Link>
                  {isAdminAuthorized && (
                    <Link
                      to="/admin"
                      role="menuitem"
                      className="cf-profile-menu-item"
                      onClick={close}
                    >
                      <ShieldCheck size={14} aria-hidden="true" />
                      <span>Admin</span>
                    </Link>
                  )}
                  <div className="cf-menu-divider" />
                  <button
                    type="button"
                    role="menuitem"
                    className="cf-profile-menu-item is-danger"
                    onClick={() => {
                      close();
                      handleLogout();
                    }}
                  >
                    <LogOut size={14} aria-hidden="true" />
                    <span>Sign Out</span>
                  </button>
                </>
              )}
            </DropdownMenu>
          </div>
        </header>

        {/* Mobile Drawer Navigation */}
        {mobileMenuOpen && (
          <nav className="mobile-nav-drawer" aria-label="Mobile navigation">
            {navItems.map((item) => {
              const Icon = item.icon;
              const active = isActive(item.to);
              return (
                <Link
                  key={item.to}
                  to={item.to}
                  className={`cf-sidebar-link ${active ? "active" : ""}`}
                  onClick={() => setMobileMenuOpen(false)}
                >
                  <Icon size={16} aria-hidden="true" />
                  <span>{item.label}</span>
                </Link>
              );
            })}
            <div className="cf-menu-divider" style={{ margin: "0.5rem 0" }} />
            <button
              type="button"
              className="cf-sidebar-link"
              onClick={() => {
                setMobileMenuOpen(false);
                setCommandOpen(true);
              }}
            >
              <Search size={16} aria-hidden="true" />
              <span>Quick Jump</span>
            </button>
            <Link
              to="/profile"
              className={`cf-sidebar-link ${isActive("/profile") ? "active" : ""}`}
              onClick={() => setMobileMenuOpen(false)}
            >
              <User size={16} aria-hidden="true" />
              <span>Profile</span>
            </Link>
            <button
              type="button"
              className="cf-sidebar-link"
              style={{ color: "#f87171", textAlign: "left" }}
              onClick={handleLogout}
            >
              <LogOut size={16} aria-hidden="true" />
              <span>Sign Out</span>
            </button>
          </nav>
        )}

        <main className="cf-main-area">{children}</main>
        {footer}
      </div>

      <CommandMenu
        isOpen={commandOpen}
        onClose={() => setCommandOpen(false)}
        questions={questions}
        languages={languages}
        topics={topics}
      />
    </div>
  );
};

export const Navbar = ({ isAdminUnlocked }) => (
  <AppShell isAdminUnlocked={isAdminUnlocked} />
);
