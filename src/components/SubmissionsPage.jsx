import React, { useState, useMemo, useEffect } from "react";
import { History, X, ChevronLeft, ChevronRight } from "lucide-react";
import { useAppStore } from "../store/useAppStore";
import { EmptyState } from "./ui/EmptyState";
import { AnimatedTabs } from "./ui/AnimatedTabs";
import { GlassCard } from "./ui/GlassCard";
import { SubmissionTable } from "./ui/SubmissionTable";

const PAGE_SIZE = 10;

export const SubmissionsPage = ({ questions = [] }) => {
  const submissions = useAppStore((s) => s.submissions);
  const [statusFilter, setStatusFilter] = useState("All");
  const [langFilter, setLangFilter] = useState("All");
  const [page, setPage] = useState(1);
  const [inspected, setInspected] = useState(null);

  useEffect(() => {
    if (!inspected) return undefined;
    const onKeyDown = (e) => {
      if (e.key === "Escape") setInspected(null);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [inspected]);

  const qMap = useMemo(
    () => Object.fromEntries(questions.map((q) => [q.id, q])),
    [questions]
  );

  const enriched = useMemo(() => {
    return submissions.map((s) => {
      const qObj = qMap[s.questionId];
      return {
        ...s,
        questionTitle: s.questionTitle || qObj?.title || s.questionId,
        topicName: qObj?.topicName || ""
      };
    });
  }, [submissions, qMap]);

  const filtered = useMemo(() => {
    return enriched.filter((s) => {
      if (statusFilter === "Accepted" && !s.passed) return false;
      if (statusFilter === "Failed" && s.passed) return false;
      if (langFilter !== "All" && s.language !== langFilter) return false;
      return true;
    });
  }, [enriched, statusFilter, langFilter]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const safePage = Math.min(page, totalPages);
  const paginated = useMemo(() => {
    const start = (safePage - 1) * PAGE_SIZE;
    return filtered.slice(start, start + PAGE_SIZE);
  }, [filtered, safePage]);

  return (
    <div className="problems-page-container">
      <div className="problems-header" style={{ flexDirection: "row", justifyContent: "space-between", alignItems: "flex-end", flexWrap: "wrap", gap: "1rem" }}>
        <div>
          <span className="dashboard-pill">Execution History</span>
          <h1 className="problems-title">Submission History</h1>
          <p className="problems-subtitle">
            Every evaluated coding submission with test case pass counts, runtime, and saved source code.
          </p>
        </div>

        <div style={{ display: "flex", gap: "0.65rem", flexWrap: "wrap", alignItems: "center" }}>
          <AnimatedTabs
            small
            label="Submission status filter"
            items={[
              { id: "All", label: "All" },
              { id: "Accepted", label: "Accepted" },
              { id: "Failed", label: "Failed" }
            ]}
            value={statusFilter}
            onChange={(st) => {
              setStatusFilter(st);
              setPage(1);
            }}
          />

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
        <GlassCard className="dashboard-panel" delayIndex={0} style={{ overflow: "hidden" }}>
          <SubmissionTable rows={paginated} onInspectCode={setInspected} />
        </GlassCard>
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
            disabled={safePage === 1}
            onClick={() => setPage((p) => Math.max(1, p - 1))}
          >
            <ChevronLeft size={15} /> Previous
          </button>
          <span style={{ fontSize: "0.86rem", color: "var(--text-muted)" }}>
            Page {safePage} of {totalPages}
          </span>
          <button
            type="button"
            className="btn-secondary"
            disabled={safePage === totalPages}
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
              <button
                type="button"
                className="modal-close-btn"
                aria-label="Close submitted code modal"
                onClick={() => setInspected(null)}
              >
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
