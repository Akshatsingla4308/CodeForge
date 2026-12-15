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
- **Structured Language & Consolidated Topic Curriculum:**
  - Consolidated curriculum spanning **31 categories across 5 languages**, anchored by **12 major Java categories** (Java Fundamentals, Functions and Recursion, Arrays, Strings, Object-Oriented Programming, Lists, Sets, Maps, Stack and Queue, Searching and Sorting, Problem-Solving Patterns, Exception Handling and Advanced Collections).
  - **436 verified coding problems** (`220` Java, `66` Python, `55` C++, `55` JavaScript, `40` C; `194` Easy, `184` Medium, `58` Hard) backed by **2,996 test cases** (`862` public + `2,134` protected hidden cases).
- **Dynamic 8-Mode Practice Examinations & Anti-Repetition Pools:**
  - Powered by **132 Java MCQs** (`mcq_pool`) + **8 reusable blueprints** (`exam_blueprints`): **CE-Style Mock Test**, **Topic Practice Test**, **Coding Sprint**, **Mixed Challenge**, **Collections Test**, **OOP Test**, **Data Structures & Algorithms**, and **Custom Test Builder**.
  - Server-side pool generation (`api/exams.js`, `server/examEngine.js`) prevents intra-exam duplicates, de-prioritizes recently exposed problems (`question_exposure`), freezes question sets across page refreshes (`generated_exam_attempts` / `generated_exam_items`), guards against double submission (`409`), and grades MCQs + hidden test cases proportionally on the backend.
- **Focused Product UI & Fast Initial Load:**
  - **Ideal Coding Workspace (`ProblemWorkspace.jsx`, `CodeEditorPanel.jsx`, `TestCaseResultsPanel.jsx`):** Compact toolbar, `Main.java` tabs, draggable split-pane divider (`28%–58%`), `codeforge-zinc` dark Monaco theme, collapsible **Locked code** strips, and structured test results (`Accepted — 7/7 test cases passed` / `Wrong Answer — 4/7 test cases passed`).
  - **Full-Height Sticky Sidebar & `Ctrl+K` Command Palette (`Navbar.jsx`):** Sticky collapsible desktop rail (`100dvh`), responsive mobile drawer (`<= 1024px`), bottom account menu, and role-restricted Admin navigation.
  - **Lightweight Catalog Architecture (`catalogMeta.js`, `questionLoader.js`):** Metadata-only startup index (`436` items) paired with per-pack lazy loading (`javaPack1..5`, `pythonPack`, `cppPack`, `cPack`, `jsPack`), real student Bento metrics (`useDashboardStats()`), and `12`-week `ActivityHeatmap`.
  *(UI components inspired by modern developer tools and open community patterns from `21st.dev` and Corbel by Code and Chill.)*
- **Supabase Backend + Row Level Security (20 Tables):**
  - Versioned PostgreSQL migrations (`001`–`005`) covering catalog, submissions, exam blueprints, generated exam snapshots, exposure history, strict RLS policies, and performance indexes.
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
2. Open the **SQL Editor** in Supabase and execute the SQL migrations in order:
   - `supabase/migrations/001_initial_schema.sql`
   - `supabase/migrations/002_rls_policies.sql`
   - `supabase/migrations/003_table_grants.sql`
   - `supabase/migrations/004_topic_reorg_and_exam_pools.sql`
   - `supabase/migrations/005_pool_rls_and_indexes.sql`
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

## Database Structure (20 Tables)

- `profiles` — student identity (`full_name`, `roll_number`, `semester`, `university`, `role`) linked 1:1 to `auth.users`
- `languages` — supported runtimes and Judge0 language IDs (`5` languages)
- `topics` — `31` consolidated categories (`12` Java categories + Python, C++, C, and JavaScript modules)
- `questions` — `436` public question specs, subtopic tags, starter templates, locked driver blocks
- `test_cases` — `2,996` total test cases (`862` public readable by students; `2,134` hidden blocked via RLS)
- `question_solutions` — `436` private reference solutions & `server_driver_template` (service role only)
- `submissions` — per-student execution results, counts, code snapshots, timestamps
- `saved_code` — per-student saved drafts (`user_id`, `question_id`, `language` unique)
- `bookmarks` — per-student bookmarked questions & revision notes
- `practice_tests`, `practice_test_questions`, `practice_test_mcq_keys` — classic static practice assessments & protected keys
- `test_attempts`, `test_attempt_answers` — historical & fallback test attempts and evaluation breakdowns
- `mcq_pool` & `mcq_pool_keys` — `132` Java conceptual MCQs and isolated server-only answer keys/explanations
- `exam_blueprints` — `8` examination mode definitions & pool configuration JSON
- `generated_exam_attempts` & `generated_exam_items` — immutable server-generated examination snapshots (survives page refresh cleanly)
- `question_exposure` — per-student exposure history used to reduce question repetition across exams

---

## Application Workflow

1. **Auth:** Student registers (`/register`) or logs in (`/login`) -> session persisted -> `ProtectedRoute` guards private routes.
2. **Curriculum Navigation:** `/practice` (Languages) -> `/practice/java` (12 major categories) -> `/practice/java/:topic` (dedicated topic problem table) -> `/problem/:questionId` (Monaco Workspace).
3. **Execution:** `Run` -> `/api/execute` -> Server wraps student method in trusted driver -> Judge0 executes public test cases -> returns detailed I/O results. `Submit` -> `/api/submit` -> evaluates public + hidden test cases -> saves submission in DB -> Dashboard & Profile metrics update immediately.
4. **Practice Exams:** `/tests` (8 examination modes + Custom Builder) -> `/api/exams` samples pool -> `/tests/attempt/:attemptId` (immutable timer, MCQ + Coding with locked code) -> `/api/submit-test` (server scores MCQs + proportional hidden test marks) -> `/results/:attemptId` and `/tests/history`.

---

## Testing & Verification Commands

```bash
# Run automated Jest + React Testing Library unit, integration & pool tests (8 suites, 28 tests)
npm test

# Run linter (Oxlint)
npm run lint

# Build production bundle (Vite)
npm run build

# Verify reference solutions against Judge0 CE (requires internet; supports prefix filter)
npm run verify:bank

# Seed and verify all 20 live Supabase tables, RLS policies & two-user isolation (requires .env)
node scripts/seedSupabase.mjs
node scripts/verifySupabase.mjs
```

---

## Deployment Instructions (Vercel / Netlify)

- **Vercel:** Connect the GitHub repository (or run `npx vercel --prod`), set Build Command `npm run build`, Output Directory `dist`, configure all variables from `.env.example` in Vercel Environment Variables (`VITE_SUPABASE_URL`, `VITE_SUPABASE_ANON_KEY`, `SUPABASE_URL`, `SUPABASE_SERVICE_ROLE_KEY`, `JUDGE0_API_URL`, `EXECUTION_TIMEOUT_MS`), and deploy. `vercel.json` routes SPA paths (`/((?!api/).*)` -> `/index.html`) while serving `/api/*` via Node serverless functions (`api/execute.js`, `api/submit.js`, `api/submit-test.js`, `maxDuration: 30`s).
- **Netlify:** `public/_redirects` provides SPA fallback (`/* /index.html 200`); for serverless execution on Netlify, point `VITE_EXECUTION_API_URL` to deployed Supabase Edge Functions.
