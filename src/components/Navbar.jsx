import React, { useState } from "react";
import { Link, useNavigate, useLocation } from "react-router-dom";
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
  Database
} from "lucide-react";
import { useAuth } from "../hooks/useAuth";

export const Navbar = ({ isAdminUnlocked }) => {
  const navigate = useNavigate();
  const location = useLocation();
  const { user, logout, isSupabaseConfigured } = useAuth();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleLogout = async () => {
    setMobileMenuOpen(false);
    await logout();
    navigate("/login", { replace: true, state: null });
  };

  const isActive = (path) => {
    if (path === "/" && location.pathname === "/") return true;
    if (path !== "/" && location.pathname.startsWith(path)) return true;
    return false;
  };

  const navItems = user
    ? [
        { to: "/dashboard", label: "Dashboard", icon: LayoutDashboard },
        { to: "/practice", label: "Practice", icon: Code2 },
        { to: "/tests", label: "Practice Tests", icon: ClipboardCheck },
        { to: "/submissions", label: "Submissions", icon: History },
        { to: "/bookmarks", label: "Bookmarks", icon: Bookmark },
        { to: "/profile", label: "Profile", icon: User },
        {
          to: "/admin",
          label: "Admin",
          icon: isAdminUnlocked ? Unlock : Lock,
          iconColor: isAdminUnlocked ? "#22c55e" : "#ff6a00"
        }
      ]
    : [
        { to: "/", label: "Home" },
        { to: "/login", label: "Sign In" },
        { to: "/register", label: "Register" }
      ];

  return (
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
            <Terminal size={20} strokeWidth={2.5} />
          </div>
          <div className="brand-title">
            Code<span>Forge</span>
          </div>
        </Link>
      </div>

      {/* Desktop Navigation Links */}
      <nav className="nav-links" aria-label="Main navigation">
        {navItems.map((item) => {
          const Icon = item.icon;
          return (
            <Link
              key={item.to}
              to={item.to}
              className={`nav-btn ${isActive(item.to) ? "active" : ""}`}
            >
              {Icon && <Icon size={15} color={item.iconColor} />}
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
          <Database size={12} color={isSupabaseConfigured ? "#22c55e" : "#eab308"} />
          <span>{isSupabaseConfigured ? "Supabase Live" : "Local Preview"}</span>
        </span>

        {user ? (
          <div style={{ display: "flex", alignItems: "center", gap: "0.65rem" }}>
            <Link to="/profile" className="user-tag" style={{ textDecoration: "none" }}>
              <span className="user-tag-dot" />
              <User size={14} />
              <span className="user-name-label">{user.name}</span>
            </Link>

            <button
              type="button"
              className="btn-secondary"
              onClick={handleLogout}
              style={{ padding: "0.45rem 0.85rem", fontSize: "0.85rem" }}
              title="Sign out of account"
            >
              <LogOut size={15} />
              <span className="hide-sm">Sign Out</span>
            </button>
          </div>
        ) : (
          <div style={{ display: "flex", alignItems: "center", gap: "0.5rem" }}>
            <Link to="/login" className="btn-secondary" style={{ padding: "0.45rem 0.9rem", textDecoration: "none" }}>
              <LogIn size={15} />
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
                {Icon && <Icon size={16} color={item.iconColor} />}
                {item.label}
              </Link>
            );
          })}
        </div>
      )}
    </header>
  );
};
