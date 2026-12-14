import React, { useState, useMemo } from "react";
import { useNavigate } from "react-router-dom";
import { History, CheckCircle2, XCircle, Code2, Eye, X, ChevronLeft, ChevronRight } from "lucide-react";
import { useAppStore } from "../store/useAppStore";
import { EmptyState } from "./ui/EmptyState";

const PAGE_SIZE = 10;

export const SubmissionsPage = ({ questions = [] }) => {
  const navigate = useNavigate();
  const submissions = useAppStore((s) => s.submissions);
  const [statusFilter, setStatusFilter] = useState("All");
  const [langFilter, setLangFilter] = useState("All");
  const [page, setPage] = useState(1);
  const [inspected, setInspected] = useState(null);

  const qMap = useMemo(
    () => Object.fromEntries(questions.map((q) => [q.id, q])),
    [questions]
  );

  const filtered = useMemo(() => {
    return submissions.filter((s) => {
      if (statusFilter === "Accepted" && !s.passed) return false;
      if (statusFilter === "Failed" && s.passed) return false;
      if (langFilter !== "All" && s.language !== langFilter) return false;
      return true;
    });
  }, [submissions, statusFilter, langFilter]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const paginated = useMemo(() => {
    const start = (page - 1) * PAGE_SIZE;
    return filtered.slice(start, start + PAGE_SIZE);
  }, [filtered, page]);

  return (
    <div className="problems-page-container">
      <div className="problems-header" style={{ flexDirection: "row", justifyContent: "space-between", alignItems: "flex-end", flexWrap: "wrap", gap: "1rem" }}>
        <div>
          <h1 className="problems-title">Submission History</h1>
          <p className="problems-subtitle">
            Every evaluated coding submission with test case pass counts, runtime, and saved source code.
          </p>
        </div>

        <div style={{ display: "flex", gap: "0.65rem", flexWrap: "wrap" }}>
          <div className="difficulty-tabs">
            {["All", "Accepted", "Failed"].map((st) => (
              <button
                key={st}
                type="button"
                className={`difficulty-tab-btn ${statusFilter === st ? "active" : ""}`}
                onClick={() => {
                  setStatusFilter(st);
                  setPage(1);
                }}
              >
                {st}
              </button>
            ))}
          </div>

          <select
            aria-label="Filter submissions by language"
            className="form-select"
            value={langFilter}
            onChange={(e) => {
              setLangFilter(e.target.value);
              setPage(1);
            }}
          >
            <option value="All">All Languages</option>
            <option value="Java">Java</option>
            <option value="Python">Python</option>
            <option value="C++">C++</option>
            <option value="C">C</option>
            <option value="JavaScript">JavaScript</option>
          </select>
        </div>
      </div>

      {paginated.length > 0 ? (
        <div className="dashboard-panel">
          <div className="dashboard-problems-list">
            {paginated.map((sub) => {
              const qObj = qMap[sub.questionId];
              return (
                <div key={sub.id} className="dashboard-problem-item" style={{ flexWrap: "wrap" }}>
                  <div style={{ flex: 1, minWidth: "240px" }}>
                    <div style={{ display: "flex", alignItems: "center", gap: "0.5rem", flexWrap: "wrap" }}>
                      <span className={`badge ${sub.passed ? "badge-easy" : "badge-hard"}`}>
                        {sub.passed ? <CheckCircle2 size={11} /> : <XCircle size={11} />}
                        {sub.status}
                      </span>
                      <span className="badge badge-lang">{sub.language}</span>
                      <span style={{ fontSize: "0.8rem", color: "var(--text-muted)" }}>
                        {sub.passedCount}/{sub.totalCount} test cases
                      </span>
                      {sub.executionTimeMs > 0 && (
                        <span style={{ fontSize: "0.78rem", color: "var(--text-dim)" }}>
                          {sub.executionTimeMs}ms
                        </span>
                      )}
                    </div>

                    <div className="dashboard-problem-title" style={{ marginTop: "0.35rem" }}>
                      {sub.questionTitle || qObj?.title || sub.questionId}
                    </div>
                    <div style={{ fontSize: "0.76rem", color: "var(--text-dim)", marginTop: "0.15rem" }}>
                      Submitted {new Date(sub.createdAt).toLocaleString()}
                    </div>
                  </div>

                  <div style={{ display: "flex", gap: "0.5rem" }}>
                    <button
                      type="button"
                      className="btn-secondary"
                      onClick={() => setInspected(sub)}
                      style={{ padding: "0.4rem 0.75rem", fontSize: "0.8rem" }}
                    >
                      <Eye size={13} /> View Code
                    </button>
                    <button
                      type="button"
                      className="btn-primary"
                      onClick={() => navigate(`/problem/${sub.questionId}`)}
                      style={{ padding: "0.4rem 0.75rem", fontSize: "0.8rem" }}
                    >
                      <Code2 size={13} /> Open Problem
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      ) : (
        <EmptyState
          icon={History}
          title="No submissions recorded yet"
          description="Submit your first solution in the Java practice workspace to track test case results and code snapshots."
          actionLabel="Explore Java Practice"
          actionTo="/practice/java"
        />
      )}

      {totalPages > 1 && (
        <div className="pagination-bar">
          <button
            type="button"
            className="btn-secondary"
            disabled={page === 1}
            onClick={() => setPage((p) => Math.max(1, p - 1))}
          >
            <ChevronLeft size={15} /> Previous
          </button>
          <span style={{ fontSize: "0.86rem", color: "var(--text-muted)" }}>
            Page {page} of {totalPages}
          </span>
          <button
            type="button"
            className="btn-secondary"
            disabled={page === totalPages}
            onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
          >
            Next <ChevronRight size={15} />
          </button>
        </div>
      )}

      {inspected && (
        <div className="modal-backdrop" onClick={() => setInspected(null)}>
          <div className="modal-card" style={{ maxWidth: "740px" }} onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <h2 className="modal-title" style={{ fontSize: "1.1rem" }}>
                Submitted Code &bull; {inspected.questionTitle || inspected.questionId}
              </h2>
              <button type="button" className="modal-close-btn" onClick={() => setInspected(null)}>
                <X size={18} />
              </button>
            </div>
            <pre className="code-box" style={{ maxHeight: "380px", overflowY: "auto" }}>
              {inspected.submittedCode || "(Code snapshot unavailable)"}
            </pre>
          </div>
        </div>
      )}
    </div>
  );
};
