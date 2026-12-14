import React, { useState, useMemo } from "react";
import { History, ChevronLeft, ChevronRight } from "lucide-react";
import { useAppStore } from "../store/useAppStore";
import { EmptyState } from "./ui/EmptyState";
import { AnimatedTabs } from "./ui/AnimatedTabs";
import { SubmissionTable } from "./ui/SubmissionTable";
import { Dialog } from "./ui/Dialog";
import { Select } from "./ui/Input";
import { Button } from "./ui/Button";

const PAGE_SIZE = 12;

export const SubmissionsPage = ({ questions = [] }) => {
  const submissions = useAppStore((s) => s.submissions);
  const [statusFilter, setStatusFilter] = useState("All");
  const [langFilter, setLangFilter] = useState("All");
  const [page, setPage] = useState(1);
  const [inspected, setInspected] = useState(null);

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
      <div className="cf-page-head">
        <div>
          <h1 className="problems-title">Submissions</h1>
          <p className="problems-subtitle">
            Review past attempts, test case results, and submitted code.
          </p>
        </div>

        <div className="cf-filter-controls">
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

          <Select
            size="sm"
            aria-label="Filter submissions by language"
            className="cf-filter-select"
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
          </Select>
        </div>
      </div>

      {paginated.length > 0 ? (
        <section className="cf-panel" style={{ overflow: "hidden" }}>
          <SubmissionTable rows={paginated} onInspectCode={setInspected} />
        </section>
      ) : (
        <EmptyState
          icon={History}
          title="No submissions recorded yet"
          description="Submit a solution in the coding workspace to track your results here."
          actionLabel="Browse Problems"
          actionTo="/problems"
        />
      )}

      {totalPages > 1 && (
        <div className="pagination-bar">
          <Button
            variant="secondary"
            size="sm"
            disabled={safePage === 1}
            onClick={() => setPage((p) => Math.max(1, p - 1))}
          >
            <ChevronLeft size={14} aria-hidden="true" /> Previous
          </Button>
          <span style={{ fontSize: "0.84rem", color: "var(--text-muted)" }}>
            Page {safePage} of {totalPages}
          </span>
          <Button
            variant="secondary"
            size="sm"
            disabled={safePage === totalPages}
            onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
          >
            Next <ChevronRight size={14} aria-hidden="true" />
          </Button>
        </div>
      )}

      <Dialog
        isOpen={Boolean(inspected)}
        onClose={() => setInspected(null)}
        title={inspected ? `Submitted Code · ${inspected.questionTitle || inspected.questionId}` : ""}
        description={
          inspected
            ? `${inspected.language} · ${inspected.status} (${inspected.passedCount}/${inspected.totalCount})`
            : ""
        }
        maxWidth="720px"
      >
        <pre className="code-box" style={{ maxHeight: "400px", overflowY: "auto" }}>
          {inspected?.submittedCode || "(Code snapshot unavailable)"}
        </pre>
      </Dialog>
    </div>
  );
};
