import React, { useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import {
  Terminal,
  CheckCircle2,
  XCircle,
  Lock,
  Clock,
  Cpu,
  RefreshCw,
  AlertTriangle
} from "lucide-react";

export const TestCaseResultsPanel = ({
  result,
  errorMsg = "",
  isRunning = false,
  isSubmitting = false,
  onRetry
}) => {
  const [activeTab, setActiveTab] = useState("cases");
  const reduce = useReducedMotion();

  const isBusy = isRunning || isSubmitting;
  const results = Array.isArray(result?.results) ? result.results : [];
  const hasErrors = Boolean(result?.compileError || result?.runtimeError || errorMsg);

  return (
    <div className="console-panel" data-testid="test-results-panel">
      <div className="console-header" style={{ flexWrap: "wrap", gap: "0.5rem" }}>
        <div style={{ display: "flex", alignItems: "center", gap: "0.5rem" }}>
          <Terminal size={14} color="#ff6a00" />
          <span className="console-title">
            {result?.mode === "submit" ? "SUBMISSION VERDICT" : "TEST EXECUTION"}
          </span>

          <div className="tab-pills-inline">
            <button
              type="button"
              className={`tab-pill-sm ${activeTab === "cases" ? "active" : ""}`}
              onClick={() => setActiveTab("cases")}
            >
              Test Cases {results.length > 0 ? `(${result.passedCount}/${result.totalCount})` : ""}
            </button>
            <button
              type="button"
              className={`tab-pill-sm ${activeTab === "console" ? "active" : ""}`}
              onClick={() => setActiveTab("console")}
            >
              Diagnostics {hasErrors ? "!" : ""}
            </button>
          </div>
        </div>

        {result && !isBusy && (
          <div style={{ display: "flex", alignItems: "center", gap: "0.6rem", flexWrap: "wrap" }}>
            <span style={{ fontSize: "0.78rem", color: "var(--text-muted)", display: "inline-flex", alignItems: "center", gap: "0.25rem" }}>
              <Clock size={12} /> {result.executionTimeMs ?? 0}ms
            </span>
            {result.totalCount > 0 && (
              <span style={{ fontSize: "0.8rem", fontWeight: 700, color: "#fff" }}>
                Test Cases Passed: {result.passedCount}/{result.totalCount}
              </span>
            )}
            <span className={`badge ${result.passed ? "badge-easy" : "badge-hard"}`}>
              {result.passed ? <CheckCircle2 size={12} /> : <XCircle size={12} />}
              {result.status}
            </span>
          </div>
        )}
      </div>

      <div className="console-body" style={{ maxHeight: "320px", minHeight: "150px" }}>
        {isBusy ? (
          <div style={{ color: "var(--orange-400)", display: "flex", alignItems: "center", gap: "0.55rem", padding: "0.75rem 0" }}>
            <Cpu size={16} />
            <span>
              {isSubmitting
                ? "Reconstructing server driver and evaluating public + hidden test cases via Judge0..."
                : "Running public sample test cases via Judge0 sandbox..."}
            </span>
          </div>
        ) : errorMsg ? (
          <div className="execution-error-box" role="alert">
            <div style={{ display: "flex", alignItems: "center", gap: "0.5rem", color: "#ef4444", fontWeight: 700 }}>
              <AlertTriangle size={16} />
              <span>Execution Error</span>
            </div>
            <p style={{ marginTop: "0.4rem", color: "#fca5a5", fontSize: "0.86rem" }}>{errorMsg}</p>
            {onRetry && (
              <button
                type="button"
                className="btn-secondary"
                onClick={onRetry}
                style={{ marginTop: "0.75rem", padding: "0.38rem 0.75rem", fontSize: "0.8rem" }}
              >
                <RefreshCw size={13} />
                Retry Execution
              </button>
            )}
          </div>
        ) : !result ? (
          <div style={{ color: "var(--text-dim)", padding: "0.5rem 0" }}>
            Click <strong>Run Code</strong> to test visible samples, or <strong>Submit Code</strong> to evaluate all public and hidden test cases.
          </div>
        ) : activeTab === "console" || result.compileError || (result.runtimeError && results.length === 0) ? (
          <div style={{ display: "flex", flexDirection: "column", gap: "0.75rem" }}>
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
              <div style={{ color: "var(--text-muted)", fontSize: "0.84rem" }}>
                Provider: {result.apiProvider || "Judge0 Cloud Sandbox"} &bull; Status: {result.status} &bull; Execution Time: {result.executionTimeMs ?? 0}ms
              </div>
            )}
          </div>
        ) : (
          <motion.div
            key={`${result.mode}-${result.passedCount}-${result.totalCount}-${result.status}`}
            className="test-cases-grid"
            initial={reduce ? false : { opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
          >
            {results.map((tc, idx) => (
              <div
                key={idx}
                className={`test-case-card ${tc.passed ? "tc-passed" : "tc-failed"}`}
              >
                <div className="tc-header">
                  <span style={{ display: "flex", alignItems: "center", gap: "0.4rem", fontWeight: 700, fontSize: "0.84rem" }}>
                    {tc.isHidden && <Lock size={12} color="var(--text-dim)" />}
                    {tc.label}: {tc.passed ? "Passed" : tc.status || "Failed"}
                  </span>
                  <span className={`badge ${tc.passed ? "badge-easy" : "badge-hard"}`}>
                    {tc.passed ? <CheckCircle2 size={11} /> : <XCircle size={11} />}
                    {tc.passed ? "Passed" : "Failed"}
                  </span>
                </div>

                {!tc.isHidden ? (
                  <div className="tc-io-grid">
                    <div>
                      <span className="tc-io-label">Input:</span>
                      <pre className="tc-io-val">{tc.input || "None"}</pre>
                    </div>
                    <div>
                      <span className="tc-io-label">Expected:</span>
                      <pre className="tc-io-val">{tc.expectedOutput}</pre>
                    </div>
                    <div>
                      <span className="tc-io-label">Actual:</span>
                      <pre className="tc-io-val" style={{ color: tc.passed ? "#22c55e" : "#fca5a5" }}>
                        {tc.actualOutput}
                      </pre>
                    </div>
                  </div>
                ) : (
                  <div style={{ fontSize: "0.78rem", color: "var(--text-dim)", marginTop: "0.25rem" }}>
                    Hidden test inputs and expected outputs are protected on the server.
                  </div>
                )}
              </div>
            ))}
          </motion.div>
        )}
      </div>
    </div>
  );
};
