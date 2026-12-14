import React from "react";
import { useNavigate } from "react-router-dom";
import { CheckCircle2, XCircle, Code2 } from "lucide-react";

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
                <div className="cf-table-primary">{sub.questionTitle || sub.questionId}</div>
                {sub.topicName && <div className="cf-table-sub">{sub.topicName}</div>}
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
              <td className="cf-table-num">
                {sub.passedCount ?? 0}/{sub.totalCount ?? 0}
              </td>
              {!compact && (
                <td className="cf-table-muted" style={{ textAlign: "right", whiteSpace: "nowrap" }}>
                  {sub.executionTimeMs > 0 ? `${sub.executionTimeMs} ms` : "—"}
                </td>
              )}
              <td className="cf-table-muted" style={{ whiteSpace: "nowrap", fontSize: "0.78rem" }}>
                {compact
                  ? new Date(sub.createdAt).toLocaleDateString()
                  : new Date(sub.createdAt).toLocaleString()}
              </td>
              {onInspectCode && (
                <td style={{ textAlign: "right", whiteSpace: "nowrap" }}>
                  <div style={{ display: "inline-flex", gap: "0.4rem" }}>
                    <button
                      type="button"
                      className="btn-secondary cf-btn-sm"
                      onClick={() => onInspectCode(sub)}
                    >
                      View Code
                    </button>
                    <button
                      type="button"
                      className="btn-ghost cf-btn-sm"
                      onClick={() => navigate(`/problem/${sub.questionId}`)}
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
