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
  FileCode2,
  HelpCircle
} from "lucide-react";
import { Tooltip } from "./ui/Tooltip";
import { Select } from "./ui/Input";
import { Button } from "./ui/Button";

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
      "editor.background": "#09090c",
      "editor.foreground": "#f4f4f5",
      "editorLineNumber.foreground": "#52525b",
      "editorLineNumber.activeForeground": "#a1a1aa",
      "editor.lineHighlightBackground": "#141419",
      "editor.selectionBackground": "#27272f",
      "editorGutter.background": "#09090c",
      "editorIndentGuide.background1": "#18181f",
      "editorIndentGuide.activeBackground1": "#272730"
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
  const [lockedExpanded, setLockedExpanded] = useState(false);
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
      {/* Compact Editor File & Control Bar */}
      <div className="ide-file-bar">
        <div className="ide-file-bar-left">
          <span className="ide-file-tab">
            <FileCode2 size={13} color="#a1a1aa" aria-hidden="true" />
            <span>{fileTitle}</span>
          </span>

          {supportedLanguages.length > 1 ? (
            <Select
              size="sm"
              aria-label="Select programming language"
              className="cf-editor-lang-select"
              value={language}
              onChange={(e) => onLanguageChange?.(e.target.value)}
              disabled={isBusy}
            >
              {supportedLanguages.map((lang) => (
                <option key={lang} value={lang}>
                  {lang}
                </option>
              ))}
            </Select>
          ) : (
            <span className="cf-editor-lang-pill">{language}</span>
          )}
        </div>

        <div className="ide-file-bar-right">
          {hasLockedSections && (
            <div style={{ display: "inline-flex", alignItems: "center", gap: "0.25rem" }}>
              <button
                type="button"
                className={`ide-tab-btn cf-locked-toggle ${lockedExpanded ? "active" : ""}`}
                onClick={() => setLockedExpanded((prev) => !prev)}
                aria-expanded={lockedExpanded}
              >
                <Lock size={11} aria-hidden="true" />
                <span>Locked code</span>
                {lockedExpanded ? <ChevronUp size={12} /> : <ChevronDown size={12} />}
              </button>
              <Tooltip
                side="bottom"
                content="The main method handles test input and output automatically, so only your solution code needs to be edited."
              >
                <button
                  type="button"
                  className="btn-icon-subtle cf-tiny-help"
                  aria-label="Why is this code locked?"
                >
                  <HelpCircle size={13} />
                </button>
              </Tooltip>
            </div>
          )}

          {onSaveDraft && (
            <Button
              variant="ghost"
              size="sm"
              className="cf-btn-xs"
              onClick={onSaveDraft}
              disabled={isBusy}
              title="Save draft"
            >
              <Save size={12} />
              <span>{saveButtonLabel}</span>
            </Button>
          )}

          {hasSavedDraft && onDeleteDraft && (
            <button
              type="button"
              className="btn-icon-subtle cf-tiny-help"
              onClick={onDeleteDraft}
              disabled={isBusy}
              style={{ color: "#f87171" }}
              title="Delete saved draft"
              aria-label="Delete saved draft"
            >
              <Trash2 size={13} />
            </button>
          )}

          {!hideTopActions && (
            <>
              {onReset && (
                <Button
                  variant="ghost"
                  size="sm"
                  className="cf-btn-xs"
                  onClick={onReset}
                  disabled={isBusy}
                  title="Reset code"
                >
                  <RotateCcw size={12} />
                  <span>Reset</span>
                </Button>
              )}

              {isBusy && onCancelExecution ? (
                <Button
                  variant="danger"
                  size="sm"
                  className="cf-btn-xs"
                  onClick={onCancelExecution}
                >
                  <XCircle size={12} />
                  <span>Cancel</span>
                </Button>
              ) : (
                <>
                  {onRun && (
                    <Button
                      variant="secondary"
                      size="sm"
                      className="cf-btn-xs"
                      onClick={onRun}
                      disabled={isBusy}
                      aria-label="Run Code"
                    >
                      <Play size={12} />
                      <span>{isRunning ? "Running..." : "Run"}</span>
                    </Button>
                  )}

                  {showSubmitButton && onSubmit && (
                    <Button
                      variant="primary"
                      size="sm"
                      className="cf-btn-xs"
                      onClick={onSubmit}
                      disabled={isBusy}
                      aria-label="Submit Code"
                    >
                      <Send size={12} />
                      <span>{isSubmitting ? "Submitting..." : "Submit"}</span>
                    </Button>
                  )}
                </>
              )}
            </>
          )}
        </div>
      </div>

      {/* Slim Read-Only Locked Header */}
      {hasLockedSections && question.lockedHeader?.trim() && (
        <div
          className={`locked-code-strip ${lockedExpanded ? "is-expanded" : "is-collapsed"}`}
          aria-label="Locked header code"
        >
          <div className="locked-inline-row">
            <Lock size={10} className="locked-inline-icon" aria-hidden="true" />
            <pre className={`locked-code-pre ${lockedExpanded ? "" : "is-compact"}`}>
              {question.lockedHeader}
            </pre>
          </div>
        </div>
      )}

      {/* Dominant Editable Monaco Editor */}
      <div
        className="monaco-container"
        style={{ minHeight: editorHeight === "100%" ? "240px" : editorHeight }}
      >
        <Suspense
          fallback={
            <textarea
              aria-label="Code editor"
              className="code-textarea code-font"
              style={{
                minHeight: editorHeight === "100%" ? "240px" : editorHeight,
                width: "100%"
              }}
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

      {/* Slim Collapsible Locked Footer / Main Method */}
      {hasLockedSections && question.lockedFooter?.trim() && (
        <div
          className={`locked-code-strip is-footer ${lockedExpanded ? "is-expanded" : "is-collapsed"}`}
          aria-label="Locked main method driver"
        >
          <div className="locked-strip-head">
            <span className="locked-inline-label">
              <Lock size={10} aria-hidden="true" />
              <span>Locked code</span>
            </span>
            <button
              type="button"
              onClick={() => setLockedExpanded((p) => !p)}
              className="locked-toggle-link"
            >
              {lockedExpanded ? "Hide" : "Show"}
            </button>
          </div>
          <pre
            className={`locked-code-pre ${lockedExpanded ? "" : "is-compact"}`}
            style={{
              maxHeight: lockedExpanded ? "180px" : "20px",
              overflowY: lockedExpanded ? "auto" : "hidden"
            }}
          >
            {question.lockedFooter}
          </pre>
        </div>
      )}
    </div>
  );
};
