import React, { useState } from "react";
import {
  Terminal,
  CheckCircle2,
  XCircle,
  Lock,
  Clock,
  RefreshCw,
  AlertTriangle,
  ChevronDown,
  ChevronUp
} from "lucide-react";

export const TestCaseResultsPanel = ({
  result,
  errorMsg = "",
  isRunning = false,
  isSubmitting = false,
  onRetry,
  forceExpanded = false
}) => {
  const [activeTab, setActiveTab] = useState("cases");
  const [selectedCaseIdx, setSelectedCaseIdx] = useState(0);
  const [collapsed, setCollapsed] = useState(false);

  const isBusy = isRunning || isSubmitting;
  const isCollapsed = forceExpanded ? false : collapsed;
  const results = Array.isArray(result?.results) ? result.results : [];
  const hasErrors = Boolean(result?.compileError || result?.runtimeError || errorMsg);
  const hasHidden = results.some((tc) => tc.isHidden);
  const safeSelectedIdx = Math.max(0, Math.min(results.length - 1, selectedCaseIdx));
  const selectedCase = results[safeSelectedIdx] || null;

  const statusHeading = result
    ? result.status || (result.passed ? "Accepted" : "Wrong Answer")
    : "";
  const countSummary =
    result && result.totalCount > 0
      ? `${result.passedCount ?? 0}/${result.totalCount ?? 0} test cases passed`
      : "";

  return (
    <div
      className={`console-panel ${isCollapsed ? "is-collapsed" : ""}`}
      data-testid="test-results-panel"
    >
      <div className="console-header">
        <div className="console-header-left">
          {!forceExpanded && (
            <button
              type="button"
              className="ide-tab-btn"
              onClick={() => setCollapsed((p) => !p)}
              aria-expanded={!isCollapsed}
              aria-label={isCollapsed ? "Expand console panel" : "Collapse console panel"}
              style={{ padding: "0 0.4rem", height: "26px" }}
            >
              <Terminal size={13} color="#a1a1aa" aria-hidden="true" />
              {isCollapsed ? <ChevronUp size={13} /> : <ChevronDown size={13} />}
            </button>
          )}

          <div className="ide-tabs-list" role="tablist" aria-label="Console views">
            <button
              type="button"
              role="tab"
              aria-selected={activeTab === "cases"}
              className={`ide-tab-btn ${activeTab === "cases" ? "active" : ""}`}
              onClick={() => {
                setActiveTab("cases");
                setCollapsed(false);
              }}
            >
              Test Cases {results.length > 0 ? `(${result.passedCount}/${result.totalCount})` : ""}
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={activeTab === "console"}
              className={`ide-tab-btn ${activeTab === "console" ? "active" : ""}`}
              onClick={() => {
                setActiveTab("console");
                setCollapsed(false);
              }}
            >
              Results {hasErrors ? "•" : ""}
            </button>
          </div>
        </div>

        {result && !isBusy && (
          <div className="console-header-meta">
            <span className="console-time">
              <Clock size={12} aria-hidden="true" /> {result.executionTimeMs ?? 0} ms
            </span>
            {result.totalCount > 0 && (
              <span className="console-passed-meta">
                Test Cases Passed: {result.passedCount}/{result.totalCount}
              </span>
            )}
            <span className={`badge ${result.passed ? "badge-easy" : "badge-hard"}`}>
              {result.passed ? <CheckCircle2 size={11} /> : <XCircle size={11} />}
              {result.status}
            </span>
          </div>
        )}
      </div>

      <div className="console-body">
        {isBusy ? (
          <div className="console-loading-row">
            <span className="spinner-ring cf-spinner-sm" aria-hidden="true" />
            <span>
              {isSubmitting
                ? "Evaluating your solution against all test cases..."
                : "Running sample test cases..."}
            </span>
          </div>
        ) : errorMsg ? (
          <div className="execution-error-box" role="alert">
            <div className="execution-error-head">
              <AlertTriangle size={15} />
              <span>Execution Error</span>
            </div>
            <p className="execution-error-msg">{errorMsg}</p>
            {onRetry && (
              <button
                type="button"
                className="btn-secondary cf-btn-sm"
                onClick={onRetry}
                style={{ marginTop: "0.65rem" }}
              >
                <RefreshCw size={12} />
                <span>Retry Execution</span>
              </button>
            )}
          </div>
        ) : !result ? (
          <div className="console-idle-msg">
            Click <strong>Run</strong> to check sample test cases, or <strong>Submit</strong> to
            evaluate your solution against all test cases.
          </div>
        ) : activeTab === "console" ||
          result.compileError ||
          (result.runtimeError && results.length === 0) ? (
          <div style={{ display: "flex", flexDirection: "column", gap: "0.65rem" }}>
            <div className="console-verdict-banner">
              <span className={`console-verdict-title ${result.passed ? "is-pass" : "is-fail"}`}>
                {statusHeading}
              </span>
              {countSummary && <span className="console-verdict-sub">{countSummary}</span>}
            </div>

            {result.compileError && (
              <div className="error-pre-box">
                <div className="error-pre-title">Compilation Error</div>
                <pre>{result.compileError}</pre>
              </div>
            )}
            {result.runtimeError && (
              <div className="error-pre-box">
                <div className="error-pre-title">Runtime Error</div>
                <pre>{result.runtimeError}</pre>
              </div>
            )}
            {!result.compileError && !result.runtimeError && (
              <div className="console-summary-grid">
                <div className="console-summary-stat">
                  <span>Status</span>
                  <strong>{statusHeading}</strong>
                </div>
                <div className="console-summary-stat">
                  <span>Test Cases</span>
                  <strong>{countSummary || "—"}</strong>
                </div>
                <div className="console-summary-stat">
                  <span>Runtime</span>
                  <strong>{result.executionTimeMs ?? 0} ms</strong>
                </div>
              </div>
            )}
          </div>
        ) : (
          <div>
            <div className="console-verdict-banner">
              <span className={`console-verdict-title ${result.passed ? "is-pass" : "is-fail"}`}>
                {statusHeading}
              </span>
              {countSummary && <span className="console-verdict-sub">{countSummary}</span>}
            </div>

            {/* Test Case Selector Tabs */}
            <div className="tc-pill-strip">
              {results.map((tc, idx) => (
                <button
                  key={idx}
                  type="button"
                  onClick={() => setSelectedCaseIdx(idx)}
                  className={`tc-selector-pill ${safeSelectedIdx === idx ? "is-active" : ""}`}
                >
                  {tc.isHidden ? (
                    <Lock size={11} color="var(--text-dim)" aria-hidden="true" />
                  ) : tc.passed ? (
                    <CheckCircle2 size={12} color="#22c55e" aria-hidden="true" />
                  ) : (
                    <XCircle size={12} color="#ef4444" aria-hidden="true" />
                  )}
                  <span>
                    {tc.label}: {tc.passed ? "Passed" : tc.status || "Failed"}
                  </span>
                </button>
              ))}
            </div>

            {/* Public Test Case I/O */}
            {selectedCase && !selectedCase.isHidden ? (
              <div className="tc-io-grid">
                <div>
                  <span className="tc-io-label">Input</span>
                  <pre className="tc-io-val">{selectedCase.input || "None"}</pre>
                </div>
                <div>
                  <span className="tc-io-label">Expected Output</span>
                  <pre className="tc-io-val">{selectedCase.expectedOutput}</pre>
                </div>
                <div>
                  <span className="tc-io-label">Actual Output</span>
                  <pre
                    className="tc-io-val"
                    style={{ color: selectedCase.passed ? "#4ade80" : "#f87171" }}
                  >
                    {selectedCase.actualOutput}
                  </pre>
                </div>
              </div>
            ) : null}

            {hasHidden && (
              <div className="console-hidden-note">
                Hidden test inputs and expected outputs are protected on the server.
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
};
