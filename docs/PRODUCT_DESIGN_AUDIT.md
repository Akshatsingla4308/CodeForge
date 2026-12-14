# CodeForge — Complete Product Design & UX Audit

**Audit Date:** December 14, 2026  
**Audited Surfaces:** Live production deployment (`https://code-forge-khaki.vercel.app/`) and local Vite instance (`http://localhost:4173`) across desktop (`1440x900`, `1280x800`) and mobile (`390x844`) viewports  
**Scope:** Landing page, Sign In, Sign Up, Dashboard, Language Selection, Topic Selection, Question List, Coding Workspace, Test Case Results, Practice Tests, Active Test Runner, Test Results, Submissions, Bookmarks, Profile, Admin Portal, and Desktop/Mobile Navigation.

---

## Executive Summary

CodeForge already has a strong functional backend (Supabase Auth + PostgreSQL + RLS, server-reconstructed code harnesses, Judge0 execution, 53 coding challenges across 41 topics and 5 languages, timed exams with proportional partial marks). However, the frontend still reads and behaves like a student template rather than a polished coding platform:

1. **Developer & infrastructure jargon exposed everywhere** (`Supabase Live`, `Local Preview`, `Server-Proxied Judge0 Sandbox`, `Judge0 Ready`, `Locked Driver Enforced`, `server-reconstructed`, `Chitkara FEE-II`, `PostgreSQL Row Level Security`, compiler versions).
2. **Repetitive, low-variety layouts** (bordered rounded-rectangle cards everywhere: 6 identical feature cards on Landing, 4 giant empty chart cards on Dashboard, 32 nearly identical gray topic boxes + 49 big cards on Java Topics, 4 identical exam cards with 4 full-width orange buttons).
3. **Enterprise BI dashboard mismatch** (new students with zero activity are greeted by 4 KPI ring cards, a giant semicircle gauge at `0%`, an empty 14-day bar chart, an empty 84-cell heatmap, and a donut chart — pushing actionable practice items below the fold and creating a `3,699px` mobile scroll).
4. **Cramped coding editor chrome** (collapsed locked-header and locked-footer strips plus double toolbars consume too much vertical space in `/problem/:questionId`, and mobile lacks a clean view switcher between Description, Code, and Results).
5. **Inconsistent component primitives & UX copy** (`Practice Curriculum` vs `Languages`, `Problem Archive` vs `Questions`, mismatched input/select heights on `/register`, missing password visibility toggles, repeated signature strings under every row in `/problems`).

---

## Detailed Findings by Category

### 1. Visual Design & AI-Generated Appearance

| ID | Location | Severity | Finding | Proposed Fix |
|---|---|---|---|---|
| VD-01 | `src/index.css`, all pages | High | Every section relies on identical `#111113` rounded rectangles with `#27272a` 1px borders and repetitive pill badges, creating a template look. | Introduce clear surface hierarchy (ground `#09090c`, primary surface `#101014`, recessed `#070709`), hairline dividers, borderless list/table sections, and varied layout density. |
| VD-02 | `src/components/Navbar.jsx`, `LandingPage.jsx`, `PracticeTestsPage.jsx`, `Profile.jsx` | Medium | Overuse of bright orange (`#f97316`) across secondary icons (all 4 profile metadata icons, all test cards, 4 full-width primary buttons on one page, hero gradient word, badges). | Reserve Forge Amber/Orange strictly for primary CTAs, active indicators, and key highlights. Use neutral zinc icons and subtle muted surfaces for metadata and secondary actions. |
| VD-03 | `src/components/Navbar.jsx`, `index.html` | Medium | Generic `Terminal` (`>_`) icon inside a rounded orange square does not give CodeForge a distinctive brand mark. | Create a bespoke geometric SVG `<CodeForgeLogo />` brand mark and matching favicon. |
| VD-04 | `src/components/LandingPage.jsx` | High | Six identical 3x2 feature cards repeat concepts already shown in the hero and workspace preview, making the homepage feel generic. | Replace the 6 generic feature cards with an editorial capability overview / workflow strip alongside an interactive realistic workspace preview. |
| VD-05 | `src/components/LandingPage.jsx` | High | "Featured Java Examination Problems" renders 3 `ArrayList` cards and duplicates `Find Second Largest in ArrayList` from the IDE preview directly above. | Show 3 diverse problems across topics/languages (e.g., Java OOP/Collections, Python/C++ or Strings/Sliding Window) in a crisp showcase row without duplicating the preview problem. |

### 2. UX Copy & Unnecessary Technical Content

| ID | Location | Severity | Finding | Proposed Fix |
|---|---|---|---|---|
| UC-01 | `src/components/Navbar.jsx` (lines 143–156, 222–243) | High | Public navbar and sidebar footer display `"Supabase Live"` / `"Local Preview"` pills to regular students. | Remove backend status pills from all student-facing navigation and pages; move technical diagnostics solely to the authorized Admin area / docs. |
| UC-02 | `src/App.jsx` (lines 278–290) | High | Global footer shows `"CodeForge • Chitkara FEE-II Coding & Assessment Platform"` and `"Server-Proxied Judge0 Sandbox"`. | Replace with a clean product footer (`CodeForge` mark, primary links `Problems` / `Practice Tests`, concise copyright). |
| UC-03 | `src/components/LandingPage.jsx` | High | Hero, preview, and cards expose `"Built for Chitkara University coding preparation"`, `"locked main-method harnesses"`, `"execute real code on Judge0"`, `"Locked Driver Enforced"`, `"Judge0 Ready"`, `"server-reconstructed"`, and `"CE-style"`. | Use clear student-focused language: `"Practice smarter. Code with confidence."`, `"Build your coding skills, solve topic-wise problems and prepare for your next exam."`, `"Interactive Preview"`, `"Locked code"`. |
| UC-04 | `src/components/Dashboard.jsx` (lines 58–68) | High | Welcome banner displays `"Chitkara University • 3rd Semester"` pill and `"Progress, submissions, and practice examination results are synchronized with Supabase."` | Remove infrastructure sync message and institutional pill; focus header on student greeting and immediate next practice action. |
| UC-05 | `src/components/PracticeLanguagesPage.jsx`, `src/data/curriculum.js` | High | Displays `"Curriculum Tracks"` pill, `"compiled on Judge0"`, `"Primary (Chitkara Exam Track)"`, `"Multi-Language Track"`, `"Web & Logic Track"`, and compiler versions (`OpenJDK 17.0.6`, `Python 3.11.2`, `GCC 14.1.0`, `Node.js 22.08`). | Remove compiler versions, track badges, and long language paragraphs; show crisp language brand logos, topic/problem counts, and progress. |
| UC-06 | `src/components/CodeEditorPanel.jsx`, `TestCaseResultsPanel.jsx` | High | Exposes `"Locked main() driver (server-enforced read-only)"`, `"Expand Driver"`, `"Evaluating code with server driver..."`, `"Executing public sample test cases via Judge0 sandbox..."`, `"Provider: Judge0 Cloud Sandbox (Server Proxy)"`. | Replace with `"Locked code"` (with explanatory tooltip), `"Checking sample test cases..."`, `"Evaluating your solution..."`, and clean `"Accepted — X/Y test cases passed"` / `"Wrong Answer — X/Y test cases passed"` results. |
| UC-07 | `src/components/AdminPortal.jsx` (line 120) | Medium | Unauthorized `/admin` view exposes internal database detail: `"restricted by PostgreSQL Row Level Security to accounts with profiles.role = 'admin'"`. | Replace with user-friendly message: `"Administrator access required. This area is restricted to authorized instructors and maintainers."` |
| UC-08 | `src/components/SignIn.jsx`, `SignUp.jsx`, `BookmarksPage.jsx`, `PracticeTestsPage.jsx`, `PracticeTestRunner.jsx` | Medium | References to `"Local Evaluation Preview Mode"`, `".env"`, `"Chitkara-Inspired Assessment Prep"`, `"Independent Practice"`, `"server-side hidden test grading"`, and hardcoded placeholder `"e.g. Akshat Singla"`. | Replace with neutral, concise product copy (`"Enter your full name"`, `"student@example.edu"`, `"Timed assessments with multiple-choice and coding questions."`). |

### 3. Information Hierarchy & Page-Specific UX

| ID | Location | Severity | Finding | Proposed Fix |
|---|---|---|---|---|
| IH-01 | `src/components/Dashboard.jsx` | Critical | Page behaves like an enterprise analytics dashboard. New students see 4 KPI ring cards, a large 0% semicircle gauge, an empty bar chart, an empty 84-square heatmap, and a donut chart before seeing actionable practice items (`1,861px` desktop / `3,699px` mobile). | Redesign around student workflow: compact 4-stat summary strip -> primary **Continue Practicing** & **Recommended Topics** -> compact **Practice Activity** & **Recent Submissions** / **Practice Tests** -> helpful onboarding state when activity is zero. |
| IH-02 | `src/components/PracticeLanguagesPage.jsx` | High | Uses generic text labels (`C++`, `C`, `JS`) instead of recognizable language marks, lays out 5 cards in an unbalanced 3+2 grid, and repeats `"Explore X Topics"` buttons on every card. | Add crisp SVG logos for Java, Python, C++, C, and JavaScript; use a balanced layout where each entire card is clickable without a redundant CTA bar. |
| IH-03 | `src/components/PracticeTopicsPage.jsx` | High | Renders 32 visually flat boxes with out-of-order numbers (`1..5, 18` then `11..17` then `6, 7, 26..29`), followed by 49 giant stacked cards repeating full function signatures. | Group into clean categorized curriculum stages (`Fundamentals`, `Object-Oriented Programming`, `Collections`, `Data Structures`, `Algorithms`) with category progress, highlighted in-progress topics, and a compact problem table below. |
| IH-04 | `src/components/Problems.jsx` | Medium | Displays long method signatures (`Java • public static ...`) under every single question title, cluttering scanability. Also titled `"Problem Archive"`. | Rename to `"Problems"`, remove verbose method signatures from every row, improve row height/contrast, and make status icons (Solved / Attempted / Unsolved) instantly distinguishable. |
| IH-05 | `src/components/ProblemWorkspace.jsx`, `CodeEditorPanel.jsx` | Critical | Two separate locked-code strips (`Locked header` + `Locked main() driver`) plus two toolbars compress the editable Monaco Editor vertically. | Unify and minimize locked-code chrome into slim single-line collapsible strips labeled `"Locked code"` with an informational tooltip, giving ~75%+ vertical space to the editable code region. |
| IH-06 | `src/components/PracticeTestsPage.jsx`, `PracticeTestRunner.jsx`, `TestResultsPage.jsx` | Medium | Exam cards stack 4 full-width bright orange buttons; redundant `"Save Answer"` + `"Save & Next"` controls on MCQs; results page titled `"Practice Examination Report"`. | Restrain button hierarchy on test cards, streamline MCQ navigation, refine active exam toolbar (`Title`, `Answered`, `Timer`, `Submit`), and retitle report to `"Test Results"`. |

### 4. Navigation & Product Consistency

| ID | Location | Severity | Finding | Proposed Fix |
|---|---|---|---|---|
| NV-01 | `src/components/Navbar.jsx` | High | Sidebar labels (`Languages`, `Questions`, `Practice Tests`) mismatch page headers (`Practice Curriculum`, `Problem Archive`, `Practice Examinations`) and prompt requirements. | Standardize labels everywhere: `Dashboard`, `Practice`, `Problems`, `Tests`, `Submissions`, `Bookmarks` (and `Admin` only for admins). |
| NV-02 | `src/components/Navbar.jsx` | Medium | Public navbar omits `Problems` and `Practice Tests` links and keeps `Sign In` / `Get Started` highlighted even when already on `/login` or `/register`. | Update public nav to `CodeForge | Problems | Practice Tests | Sign In | Get Started` with clean active states. |
| NV-03 | `src/components/SignIn.jsx`, `SignUp.jsx` | Medium | Auth pages show the CodeForge logo twice (navbar + form card) and lack a quick search/command entry when authenticated. | Remove redundant card logo when public header is visible; add a `Cmd/Ctrl + K` `CommandMenu` in the authenticated shell for instant navigation. |

### 5. Component Quality, Forms & Accessibility

| ID | Location | Severity | Finding | Proposed Fix |
|---|---|---|---|---|
| CQ-01 | `src/components/SignUp.jsx` | Medium | `Semester` `<select>` (`35.5px` tall) does not match adjacent `Roll Number` `<input>` (`32.2px` tall), creating a visible baseline mismatch; semester dropdown lacks 1st and 6th–8th semesters. | Standardize all inputs/selects to a shared `40px` control height via reusable `Input` and `Select` components; offer 1st–8th semesters. |
| CQ-02 | `src/components/SignIn.jsx`, `SignUp.jsx` | Medium | Password inputs lack show/hide visibility toggles, and invalid inputs do not set `aria-invalid` or red error borders. | Add password visibility toggle buttons (`Eye`/`EyeOff`), `aria-invalid`, `aria-describedby`, and clear error borders. |
| CQ-03 | `src/components/ui/*` | High | Missing core product primitives: unified `Button`, `Input`, `SearchInput`, `DropdownMenu`, `CommandMenu`, `Dialog`, `Tooltip`, `ContextMenu`, `Badge`. Inline styles are scattered across pages. | Build a cohesive `src/components/ui/` design system and refactor pages to use those shared primitives consistently. |
| CQ-04 | `src/index.css` | Low | Excessive `text-transform: uppercase` on table headers, detail blocks, and topic categories creates visual shouting. | Use clean sentence/title case with crisp medium weight and subtle letter-spacing. |

### 6. Responsiveness, Empty/Loading/Error States & Performance

| ID | Location | Severity | Finding | Proposed Fix |
|---|---|---|---|---|
| RS-01 | `src/components/ProblemWorkspace.jsx` (`390x844`) | High | On mobile, students must scroll past a `460px` Problem Description pane before reaching the editor or test results console. | Add a mobile/tablet view toggle (`Description` | `Code` | `Results`) below the top toolbar on viewports `<= 1024px`. |
| RS-02 | `src/components/LandingPage.jsx` (`390x844`) | Medium | Preview code snippet clips mid-identifier on narrow mobile screens without clear horizontal scroll affordance. | Allow clean horizontal scroll with subtle padding or responsive code sizing inside the preview pane. |
| ES-01 | `src/components/Dashboard.jsx`, `SubmissionsPage.jsx`, `BookmarksPage.jsx` | Medium | Empty states are functional but surrounded by large empty chart canvases on Dashboard and dashed border boxes elsewhere. | Craft purposeful, compact empty states with clear next actions (`Start practicing`, `Browse problems`, `Take a test`). |
| LS-01 | `src/App.jsx` | Low | Route lazy-loading shows a 3-row skeleton block even for tiny centered forms like `/login` and `/register`. | Eager-load or provide lightweight centered loading feedback appropriate to auth vs workspace routes; preserve route-level code splitting for heavy pages (`ProblemWorkspace`, Monaco Editor). |

---

## Implementation Plan

1. **Design System Foundations (`src/index.css`, `src/components/ui/*`)**:
   - Refine color tokens, typography, surface hierarchy, and remove noisy borders/uppercase spam.
   - Build/refine: `CodeForgeLogo`, `LanguageLogo`, `Button`, `Input`, `SearchInput`, `Badge`, `Card`, `Tooltip`, `DropdownMenu`, `CommandMenu`, `Dialog`, `ContextMenu`, `AnimatedTabs`, `ConfirmModal`, `EmptyState`, `ProgressBar`, `SkeletonLoader`, `SubmissionTable`, `ToastContainer`.
2. **Navigation & Layout (`Navbar.jsx`, `App.jsx`)**:
   - Standardize navigation (`Dashboard`, `Practice`, `Problems`, `Tests`, `Submissions`, `Bookmarks`, gated `Admin`) and public navbar (`CodeForge`, `Problems`, `Practice Tests`, `Sign In`, `Get Started`).
   - Add `Cmd/Ctrl + K` Command Palette trigger in the top bar; remove backend status badges from regular UI and rewrite the footer cleanly.
3. **Core Pages Redesign**:
   - `LandingPage.jsx`: Strong editorial hero, interactive workspace preview (with clear `Preview` label and interactive language tabs), concise workflow showcase, diverse featured problems, zero jargon.
   - `SignIn.jsx`, `SignUp.jsx`, `Profile.jsx`, `AdminPortal.jsx`: Minimal, accessible forms with password visibility toggles, aligned controls, neutral copy.
   - `Dashboard.jsx`: Student-focused action hub (`Continue Practicing`, `Recommended Topics`, compact stats, meaningful activity view, clean new-user experience).
   - `PracticeLanguagesPage.jsx` & `PracticeTopicsPage.jsx`: Branded language selector + categorized curriculum roadmap + compact topic problem table.
   - `Problems.jsx`: Clean scannable table (`Status`, `Problem`, `Difficulty`, `Topic`, `Marks`, `Bookmark` + row click + context menu).
   - `ProblemWorkspace.jsx`, `CodeEditorPanel.jsx`, `TestCaseResultsPanel.jsx`: IDE-grade workspace with dominant Monaco editor, slim collapsible `Locked code` with tooltip, keyboard shortcuts, clear `Accepted` / `Wrong Answer` results, mobile view switcher.
   - `PracticeTestsPage.jsx`, `PracticeTestRunner.jsx`, `TestResultsPage.jsx`: Focused exam experience and clean `Test Results` view.
4. **Full Verification**:
   - `npm run lint`, `npm test` (16+ tests passing), `npm run build`.
   - Real browser visual + functional QA at `1920x1080`, `1440x900`, `1280x800`, `1024x768`, and `390x844` against live Judge0 + Supabase.
   - Git commit, push to `origin/main`, and verify live Vercel production deployment.
