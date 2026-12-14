import React, { useState } from "react";
import { Link, useNavigate, useLocation } from "react-router-dom";
import { motion, useReducedMotion } from "motion/react";
import {
  Terminal,
  Code2,
  LogIn,
  LogOut,
  User,
  Lock,
  Unlock,
  LayoutDashboard,
  ClipboardCheck,
  Bookmark,
  History,
  Menu,
  X,
  Database,
  MoreHorizontal
} from "lucide-react";
import { useAuth } from "../hooks/useAuth";

// Floating pill & dock navigation adapted from Corbel by Code and Chill
// https://codeandchill.store/templates/corbel
const EXPO = [0.16, 1, 0.3, 1];

export const Navbar = ({ isAdminUnlocked, isEditorWorkspace = false }) => {
  const navigate = useNavigate();
  const location = useLocation();
  const reduce = useReducedMotion();
  const { user, logout, isSupabaseConfigured } = useAuth();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleLogout = async () => {
    setMobileMenuOpen(false);
    await logout();
    navigate("/login", { replace: true, state: null });
  };

  const isActive = (path) => {
    if (path === "/" && location.pathname === "/") return true;
    if (path === "/practice" && (location.pathname.startsWith("/practice") || location.pathname.startsWith("/problems"))) {
      return true;
    }
    if (path === "/tests" && (location.pathname.startsWith("/tests") || location.pathname.startsWith("/results"))) {
      return true;
    }
    if (path !== "/" && location.pathname.startsWith(path)) return true;
    return false;
  };

  const navItems = user
    ? [
        { to: "/dashboard", label: "Dashboard", title: "Student Analytics Dashboard", icon: LayoutDashboard },
        { to: "/practice", label: "Practice", title: "Languages, Topics & Problems", icon: Code2 },
        { to: "/tests", label: "Practice Tests", title: "Timed Practice Examinations", icon: ClipboardCheck },
        { to: "/submissions", label: "Submissions", title: "Submission History & Verdict Logs", icon: History },
        { to: "/bookmarks", label: "Bookmarks", title: "Saved Questions & Notes", icon: Bookmark },
        { to: "/profile", label: "Profile", title: "Profile & Account Settings", icon: User },
        {
          to: "/admin",
          label: "Admin",
          title: "Question Bank Authoring Portal",
          icon: isAdminUnlocked ? Unlock : Lock,
          iconColor: isAdminUnlocked ? "#22c55e" : "#ff6a00"
        }
      ]
    : [
        { to: "/", label: "Home", title: "CodeForge Overview" },
        { to: "/login", label: "Sign In", title: "Sign in to CodeForge" },
        { to: "/register", label: "Register", title: "Create Student Account" }
      ];

  const mobileDockItems = [
    { to: "/dashboard", label: "Home", icon: LayoutDashboard },
    { to: "/practice", label: "Practice", icon: Code2 },
    { to: "/tests", label: "Tests", icon: ClipboardCheck },
    { to: "/bookmarks", label: "Saved", icon: Bookmark }
  ];

  return (
    <>
      <header className="navbar">
        <div style={{ display: "flex", alignItems: "center", gap: "0.75rem" }}>
          {user && (
            <button
              type="button"
              className="mobile-menu-toggle"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-label="Toggle navigation menu"
              aria-expanded={mobileMenuOpen}
            >
              {mobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          )}

          <Link to={user ? "/dashboard" : "/"} className="nav-brand">
            <div className="logo-badge">
              <Terminal size={19} strokeWidth={2.5} />
            </div>
            <div className="brand-title">
              Code<span>Forge</span>
            </div>
          </Link>
        </div>

        {/* Desktop Floating Pill Navigation */}
        <nav className="nav-links nav-links-pill-shell" aria-label="Main navigation">
          {navItems.map((item) => {
            const Icon = item.icon;
            const active = isActive(item.to);
            return (
              <Link
                key={item.to}
                to={item.to}
                title={item.title || item.label}
                aria-current={active ? "page" : undefined}
                className={`nav-btn ${active ? "active" : ""}`}
              >
                {active && (
                  <motion.span
                    layoutId="cf-nav-active-pill"
                    className="nav-active-pill-bg"
                    transition={reduce ? { duration: 0 } : { duration: 0.36, ease: EXPO }}
                  />
                )}
                {Icon && <Icon size={14} color={item.iconColor} aria-hidden="true" />}
                {item.label}
              </Link>
            );
          })}
        </nav>

        {/* Auth & Backend Status Controls */}
        <div className="nav-auth">
          <span
            className="backend-status-pill"
            title={
              isSupabaseConfigured
                ? "Connected to Supabase Auth & PostgreSQL"
                : "Supabase credentials not set in .env — running in honest Local Evaluation Preview mode"
            }
          >
            <Database size={12} color={isSupabaseConfigured ? "#22c55e" : "#eab308"} aria-hidden="true" />
            <span>{isSupabaseConfigured ? "Supabase Live" : "Local Preview"}</span>
          </span>

          {user ? (
            <div style={{ display: "flex", alignItems: "center", gap: "0.55rem" }}>
              <Link
                to="/profile"
                className="user-tag"
                style={{ textDecoration: "none" }}
                title="Open Profile & Account Settings"
              >
                <span className="user-tag-dot" />
                <User size={13} aria-hidden="true" />
                <span className="user-name-label">{user.name}</span>
              </Link>

              <button
                type="button"
                className="btn-secondary"
                onClick={handleLogout}
                style={{ padding: "0.4rem 0.68rem", fontSize: "0.8rem" }}
                title="Sign out of account"
              >
                <LogOut size={14} aria-hidden="true" />
                <span className="hide-sm">Sign Out</span>
              </button>
            </div>
          ) : (
            <div style={{ display: "flex", alignItems: "center", gap: "0.5rem" }}>
              <Link to="/login" className="btn-secondary" style={{ padding: "0.45rem 0.9rem", textDecoration: "none" }}>
                <LogIn size={15} aria-hidden="true" />
                <span>Sign In</span>
              </Link>
              <Link to="/register" className="btn-primary" style={{ padding: "0.45rem 0.9rem", textDecoration: "none" }}>
                <span>Register</span>
              </Link>
            </div>
          )}
        </div>

        {/* Responsive Mobile Navigation Drawer */}
        {mobileMenuOpen && (
          <div className="mobile-nav-drawer">
            {navItems.map((item) => {
              const Icon = item.icon;
              return (
                <Link
                  key={item.to}
                  to={item.to}
                  className={`nav-btn ${isActive(item.to) ? "active" : ""}`}
                  onClick={() => setMobileMenuOpen(false)}
                >
                  {Icon && <Icon size={16} color={item.iconColor} aria-hidden="true" />}
                  {item.label}
                </Link>
              );
            })}
          </div>
        )}
      </header>

      {/* Compact Floating Bottom Navigation Dock on Mobile (hidden on editor/exam views so action buttons stay clear) */}
      {user && !isEditorWorkspace && (
        <div className="cf-mobile-dock-wrap">
          <nav className="cf-mobile-dock" aria-label="Quick navigation dock">
            {mobileDockItems.map((item) => {
              const Icon = item.icon;
              const active = isActive(item.to);
              return (
                <Link
                  key={item.to}
                  to={item.to}
                  title={item.label}
                  aria-current={active ? "page" : undefined}
                  className={`cf-dock-item ${active ? "is-active" : ""}`}
                >
                  <Icon size={16} aria-hidden="true" />
                  <span>{item.label}</span>
                </Link>
              );
            })}
            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-expanded={mobileMenuOpen}
              aria-label="More pages"
              title="Submissions, Profile & Admin"
              className={`cf-dock-item ${mobileMenuOpen ? "is-active" : ""}`}
            >
              <MoreHorizontal size={16} aria-hidden="true" />
              <span>More</span>
            </button>
          </nav>
        </div>
      )}
    </>
  );
};
