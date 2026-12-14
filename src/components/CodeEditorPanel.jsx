import React, { Suspense, lazy, useState } from "react";
import { Lock, Play, Send, RotateCcw, Save, Trash2, XCircle } from "lucide-react";

const MonacoEditor = lazy(() => import("@monaco-editor/react"));

const MONACO_LANG_MAP = {
  Java: "java",
  Python: "python",
  C: "c",
  "C++": "cpp",
  JavaScript: "javascript"
};

export const CodeEditorPanel = ({
  question,
  language = "Java",
  supportedLanguages = ["Java"],
  onLanguageChange,
  code,
  onChange,
  onRun,
  onSubmit,
  onReset,
  onSaveDraft,
  onDeleteDraft,
  hasSavedDraft = false,
  isRunning = false,
  isSubmitting = false,
  onCancelExecution,
  showSubmitButton = true,
  saveButtonLabel = "Save Draft",
  editorHeight = "330px"
}) => {
  const [showLockedDriver, setShowLockedDriver] = useState(true);
  const isBusy = isRunning || isSubmitting;
  const hasLockedSections = Boolean(
    question?.lockedHeader?.trim() || question?.lockedFooter?.trim()
  ) && (!question?.language || question.language === language);

  const fileTitle =
    language === "Java"
      ? "Main.java"
      : language === "Python"
      ? "main.py"
      : language === "C"
      ? "main.c"
      : language === "C++"
      ? "main.cpp"
      : "main.js";

  return (
    <div className="code-editor-shell">
      {/* Editor Toolbar */}
      <div className="panel-header" style={{ flexWrap: "wrap", gap: "0.6rem" }}>
        <div style={{ display: "flex", alignItems: "center", gap: "0.65rem", flexWrap: "wrap" }}>
          <span className="panel-header-title" style={{ fontFamily: "var(--font-mono)", fontSize: "0.86rem" }}>
            {fileTitle}
          </span>

          {supportedLanguages.length > 1 ? (
            <select
              aria-label="Select programming language"
              className="form-select"
              style={{ padding: "0.28rem 0.65rem", fontSize: "0.82rem" }}
              value={language}
              onChange={(e) => onLanguageChange?.(e.target.value)}
              disabled={isBusy}
            >
              {supportedLanguages.map((lang) => (
                <option key={lang} value={lang}>
                  {lang}
                </option>
              ))}
            </select>
          ) : (
            <span className="badge badge-lang">{language}</span>
          )}

          {hasLockedSections && (
            <button
              type="button"
              className="badge badge-soon"
              onClick={() => setShowLockedDriver((prev) => !prev)}
              title="Toggle read-only driver code visibility"
            >
              <Lock size={11} />
              {showLockedDriver ? "Hide Locked Driver" : "Show Locked Driver"}
            </button>
          )}
        </div>

        <div style={{ display: "flex", alignItems: "center", gap: "0.45rem", flexWrap: "wrap" }}>
          {onSaveDraft && (
            <button
              type="button"
              className="btn-secondary"
              onClick={onSaveDraft}
              disabled={isBusy}
              style={{ padding: "0.38rem 0.7rem", fontSize: "0.8rem" }}
              title="Save your code draft"
            >
              <Save size={13} />
              <span>{saveButtonLabel}</span>
            </button>
          )}

          {hasSavedDraft && onDeleteDraft && (
            <button
              type="button"
              className="btn-secondary"
              onClick={onDeleteDraft}
              disabled={isBusy}
              style={{ padding: "0.38rem 0.65rem", fontSize: "0.8rem", color: "#fca5a5" }}
              title="Delete saved draft"
            >
              <Trash2 size={13} />
            </button>
          )}

          <button
            type="button"
            className="btn-secondary"
            onClick={onReset}
            disabled={isBusy}
            style={{ padding: "0.38rem 0.7rem", fontSize: "0.8rem" }}
            title="Reset editor to starter template"
          >
            <RotateCcw size={13} />
            <span>Reset</span>
          </button>

          {isBusy && onCancelExecution ? (
            <button
              type="button"
              className="btn-danger"
              onClick={onCancelExecution}
              style={{ padding: "0.38rem 0.8rem", fontSize: "0.82rem" }}
            >
              <XCircle size={14} />
              <span>Cancel</span>
            </button>
          ) : (
            <>
              <button
                type="button"
                className="btn-secondary"
                onClick={onRun}
                disabled={isBusy}
                style={{ padding: "0.38rem 0.85rem", fontSize: "0.82rem", borderColor: "var(--orange-border)" }}
              >
                <Play size={13} color="#ff6a00" />
                <span>{isRunning ? "Running..." : "Run Code"}</span>
              </button>

              {showSubmitButton && (
                <button
                  type="button"
                  className="btn-primary"
                  onClick={onSubmit}
                  disabled={isBusy}
                  style={{ padding: "0.38rem 0.95rem", fontSize: "0.82rem" }}
                >
                  <Send size={13} />
                  <span>{isSubmitting ? "Evaluating..." : "Submit Code"}</span>
                </button>
              )}
            </>
          )}
        </div>
      </div>

      {/* Read-Only Locked Header */}
      {hasLockedSections && showLockedDriver && question.lockedHeader?.trim() && (
        <div className="locked-code-block" aria-label="Locked header code">
          <div className="locked-code-banner">
            <Lock size={12} />
            <span>LOCKED HEADER (READ-ONLY)</span>
          </div>
          <pre className="locked-code-pre">{question.lockedHeader}</pre>
        </div>
      )}

      {/* Editable Student Function / Class Area */}
      <div className="monaco-container" style={{ minHeight: editorHeight }}>
        {hasLockedSections && (
          <div className="editable-zone-banner">
            <span>EDITABLE REGION — Write your method or class logic below</span>
            {question?.functionSignature && (
              <code className="signature-chip">{question.functionSignature}</code>
            )}
          </div>
        )}
        <Suspense
          fallback={
            <textarea
              aria-label="Code editor"
              className="code-textarea code-font"
              style={{ minHeight: editorHeight, width: "100%" }}
              value={code}
              onChange={(e) => onChange(e.target.value)}
              spellCheck={false}
            />
          }
        >
          <MonacoEditor
            height={editorHeight}
            language={MONACO_LANG_MAP[language] || "java"}
            theme="vs-dark"
            value={code}
            onChange={(val) => onChange(val ?? "")}
            options={{
              minimap: { enabled: false },
              fontSize: 13.5,
              fontFamily: "'JetBrains Mono', monospace",
              lineNumbers: "on",
              scrollBeyondLastLine: false,
              automaticLayout: true,
              tabSize: 4,
              wordWrap: "on",
              padding: { top: 10, bottom: 10 }
            }}
          />
        </Suspense>
      </div>

      {/* Read-Only Locked Main Method / Footer */}
      {hasLockedSections && showLockedDriver && question.lockedFooter?.trim() && (
        <div className="locked-code-block locked-footer-block" aria-label="Locked main method driver">
          <div className="locked-code-banner">
            <Lock size={12} />
            <span>LOCKED MAIN METHOD / DRIVER (READ-ONLY — ENFORCED ON SERVER)</span>
          </div>
          <pre className="locked-code-pre">{question.lockedFooter}</pre>
        </div>
      )}
    </div>
  );
};
