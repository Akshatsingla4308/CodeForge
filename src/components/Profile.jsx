import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  User,
  Mail,
  Calendar,
  CheckCircle2,
  Edit2,
  Check,
  X,
  Play,
  Clock,
  Terminal,
  Code2,
  Hash,
  GraduationCap,
  Trash2
} from "lucide-react";
import { useAuth } from "../hooks/useAuth";
import { useAppStore } from "../store/useAppStore";
import { useDashboardStats } from "../hooks/useDashboardStats";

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
      <div className="profile-header-card">
        <div className="profile-avatar-row">
          <div className="profile-avatar-badge">
            <User size={36} color="#fff" />
          </div>

          <div style={{ flex: 1 }}>
            {isEditing ? (
              <form onSubmit={handleSaveProfile} style={{ display: "flex", flexDirection: "column", gap: "0.65rem", maxWidth: "460px" }}>
                <input
                  type="text"
                  className="form-input"
                  value={editName}
                  onChange={(e) => setEditName(e.target.value)}
                  placeholder="Full Name"
                  autoFocus
                />
                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "0.5rem" }}>
                  <input
                    type="text"
                    className="form-input"
                    value={editRoll}
                    onChange={(e) => setEditRoll(e.target.value)}
                    placeholder="Roll Number"
                  />
                  <select
                    className="form-select"
                    value={editSemester}
                    onChange={(e) => setEditSemester(e.target.value)}
                  >
                    <option value="2nd Semester">2nd Semester</option>
                    <option value="3rd Semester">3rd Semester</option>
                    <option value="4th Semester">4th Semester</option>
                    <option value="5th Semester">5th Semester</option>
                  </select>
                </div>
                <div style={{ display: "flex", gap: "0.5rem" }}>
                  <button type="submit" className="btn-primary" disabled={isSaving} style={{ padding: "0.42rem 0.85rem" }}>
                    <Check size={15} /> {isSaving ? "Saving..." : "Save"}
                  </button>
                  <button
                    type="button"
                    className="btn-secondary"
                    onClick={() => setIsEditing(false)}
                    style={{ padding: "0.42rem 0.85rem" }}
                  >
                    <X size={15} /> Cancel
                  </button>
                </div>
              </form>
            ) : (
              <div>
                <div style={{ display: "flex", alignItems: "center", gap: "0.6rem" }}>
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
                  >
                    <Edit2 size={15} />
                  </button>
                </div>

                <div className="profile-meta-row">
                  {user?.email && (
                    <span className="profile-meta-item">
                      <Mail size={14} color="#f97316" /> {user.email}
                    </span>
                  )}
                  {user?.rollNumber && (
                    <span className="profile-meta-item">
                      <Hash size={14} color="#f97316" /> Roll: {user.rollNumber}
                    </span>
                  )}
                  <span className="profile-meta-item">
                    <GraduationCap size={14} color="#f97316" /> {user?.semester || "3rd Semester"} &bull; {user?.university || "Chitkara University"}
                  </span>
                  {user?.createdAt && (
                    <span className="profile-meta-item">
                      <Calendar size={14} color="#f97316" /> Joined {user.createdAt}
                    </span>
                  )}
                </div>
              </div>
            )}
          </div>

          <Link to="/practice/java" className="btn-primary" style={{ padding: "0.55rem 1rem", fontSize: "0.88rem", textDecoration: "none" }}>
            <Play size={14} fill="#fff" /> Practice Java
          </Link>
        </div>

        <div className="profile-stats-bar">
          <div className="profile-stat-box">
            <span className="profile-stat-num">{stats.solvedCount}</span>
            <span className="profile-stat-lbl">Questions Solved</span>
          </div>
          <div className="profile-stat-box">
            <span className="profile-stat-num">{stats.totalSubmissions}</span>
            <span className="profile-stat-lbl">Total Submissions</span>
          </div>
          <div className="profile-stat-box">
            <span className="profile-stat-num">{stats.accuracyPercentage}%</span>
            <span className="profile-stat-lbl">Submission Accuracy</span>
          </div>
          <div className="profile-stat-box">
            <span className="profile-stat-num">{stats.completedTestsCount}</span>
            <span className="profile-stat-lbl">Tests Completed</span>
          </div>
        </div>
      </div>

      <div className="profile-body-grid">
        {/* Left: Solved Challenges + Saved Code Drafts */}
        <div style={{ display: "flex", flexDirection: "column", gap: "1.5rem" }}>
          <div className="dashboard-panel">
            <div className="dashboard-panel-header">
              <div style={{ display: "flex", alignItems: "center", gap: "0.5rem" }}>
                <CheckCircle2 size={18} color="#22c55e" />
                <h2 className="dashboard-panel-title">Solved Challenges ({stats.solvedCount})</h2>
              </div>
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
                      className="btn-secondary"
                      onClick={() => navigate(`/problem/${q.id}`)}
                      style={{ padding: "0.35rem 0.75rem", fontSize: "0.8rem" }}
                    >
                      <Play size={12} color="#f97316" /> Review
                    </button>
                  </div>
                ))
              ) : (
                <div style={{ color: "var(--text-dim)", padding: "1.75rem", textAlign: "center", fontSize: "0.88rem" }}>
                  No challenges solved yet. Start practicing in <Link to="/practice/java" style={{ color: "var(--orange-400)" }}>Java Topics</Link>.
                </div>
              )}
            </div>
          </div>

          <div className="dashboard-panel">
            <div className="dashboard-panel-header">
              <div style={{ display: "flex", alignItems: "center", gap: "0.5rem" }}>
                <Code2 size={18} color="#f97316" />
                <h2 className="dashboard-panel-title">Saved Code Drafts ({savedDraftsList.length})</h2>
              </div>
            </div>

            <div className="profile-challenge-list">
              {savedDraftsList.length > 0 ? (
                savedDraftsList.map((draft) => {
                  const q = questions.find((item) => item.id === draft.questionId);
                  return (
                    <div key={`${draft.questionId}-${draft.language}`} className="profile-challenge-item">
                      <div>
                        <div className="profile-challenge-title">{q?.title || draft.questionId}</div>
                        <div style={{ fontSize: "0.78rem", color: "var(--text-dim)" }}>
                          {draft.language} &bull; Updated {new Date(draft.updatedAt).toLocaleString()}
                        </div>
                      </div>
                      <div style={{ display: "flex", gap: "0.45rem" }}>
                        <button
                          type="button"
                          className="btn-secondary"
                          onClick={() => navigate(`/problem/${draft.questionId}`)}
                          style={{ padding: "0.35rem 0.7rem", fontSize: "0.78rem" }}
                        >
                          Resume
                        </button>
                        <button
                          type="button"
                          className="btn-secondary"
                          onClick={() => {
                            removeCodeDraft(user?.id, { questionId: draft.questionId, language: draft.language });
                            addToast("Saved draft deleted", "info");
                          }}
                          style={{ padding: "0.35rem 0.55rem", color: "#fca5a5" }}
                          title="Delete draft"
                        >
                          <Trash2 size={13} />
                        </button>
                      </div>
                    </div>
                  );
                })
              ) : (
                <div style={{ color: "var(--text-dim)", padding: "1.5rem", textAlign: "center", fontSize: "0.86rem" }}>
                  No saved drafts yet. Click Save Draft in any coding workspace.
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Right: Recent Submissions Timeline */}
        <div className="dashboard-panel">
          <div className="dashboard-panel-header">
            <div style={{ display: "flex", alignItems: "center", gap: "0.5rem" }}>
              <Clock size={18} color="#f97316" />
              <h2 className="dashboard-panel-title">Recent Submissions</h2>
            </div>
            <Link to="/submissions" className="dashboard-link-sub">View All</Link>
          </div>

          <div className="profile-activity-timeline">
            {submissions.length > 0 ? (
              submissions.slice(0, 10).map((sub) => (
                <div key={sub.id} className="profile-timeline-node">
                  <div
                    className="timeline-badge-marker"
                    style={{
                      background: sub.passed ? "rgba(34, 197, 94, 0.14)" : "rgba(249, 115, 22, 0.14)",
                      borderColor: sub.passed ? "#22c55e" : "#f97316",
                      color: sub.passed ? "#22c55e" : "#fb923c"
                    }}
                  >
                    {sub.passed ? <CheckCircle2 size={13} /> : <Terminal size={13} />}
                  </div>

                  <div className="timeline-node-content">
                    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", gap: "0.5rem" }}>
                      <span style={{ fontWeight: 600, color: "var(--text-main)", fontSize: "0.86rem" }}>
                        {sub.questionTitle || sub.questionId}
                      </span>
                      <span style={{ fontSize: "0.75rem", color: "var(--text-dim)", whiteSpace: "nowrap" }}>
                        {new Date(sub.createdAt).toLocaleDateString()}
                      </span>
                    </div>
                    <div style={{ display: "flex", alignItems: "center", gap: "0.5rem", marginTop: "0.3rem" }}>
                      <span className="badge badge-lang" style={{ fontSize: "0.68rem" }}>{sub.language}</span>
                      <span style={{ fontSize: "0.78rem", color: sub.passed ? "#22c55e" : "#fca5a5" }}>
                        {sub.status} ({sub.passedCount}/{sub.totalCount})
                      </span>
                    </div>
                  </div>
                </div>
              ))
            ) : (
              <div style={{ color: "var(--text-dim)", padding: "2.5rem 1.5rem", textAlign: "center", fontSize: "0.88rem" }}>
                No submissions recorded yet.
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
