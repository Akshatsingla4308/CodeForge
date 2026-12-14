import React from "react";
import { useNavigate } from "react-router-dom";
import { CheckCircle2, XCircle, Code2 } from "lucide-react";
import { Badge } from "./Badge";
import { Button } from "./Button";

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
                <Badge tone="lang">{sub.language}</Badge>
              </td>
              <td>
                <Badge tone={sub.passed ? "easy" : "hard"}>
                  {sub.passed ? <CheckCircle2 size={11} aria-hidden="true" /> : <XCircle size={11} aria-hidden="true" />}
                  {sub.status}
                </Badge>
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
                    <Button
                      variant="secondary"
                      size="sm"
                      onClick={() => onInspectCode(sub)}
                    >
                      View Code
                    </Button>
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => navigate(`/problem/${sub.questionId}`)}
                    >
                      <Code2 size={13} aria-hidden="true" /> Open
                    </Button>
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
