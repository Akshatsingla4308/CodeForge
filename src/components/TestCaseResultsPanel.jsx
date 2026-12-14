import React, { useState } from "react";
import {
  Terminal,
  CheckCircle2,
  XCircle,
  Lock,
  Clock,
  Cpu,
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
  onRetry
}) => {
  const [activeTab, setActiveTab] = useState("cases");
  const [selectedCaseIdx, setSelectedCaseIdx] = useState(0);
  const [collapsed, setCollapsed] = useState(false);

  const isBusy = isRunning || isSubmitting;
  const results = Array.isArray(result?.results) ? result.results : [];
  const hasErrors = Boolean(result?.compileError || result?.runtimeError || errorMsg);
  const hasHidden = results.some((tc) => tc.isHidden);
  const safeSelectedIdx = Math.max(0, Math.min(results.length - 1, selectedCaseIdx));
  const selectedCase = results[safeSelectedIdx] || null;

  const verdictLabel = result
    ? `${result.status || (result.passed ? "Accepted" : "Failed")} — ${result.passedCount ?? 0}/${result.totalCount ?? 0} test cases passed`
    : "";

  return (
    <div
      className={`console-panel ${collapsed ? "is-collapsed" : ""}`}
      data-testid="test-results-panel"
    >
      <div className="console-header">
        <div style={{ display: "flex", alignItems: "center", gap: "0.6rem", minWidth: 0 }}>
          <button
            type="button"
            className="ide-tab-btn"
            onClick={() => setCollapsed((p) => !p)}
            aria-expanded={!collapsed}
            aria-label={collapsed ? "Expand console panel" : "Collapse console panel"}
            style={{ padding: "0 0.4rem", height: "26px" }}
          >
            <Terminal size={13} color="#a1a1aa" aria-hidden="true" />
            <span style={{ color: "var(--text-main)", fontWeight: 600 }}>Console</span>
            {collapsed ? <ChevronUp size={13} /> : <ChevronDown size={13} />}
          </button>

          <div className="ide-tabs-list">
            <button
              type="button"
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
              className={`ide-tab-btn ${activeTab === "console" ? "active" : ""}`}
              onClick={() => {
                setActiveTab("console");
                setCollapsed(false);
              }}
            >
              Execution Results {hasErrors ? "!" : ""}
            </button>
          </div>
        </div>

        {result && !isBusy && (
          <div style={{ display: "flex", alignItems: "center", gap: "0.65rem", flexShrink: 0 }}>
            <span style={{ fontSize: "0.75rem", color: "var(--text-dim)", display: "inline-flex", alignItems: "center", gap: "0.25rem" }}>
              <Clock size={12} aria-hidden="true" /> {result.executionTimeMs ?? 0}ms
            </span>
            {result.totalCount > 0 && (
              <span style={{ fontSize: "0.75rem", color: "var(--text-muted)", fontWeight: 500 }}>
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
          <div style={{ color: "var(--text-muted)", display: "flex", alignItems: "center", gap: "0.55rem", padding: "0.5rem 0", fontSize: "0.84rem" }}>
            <Cpu size={15} color="#f97316" />
            <span>
              {isSubmitting
                ? "Evaluating code with server driver against public and hidden test cases..."
                : "Executing public sample test cases via Judge0 sandbox..."}
            </span>
          </div>
        ) : errorMsg ? (
          <div className="execution-error-box" role="alert">
            <div style={{ display: "flex", alignItems: "center", gap: "0.45rem", color: "#fca5a5", fontWeight: 600, fontSize: "0.84rem" }}>
              <AlertTriangle size={15} />
              <span>Execution Error</span>
            </div>
            <p style={{ marginTop: "0.35rem", color: "#fecaca", fontSize: "0.82rem" }}>{errorMsg}</p>
            {onRetry && (
              <button
                type="button"
                className="btn-secondary"
                onClick={onRetry}
                style={{ marginTop: "0.65rem", padding: "0.34rem 0.7rem", fontSize: "0.78rem" }}
              >
                <RefreshCw size={12} />
                Retry Execution
              </button>
            )}
          </div>
        ) : !result ? (
          <div style={{ color: "var(--text-dim)", fontSize: "0.84rem", paddingTop: "0.4rem" }}>
            Click <strong style={{ color: "var(--text-main)" }}>Run Code</strong> to check sample test cases, or{" "}
            <strong style={{ color: "var(--text-main)" }}>Submit Code</strong> to evaluate all public and hidden test cases.
          </div>
        ) : activeTab === "console" || result.compileError || (result.runtimeError && results.length === 0) ? (
          <div style={{ display: "flex", flexDirection: "column", gap: "0.65rem" }}>
            <div className={`console-verdict-title ${result.passed ? "is-pass" : "is-fail"}`}>
              {verdictLabel}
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
              <div style={{ color: "var(--text-muted)", fontSize: "0.82rem" }}>
                Runtime: {result.executionTimeMs ?? 0}ms &bull; Provider: {result.apiProvider || "Judge0 Cloud Sandbox"}
              </div>
            )}
          </div>
        ) : (
          <div>
            <div className="console-verdict-banner">
              <div className={`console-verdict-title ${result.passed ? "is-pass" : "is-fail"}`}>
                {verdictLabel}
              </div>
            </div>

            {/* Compact Test Case Pills Strip */}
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

            {/* Active Selected Case I/O */}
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
                  <pre className="tc-io-val" style={{ color: selectedCase.passed ? "#4ade80" : "#f87171" }}>
                    {selectedCase.actualOutput}
                  </pre>
                </div>
              </div>
            ) : null}

            {hasHidden && (
              <div style={{ fontSize: "0.76rem", color: "var(--text-dim)", marginTop: "0.65rem" }}>
                Hidden test inputs and expected outputs are protected on the server.
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
};
