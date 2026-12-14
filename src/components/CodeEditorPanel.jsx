import React, { Suspense, lazy, useState } from "react";
import {
  Lock,
  Play,
  Send,
  RotateCcw,
  Save,
  Trash2,
  XCircle,
  ChevronDown,
  ChevronUp,
  FileCode2
} from "lucide-react";

const MonacoEditor = lazy(() => import("@monaco-editor/react"));

const MONACO_LANG_MAP = {
  Java: "java",
  Python: "python",
  C: "c",
  "C++": "cpp",
  JavaScript: "javascript"
};

function defineCodeForgeTheme(monaco) {
  if (!monaco?.editor?.defineTheme) return;
  monaco.editor.defineTheme("codeforge-zinc", {
    base: "vs-dark",
    inherit: true,
    rules: [],
    colors: {
      "editor.background": "#09090b",
      "editor.foreground": "#fafafa",
      "editorLineNumber.foreground": "#52525b",
      "editorLineNumber.activeForeground": "#a1a1aa",
      "editor.lineHighlightBackground": "#18181b",
      "editor.selectionBackground": "#27272a",
      "editorGutter.background": "#09090b",
      "editorIndentGuide.background1": "#18181b",
      "editorIndentGuide.activeBackground1": "#27272a"
    }
  });
}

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
  editorHeight = "100%",
  hideTopActions = false
}) => {
  const [driverExpanded, setDriverExpanded] = useState(false);
  const isBusy = isRunning || isSubmitting;
  const hasLockedSections =
    Boolean(question?.lockedHeader?.trim() || question?.lockedFooter?.trim()) &&
    (!question?.language || question.language === language);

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
      {/* Editor File & Utility Bar */}
      <div className="ide-file-bar">
        <div style={{ display: "flex", alignItems: "center", gap: "0.55rem", minWidth: 0 }}>
          <span className="ide-file-tab">
            <FileCode2 size={14} color="#a1a1aa" aria-hidden="true" />
            {fileTitle}
          </span>

          {supportedLanguages.length > 1 ? (
            <select
              aria-label="Select programming language"
              className="form-select"
              style={{ padding: "0.2rem 0.5rem", fontSize: "0.76rem", height: "26px" }}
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

          {question?.functionSignature && (
            <code
              className="hide-sm"
              style={{
                fontSize: "0.72rem",
                color: "var(--text-dim)",
                fontFamily: "var(--font-mono)",
                whiteSpace: "nowrap",
                overflow: "hidden",
                textOverflow: "ellipsis",
                maxWidth: "320px"
              }}
              title={question.functionSignature}
            >
              {question.functionSignature}
            </code>
          )}
        </div>

        <div style={{ display: "flex", alignItems: "center", gap: "0.4rem", flexWrap: "wrap" }}>
          {hasLockedSections && (
            <button
              type="button"
              className="ide-tab-btn"
              onClick={() => setDriverExpanded((prev) => !prev)}
              aria-expanded={driverExpanded}
              title="Expand or collapse read-only wrapper driver code"
              style={{ height: "26px", padding: "0 0.5rem", fontSize: "0.74rem", border: "1px solid var(--border)" }}
            >
              <Lock size={11} aria-hidden="true" />
              <span>{driverExpanded ? "Collapse Driver" : "Expand Driver"}</span>
              {driverExpanded ? <ChevronUp size={12} /> : <ChevronDown size={12} />}
            </button>
          )}

          {onSaveDraft && (
            <button
              type="button"
              className="btn-secondary"
              onClick={onSaveDraft}
              disabled={isBusy}
              style={{ padding: "0.24rem 0.6rem", fontSize: "0.75rem", height: "26px" }}
              title="Save code draft"
            >
              <Save size={12} />
              <span>{saveButtonLabel}</span>
            </button>
          )}

          {hasSavedDraft && onDeleteDraft && (
            <button
              type="button"
              className="btn-icon-subtle"
              onClick={onDeleteDraft}
              disabled={isBusy}
              style={{ height: "26px", width: "26px", color: "#f87171" }}
              title="Delete saved draft"
              aria-label="Delete saved draft"
            >
              <Trash2 size={13} />
            </button>
          )}

          {!hideTopActions && (
            <>
              {onReset && (
                <button
                  type="button"
                  className="btn-secondary"
                  onClick={onReset}
                  disabled={isBusy}
                  style={{ padding: "0.24rem 0.6rem", fontSize: "0.75rem", height: "26px" }}
                  title="Reset editor to starter template"
                >
                  <RotateCcw size={12} />
                  <span>Reset</span>
                </button>
              )}

              {isBusy && onCancelExecution ? (
                <button
                  type="button"
                  className="btn-danger"
                  onClick={onCancelExecution}
                  style={{ padding: "0.24rem 0.65rem", fontSize: "0.75rem", height: "26px" }}
                >
                  <XCircle size={13} />
                  <span>Cancel</span>
                </button>
              ) : (
                <>
                  {onRun && (
                    <button
                      type="button"
                      className="btn-secondary"
                      onClick={onRun}
                      disabled={isBusy}
                      style={{ padding: "0.24rem 0.7rem", fontSize: "0.76rem", height: "26px" }}
                    >
                      <Play size={12} />
                      <span>{isRunning ? "Running..." : "Run Code"}</span>
                    </button>
                  )}

                  {showSubmitButton && onSubmit && (
                    <button
                      type="button"
                      className="btn-primary"
                      onClick={onSubmit}
                      disabled={isBusy}
                      style={{ padding: "0.24rem 0.75rem", fontSize: "0.76rem", height: "26px" }}
                    >
                      <Send size={12} />
                      <span>{isSubmitting ? "Evaluating..." : "Submit Code"}</span>
                    </button>
                  )}
                </>
              )}
            </>
          )}
        </div>
      </div>

      {/* Compact Read-Only Locked Header */}
      {hasLockedSections && question.lockedHeader?.trim() && (
        <div className="locked-code-strip" aria-label="Locked header code">
          <div className="locked-strip-head">
            <span style={{ display: "inline-flex", alignItems: "center", gap: "0.35rem" }}>
              <Lock size={11} aria-hidden="true" />
              <span>Locked header (read-only)</span>
            </span>
          </div>
          <pre className={`locked-code-pre ${driverExpanded ? "" : "is-compact"}`}>
            {question.lockedHeader}
          </pre>
        </div>
      )}

      {/* Editable Monaco Function Area */}
      <div className="monaco-container" style={{ minHeight: editorHeight === "100%" ? "220px" : editorHeight }}>
        <Suspense
          fallback={
            <textarea
              aria-label="Code editor"
              className="code-textarea code-font"
              style={{ minHeight: editorHeight === "100%" ? "220px" : editorHeight, width: "100%" }}
              value={code}
              onChange={(e) => onChange(e.target.value)}
              spellCheck={false}
            />
          }
        >
          <MonacoEditor
            height={editorHeight === "100%" ? "100%" : editorHeight}
            language={MONACO_LANG_MAP[language] || "java"}
            theme="codeforge-zinc"
            beforeMount={defineCodeForgeTheme}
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
              padding: { top: 12, bottom: 12 },
              renderLineHighlight: "line",
              overviewRulerLanes: 0
            }}
          />
        </Suspense>
      </div>

      {/* Compact Collapsible Locked Main Driver */}
      {hasLockedSections && question.lockedFooter?.trim() && (
        <div className="locked-code-strip is-footer" aria-label="Locked main method driver">
          <div className="locked-strip-head">
            <span style={{ display: "inline-flex", alignItems: "center", gap: "0.35rem" }}>
              <Lock size={11} aria-hidden="true" />
              <span>Locked main() driver (server-enforced read-only)</span>
            </span>
            <button
              type="button"
              onClick={() => setDriverExpanded((p) => !p)}
              style={{ fontSize: "0.72rem", color: "var(--text-muted)" }}
            >
              {driverExpanded ? "Hide" : "Show"}
            </button>
          </div>
          <pre
            className={`locked-code-pre ${driverExpanded ? "" : "is-compact"}`}
            style={{ maxHeight: driverExpanded ? "190px" : "22px", overflowY: driverExpanded ? "auto" : "hidden" }}
          >
            {question.lockedFooter}
          </pre>
        </div>
      )}
    </div>
  );
};
