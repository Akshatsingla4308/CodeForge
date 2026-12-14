import React from "react";
import { useNavigate } from "react-router-dom";
import { ArrowRight, Code2, Play, ChevronRight, CheckCircle2, Terminal, ClipboardCheck, Lock } from "lucide-react";
import { useAuth } from "../hooks/useAuth";
import { initialQuestions } from "../data/publicQuestions";
import { SparklesCore } from "./SparklesCore";

export const LandingPage = ({ questions = [] }) => {
  const navigate = useNavigate();
  const { user } = useAuth();
  const safeQuestions = Array.isArray(questions) && questions.length > 0 ? questions : initialQuestions;

  return (
    <div className="landing-container">
      {/* Hero Section */}
      <section className="hero-section">
        <SparklesCore particleDensity={65} />
        <div className="hero-badge">
          <Terminal size={14} />
          Chitkara University Exam-Ready Coding Practice
        </div>

        <h1 className="hero-title">
          Master Java, DSA &amp; Practice Exams on <span className="hero-gradient-text">CodeForge</span>
        </h1>

        <p className="hero-subtitle">
          Function-based coding workspace with locked main methods, real Judge0 sandbox execution against hidden test cases, 32 Java topics, and timed 25-mark practice assessments.
        </p>

        <div className="hero-actions">
          {user ? (
            <>
              <button
                type="button"
                className="btn-primary"
                onClick={() => navigate("/dashboard")}
                style={{ padding: "0.8rem 1.6rem", fontSize: "1rem" }}
              >
                Go to Dashboard
                <ArrowRight size={17} />
              </button>
              <button
                type="button"
                className="btn-secondary"
                onClick={() => navigate("/practice/java")}
                style={{ padding: "0.8rem 1.5rem", fontSize: "1rem" }}
              >
                <Play size={16} color="#ff6a00" />
                Java 32 Topics
              </button>
              <button
                type="button"
                className="btn-secondary"
                onClick={() => navigate("/tests")}
                style={{ padding: "0.8rem 1.5rem", fontSize: "1rem" }}
              >
                <ClipboardCheck size={16} color="#22c55e" />
                CE Practice Tests
              </button>
            </>
          ) : (
            <>
              <button
                type="button"
                className="btn-primary"
                onClick={() => navigate("/login")}
                style={{ padding: "0.8rem 1.6rem", fontSize: "1rem" }}
              >
                Start Practicing
                <ArrowRight size={17} />
              </button>
              <button
                type="button"
                className="btn-secondary"
                onClick={() => navigate("/register")}
                style={{ padding: "0.8rem 1.5rem", fontSize: "1rem" }}
              >
                Create Student Account
              </button>
            </>
          )}
        </div>
      </section>

      {/* Feature Highlights Grid */}
      <section className="features-grid">
        <div className="feature-card">
          <div className="feature-icon-wrapper">
            <Lock size={20} />
          </div>
          <h3>Locked Main Method IDE</h3>
          <p>
            Focus strictly on the required Java method or OOP class in Monaco Editor while trusted server drivers handle I/O parsing.
          </p>
        </div>

        <div className="feature-card">
          <div className="feature-icon-wrapper">
            <CheckCircle2 size={20} />
          </div>
          <h3>Public + Hidden Test Cases</h3>
          <p>
            Run visible samples instantly or Submit to evaluate against protected server-side hidden edge cases on Judge0 Cloud.
          </p>
        </div>

        <div className="feature-card">
          <div className="feature-icon-wrapper">
            <ClipboardCheck size={20} />
          </div>
          <h3>25-Mark CE Practice Tests</h3>
          <p>
            Timed mock assessments featuring 5 MCQs (1 mark), 2 medium coding functions (5 marks), and 1 hard challenge (10 marks).
          </p>
        </div>

        <div className="feature-card">
          <div className="feature-icon-wrapper">
            <Code2 size={20} />
          </div>
          <h3>32 Java Topics + Multi-Lang</h3>
          <p>
            Covers ArrayList, HashMap, Stack, Queue, OOP, Two Pointers, Sliding Window, plus Python, C++, C, and JavaScript.
          </p>
        </div>
      </section>

      {/* Featured Challenges */}
      <section className="section-container">
        <div className="section-header">
          <h2 className="section-title">Featured Java Examination Problems</h2>
          <p className="section-desc">
            Practice curated function-based and OOP challenges modeled after semester coding evaluations.
          </p>
        </div>

        <div className="problem-cards-grid">
          {safeQuestions.slice(0, 3).map((q) => (
            <div key={q.id} className="problem-card">
              <div>
                <div className="problem-card-top">
                  <span className={`badge ${q.difficulty === "Easy" ? "badge-easy" : q.difficulty === "Medium" ? "badge-medium" : "badge-hard"}`}>
                    {q.difficulty}
                  </span>
                  <span className="badge badge-lang">{q.topicName || q.language}</span>
                </div>
                <h3 className="problem-title">{q.title}</h3>
                <p className="problem-desc">{q.description}</p>
              </div>

              <button
                type="button"
                className="btn-secondary"
                onClick={() => navigate(user ? `/problem/${q.id}` : "/login")}
                style={{ width: "100%", justifyContent: "space-between", marginTop: "1rem" }}
              >
                <span style={{ display: "flex", alignItems: "center", gap: "0.5rem" }}>
                  <Play size={14} color="#ff6a00" />
                  Solve Challenge
                </span>
                <ChevronRight size={16} />
              </button>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};
