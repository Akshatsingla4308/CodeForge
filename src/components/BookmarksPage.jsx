import React, { useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import { Bookmark, Play, Trash2, Edit2, Check, X } from "lucide-react";
import { useAuth } from "../hooks/useAuth";
import { useAppStore } from "../store/useAppStore";
import { EmptyState } from "./ui/EmptyState";
import { FormattedInlineText } from "../utils/formatText";

export const BookmarksPage = ({ questions = [] }) => {
  const navigate = useNavigate();
  const { user } = useAuth();
  const bookmarks = useAppStore((s) => s.bookmarks);
  const toggleBookmark = useAppStore((s) => s.toggleBookmark);
  const updateBookmarkNote = useAppStore((s) => s.updateBookmarkNote);

  const [editingId, setEditingId] = useState(null);
  const [noteDraft, setNoteDraft] = useState("");

  const qMap = useMemo(
    () => Object.fromEntries(questions.map((q) => [q.id, q])),
    [questions]
  );

  const enriched = useMemo(
    () =>
      bookmarks
        .map((bm) => ({ ...bm, question: qMap[bm.questionId] }))
        .filter((bm) => Boolean(bm.question)),
    [bookmarks, qMap]
  );

  return (
    <div className="problems-page-container">
      <div className="problems-header">
        <h1 className="problems-title">Bookmarked Questions</h1>
        <p className="problems-subtitle">
          Save high-priority Chitkara exam questions and attach personal revision notes.
        </p>
      </div>

      {enriched.length > 0 ? (
        <div className="problems-list-grid">
          {enriched.map(({ question, note, createdAt }) => {
            const isEditing = editingId === question.id;
            return (
              <div key={question.id} className="problem-expanded-card">
                <div className="problem-card-top-row">
                  <div style={{ display: "flex", alignItems: "center", gap: "0.6rem", flexWrap: "wrap" }}>
                    <h2 className="problem-card-title">{question.title}</h2>
                    <span className="badge badge-lang">{question.language}</span>
                    <span className="badge badge-soon">{question.topicName}</span>
                    <span
                      className={`badge ${
                        question.difficulty === "Easy"
                          ? "badge-easy"
                          : question.difficulty === "Medium"
                          ? "badge-medium"
                          : "badge-hard"
                      }`}
                    >
                      {question.difficulty}
                    </span>
                  </div>

                  <span style={{ fontSize: "0.78rem", color: "var(--text-dim)" }}>
                    Saved {new Date(createdAt).toLocaleDateString()}
                  </span>
                </div>

                <p className="problem-card-desc">
                  <FormattedInlineText text={question.description} />
                </p>

                {isEditing ? (
                  <div style={{ display: "flex", gap: "0.5rem", alignItems: "center", flexWrap: "wrap" }}>
                    <input
                      type="text"
                      className="form-input"
                      style={{ flex: 1, minWidth: "220px" }}
                      placeholder="Add revision note (e.g. Watch out for negative numbers)..."
                      value={noteDraft}
                      onChange={(e) => setNoteDraft(e.target.value)}
                    />
                    <button
                      type="button"
                      className="btn-primary"
                      onClick={async () => {
                        await updateBookmarkNote(user?.id, question.id, noteDraft);
                        setEditingId(null);
                      }}
                      style={{ padding: "0.45rem 0.75rem" }}
                    >
                      <Check size={14} /> Save Note
                    </button>
                    <button
                      type="button"
                      className="btn-secondary"
                      onClick={() => setEditingId(null)}
                      style={{ padding: "0.45rem 0.75rem" }}
                    >
                      <X size={14} />
                    </button>
                  </div>
                ) : (
                  <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", background: "var(--bg-surface)", padding: "0.6rem 0.85rem", borderRadius: "8px", border: "1px solid var(--border)" }}>
                    <span style={{ fontSize: "0.84rem", color: note ? "var(--text-main)" : "var(--text-dim)" }}>
                      {note ? `Note: ${note}` : "No revision note added yet."}
                    </span>
                    <button
                      type="button"
                      className="btn-icon-subtle"
                      onClick={() => {
                        setEditingId(question.id);
                        setNoteDraft(note || "");
                      }}
                      title="Edit note"
                    >
                      <Edit2 size={14} />
                    </button>
                  </div>
                )}

                <div className="problem-card-action-bar">
                  <button
                    type="button"
                    className="btn-secondary"
                    onClick={() => user?.id && toggleBookmark(user.id, question.id)}
                    style={{ padding: "0.42rem 0.8rem", fontSize: "0.82rem", color: "#fca5a5" }}
                  >
                    <Trash2 size={14} /> Remove Bookmark
                  </button>

                  <button
                    type="button"
                    className="btn-primary"
                    onClick={() => navigate(`/problem/${question.id}`)}
                    style={{ padding: "0.45rem 1rem", fontSize: "0.85rem" }}
                  >
                    <Play size={13} fill="#fff" /> Solve Challenge
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      ) : (
        <EmptyState
          icon={Bookmark}
          title="No bookmarked questions yet"
          description="Click the bookmark icon on any coding problem to save it here for quick revision."
          actionLabel="Browse Java Topics"
          actionTo="/practice/java"
        />
      )}
    </div>
  );
};
