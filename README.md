# CodeForge

> Chitkara University Examination-Ready Coding Practice & Assessment Platform built with React 18, React Router v7, Monaco Editor, Zustand, Supabase, and Judge0 Cloud Sandbox.

**Repository:** [https://github.com/Akshatsingla4308/CodeForge](https://github.com/Akshatsingla4308/CodeForge)  
**Production Deployment:** [https://code-forge-khaki.vercel.app](https://code-forge-khaki.vercel.app)

---

## What Is CodeForge?

CodeForge is an online coding practice and timed examination preparation platform designed primarily for **Chitkara University B.E. CSE students** preparing for Java, DSA, and lab coding evaluations.

### What Problem Does It Solve?

Many beginners lose time fighting local JDK setups, `Scanner` boilerplate input parsing, or static practice pages without hidden edge-case verification. CodeForge mirrors the university **function-based coding examination pattern**: students focus solely on implementing the required Java method or OOP class while the backend automatically wraps their code inside a locked `Main` test harness and executes it against public and hidden test cases.

---

## Main Features

- **Chitkara-Style Function & OOP Coding Workspace:**
  - Monaco Editor (`@monaco-editor/react`) lazy-loaded via `React.lazy()` + `Suspense`.
  - Read-only **Locked Header** and **Locked Main Method** sections alongside the editable student method/class.
  - Trusted server-side program reconstruction (`/api/execute`, `/api/submit`, and Supabase Edge Function `execute-code`) so client-side tampering with driver code is impossible.
- **Real Sandboxed Code Execution (Judge0):**
  - Separate **Run Code** (executes visible sample cases with Input/Expected/Actual comparison) and **Submit Code** (evaluates public + protected hidden test cases).
  - Supports **Java (OpenJDK 17)**, **Python 3.11**, **C++ (GCC 14)**, **C (GCC 14)**, and **JavaScript (Node.js 22)**.
  - Handles compilation errors, runtime exceptions, timeouts, cancellation (`AbortController`), and retry.
- **Structured Language & 32-Topic Java Curriculum:**
  - Complete Java curriculum spanning 32 topics (Basic I/O, Operators, Conditionals, Loops, Methods, Arrays, Strings, Searching, Sorting, Recursion, OOPs, Exception Handling, ArrayList, LinkedList, List, HashSet, TreeSet, HashMap, TreeMap, Stack, Queue, PriorityQueue, Deque, Collections Framework, Two Pointers, Sliding Window).
  - 53 verified coding problems (preserving all 10 original problems plus 39 Chitkara-style Java function/OOP questions and 4 dedicated multi-language topic challenges).
- **Timed Practice Examinations (Independent Prep Mode):**
  - **CE-Style Practice Tests (25 Marks):** 5 MCQs (1 mark each) + 2 coding problems (5 marks each) + 1 coding problem (10 marks).
  - **Topic Mini Tests** and **Mixed-Topic Practice Tests**.
  - Configurable countdown timer, question palette, Save Answer, confirmation modal, auto-submit at `00:00`, server-side scoring, and proportional partial marks on hidden test cases.
- **Modern Developer UI, Workspace & Analytics:**
  - **Linear / Cursor-Inspired Workspace (`ProblemWorkspace.jsx`, `CodeEditorPanel.jsx`, `TestCaseResultsPanel.jsx`):** Unified 48px IDE toolbar, draggable split-pane divider (`28%–58%`), `codeforge-zinc` dark Monaco theme, collapsible read-only locked header/main driver strips, and a collapsible bottom Console (`Test Cases` and `Execution Results` tabs with `Accepted — X/Y test cases passed` verdicts).
  - **Collapsible Sidebar Navigation & Full-Viewport Modes (`Navbar.jsx`, `App.jsx`):** Collapsible left navigation rail (`AppShell`), compact Account dropdown (`Profile & Settings`, `Sign Out`), student-safe RBAC (`Admin` hidden unless authorized), mobile drawer (`<= 1024px`), and full-viewport framing on coding & exam routes.
  - **Real Data Dashboard Visualizations:** Animated KPI cards (`MetricCard`), 31-tick `PerformanceGauge`, daily/weekly `CodingActivityChart`, 12-week GitHub-style `ActivityHeatmap`, interactive `DifficultyDonut`, topic mastery bars across 5 categorized Java sections, clickable question table (`Problems.jsx`), and `SubmissionTable` — all derived strictly from verified database records via `useDashboardStats()`.
  - Saved code drafts CRUD (`saved_code`), bookmarks with revision notes CRUD (`bookmarks`), profile updates (`profiles`), and submission history (`submissions`), plus `<MotionConfig reducedMotion="user">` support and `FormattedInlineText` (`src/utils/formatText.jsx`) for safe monospace inline rendering.
  *(Selected dashboard visualization primitives adapted with attribution from Corbel by Code and Chill — https://codeandchill.store/templates/corbel.)*
- **Supabase Backend + Row Level Security:**
  - PostgreSQL schema (`supabase/migrations/001_initial_schema.sql`), strict RLS policies (`supabase/migrations/002_rls_policies.sql`), Edge Functions (`execute-code`, `submit-test`), and complete SQL seed (`supabase/seed.sql`).
  - Hidden test cases, reference solutions, and MCQ answer keys are blocked from direct client access.

---

## Technology Stack

- **Frontend:** React 18, React Router v7, Zustand, Motion (`motion/react`), Axios, Monaco Editor (`@monaco-editor/react`), Lucide React, Zinc Design System CSS (`Inter` + `JetBrains Mono`)
- **Build & Tooling:** Vite 8 (Rolldown), Oxlint
- **Backend / Database:** Supabase Auth + PostgreSQL + RLS + Deno Edge Functions, plus Vercel Serverless Functions (`api/*.js`) and local Vite API middleware (`server/`)
- **Execution Engine:** Judge0 Cloud Engine (`https://ce.judge0.com` or custom/RapidAPI Judge0)
- **Testing:** Jest 29 + React Testing Library 16 + Babel

---

## Installation Instructions

### Prerequisites

- Node.js 20+ and npm 10+

### Local Setup

```bash
git clone https://github.com/Akshatsingla4308/CodeForge.git
cd CodeForge
npm install
cp .env.example .env
npm run dev
```

> **Note on Backend Modes:** When `.env` does not contain live Supabase credentials (`VITE_SUPABASE_URL`, `VITE_SUPABASE_ANON_KEY`), the UI explicitly displays **Local Evaluation Preview** in the navbar and persists workspace drafts/bookmarks/submissions in browser `localStorage` while still running real code execution through the local Node `/api/execute` and `/api/submit` Judge0 proxy.

---

## Supabase Setup

1. Create a free project at [https://supabase.com](https://supabase.com).
2. Open the **SQL Editor** in Supabase and execute the SQL files in order:
   - `supabase/migrations/001_initial_schema.sql`
   - `supabase/migrations/002_rls_policies.sql`
   - `supabase/migrations/003_table_grants.sql`
3. Copy Project URL, `anon` public key, and `service_role` secret into `.env` (for local) and Vercel Environment Variables (for production):
   - Browser-exposed (`VITE_*`): `VITE_SUPABASE_URL`, `VITE_SUPABASE_ANON_KEY`
   - Server-only (never prefix with `VITE_`): `SUPABASE_URL`, `SUPABASE_SERVICE_ROLE_KEY`
4. Idempotently seed the curriculum & verify live tables, RLS isolation, and table grants:
   ```bash
   node scripts/seedSupabase.mjs
   node scripts/verifySupabase.mjs
   ```
   *(Alternatively, execute `supabase/seed.sql` directly in the Supabase SQL Editor.)*
5. Under **Authentication → URL Configuration**, add your local and deployed URLs (`http://localhost:5173/dashboard`, `https://<your-domain>.vercel.app/dashboard`) to **Redirect URLs** (and configure **Email → Confirm email** as appropriate for your evaluation workflow).
6. Optional Supabase Edge Functions deployment:
   ```bash
   supabase functions deploy execute-code
   supabase functions deploy submit-test
   supabase secrets set JUDGE0_API_URL=https://ce.judge0.com
   ```

---

## Database Structure

- `profiles` — student identity (`full_name`, `roll_number`, `semester`, `university`, `role`) linked 1:1 to `auth.users`
- `languages` — supported compiler runtimes and Judge0 language IDs
- `topics` — 41 language-specific curriculum modules (including 32 Java topics)
- `questions` — public question specifications, starter templates, locked header/footer display blocks
- `test_cases` — `is_hidden = false` readable by authenticated students; `is_hidden = true` blocked by RLS
- `question_solutions` — private reference solutions & `server_driver_template` (service role only)
- `submissions` — per-student execution results, counts, code snapshots, timestamps
- `saved_code` — per-student saved drafts (`user_id`, `question_id`, `language` unique)
- `bookmarks` — per-student bookmarked questions & revision notes
- `practice_tests` & `practice_test_questions` — exam structures (MCQs + coding)
- `practice_test_mcq_keys` — protected MCQ answer keys (service role only)
- `test_attempts` & `test_attempt_answers` — timed exam attempts and score breakdowns

---

## Application Workflow

1. **Auth:** Student registers (`/register`) or logs in (`/login`) -> session persisted -> `ProtectedRoute` guards private routes.
2. **Curriculum Navigation:** `/practice` (Languages) -> `/practice/java` (32 Topics + Search/Sort/Paginate) -> `/problem/:questionId` (Monaco Workspace).
3. **Execution:** `Run Code` -> `/api/execute` -> Server wraps student method in trusted driver -> Judge0 executes public test cases -> returns detailed I/O results. `Submit Code` -> `/api/submit` -> evaluates public + hidden test cases -> saves submission in DB -> Dashboard & Profile metrics update immediately.
4. **Practice Exams:** `/tests` -> `/tests/:testId` (Countdown timer, MCQ + Coding with locked main methods) -> `/api/submit-test` (server scores MCQs + proportional hidden test marks) -> `/results/:attemptId`.

---

## Testing & Verification Commands

```bash
# Run automated Jest + React Testing Library unit, integration & UI tests
npm test

# Run linter (Oxlint)
npm run lint

# Build production bundle (Vite)
npm run build

# Verify all 53 reference solutions against Judge0 CE (requires internet)
npm run verify:bank

# Seed and verify live Supabase tables, RLS policies & two-user isolation (requires .env)
node scripts/seedSupabase.mjs
node scripts/verifySupabase.mjs

# Verify 9 Java topics + all error/timeout workspace modes against Judge0
node scripts/verifyCodingWorkspaceMatrix.mjs
```

---

## Deployment Instructions (Vercel / Netlify)

- **Vercel:** Connect the GitHub repository (or run `npx vercel --prod`), set Build Command `npm run build`, Output Directory `dist`, configure all variables from `.env.example` in Vercel Environment Variables (`VITE_SUPABASE_URL`, `VITE_SUPABASE_ANON_KEY`, `SUPABASE_URL`, `SUPABASE_SERVICE_ROLE_KEY`, `JUDGE0_API_URL`, `EXECUTION_TIMEOUT_MS`), and deploy. `vercel.json` routes SPA paths (`/((?!api/).*)` -> `/index.html`) while serving `/api/*` via Node serverless functions (`api/execute.js`, `api/submit.js`, `api/submit-test.js`, `maxDuration: 30`s).
- **Netlify:** `public/_redirects` provides SPA fallback (`/* /index.html 200`); for serverless execution on Netlify, point `VITE_EXECUTION_API_URL` to deployed Supabase Edge Functions.
