import React from "react";
import { useNavigate } from "react-router-dom";
import { motion, useReducedMotion } from "motion/react";
import {
  ArrowRight,
  Code2,
  Play,
  ChevronRight,
  CheckCircle2,
  Terminal,
  ClipboardCheck,
  Lock,
  BarChart3
} from "lucide-react";
import { useAuth } from "../hooks/useAuth";
import { initialQuestions } from "../data/publicQuestions";
import { LANGUAGES } from "../data/curriculum";
import { SparklesCore } from "./SparklesCore";
import { GlassCard } from "./ui/GlassCard";

const EXPO = [0.16, 1, 0.3, 1];

export const LandingPage = ({ questions = [] }) => {
  const navigate = useNavigate();
  const { user } = useAuth();
  const reduce = useReducedMotion();
  const safeQuestions = Array.isArray(questions) && questions.length > 0 ? questions : initialQuestions;

  return (
    <div className="landing-container">
      {/* Hero Section */}
      <section className="hero-section">
        <SparklesCore particleDensity={55} />
        <motion.div
          className="hero-badge"
          initial={reduce ? false : { opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, ease: EXPO }}
        >
          <Terminal size={14} />
          Chitkara University Exam-Ready Coding Practice
        </motion.div>

        <motion.h1
          className="hero-title"
          initial={reduce ? false : { opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, ease: EXPO, delay: 0.05 }}
        >
          Master Coding. <span className="hero-gradient-text">Ace Your Exams.</span>
        </motion.h1>

        <motion.p
          className="hero-subtitle"
          initial={reduce ? false : { opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, ease: EXPO, delay: 0.12 }}
        >
          Practice real coding questions, solve function-based problems with locked main methods, execute code in isolated Judge0 sandboxes, and prepare for Chitkara-style timed coding examinations.
        </motion.p>

        {/* Supported Languages Pill Strip */}
        <motion.div
          style={{
            display: "flex",
            flexWrap: "wrap",
            justifyContent: "center",
            gap: "0.5rem",
            marginBottom: "1.75rem",
            position: "relative",
            zIndex: 2
          }}
          initial={reduce ? false : { opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: EXPO, delay: 0.16 }}
        >
          {LANGUAGES.map((lang) => (
            <span
              key={lang.id}
              className="badge badge-soon"
              style={{
                padding: "0.35rem 0.85rem",
                background: "rgba(255,255,255,0.04)",
                border: "1px solid rgba(255,255,255,0.1)",
                color: lang.id === "java" ? "#ff9f43" : "var(--text-main)"
              }}
            >
              {lang.name} &bull; {lang.versionLabel}
            </span>
          ))}
        </motion.div>

        <motion.div
          className="hero-actions"
          initial={reduce ? false : { opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, ease: EXPO, delay: 0.2 }}
        >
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
        </motion.div>
      </section>

      {/* Feature Highlights Grid */}
      <section className="features-grid">
        <GlassCard className="feature-card" delayIndex={0} interactive>
          <div className="feature-icon-wrapper">
            <Lock size={20} />
          </div>
          <h3>Locked Main Method IDE</h3>
          <p>
            Focus strictly on implementing the required Java method or OOP class in Monaco Editor while trusted server drivers handle I/O parsing.
          </p>
        </GlassCard>

        <GlassCard className="feature-card" delayIndex={1} interactive>
          <div className="feature-icon-wrapper">
            <CheckCircle2 size={20} />
          </div>
          <h3>Public + Hidden Test Cases</h3>
          <p>
            Run visible samples instantly or Submit to evaluate against protected server-side hidden edge cases on Judge0 Cloud.
          </p>
        </GlassCard>

        <GlassCard className="feature-card" delayIndex={2} interactive>
          <div className="feature-icon-wrapper">
            <ClipboardCheck size={20} />
          </div>
          <h3>25-Mark CE Practice Tests</h3>
          <p>
            Timed mock assessments combining 5 MCQs (1 mark), 2 coding functions (5 marks), and 1 hard challenge (10 marks) with partial scoring.
          </p>
        </GlassCard>

        <GlassCard className="feature-card" delayIndex={3} interactive>
          <div className="feature-icon-wrapper">
            <BarChart3 size={20} />
          </div>
          <h3>Real Progress &amp; Analytics</h3>
          <p>
            Every dashboard metric, heatmap cell, and difficulty chart is derived directly from your verified Supabase submissions across {LANGUAGES.length} languages.
          </p>
        </GlassCard>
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
          {safeQuestions.slice(0, 3).map((q, idx) => (
            <GlassCard key={q.id} className="problem-card" delayIndex={idx} interactive as="div">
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
                  <Code2 size={14} color="#ff6a00" />
                  Solve Challenge
                </span>
                <ChevronRight size={16} />
              </button>
            </GlassCard>
          ))}
        </div>
      </section>
    </div>
  );
};
