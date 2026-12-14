import React, { useCallback, useEffect, useRef, useState } from "react";
import { Link, useNavigate, useLocation } from "react-router-dom";
import {
  Terminal,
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
  PanelLeftOpen
} from "lucide-react";
import { useAuth } from "../hooks/useAuth";

function getPageLabel(pathname) {
  if (pathname.startsWith("/dashboard")) return "Dashboard";
  if (pathname.startsWith("/practice")) return "Practice Curriculum";
  if (pathname.startsWith("/problems")) return "Problem Archive";
  if (pathname.startsWith("/tests")) return "Practice Examinations";
  if (pathname.startsWith("/results")) return "Examination Report";
  if (pathname.startsWith("/submissions")) return "Submissions";
  if (pathname.startsWith("/bookmarks")) return "Bookmarks";
  if (pathname.startsWith("/profile")) return "Profile & Settings";
  if (pathname.startsWith("/admin")) return "Admin Portal";
  return "CodeForge";
}

export const AppShell = ({ isAdminUnlocked, children, footer }) => {
  const navigate = useNavigate();
  const location = useLocation();
  const { user, logout, isSupabaseConfigured } = useAuth();

  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [openMobilePath, setOpenMobilePath] = useState(null);
  const [openProfilePath, setOpenProfilePath] = useState(null);
  const profileRef = useRef(null);

  const mobileMenuOpen = openMobilePath === location.pathname;
  const profileMenuOpen = openProfilePath === location.pathname;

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

  const setProfileMenuOpen = useCallback(
    (updater) => {
      setOpenProfilePath((prev) => {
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
    if (!profileMenuOpen) return undefined;
    const onKeyDown = (e) => {
      if (e.key === "Escape") setOpenProfilePath(null);
    };
    const onPointerDown = (e) => {
      if (profileRef.current && !profileRef.current.contains(e.target)) {
        setOpenProfilePath(null);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    window.addEventListener("pointerdown", onPointerDown);
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      window.removeEventListener("pointerdown", onPointerDown);
    };
  }, [profileMenuOpen]);

  const handleLogout = async () => {
    setMobileMenuOpen(false);
    setProfileMenuOpen(false);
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
    { to: "/practice", label: "Languages", icon: Code2 },
    { to: "/problems", label: "Questions", icon: ListChecks },
    { to: "/tests", label: "Practice Tests", icon: ClipboardCheck },
    { to: "/submissions", label: "Submissions", icon: History },
    { to: "/bookmarks", label: "Bookmarks", icon: Bookmark },
    ...(isAdminAuthorized
      ? [{ to: "/admin", label: "Admin", icon: ShieldCheck }]
      : [])
  ];

  // Public Top Navbar (Landing, Sign In, Register, or logged-out routes)
  if (!user) {
    return (
      <div className="app-container">
        <header className="navbar">
          <Link to="/" className="nav-brand">
            <div className="logo-badge">
              <Terminal size={16} strokeWidth={2.4} aria-hidden="true" />
            </div>
            <div className="brand-title">
              Code<span>Forge</span>
            </div>
          </Link>

          <nav className="nav-auth" aria-label="Public navigation">
            <span
              className="cf-status-dot-pill hide-sm"
              title={
                isSupabaseConfigured
                  ? "Supabase Authentication & Database Connected"
                  : "Local Preview Mode"
              }
            >
              <span
                className="cf-status-dot"
                style={{ background: isSupabaseConfigured ? "var(--green)" : "var(--amber)" }}
              />
              {isSupabaseConfigured ? "Supabase Live" : "Local Preview"}
            </span>
            <Link to="/login" className="nav-btn">
              Sign In
            </Link>
            <Link to="/register" className="btn-primary" style={{ padding: "0.38rem 0.85rem", fontSize: "0.82rem" }}>
              Get Started
            </Link>
          </nav>
        </header>

        <main style={{ display: "flex", flexDirection: "column", flex: 1 }}>{children}</main>
        {footer}
      </div>
    );
  }

  const userInitial = (user?.name || "S").charAt(0).toUpperCase();

  return (
    <div className="cf-shell">
      {/* Desktop Collapsible Linear Sidebar */}
      <aside className={`cf-sidebar ${sidebarCollapsed ? "is-collapsed" : ""}`} aria-label="Primary sidebar">
        <div className="cf-sidebar-head">
          {!sidebarCollapsed && (
            <Link to="/dashboard" className="nav-brand">
              <div className="logo-badge">
                <Terminal size={16} strokeWidth={2.4} aria-hidden="true" />
              </div>
              <div className="brand-title">
                Code<span>Forge</span>
              </div>
            </Link>
          )}

          <button
            type="button"
            className="cf-sidebar-toggle"
            onClick={() => setSidebarCollapsed((c) => !c)}
            aria-label={sidebarCollapsed ? "Expand sidebar" : "Collapse sidebar"}
            title={sidebarCollapsed ? "Expand sidebar" : "Collapse sidebar"}
          >
            {sidebarCollapsed ? <PanelLeftOpen size={16} /> : <PanelLeftClose size={16} />}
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

        <div className="cf-sidebar-foot">
          {!sidebarCollapsed && (
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: "0.45rem",
                padding: "0.25rem 0.5rem",
                fontSize: "0.74rem",
                color: "var(--text-dim)"
              }}
              title={
                isSupabaseConfigured
                  ? "Connected to live Supabase PostgreSQL & Auth"
                  : "Running in Local Preview mode"
              }
            >
              <span
                className="cf-status-dot"
                style={{ background: isSupabaseConfigured ? "var(--green)" : "var(--amber)" }}
              />
              <span>{isSupabaseConfigured ? "Supabase Live" : "Local Preview"}</span>
            </div>
          )}
        </div>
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

            <span style={{ fontSize: "0.86rem", fontWeight: 500, color: "var(--text-muted)" }}>
              {getPageLabel(location.pathname)}
            </span>
          </div>

          <div className="nav-auth">
            <div className="cf-profile-wrap" ref={profileRef}>
              <button
                type="button"
                className="cf-profile-trigger"
                onClick={() => setProfileMenuOpen((p) => !p)}
                aria-expanded={profileMenuOpen}
                aria-haspopup="menu"
                aria-label="Account menu"
              >
                <span className="cf-profile-avatar">{userInitial}</span>
                <span className="hide-sm">{user.name}</span>
                <ChevronDown size={13} color="#71717a" aria-hidden="true" />
              </button>

              {profileMenuOpen && (
                <div className="cf-profile-menu" role="menu">
                  <div className="cf-profile-menu-head">
                    <div style={{ fontWeight: 600, fontSize: "0.82rem", color: "#fafafa" }}>
                      {user.name}
                    </div>
                    <div style={{ fontSize: "0.72rem", color: "#71717a", overflow: "hidden", textOverflow: "ellipsis" }}>
                      {user.email}
                    </div>
                  </div>
                  <Link
                    to="/profile"
                    role="menuitem"
                    className="cf-profile-menu-item"
                    onClick={() => setProfileMenuOpen(false)}
                  >
                    <User size={14} aria-hidden="true" />
                    <span>Profile &amp; Settings</span>
                  </Link>
                  {isAdminAuthorized && (
                    <Link
                      to="/admin"
                      role="menuitem"
                      className="cf-profile-menu-item"
                      onClick={() => setProfileMenuOpen(false)}
                    >
                      <ShieldCheck size={14} aria-hidden="true" />
                      <span>Admin Portal</span>
                    </Link>
                  )}
                  <button
                    type="button"
                    role="menuitem"
                    className="cf-profile-menu-item is-danger"
                    onClick={handleLogout}
                  >
                    <LogOut size={14} aria-hidden="true" />
                    <span>Sign Out</span>
                  </button>
                </div>
              )}
            </div>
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
            <div style={{ height: "1px", background: "var(--border)", margin: "0.5rem 0" }} />
            <Link
              to="/profile"
              className={`cf-sidebar-link ${isActive("/profile") ? "active" : ""}`}
              onClick={() => setMobileMenuOpen(false)}
            >
              <User size={16} aria-hidden="true" />
              <span>Profile &amp; Settings</span>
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

        <main style={{ display: "flex", flexDirection: "column", flex: 1 }}>{children}</main>
        {footer}
      </div>
    </div>
  );
};

export const Navbar = ({ isAdminUnlocked }) => (
  <AppShell isAdminUnlocked={isAdminUnlocked} />
);
