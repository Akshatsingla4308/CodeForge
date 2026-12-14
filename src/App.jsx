import React, { useState, useEffect, Suspense, lazy } from "react";
import { BrowserRouter, Routes, Route, useLocation } from "react-router-dom";
import { MotionConfig } from "motion/react";
import { Terminal } from "lucide-react";
import { AuthProvider } from "./context/AuthContext";
import { useAuth } from "./hooks/useAuth";
import { Navbar } from "./components/Navbar";
import { ProtectedRoute } from "./components/ProtectedRoute";
import { ToastContainer } from "./components/ui/ToastContainer";
import { SkeletonLoader } from "./components/ui/SkeletonLoader";
import { LANGUAGES, TOPICS } from "./data/curriculum";
import { initialQuestions } from "./data/publicQuestions";
import { PRACTICE_TESTS } from "./data/practiceTests";
import { LandingPage } from "./components/LandingPage";
import {
  fetchCurriculumAndQuestions,
  fetchPracticeTestsCatalog
} from "./services/databaseService";

// Route-level code splitting via React.lazy() & Suspense (LandingPage eager for instant FCP)
const SignIn = lazy(() =>
  import("./components/SignIn").then((m) => ({ default: m.SignIn }))
);
const SignUp = lazy(() =>
  import("./components/SignUp").then((m) => ({ default: m.SignUp }))
);
const Dashboard = lazy(() =>
  import("./components/Dashboard").then((m) => ({ default: m.Dashboard }))
);
const PracticeLanguagesPage = lazy(() =>
  import("./components/PracticeLanguagesPage").then((m) => ({ default: m.PracticeLanguagesPage }))
);
const PracticeTopicsPage = lazy(() =>
  import("./components/PracticeTopicsPage").then((m) => ({ default: m.PracticeTopicsPage }))
);
const ProblemWorkspace = lazy(() =>
  import("./components/ProblemWorkspace").then((m) => ({ default: m.ProblemWorkspace }))
);
const Problems = lazy(() =>
  import("./components/Problems").then((m) => ({ default: m.Problems }))
);
const PracticeTestsPage = lazy(() =>
  import("./components/PracticeTestsPage").then((m) => ({ default: m.PracticeTestsPage }))
);
const PracticeTestRunner = lazy(() =>
  import("./components/PracticeTestRunner").then((m) => ({ default: m.PracticeTestRunner }))
);
const TestResultsPage = lazy(() =>
  import("./components/TestResultsPage").then((m) => ({ default: m.TestResultsPage }))
);
const SubmissionsPage = lazy(() =>
  import("./components/SubmissionsPage").then((m) => ({ default: m.SubmissionsPage }))
);
const BookmarksPage = lazy(() =>
  import("./components/BookmarksPage").then((m) => ({ default: m.BookmarksPage }))
);
const Profile = lazy(() =>
  import("./components/Profile").then((m) => ({ default: m.Profile }))
);
const AdminPortal = lazy(() =>
  import("./components/AdminPortal").then((m) => ({ default: m.AdminPortal }))
);
const NotFoundPage = lazy(() =>
  import("./components/NotFoundPage").then((m) => ({ default: m.NotFoundPage }))
);

function RouteLoadingFallback() {
  return (
    <div className="problems-page-container">
      <SkeletonLoader rows={3} height="110px" />
    </div>
  );
}

function AppContent() {
  const { user } = useAuth();
  const location = useLocation();
  const isEditorWorkspace =
    location.pathname.startsWith("/problem/") || /^\/tests\/[^/]+/.test(location.pathname);
  const [customQuestions, setCustomQuestions] = useState(() => {
    try {
      const saved = localStorage.getItem("codeforge_custom_questions");
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  const [questions, setQuestions] = useState(() => [...customQuestions, ...initialQuestions]);
  const [languages, setLanguages] = useState(LANGUAGES);
  const [topics, setTopics] = useState(TOPICS);
  const [practiceTests, setPracticeTests] = useState(PRACTICE_TESTS);
  const [activeQuestionId, setActiveQuestionId] = useState(() => initialQuestions[0]?.id || "java-second-largest-arraylist");
  const [isAdminUnlocked, setIsAdminUnlocked] = useState(false);

  useEffect(() => {
    try {
      localStorage.setItem("codeforge_custom_questions", JSON.stringify(customQuestions));
    } catch {
      // Ignore storage quota errors
    }
  }, [customQuestions]);

  useEffect(() => {
    let active = true;
    async function loadCatalog() {
      const [catalog, tests] = await Promise.all([
        fetchCurriculumAndQuestions(customQuestions),
        fetchPracticeTestsCatalog()
      ]);
      if (!active) return;
      setLanguages(catalog.languages);
      setTopics(catalog.topics);
      setQuestions(catalog.questions);
      if (tests?.length) setPracticeTests(tests);
    }
    loadCatalog();
    return () => {
      active = false;
    };
  }, [customQuestions, user?.id]);

  const handleAddQuestion = (newQ) => {
    setCustomQuestions((prev) => [newQ, ...prev]);
    setQuestions((prev) => [newQ, ...prev]);
    setActiveQuestionId(newQ.id);
  };

  const handleDeleteQuestion = (id) => {
    setCustomQuestions((prev) => prev.filter((q) => q.id !== id));
    setQuestions((prev) => prev.filter((q) => q.id !== id));
  };

  return (
    <div className={`app-container ${user && !isEditorWorkspace ? "has-mobile-dock" : ""}`.trim()}>
      {!isEditorWorkspace && (
        <div className="cf-mesh" aria-hidden="true">
          <i />
          <i />
          <i />
        </div>
      )}
      <Navbar isAdminUnlocked={isAdminUnlocked} isEditorWorkspace={isEditorWorkspace} />
      <ToastContainer />

      <main style={{ display: "flex", flexDirection: "column", flex: 1 }}>
        <Suspense fallback={<RouteLoadingFallback />}>
          <Routes>
            {/* Public Routes */}
            <Route path="/" element={<LandingPage questions={questions} />} />
            <Route path="/login" element={<SignIn />} />
            <Route path="/signin" element={<SignIn />} />
            <Route path="/register" element={<SignUp />} />
            <Route path="/signup" element={<SignUp />} />

            {/* Protected Student & Examination Routes */}
            <Route
              path="/dashboard"
              element={
                <ProtectedRoute>
                  <Dashboard questions={questions} languages={languages} topics={topics} />
                </ProtectedRoute>
              }
            />

            <Route
              path="/practice"
              element={
                <ProtectedRoute>
                  <PracticeLanguagesPage questions={questions} languages={languages} topics={topics} />
                </ProtectedRoute>
              }
            />

            <Route
              path="/practice/:language"
              element={
                <ProtectedRoute>
                  <PracticeTopicsPage questions={questions} languages={languages} topics={topics} />
                </ProtectedRoute>
              }
            />

            <Route
              path="/practice/:language/:topic"
              element={
                <ProtectedRoute>
                  <PracticeTopicsPage questions={questions} languages={languages} topics={topics} />
                </ProtectedRoute>
              }
            />

            <Route
              path="/problem/:questionId"
              element={
                <ProtectedRoute>
                  <ProblemWorkspace
                    questions={questions}
                    activeQuestionId={activeQuestionId}
                    setActiveQuestionId={setActiveQuestionId}
                  />
                </ProtectedRoute>
              }
            />

            <Route
              path="/problems"
              element={
                <ProtectedRoute>
                  <Problems questions={questions} />
                </ProtectedRoute>
              }
            />

            <Route
              path="/tests"
              element={
                <ProtectedRoute>
                  <PracticeTestsPage practiceTests={practiceTests} />
                </ProtectedRoute>
              }
            />

            <Route
              path="/tests/:testId"
              element={
                <ProtectedRoute>
                  <PracticeTestRunner questions={questions} />
                </ProtectedRoute>
              }
            />

            <Route
              path="/results/:attemptId"
              element={
                <ProtectedRoute>
                  <TestResultsPage />
                </ProtectedRoute>
              }
            />

            <Route
              path="/submissions"
              element={
                <ProtectedRoute>
                  <SubmissionsPage questions={questions} />
                </ProtectedRoute>
              }
            />

            <Route
              path="/bookmarks"
              element={
                <ProtectedRoute>
                  <BookmarksPage questions={questions} />
                </ProtectedRoute>
              }
            />

            <Route
              path="/profile"
              element={
                <ProtectedRoute>
                  <Profile questions={questions} />
                </ProtectedRoute>
              }
            />

            <Route
              path="/admin"
              element={
                <ProtectedRoute>
                  <AdminPortal
                    questions={questions}
                    onAddQuestion={handleAddQuestion}
                    onDeleteQuestion={handleDeleteQuestion}
                    isAdminUnlocked={isAdminUnlocked}
                    setIsAdminUnlocked={setIsAdminUnlocked}
                  />
                </ProtectedRoute>
              }
            />

            {/* Explicit 404 Route */}
            <Route path="*" element={<NotFoundPage />} />
          </Routes>
        </Suspense>
      </main>

      <footer className="footer">
        <div className="footer-brand">
          <Terminal size={16} color="#ff6a00" />
          <span>CodeForge &bull; Chitkara FEE-II Coding &amp; Assessment Platform</span>
        </div>

        <div style={{ display: "flex", alignItems: "center", gap: "1.5rem" }}>
          <div className="status-indicator">
            <span className="status-dot" />
            Server-Proxied Judge0 Sandbox
          </div>
        </div>
      </footer>
    </div>
  );
}

export function App() {
  return (
    <MotionConfig reducedMotion="user">
      <BrowserRouter>
        <AuthProvider>
          <AppContent />
        </AuthProvider>
      </BrowserRouter>
    </MotionConfig>
  );
}

export default App;
