import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  Mail,
  Calendar,
  CheckCircle2,
  Edit2,
  Check,
  X,
  Play,
  Terminal,
  Hash,
  GraduationCap,
  Trash2
} from "lucide-react";
import { useAuth } from "../hooks/useAuth";
import { useAppStore } from "../store/useAppStore";
import { useDashboardStats } from "../hooks/useDashboardStats";
import { Input, Select } from "./ui/Input";
import { Button } from "./ui/Button";
import { Badge } from "./ui/Badge";

export const Profile = ({ questions = [] }) => {
  const navigate = useNavigate();
  const { user, updateProfile } = useAuth();
  const submissions = useAppStore((s) => s.submissions);
  const testAttempts = useAppStore((s) => s.testAttempts);
  const bookmarks = useAppStore((s) => s.bookmarks);
  const savedCodeMap = useAppStore((s) => s.savedCodeMap);
  const removeCodeDraft = useAppStore((s) => s.removeCodeDraft);
  const addToast = useAppStore((s) => s.addToast);

  const stats = useDashboardStats({ questions, submissions, testAttempts, bookmarks });

  const [isEditing, setIsEditing] = useState(false);
  const [editName, setEditName] = useState(user?.name || "");
  const [editRoll, setEditRoll] = useState(user?.rollNumber || "");
  const [editSemester, setEditSemester] = useState(user?.semester || "3rd Semester");
  const [isSaving, setIsSaving] = useState(false);

  const solvedQuestionObjects = questions.filter((q) =>
    stats.solvedQuestionIds.includes(q.id)
  );
  const savedDraftsList = Object.values(savedCodeMap);
  const userInitial = (user?.name || "S").charAt(0).toUpperCase();

  const handleSaveProfile = async (e) => {
    e.preventDefault();
    if (!editName.trim()) {
      addToast("Full name cannot be empty", "error");
      return;
    }
    setIsSaving(true);
    const res = await updateProfile({
      name: editName,
      rollNumber: editRoll,
      semester: editSemester
    });
    setIsSaving(false);
    if (res.success) {
      setIsEditing(false);
      addToast("Profile updated", "success");
    } else {
      addToast(res.message || "Failed to update profile", "error");
    }
  };

  return (
    <div className="profile-page-container">
      <section className="cf-panel profile-header-card">
        <div className="profile-avatar-row">
          <div className="profile-avatar-badge" aria-hidden="true">
            <span>{userInitial}</span>
          </div>

          <div style={{ flex: 1, minWidth: 0 }}>
            {isEditing ? (
              <form
                onSubmit={handleSaveProfile}
                style={{ display: "flex", flexDirection: "column", gap: "0.65rem", maxWidth: "460px" }}
              >
                <Input
                  type="text"
                  value={editName}
                  onChange={(e) => setEditName(e.target.value)}
                  placeholder="Full Name"
                  autoFocus
                />
                <div className="cf-auth-two-col">
                  <Input
                    type="text"
                    icon={Hash}
                    value={editRoll}
                    onChange={(e) => setEditRoll(e.target.value)}
                    placeholder="Roll Number"
                  />
                  <Select
                    icon={GraduationCap}
                    aria-label="Semester"
                    value={editSemester}
                    onChange={(e) => setEditSemester(e.target.value)}
                  >
                    <option value="1st Semester">1st Semester</option>
                    <option value="2nd Semester">2nd Semester</option>
                    <option value="3rd Semester">3rd Semester</option>
                    <option value="4th Semester">4th Semester</option>
                    <option value="5th Semester">5th Semester</option>
                    <option value="6th Semester">6th Semester</option>
                    <option value="7th Semester">7th Semester</option>
                    <option value="8th Semester">8th Semester</option>
                  </Select>
                </div>
                <div style={{ display: "flex", gap: "0.5rem" }}>
                  <Button type="submit" variant="primary" size="sm" loading={isSaving}>
                    <Check size={14} aria-hidden="true" /> {isSaving ? "Saving..." : "Save"}
                  </Button>
                  <Button
                    variant="secondary"
                    size="sm"
                    onClick={() => setIsEditing(false)}
                  >
                    <X size={14} aria-hidden="true" /> Cancel
                  </Button>
                </div>
              </form>
            ) : (
              <div>
                <div style={{ display: "flex", alignItems: "center", gap: "0.5rem" }}>
                  <h1 className="profile-name">{user?.name || "Student"}</h1>
                  <button
                    type="button"
                    className="btn-icon-subtle"
                    onClick={() => {
                      setEditName(user?.name || "");
                      setEditRoll(user?.rollNumber || "");
                      setEditSemester(user?.semester || "3rd Semester");
                      setIsEditing(true);
                    }}
                    title="Edit Profile"
                    aria-label="Edit Profile"
                  >
                    <Edit2 size={14} />
                  </button>
                </div>

                <div className="profile-meta-row">
                  {user?.email && (
                    <span className="profile-meta-item">
                      <Mail size={13} aria-hidden="true" /> {user.email}
                    </span>
                  )}
                  {user?.rollNumber && (
                    <span className="profile-meta-item">
                      <Hash size={13} aria-hidden="true" /> {user.rollNumber}
                    </span>
                  )}
                  <span className="profile-meta-item">
                    <GraduationCap size={13} aria-hidden="true" /> {user?.semester || "3rd Semester"}
                  </span>
                  {user?.createdAt && (
                    <span className="profile-meta-item">
                      <Calendar size={13} aria-hidden="true" /> Joined {user.createdAt}
                    </span>
                  )}
                </div>
              </div>
            )}
          </div>

          <Link to="/practice" className="btn-primary cf-btn-sm">
            <Play size={13} />
            <span>Practice</span>
          </Link>
        </div>

        <div className="profile-stats-bar">
          <div className="profile-stat-box">
            <span className="profile-stat-num">{stats.solvedCount}</span>
            <span className="profile-stat-lbl">Problems Solved</span>
          </div>
          <div className="profile-stat-box">
            <span className="profile-stat-num">{stats.totalSubmissions}</span>
            <span className="profile-stat-lbl">Submissions</span>
          </div>
          <div className="profile-stat-box">
            <span className="profile-stat-num">{stats.accuracyPercentage}%</span>
            <span className="profile-stat-lbl">Accuracy</span>
          </div>
          <div className="profile-stat-box">
            <span className="profile-stat-num">{stats.completedTestsCount}</span>
            <span className="profile-stat-lbl">Tests Completed</span>
          </div>
        </div>
      </section>

      <div className="profile-body-grid">
        {/* Left: Solved Problems + Saved Drafts */}
        <div style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
          <section className="cf-panel">
            <div className="dashboard-panel-header">
              <h2 className="dashboard-panel-title">Solved Problems ({stats.solvedCount})</h2>
            </div>

            <div className="profile-challenge-list">
              {solvedQuestionObjects.length > 0 ? (
                solvedQuestionObjects.map((q) => (
                  <div key={q.id} className="profile-challenge-item">
                    <div>
                      <div style={{ display: "flex", alignItems: "center", gap: "0.5rem" }}>
                        <h3 className="profile-challenge-title">{q.title}</h3>
                        <span className="badge badge-easy">{q.difficulty}</span>
                      </div>
                      <p className="profile-challenge-desc">{q.topicName || q.language}</p>
                    </div>
                    <button
                      type="button"
                      className="btn-secondary cf-btn-sm"
                      onClick={() => navigate(`/problem/${q.id}`)}
                    >
                      Open
                    </button>
                  </div>
                ))
              ) : (
                <div className="cf-panel-empty-text">
                  No solved problems yet.{" "}
                  <Link to="/problems" className="auth-accent-link">
                    Browse problems
                  </Link>
                </div>
              )}
            </div>
          </section>

          <section className="cf-panel">
            <div className="dashboard-panel-header">
              <h2 className="dashboard-panel-title">Saved Drafts ({savedDraftsList.length})</h2>
            </div>

            <div className="profile-challenge-list">
              {savedDraftsList.length > 0 ? (
                savedDraftsList.map((draft) => {
                  const q = questions.find((item) => item.id === draft.questionId);
                  return (
                    <div key={`${draft.questionId}-${draft.language}`} className="profile-challenge-item">
                      <div>
                        <div className="profile-challenge-title">{q?.title || draft.questionId}</div>
                        <div style={{ fontSize: "0.76rem", color: "var(--text-dim)" }}>
                          {draft.language} &middot; Updated{" "}
                          {new Date(draft.updatedAt).toLocaleString()}
                        </div>
                      </div>
                      <div style={{ display: "flex", gap: "0.4rem" }}>
                        <button
                          type="button"
                          className="btn-secondary cf-btn-sm"
                          onClick={() => navigate(`/problem/${draft.questionId}`)}
                        >
                          Resume
                        </button>
                        <button
                          type="button"
                          className="btn-icon-subtle"
                          onClick={() => {
                            removeCodeDraft(user?.id, {
                              questionId: draft.questionId,
                              language: draft.language
                            });
                            addToast("Draft deleted", "info");
                          }}
                          style={{ color: "#f87171" }}
                          title="Delete draft"
                          aria-label="Delete draft"
                        >
                          <Trash2 size={13} />
                        </button>
                      </div>
                    </div>
                  );
                })
              ) : (
                <div className="cf-panel-empty-text">
                  No saved drafts yet. Use Save Draft in the coding workspace.
                </div>
              )}
            </div>
          </section>
        </div>

        {/* Right: Recent Submissions Timeline */}
        <section className="cf-panel">
          <div className="dashboard-panel-header">
            <h2 className="dashboard-panel-title">Recent Submissions</h2>
            <Link to="/submissions" className="dashboard-link-sub">
              View All
            </Link>
          </div>

          <div className="profile-activity-timeline">
            {submissions.length > 0 ? (
              submissions.slice(0, 10).map((sub) => (
                <div key={sub.id} className="profile-timeline-node">
                  <div
                    className="timeline-badge-marker"
                    style={{
                      color: sub.passed ? "#22c55e" : "#a1a1aa"
                    }}
                  >
                    {sub.passed ? <CheckCircle2 size={13} /> : <Terminal size={13} />}
                  </div>

                  <div className="timeline-node-content">
                    <div>
                      <span style={{ fontWeight: 500, color: "var(--text-main)", fontSize: "0.84rem" }}>
                        {sub.questionTitle || sub.questionId}
                      </span>
                      <div style={{ display: "flex", alignItems: "center", gap: "0.45rem", marginTop: "0.2rem" }}>
                        <Badge tone="lang">{sub.language}</Badge>
                        <span style={{ fontSize: "0.76rem", color: sub.passed ? "#4ade80" : "#f87171" }}>
                          {sub.status} ({sub.passedCount}/{sub.totalCount})
                        </span>
                      </div>
                    </div>
                    <span style={{ fontSize: "0.74rem", color: "var(--text-dim)", whiteSpace: "nowrap" }}>
                      {new Date(sub.createdAt).toLocaleDateString()}
                    </span>
                  </div>
                </div>
              ))
            ) : (
              <div className="cf-panel-empty-text">No submissions recorded yet.</div>
            )}
          </div>
        </section>
      </div>
    </div>
  );
};
