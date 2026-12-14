import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { PlusCircle, Shield, Trash2, Check, ExternalLink, Lock, Unlock } from "lucide-react";
import { useAuth } from "../hooks/useAuth";

export const AdminPortal = ({
  questions = [],
  onAddQuestion,
  onDeleteQuestion,
  onSelectQuestion,
  isAdminUnlocked,
  setIsAdminUnlocked
}) => {
  const navigate = useNavigate();
  const { user, isSupabaseConfigured } = useAuth();

  const [title, setTitle] = useState("");
  const [language, setLanguage] = useState("Java");
  const [difficulty, setDifficulty] = useState("Easy");
  const [description, setDescription] = useState("");
  const [inputFormat, setInputFormat] = useState("");
  const [outputFormat, setOutputFormat] = useState("");
  const [sampleInput, setSampleInput] = useState("");
  const [expectedOutput, setExpectedOutput] = useState("");
  const [starterCode, setStarterCode] = useState(`public class Main {
    public static void main(String[] args) {
        System.out.println("Result");
    }
}`);
  const [successMsg, setSuccessMsg] = useState("");

  const hasAdminAccess = isSupabaseConfigured
    ? user?.role === "admin"
    : Boolean(isAdminUnlocked);

  const handleLanguageChange = (e) => {
    const lang = e.target.value;
    setLanguage(lang);
    if (lang === "Java") {
      setStarterCode(`public class Main {
    public static void main(String[] args) {
        System.out.println("Output");
    }
}`);
    } else if (lang === "Python") {
      setStarterCode(`def solution():\n    print("Output")\n\nsolution()`);
    } else if (lang === "C") {
      setStarterCode(`#include <stdio.h>\n\nint main() {\n    printf("Output\\n");\n    return 0;\n}`);
    } else if (lang === "C++") {
      setStarterCode(`#include <iostream>\nusing namespace std;\n\nint main() {\n    cout << "Output" << endl;\n    return 0;\n}`);
    } else if (lang === "JavaScript") {
      setStarterCode(`console.log("Output");`);
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!title.trim() || !expectedOutput.trim()) {
      return;
    }

    const newQuestion = {
      id: "custom-" + Date.now(),
      title: title.trim(),
      language,
      languageId: language.toLowerCase() === "c++" ? "cpp" : language.toLowerCase(),
      topicId: language === "Java" ? "java-basic-io" : `${language.toLowerCase()}-basics`,
      topicName: "Custom Problem",
      difficulty,
      marks: 5,
      driverMode: "program",
      description: description.trim() || "Complete the solution to match the expected output.",
      inputFormat: inputFormat.trim() || "Standard input",
      outputFormat: outputFormat.trim() || "Standard output",
      sampleInput: sampleInput.trim() || "None",
      expectedOutput: expectedOutput.trim(),
      sampleOutput: expectedOutput.trim(),
      publicTestCases: [
        {
          id: "custom-pub-" + Date.now(),
          stdin: sampleInput.trim() === "None" ? "" : sampleInput.trim(),
          displayInput: sampleInput.trim() || "None",
          expectedOutput: expectedOutput.trim()
        }
      ],
      starterCode: starterCode.trim()
    };

    onAddQuestion(newQuestion);
    setSuccessMsg(`Problem "${title}" added.`);

    setTitle("");
    setDescription("");
    setInputFormat("");
    setOutputFormat("");
    setSampleInput("");
    setExpectedOutput("");

    setTimeout(() => {
      setSuccessMsg("");
    }, 3500);
  };

  if (!hasAdminAccess) {
    return (
      <div className="admin-wrapper" style={{ display: "flex", justifyContent: "center", paddingTop: "4rem" }}>
        <div className="modal-card" style={{ maxWidth: "440px", margin: "0 auto", textAlign: "center" }}>
          <div className="cf-empty-icon" style={{ margin: "0 auto 1rem" }}>
            <Lock size={18} />
          </div>
          <h1 style={{ fontSize: "1.25rem", fontWeight: 600, color: "var(--text-main)" }}>
            Administrator Access Required
          </h1>
          <p style={{ color: "var(--text-muted)", fontSize: "0.86rem", marginTop: "0.45rem", lineHeight: 1.5 }}>
            {isSupabaseConfigured
              ? "This area is restricted to authorized instructors and platform administrators."
              : "Enable local problem authoring to test adding custom questions."}
          </p>

          {!isSupabaseConfigured && (
            <button
              type="button"
              className="btn-primary"
              style={{ width: "100%", marginTop: "1.25rem" }}
              onClick={() => setIsAdminUnlocked(true)}
            >
              <Unlock size={15} />
              <span>Unlock Authoring Tools</span>
            </button>
          )}
        </div>
      </div>
    );
  }

  return (
    <div className="admin-wrapper">
      <div className="admin-header">
        <div>
          <h1 className="problems-title">Admin Portal</h1>
          <p className="problems-subtitle">
            Create and manage coding problems and platform diagnostics.
          </p>
        </div>

        <div style={{ display: "flex", alignItems: "center", gap: "0.75rem", flexWrap: "wrap" }}>
          <div className="user-tag">
            <Shield size={13} color="#22c55e" />
            <span>
              {isSupabaseConfigured ? "Supabase & Judge0 Active" : "Local Preview Mode"}
            </span>
          </div>

          {!isSupabaseConfigured && (
            <button
              type="button"
              className="btn-secondary cf-btn-sm"
              onClick={() => setIsAdminUnlocked(false)}
            >
              <Lock size={13} />
              <span>Lock</span>
            </button>
          )}
        </div>
      </div>

      <div className="admin-card">
        <h2 className="admin-card-title" style={{ display: "flex", alignItems: "center", gap: "0.45rem" }}>
          <PlusCircle size={16} />
          <span>Add New Problem</span>
        </h2>

        {successMsg && (
          <div className="auth-success-alert">
            <Check size={15} />
            <span>{successMsg}</span>
          </div>
        )}

        <form onSubmit={handleSubmit}>
          <div className="form-grid">
            <div className="form-group">
              <label className="form-label">Problem Title *</label>
              <input
                type="text"
                className="form-input cf-input-control"
                placeholder="e.g. Find Max Element"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                required
              />
            </div>

            <div className="form-group">
              <label className="form-label">Language</label>
              <select
                className="form-select cf-select-control"
                value={language}
                onChange={handleLanguageChange}
              >
                <option value="Java">Java</option>
                <option value="Python">Python</option>
                <option value="C">C</option>
                <option value="C++">C++</option>
                <option value="JavaScript">JavaScript</option>
              </select>
            </div>

            <div className="form-group">
              <label className="form-label">Difficulty</label>
              <select
                className="form-select cf-select-control"
                value={difficulty}
                onChange={(e) => setDifficulty(e.target.value)}
              >
                <option value="Easy">Easy</option>
                <option value="Medium">Medium</option>
                <option value="Hard">Hard</option>
              </select>
            </div>

            <div className="form-group">
              <label className="form-label">Expected Output *</label>
              <input
                type="text"
                className="form-input cf-input-control"
                placeholder="e.g. 100 or Hello"
                value={expectedOutput}
                onChange={(e) => setExpectedOutput(e.target.value)}
                required
              />
            </div>

            <div className="form-group full-width">
              <label className="form-label">Description</label>
              <textarea
                className="form-textarea"
                placeholder="Explain the problem requirements..."
                value={description}
                onChange={(e) => setDescription(e.target.value)}
              />
            </div>

            <div className="form-group">
              <label className="form-label">Sample Input</label>
              <input
                type="text"
                className="form-input cf-input-control"
                placeholder="e.g. [4, 9, 2]"
                value={sampleInput}
                onChange={(e) => setSampleInput(e.target.value)}
              />
            </div>

            <div className="form-group">
              <label className="form-label">Input Format</label>
              <input
                type="text"
                className="form-input cf-input-control"
                placeholder="e.g. Array of integers"
                value={inputFormat}
                onChange={(e) => setInputFormat(e.target.value)}
              />
            </div>

            <div className="form-group full-width">
              <label className="form-label">Starter Code</label>
              <textarea
                className="form-textarea code-font"
                style={{ minHeight: "130px" }}
                value={starterCode}
                onChange={(e) => setStarterCode(e.target.value)}
              />
            </div>
          </div>

          <button type="submit" className="btn-primary" style={{ marginTop: "0.75rem" }}>
            <PlusCircle size={15} />
            <span>Publish Problem</span>
          </button>
        </form>
      </div>

      <section className="cf-panel">
        <div className="dashboard-panel-header">
          <h2 className="dashboard-panel-title">Published Problems ({questions.length})</h2>
        </div>

        <div className="cf-row-list">
          {questions.map((q) => (
            <div key={q.id} className="dashboard-problem-item">
              <div style={{ minWidth: 0 }}>
                <div style={{ display: "flex", alignItems: "center", gap: "0.45rem", marginBottom: "0.25rem" }}>
                  <span className="badge badge-lang">{q.language}</span>
                  <span className="badge badge-soon">{q.difficulty}</span>
                </div>
                <div className="dashboard-problem-title">{q.title}</div>
                <div className="dashboard-problem-desc">{q.description}</div>
              </div>

              <div style={{ display: "flex", alignItems: "center", gap: "0.45rem", flexShrink: 0 }}>
                <button
                  type="button"
                  className="btn-secondary cf-btn-sm"
                  onClick={() => {
                    if (typeof onSelectQuestion === "function") {
                      onSelectQuestion(q);
                    }
                    navigate(`/problem/${q.id}`);
                  }}
                >
                  <ExternalLink size={13} />
                  <span>Open</span>
                </button>

                {q.id.startsWith("custom-") && (
                  <button
                    type="button"
                    className="btn-icon-subtle"
                    onClick={() => onDeleteQuestion(q.id)}
                    style={{ color: "#f87171" }}
                    title="Delete custom problem"
                    aria-label="Delete custom problem"
                  >
                    <Trash2 size={14} />
                  </button>
                )}
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};
