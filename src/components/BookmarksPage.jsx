import React, { useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import { Bookmark, Play, Trash2, Edit2, Check, X } from "lucide-react";
import { useAuth } from "../hooks/useAuth";
import { useAppStore } from "../store/useAppStore";
import { EmptyState } from "./ui/EmptyState";
import { FormattedInlineText } from "../utils/formatText";
import { Input } from "./ui/Input";
import { Button } from "./ui/Button";
import { Badge } from "./ui/Badge";
import { Card } from "./ui/Card";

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
        <h1 className="problems-title">Bookmarks</h1>
        <p className="problems-subtitle">
          Save problems for quick revision and keep personal notes.
        </p>
      </div>

      {enriched.length > 0 ? (
        <div className="problems-list-grid">
          {enriched.map(({ question, note, createdAt }) => {
            const isEditing = editingId === question.id;
            return (
              <Card key={question.id} as="article" className="problem-expanded-card">
                <div className="problem-card-top-row">
                  <div style={{ display: "flex", alignItems: "center", gap: "0.55rem", flexWrap: "wrap" }}>
                    <h2 className="problem-card-title">{question.title}</h2>
                    <Badge tone="lang">{question.language}</Badge>
                    <Badge>{question.topicName}</Badge>
                    <Badge tone={String(question.difficulty || "easy").toLowerCase()}>
                      {question.difficulty}
                    </Badge>
                  </div>

                  <span style={{ fontSize: "0.76rem", color: "var(--text-dim)" }}>
                    Saved {new Date(createdAt).toLocaleDateString()}
                  </span>
                </div>

                <p className="problem-card-desc">
                  {question.description ? (
                    <FormattedInlineText text={question.description} />
                  ) : (
                    <span>
                      {question.topicName}
                      {question.subtopic ? ` · ${question.subtopic}` : ""} &middot;{" "}
                      {question.marks || 5} marks
                    </span>
                  )}
                </p>

                {isEditing ? (
                  <div style={{ display: "flex", gap: "0.5rem", alignItems: "center", flexWrap: "wrap" }}>
                    <Input
                      type="text"
                      wrapperClassName="cf-bm-note-field"
                      placeholder="Add revision note (e.g. Watch out for negative numbers)..."
                      value={noteDraft}
                      onChange={(e) => setNoteDraft(e.target.value)}
                    />
                    <Button
                      variant="primary"
                      size="sm"
                      onClick={async () => {
                        await updateBookmarkNote(user?.id, question.id, noteDraft);
                        setEditingId(null);
                      }}
                    >
                      <Check size={13} aria-hidden="true" /> Save Note
                    </Button>
                    <Button
                      variant="secondary"
                      size="sm"
                      onClick={() => setEditingId(null)}
                      aria-label="Cancel editing note"
                    >
                      <X size={13} aria-hidden="true" />
                    </Button>
                  </div>
                ) : (
                  <div className="cf-bookmark-note-bar">
                    <span style={{ fontSize: "0.83rem", color: note ? "var(--text-main)" : "var(--text-dim)" }}>
                      {note ? `Note: ${note}` : "No note added yet."}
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
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => user?.id && toggleBookmark(user.id, question.id)}
                    style={{ color: "#f87171" }}
                  >
                    <Trash2 size={13} aria-hidden="true" /> Remove Bookmark
                  </Button>

                  <Button
                    variant="secondary"
                    size="sm"
                    onClick={() => navigate(`/problem/${question.id}`)}
                  >
                    <Play size={12} aria-hidden="true" /> Solve Problem
                  </Button>
                </div>
              </Card>
            );
          })}
        </div>
      ) : (
        <EmptyState
          icon={Bookmark}
          title="No bookmarked questions yet"
          description="Bookmark any problem while browsing or coding to save it here."
          actionLabel="Browse Problems"
          actionTo="/problems"
        />
      )}
    </div>
  );
};
