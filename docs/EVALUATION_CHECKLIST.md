# CodeForge — PE-III Evaluation Rubric & Implementation Checklist

**Course:** 25CSE0203 — Front End Engineering-II (B.E. CSE, 3rd Semester)  
**Circular Reference:** `CUIET/CSE/ACAD/2026/411` (Total Marks: 40)

---

## Evaluation Component 1: Project Presentation (5 Marks)

| Criterion | Max | Implementation / Support Material | Status |
|---|---|---|---|
| Understanding and Communication | 2 | `docs/VIVA_GUIDE.md`, `docs/MY_CONTRIBUTION.md` | Ready |
| Clarity, Organization and Demonstration | 2 | `docs/DEMO_FLOW.md`, clean multi-page flow | Ready |
| Engagement and Professionalism | 1 | Clean UI, honest Supabase/preview indicator, zero fake stats | Ready |

---

## Evaluation Component 2: Project Work & Viva-Voce (35 Marks)

### 1. UI Design, Responsive Styling & Core JavaScript (8 Marks)

| Requirement | Implementation Files | Verification |
|---|---|---|
| Semantic HTML5 & Glassmorphic CSS3 (Mesh aura, Flexbox/Grid, responsive drawer + mobile bottom dock) | `src/index.css`, `src/components/Navbar.jsx`, `src/components/ProblemWorkspace.jsx` | Verified at 1440px, 1280px & 390px |
| ES6+ Modules, Arrow Functions, Destructuring, Spread/Rest | `src/store/useAppStore.js`, `src/hooks/useDashboardStats.js`, `src/context/AuthContext.jsx` | Verified |
| `map()`, `filter()`, `reduce()`, `sort()`, `slice()`, `find()`, optional chaining | `src/hooks/useDashboardStats.js`, `src/components/PracticeTopicsPage.jsx`, `src/components/Problems.jsx` | Covered by Jest tests |
| `async/await` & Promises | `src/services/executionApi.js`, `src/services/databaseService.js` | Verified |

### 2. React Architecture, Components, Routing & State Management (10 Marks)

| Requirement | Implementation Files | Verification |
|---|---|---|
| Functional components, JSX, props, composition & reusable Corbel UI (`GlassCard`, `MetricCard`, `AnimatedCounter`, `AnimatedTabs`, `PerformanceGauge`, `CodingActivityChart`, `ActivityHeatmap`, `DifficultyDonut`, `SubmissionTable`, `ProgressBar`, `ToastContainer`, `ConfirmModal`, `SkeletonLoader`, `EmptyState`, `CodeEditorPanel`) | `src/components/ui/*`, `src/components/CodeEditorPanel.jsx` | Jest + Browser verified |
| Animations & `prefers-reduced-motion` accessibility (`MotionConfig`, `useReducedMotion`) | `src/App.jsx`, `src/components/Navbar.jsx`, `src/components/ui/*` | Covered by Jest + Browser QA |
| Hooks (`useState`, `useEffect`, `useRef`, `useMemo`, `useCallback`) & custom hooks (`useDebounce`, `useDashboardStats`, `useAuth`) | `src/components/ProblemWorkspace.jsx`, `src/components/PracticeTestRunner.jsx`, `src/hooks/*` | Verified |
| Controlled forms & validation | `src/components/SignIn.jsx`, `src/components/SignUp.jsx`, `src/components/Profile.jsx`, `src/components/AdminPortal.jsx` | Covered by Jest tests |
| React Router v7 (Protected, Dynamic, Nested-style routes, 404 page) | `src/App.jsx`, `src/components/ProtectedRoute.jsx`, `src/components/NotFoundPage.jsx` | Covered by Jest tests |
| Global State Management (Context API + Zustand) | `src/context/AuthContext.jsx`, `src/store/useAppStore.js` | Verified |

### 3. REST API Integration & Asynchronous Workflows (5 Marks)

| Requirement | Implementation Files | Verification |
|---|---|---|
| Axios REST integration with `AbortController`, timeouts & retry | `src/services/executionApi.js`, `src/components/ProblemWorkspace.jsx`, `src/components/TestCaseResultsPanel.jsx` | Live Judge0 + Jest tested |
| Server-side Judge0 sandbox proxy (`fetch` + rate-limit + retry) | `server/executionEngine.js`, `api/execute.js`, `api/submit.js`, `api/submit-test.js` | Live verified |
| Loading, success, empty, error states & debounced search + pagination | `src/components/PracticeTopicsPage.jsx`, `src/components/Problems.jsx`, `src/components/SubmissionsPage.jsx` | Verified |
| Persistent CRUD (Bookmarks, Saved Drafts, Profile) | `src/services/databaseService.js`, `src/components/BookmarksPage.jsx`, `src/components/Profile.jsx` | Covered by Jest tests |

### 4. Testing, Code Quality, GitHub Practices & Deployment (7 Marks)

| Requirement | Implementation Files | Verification |
|---|---|---|
| Jest + React Testing Library unit, integration & UI tests (6 suites, 16 tests) | `jest.config.cjs`, `src/__tests__/*.test.jsx` | Run `npm test` (16/16 passing) |
| Production build & performance optimization (`React.lazy`, `Suspense`, `useMemo`, `useCallback`, debouncing) | `src/App.jsx`, `src/components/CodeEditorPanel.jsx`, `vite.config.js` | Run `npm run build` |
| Deployment configuration (Vercel & Netlify SPA fallback + `.env.example`) | `vercel.json`, `public/_redirects`, `.env.example` | Live deployed at `https://code-forge-khaki.vercel.app` |
| Supabase schema, RLS, table grants & Edge Functions | `supabase/migrations/001_initial_schema.sql`, `002_rls_policies.sql`, `003_table_grants.sql`, `supabase/seed.sql`, `supabase/functions/*` | Live verified (14 tables, 41 topics, 53 questions, 315 test cases, two-user RLS isolation) |

### 5. Individual Technical Viva and Contribution (5 Marks)

| Requirement | Support Files | Status |
|---|---|---|
| Hinglish concept guide mapped to real files + 52 Viva Q&As | `docs/VIVA_GUIDE.md` | Ready |
| 3–5 minute demo walkthrough | `docs/DEMO_FLOW.md` | Ready |
| Personal contribution log template | `docs/MY_CONTRIBUTION.md` | Ready for Akshat to complete |
