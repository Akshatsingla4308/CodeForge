import React from "react";
import { useNavigate } from "react-router-dom";
import { CheckCircle2, XCircle, Eye, Code2 } from "lucide-react";

// Clean activity table adapted from Corbel by Code and Chill
// https://codeandchill.store/templates/corbel
export const SubmissionTable = ({
  rows = [],
  onInspectCode = null,
  compact = false
}) => {
  const navigate = useNavigate();

  return (
    <div className="cf-table-scroll">
      <table className="cf-table">
        <thead>
          <tr>
            <th scope="col">Problem</th>
            <th scope="col">Language</th>
            <th scope="col">Verdict</th>
            <th scope="col" style={{ textAlign: "right" }}>Cases</th>
            {!compact && <th scope="col" style={{ textAlign: "right" }}>Runtime</th>}
            <th scope="col">Submitted</th>
            {onInspectCode && <th scope="col" style={{ textAlign: "right" }}>Actions</th>}
          </tr>
        </thead>
        <tbody>
          {rows.map((sub) => (
            <tr key={sub.id}>
              <td>
                <div style={{ fontWeight: 700, color: "#fff" }}>
                  {sub.questionTitle || sub.questionId}
                </div>
                {sub.topicName && (
                  <div style={{ fontSize: "0.72rem", color: "var(--text-dim)" }}>{sub.topicName}</div>
                )}
              </td>
              <td>
                <span className="badge badge-lang">{sub.language}</span>
              </td>
              <td>
                <span className={`badge ${sub.passed ? "badge-easy" : "badge-hard"}`}>
                  {sub.passed ? <CheckCircle2 size={11} /> : <XCircle size={11} />}
                  {sub.status}
                </span>
              </td>
              <td style={{ textAlign: "right", fontWeight: 700, color: "#fff", whiteSpace: "nowrap" }}>
                {sub.passedCount ?? 0}/{sub.totalCount ?? 0}
              </td>
              {!compact && (
                <td style={{ textAlign: "right", color: "var(--text-muted)", whiteSpace: "nowrap" }}>
                  {sub.executionTimeMs > 0 ? `${sub.executionTimeMs}ms` : "—"}
                </td>
              )}
              <td style={{ color: "var(--text-muted)", whiteSpace: "nowrap", fontSize: "0.78rem" }}>
                {compact
                  ? new Date(sub.createdAt).toLocaleDateString()
                  : new Date(sub.createdAt).toLocaleString()}
              </td>
              {onInspectCode && (
                <td style={{ textAlign: "right", whiteSpace: "nowrap" }}>
                  <div style={{ display: "inline-flex", gap: "0.4rem" }}>
                    <button
                      type="button"
                      className="btn-secondary"
                      onClick={() => onInspectCode(sub)}
                      style={{ padding: "0.35rem 0.65rem", fontSize: "0.76rem" }}
                    >
                      <Eye size={13} /> View Code
                    </button>
                    <button
                      type="button"
                      className="btn-primary"
                      onClick={() => navigate(`/problem/${sub.questionId}`)}
                      style={{ padding: "0.35rem 0.65rem", fontSize: "0.76rem" }}
                    >
                      <Code2 size={13} /> Open
                    </button>
                  </div>
                </td>
              )}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};
