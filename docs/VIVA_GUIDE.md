# CodeForge — PE-III Viva & Concept Mastery Guide (Hinglish)

> **Course:** 25CSE0203 — Front End Engineering-II (B.E. CSE, 3rd Semester)  
> **Purpose:** Har rubric concept ki simple Hinglish explanation, exact file reference, aur 52 expected viva questions.

---

## Part 1: Concept-to-Code Mapping (Hinglish Explanations)

### 1. Project Objective (`README.md`, `src/components/LandingPage.jsx`)
CodeForge ek **Chitkara University exam-oriented coding practice aur mock assessment platform** hai. Isme students bina local JDK setup aur bina `Scanner` boilerplate likhe, direct function/method ya OOP class implement karte hain aur **Judge0 Cloud Sandbox** se real public + hidden test cases par evaluate hote hain.

### 2. Project Workflow (`src/App.jsx`, `src/components/ProblemWorkspace.jsx`)
User flow: **Register/Login** → **Dashboard** (real progress) → **Language Select (`/practice`)** → **Topic Select (`/practice/java/:topic`)** → **Coding Workspace (`/problem/:questionId`)** → **Run Code** (public cases) ya **Submit Code** (public + hidden cases) → **DB/Store update** → **Practice Tests (`/tests`)**.

### 3. Component Architecture (`src/components/*`, `src/components/ui/*`)
Humne UI ko reusable functional components mein toda hai:
- Shared UI primitives: `ToastContainer.jsx`, `ConfirmModal.jsx`, `SkeletonLoader.jsx`, `EmptyState.jsx`
- Feature components: `CodeEditorPanel.jsx` (Monaco + locked blocks, reused in both Practice Workspace AND Practice Exam Runner!), `TestCaseResultsPanel.jsx`, `Dashboard.jsx`, `PracticeTopicsPage.jsx`, `PracticeTestRunner.jsx`.

### 4. React Hooks Used
- **`useState`:** Form inputs, search queries, editor buffer, timer countdown (`PracticeTestRunner.jsx`, `SignIn.jsx`).
- **`useEffect`:** Supabase auth session listener (`AuthContext.jsx`), countdown interval timer with cleanup `clearInterval` (`PracticeTestRunner.jsx`), debounce timer (`useDebounce.js`), `AbortController` cleanup (`ProblemWorkspace.jsx`).
- **`useRef`:** `abortRef` in-flight request cancellation and `splitRef` draggable IDE pane width calculations (`ProblemWorkspace.jsx`), `profileRef` outside-click dropdown closure (`Navbar.jsx`), and `autoSubmittedRef` single exam auto-submit guard (`PracticeTestRunner.jsx`).
- **`useMemo`:** Expensive dashboard statistics (`useDashboardStats.js`), filtered/sorted/paginated question lists (`PracticeTopicsPage.jsx`, `Problems.jsx`).
- **`useCallback`:** Memoized execution handlers & auth actions (`AuthContext.jsx`, `ProblemWorkspace.jsx`, `PracticeTestRunner.jsx`) taaki child re-renders prevent hon.

### 5. Props and State (`src/App.jsx`, `src/components/CodeEditorPanel.jsx`)
Parent components (`AppContent`, `ProblemWorkspace`) state hold karte hain aur props ke through child components ko data + callbacks pass karte hain (jaise `CodeEditorPanel` ko `code`, `onChange`, `onRun`, `onSubmit` props milte hain).

### 6. Context API vs Zustand (`src/context/AuthContext.jsx`, `src/store/useAppStore.js`)
- **Context API (`AuthContext`):** Authentication session (`user`, `authLoading`, `login`, `signup`, `logout`) handle karta hai kyunki poori app ko auth identity chahiye.
- **Zustand (`useAppStore`):** Shared workspace state (`submissions`, `bookmarks`, `savedCodeMap`, `testAttempts`, `toasts`) manage karta hai selective subscriptions (`useAppStore(s => s.bookmarks)`) ke saath taaki unnecessary re-renders na hon.

### 7. React Router (`src/App.jsx`)
React Router v7 (`BrowserRouter`, `Routes`, `Route`) SPA navigation handle karta hai bina page reload ke.

### 8. Dynamic & Protected Routing (`src/components/ProtectedRoute.jsx`, `src/components/NotFoundPage.jsx`)
- **Protected Routes:** `ProtectedRoute` check karta hai ki `authLoading` khatam ho aur `user` present ho; warna `<Navigate to="/login" state={{ from: ... }} replace />` par bhej deta hai.
- **Dynamic Routes:** `/practice/:language`, `/practice/:language/:topic`, `/problem/:questionId`, `/tests/:testId`, `/results/:attemptId` `useParams()` se URL parameters read karte hain.
- **404 Page:** `<Route path="*" element={<NotFoundPage />} />` invalid URLs handle karta hai.

### 9. Supabase Authentication (`src/lib/supabaseClient.js`, `src/context/AuthContext.jsx`)
`supabase.auth.signUp()`, `signInWithPassword()`, `signOut()`, `getSession()`, aur `onAuthStateChange()` use hota hai. Jab `.env` configure nahi hota, app honestly **Local Evaluation Preview** badge dikhati hai aur fake Supabase connection claim nahi karti.

### 10. Database Relationships (`supabase/migrations/001_initial_schema.sql`, `004_topic_reorg_and_exam_pools.sql`)
`20` normalized PostgreSQL tables hain with Foreign Keys: `profiles -> auth.users`, `topics -> languages` (`31` consolidated topics), `questions -> languages/topics` (`436` coding questions), `test_cases -> questions` (`2,996` cases), `submissions -> auth.users + questions`, `mcq_pool` & `mcq_pool_keys` (`132` Java MCQs), `exam_blueprints` (`8` exam modes), `generated_exam_attempts` / `generated_exam_items` (immutable exam snapshots), and `question_exposure` (anti-repetition tracking) alongside `practice_tests` & `test_attempts`.

### 11. Row Level Security (`supabase/migrations/002_rls_policies.sql`, `005_pool_rls_and_indexes.sql`)
Har `20` tables par RLS enabled hai:
- Students sirf apna `submissions`, `bookmarks`, `saved_code`, `test_attempts`, `generated_exam_attempts`, `generated_exam_items`, aur `question_exposure` (`auth.uid() = user_id`) read kar sakte hain (client INSERT/UPDATE/forged scores blocked).
- `test_cases` par policy `is_hidden = FALSE` hai — yaani client SDK se `2,134` hidden test cases kabhi read nahi ho sakte.
- `question_solutions`, `practice_test_mcq_keys`, aur `mcq_pool_keys` par koi client SELECT policy nahi hai — sirf backend `service_role` access kar sakta hai.

### 12. API Integration (`src/services/executionApi.js`, `server/executionEngine.js`)
Frontend **Axios** (`axios.create`) with `AbortController` aur timeouts use karta hai `/api/execute`, `/api/submit`, `/api/submit-test` call karne ke liye. Server-side `executionEngine.js` `fetch` + `AbortController` + retry ke saath Judge0 API call karta hai.

### 13. Async/Await (`src/services/databaseService.js`, `server/executionEngine.js`)
Database queries, auth calls, aur Judge0 sandbox evaluations sab `async/await` aur `try/catch/finally` error handling use karte hain with loading, success, empty, error, aur retry states.

### 14. Search, Filter, Sort & Pagination (`src/components/PracticeTopicsPage.jsx`, `src/components/Problems.jsx`)
- **Debounced Search:** `useDebounce(searchTerm, 220)` typing rukne ke 220ms baad filter run karta hai.
- **Filter:** Language, topic, difficulty (`Easy/Medium/Hard`), aur completion status (`Solved/Unsolved`).
- **Sort:** Difficulty rank ascending/descending aur alphabetical title sort.
- **Pagination:** `filteredQuestions.slice(start, start + PAGE_SIZE)`.

### 15. ES6+ Methods: `map`, `reduce`, `slice`, `spread` (`src/hooks/useDashboardStats.js`)
- **`reduce()`:** Total successful submissions, average test score, aur per-question solved status map calculate karne ke liye.
- **`map()`:** Topic mastery list, language cards, aur UI lists render karne ke liye.
- **`filter()`:** Unsolved recommendations, topic filtering, aur difficulty filtering ke liye.
- **`slice()`:** Pagination aur top-N recommendations ke liye.
- **Spread (`...`):** Immutable Zustand state updates (`[saved, ...state.submissions]`) aur merged question arrays.

### 16. CRUD Operations (`src/services/databaseService.js`, `src/components/BookmarksPage.jsx`, `src/components/Profile.jsx`)
- **Create:** Bookmark add karna, code draft save karna, admin se naya problem add karna.
- **Read:** Bookmarks, saved code, submission history, dashboard stats load karna.
- **Update:** Bookmark revision note edit karna, saved code draft overwrite karna, profile name/roll/semester update karna.
- **Delete:** Bookmark remove karna, saved draft delete karna, admin se custom question delete karna.

### 17. Locked Main Method Implementation (`src/components/CodeEditorPanel.jsx`, `server/executionEngine.js`)
UI mein `lockedHeader` aur `lockedFooter` read-only `<pre>` blocks mein dikhte hain (user edit nahi kar sakta). Jab user Run/Submit dabata hai, server client se sirf `code` (function body/class) leta hai aur trusted `serverDriverTemplate` (`{{STUDENT_CODE}}`) mein inject karke `Main.java` compile karta hai.

### 18. Hidden Test Case Evaluation (`server/privateBank.js`, `server/executionEngine.js`)
`Run Code` sirf `publicTestCases` chalata hai aur input/expected/actual dikhata hai. `Submit Code` public + 5 hidden test cases chalata hai, aur response mein hidden cases ka sirf `Passed/Failed` label bhejta hai — hidden inputs ya expected outputs kabhi browser ko return nahi hote.

### 19. Actual Code Execution (`server/executionEngine.js`, `api/execute.js`)
Browser `eval()` ya fake output kabhi use nahi hota. Server Judge0 (`https://ce.judge0.com`, language ID 91 = OpenJDK 17) par actual container mein code compile aur execute karta hai, `\r\n` normalize karta hai, aur compile/runtime errors detect karta hai.

### 20. Testing (`jest.config.cjs`, `src/__tests__/*.test.jsx`)
Jest 29 + React Testing Library 16 se `8` test suites (`28` total tests) likhe gaye hain covering login validation, protected routes, 12-topic navigation, lightweight catalog loading, locked editor, dynamic 8-mode pool sampling & anti-repetition (`dynamicExamPool.test.jsx`), exam refresh persistence, API retry/failure, dashboard `reduce()` stats, CRUD, aur proportional exam scoring.

### 21. Memoization (`src/hooks/useDashboardStats.js`, `src/components/PracticeTopicsPage.jsx`)
`useMemo` derived stats aur heavy list filtering/sorting ko cache karta hai aur `useCallback` handler references stable rakhta hai.

### 22. Lazy Loading & Catalog Hydration (`src/App.jsx`, `src/data/catalogMeta.js`, `src/data/questionLoader.js`)
Boot time par sirf `100 KB` lightweight metadata index (`CATALOG_META`, `436` items) load hota hai; poori descriptions, starter templates, aur public test cases sirf `/problem/:questionId` ya `/tests/attempt/:attemptId` open karne par lazily load hote hain (`javaPack1..5`, `pythonPack`, `cppPack`, `cPack`, `jsPack`), aur `@monaco-editor/react` editor bhi lazily load hota hai.

### 23. Deployment (`vercel.json`, `public/_redirects`, `.env.example`)
Vercel par `api/execute.js`, `api/submit.js`, `api/submit-test.js`, aur `api/exams.js` serverless functions deploy hote hain aur `vercel.json` non-API routes (`/((?!api/).*)`) ko `/index.html` par rewrite karta hai (SPA fallback). Secret keys bina `VITE_` prefix ke sirf server environment mein rehti hain.

### 24. Motion Animations & `prefers-reduced-motion` (`src/App.jsx`, `src/index.css`)
`src/App.jsx` poori app ko `<MotionConfig reducedMotion="user">` se wrap karta hai aur har animated UI component `useReducedMotion()` check karta hai. Agar user ke system/OS mein "Reduce Motion" ON ho, toh `motion` aur `.cf-mesh` animations automatically disable ho jaati hain (full accessibility compliance).

### 25. Reusable UI Components & Component Reusability (`src/components/ui/*`, `src/components/Dashboard.jsx`, `src/components/TestResultsPage.jsx`)
Corbel design system se inspire ho kar small single-purpose components (`GlassCard.jsx`, `AnimatedCounter.jsx`, `AnimatedTabs.jsx`, `PerformanceGauge.jsx`, `CodingActivityChart.jsx`, `ActivityHeatmap.jsx`, `DifficultyDonut.jsx`, `MetricCard.jsx`, `ProgressBar.jsx`, `SubmissionTable.jsx`) alag extract kiye gaye hain. Example: `PerformanceGauge` Dashboard (accuracy %) aur Exam Results (test score %) dono jagah reuse hota hai, aur `AnimatedTabs` Topics, Problems, Submissions, Practice Tests, aur Activity Chart sab mein reuse hota hai.

### 26. Count-up & Segmented Pill Controls (`src/components/ui/AnimatedCounter.jsx`, `src/components/ui/AnimatedTabs.jsx`)
- **`AnimatedCounter`:** `useMotionValue` + `animate()` + `useMotionValueEvent()` se KPI numbers smoothly `0` se actual DB value tak count up hote hain bina constant React state polling ke.
- **`AnimatedTabs`:** Framer Motion ke shared `layoutId` spring pill aur `ArrowLeft`/`ArrowRight` keyboard navigation ke saath smooth pill slide deta hai.

### 27. Performance Gauge, Activity Chart, Heatmap & Donut (`src/hooks/useDashboardStats.js`, `src/components/ui/*`)
- **`PerformanceGauge.jsx`:** 31 radial tick marks, gradient SVG arc (`pathLength`), aur animated thumb dot jo live `accuracyPercentage` ya exam `percentage` dikhata hai.
- **`CodingActivityChart.jsx`:** `useDashboardStats.js` se real daily (14d) aur weekly (8w) submission timestamps le kar hatched tracks, highlighted active lens bar, aur `avg` dashed line render karta hai.
- **`ActivityHeatmap.jsx`:** GitHub-style 12-week Mon–Sun activity grid (`activityHeatmap`) jo har din ke actual submissions + test attempts aur tooltip dikhata hai.
- **`DifficultyDonut.jsx`:** SVG concentric arcs (`Easy`/`Medium`/`Hard`) with hover/click slice isolation. New empty accounts par `0/total` aur published catalog count clearly alag dikhata hai.

### 28. Collapsible Sidebar, Account Dropdown & Full-Viewport Workspace (`src/components/Navbar.jsx`, `src/App.jsx`, `src/components/ProblemWorkspace.jsx`)
Authenticated pages `AppShell` layout use karti hain jisme collapsible desktop left sidebar (232px / 64px) aur topbar Profile dropdown (`Profile & Settings`, `Sign Out`, plus conditional `Admin Portal`) hota hai. Route-derived state (`openMobilePath === location.pathname`) se navigation par menus automatically close ho jaate hain bina effect cascading ke, aur `<= 1024px` par responsive drawer aur resize sync kaam karta hai. `/problem/:questionId` aur `/tests/:testId` full-viewport routes ke taur par bypass hote hain taaki coding editor aur exam timer ko maximum screen space mile.

---

## Part 2: 35 Probable Viva Questions & Answers

1. **Q: CodeForge kya problem solve karta hai?**  
   **A:** Chitkara students ko Java function-based aur OOP exam questions ke liye real compiler, locked `main()` practice, hidden test evaluation, aur 25-mark timed practice tests ek hi browser app mein deta hai.
2. **Q: Locked main method frontend ke bajaye server par kyun reconstruct hota hai?**  
   **A:** Agar client driver bhejega toh student `System.out.println("expected")` hack kar sakta hai. Server par `serverDriverTemplate` trusted rehta hai.
3. **Q: Run Code aur Submit Code mein kya difference hai?**  
   **A:** Run Code sirf visible sample test cases chalata hai aur I/O dikhata hai; Submit Code public + hidden test cases run karta hai, hidden data hide rakhta hai, aur submission DB mein save karta hai.
4. **Q: Hidden test cases database se leak hone se kaise bachaye?**  
   **A:** PostgreSQL RLS policy `USING (is_hidden = FALSE)` sirf public rows allow karti hai; hidden rows aur reference solutions sirf server `service_role` key se read hote hain.
5. **Q: Windows `\r\n` aur Linux `\n` output mismatch kaise handle kiya?**  
   **A:** `normalizeOutput()` `.replace(/\r\n/g, "\n").replace(/\r/g, "")` aur trailing spaces trim karta hai compare karne se pehle.
6. **Q: Context API aur Zustand dono kyun use kiye?**  
   **A:** Auth session (`AuthContext`) app-wide lifecycle ke liye simple aur standard hai; high-frequency shared workspace state (toasts, bookmarks, drafts, submissions) ke liye Zustand granular selectors deta hai.
7. **Q: `useDebounce` hook kaise kaam karta hai?**  
   **A:** Search input change hone par `setTimeout` schedule hota hai (220ms) aur `useEffect` cleanup previous timer cancel karta hai, jisse har keystroke par heavy filtering nahi hoti.
8. **Q: Dashboard stats hardcoded kyun nahi hain?**  
   **A:** `useDashboardStats.js` `submissions` array par `reduce()`, `filter()`, aur `map()` chala kar real-time accuracy %, solved count, aur topic progress nikalta hai.
9. **Q: `React.lazy()` aur `Suspense` ka kya fayda hua?**  
   **A:** Initial bundle chota rehta hai; har route (`Dashboard`, `PracticeTestRunner`, `ProblemWorkspace`) aur heavy Monaco Editor sirf tab download hote hain jab user unhe open karta hai.
10. **Q: Exam mode mein partial marking kaise calculate hoti hai?**  
    **A:** `calculateProportionalMarks(passedHidden, totalHidden, maxMarks)`: jaise 5 marks ke question mein 4/5 hidden cases pass hue toh `4` marks milte hain.
11. **Q: Timer khatam hone par kya hota hai?**  
    **A:** `PracticeTestRunner` ka `useEffect` interval `00:00` par `autoSubmittedRef` guard ke saath `performExamSubmission(true)` trigger karke exam auto-submit kar deta hai.
12. **Q: Axios mein request cancellation kyun lagayi?**  
    **A:** Agar user execution ke beech Cancel dabaye ya component unmount ho, toh `AbortController.abort()` pending HTTP call cancel karke stale state updates rokta hai.
13. **Q: `useRef` aur `useState` mein kya difference hai?**  
    **A:** `useState` update par component re-render hota hai; `useRef` mutable `.current` value hold karta hai bina re-render trigger kiye (jaise `abortRef`).
14. **Q: ProtectedRoute kaise kaam karta hai?**  
    **A:** Pehle `authLoading` check karta hai (refresh par session restore hone tak spinner), phir agar `user` null ho toh `<Navigate to="/login" replace />` return karta hai.
15. **Q: `vercel.json` mein SPA rewrite kyun zaroori hai?**  
    **A:** Direct `/practice/java` refresh karne par static host 404 de sakta hai; rewrite sab non-API paths ko `/index.html` par bhejta hai taaki React Router route resolve kar sake.
16. **Q: `VITE_` prefix ka kya matlab hai Vite mein?**  
    **A:** Sirf `VITE_` se start hone wale env variables client bundle mein expose hote hain; `SUPABASE_SERVICE_ROLE_KEY` aur `JUDGE0_API_KEY` bina `VITE_` ke strictly server par rehte hain.
17. **Q: Judge0 compiler mein compilation error vs runtime error kaise pehchante hain?**  
    **A:** `compile_output` non-empty ho toh Compilation Error (aur remaining test cases skip karke fast fail), aur `stderr` ya non-Accepted status ID ho toh Runtime Error.
18. **Q: `question_solutions` table alag kyun banayi `questions` se?**  
    **A:** Taaki authenticated students `questions` table read kar sakein, lekin reference solutions aur server driver templates zero-policy private table mein locked rahein.
19. **Q: OOP questions (Student, Inheritance, Abstract Class, Interface) single Java file mein kaise run hote hain?**  
    **A:** Server student ki non-public class (`class Student`, `class Manager extends Employee`) ko `public class Main` ke saath ek `Main.java` file mein combine karke Judge0 ko bhejta hai.
20. **Q: Pagination kaise implement ki hai?**  
    **A:** `filteredQuestions.slice((currentPage - 1) * PAGE_SIZE, currentPage * PAGE_SIZE)` aur total pages `Math.ceil(length / PAGE_SIZE)`.
21. **Q: Controlled vs Uncontrolled inputs kya hain?**  
    **A:** SignIn/SignUp/Profile inputs `value` aur `onChange` se React state ke control mein hain (controlled), jisse instant validation aur error clearing hoti hai.
22. **Q: Jest tests mein `@monaco-editor/react` aur Judge0 ko mock kyun kiya?**  
    **A:** Jest `jsdom` browser canvas/workers nahi chalata aur unit tests fast aur deterministic hone chahiye bina network dependency ke; live integration alag script (`verify:bank`) se verify hoti hai.
23. **Q: `useMemo` aur `useCallback` kab use karne chahiye?**  
    **A:** Jab derived calculation mehangi ho (filtering/sorting/reduce stats) ya callback child component/effect dependencies mein pass ho raha ho.
24. **Q: Bookmarks aur Saved Code mein kaunsi database constraints lagayi hain?**  
    **A:** `UNIQUE(user_id, question_id)` on `bookmarks` aur `UNIQUE(user_id, question_id, language)` on `saved_code` taaki upsert cleanly duplicates prevent kare.
25. **Q: Infinite loop submit karne par server hang kyun nahi hota?**  
    **A:** Judge0 sandbox `cpu_time_limit: 5` aur `wall_time_limit: 10` seconds enforce karta hai aur Axios/fetch ke paas bhi `AbortController` timeout hai.
26. **Q: `ArrayList` vs `LinkedList` aur `HashSet` vs `TreeSet` questions ka kya purpose hai?**  
    **A:** Chitkara 3rd sem Java syllabus ke core Collections topics cover karne ke liye (order preservation, uniqueness, O(1) lookup vs sorted ordering).
27. **Q: Vite 5 se Vite 8 par upgrade kyun kiya?**  
    **A:** Local Windows environment mein purana Rollup native binary Application Control policy se block ho raha tha; Vite 8 Rolldown bundler ke saath 2 seconds mein cleanly build hota hai.
28. **Q: `ErrorBoundary` kya karta hai (`src/main.jsx`)?**  
    **A:** Class component with `getDerivedStateFromError` jo unexpected React render crash pakad kar blank white screen ki jagah friendly recovery screen dikhata hai.
29. **Q: `profiles` row automatic kaise banti hai Supabase signup par?**  
    **A:** PostgreSQL trigger `on_auth_user_created` (`AFTER INSERT ON auth.users`) `handle_new_user()` run karke `public.profiles` insert karta hai.
30. **Q: `Local Evaluation Preview` mode kya hai?**  
    **A:** Jab `.env` mein live Supabase credentials nahi hote, app jhooth nahi bolti — navbar mein `Local Preview` dikhati hai aur workspace state local storage mein rakhti hai jabki Judge0 execution live chalta rehta hai.
31. **Q: `Array.prototype.sort()` JavaScript mein numbers par galti kyun kar deta hai bina comparator ke?**  
    **A:** Default `.sort()` elements ko strings samajh kar lexicographically sort karta hai (e.g. `10 < 2`); numeric sort ke liye `(a, b) => a - b` zaroori hai.
32. **Q: `useEffect` mein cleanup function kab chalta hai?**  
    **A:** Component unmount hone par aur agle effect re-run se pehle (timers clear karne, event listeners hatane, aur `AbortController` abort karne ke liye).
33. **Q: `onAuthStateChange` subscription cleanup kyun zaroori hai?**  
    **A:** Memory leaks aur duplicate auth listeners avoid karne ke liye unmount par `subscription.unsubscribe()` call hota hai.
34. **Q: Dynamic route `/practice/:language/:topic` mein agar galat URL dalein toh kya hota hai?**  
    **A:** Unknown non-matching route `*` par `NotFoundPage` (404) render hota hai, aur unknown topic safely fallback ya empty state dikhata hai.
35. **Q: Next step agar Supabase credentials mil jayein toh kya karna padega?**  
    **A:** `.env` mein keys paste karni hain, `001_initial_schema.sql`, `002_rls_policies.sql`, aur `seed.sql` Supabase SQL Editor mein run karna hai, aur Redirect URLs add karne hain.
36. **Q: Production bundle (`dist/`) mein hidden test cases aur reference solutions kaise leak hone se bachte hain?**  
    **A:** Hidden test cases, MCQ keys, aur `serverDriverTemplate` sirf `server/privateBank.js` aur Supabase private tables mein rehte hain. `src/data/` mein sirf safe public fields hote hain, isliye Vite bundler kabhi private data ko `dist/` mein include nahi karta.
37. **Q: Students browser DevTools se forged `submissions` ya `test_attempts` insert kyun nahi kar sakte?**  
    **A:** `supabase/migrations/002_rls_policies.sql` mein `submissions`, `test_attempts`, aur `test_attempt_answers` par client ke liye sirf `SELECT` policy hai — koi `INSERT`/`UPDATE` policy nahi. Sirf server (`service_role`) Judge0 evaluation ke baad scores write kar sakta hai.
38. **Q: Server endpoints (`/api/submit`, `/api/submit-test`) authorization kaise verify karte hain?**  
    **A:** `server/executionEngine.js` mein `verifyAuthenticatedUser()` incoming `Authorization: Bearer <token>` JWT ko `admin.auth.getUser(token)` se validate karta hai jab Supabase live ho, aur missing/invalid token par `401 Unauthorized` return karta hai.
39. **Q: Practice Exam mein agar student bina code edit kiye starter code chhod de toh kya free marks milte hain?**  
    **A:** Nahi. `evaluatePracticeTestSubmission` check karta hai ki submitted code `starterCode` se unmodified toh nahi hai (`isUnmodifiedStarter`); agar unmodified hai toh usse `Not Attempted` aur `0` marks milte hain.
40. **Q: `ProblemWorkspace.jsx` mein question ya language switch karne par state cleanly reset kaise hota hai?**  
    **A:** Parent `ProblemWorkspace` child `ProblemWorkspaceInner` ko `key={`${currentQuestion.id}::${selectedLang}`}` ke saath render karta hai, jisse React key change par clean `useState` initialization karta hai bina extra `useEffect` cascading re-render ke.
41. **Q: `AdminPortal.jsx` mein RBAC kaise implement kiya gaya hai?**  
    **A:** Supabase Live mode mein `hasAdminAccess` database ke `profiles.role === 'admin'` par depend karta hai aur Postgres `is_admin()` RLS policy enforce hoti hai; koi hardcoded passcode production bundle mein nahi hai.
42. **Q: `verifySupabase.mjs` aur `verifyCodingWorkspaceMatrix.mjs` scripts kya verify karti hain?**  
    **A:** `verifySupabase.mjs` table record counts, hidden-case RLS blocking, aur two-user cross-tenant isolation verify karta hai; `verifyCodingWorkspaceMatrix.mjs` 9 Java topics aur compile/runtime/empty/partial/timeout/API-unavailable error paths test karta hai.
43. **Q: Dashboard ke naye charts (Gauge, Bar Chart, Heatmap, Donut) ke liye data kahan se aata hai?**  
    **A:** Har chart ka data 100% real PostgreSQL/store records (`submissions`, `testAttempts`, `questions`) se `src/hooks/useDashboardStats.js` ke `reduce()` / `map()` / `filter()` aggregations se aata hai — koi dummy ya random data nahi hai.
44. **Q: `MotionConfig reducedMotion="user"` aur `useReducedMotion()` kyun use kiya gaya hai?**  
    **A:** Accessibility best practice follow karne ke liye: jin users ke device par "Reduce Motion" ON hota hai unhe jarring animations nahi dikhti aur figures seedha final value par settle rehte hain.
45. **Q: `AnimatedCounter` mein `useMotionValue` use karne ka kya fayda hai normal `setInterval` state se?**  
    **A:** `animate(mv, target)` `requestAnimationFrame` par smoothly chalta hai aur cleanup automatic handle karta hai, bina React component tree ko har frame par brute-force re-render kiye.
46. **Q: `AnimatedTabs` mein `layoutId` kaise kaam karta hai?**  
    **A:** React `useId()` se har tab group ko unique `layoutId` milta hai; jab active tab change hota hai toh `motion` purani aur nayi pill position measure karke ek single highlight background ko smoothly slide kar deta hai.
47. **Q: `PerformanceGauge` aur `DifficultyDonut` mein SVG circles aur arcs kaise animate hote hain?**  
    **A:** SVG `pathLength` property (`0` se `score / 100`) animate hoti hai aur radial tick lines trigonometry (`Math.cos`, `Math.sin`) se semicircular coordinate par place ki jaati hain.
48. **Q: `ActivityHeatmap` mein `activityHeatmap` grid timestamps kaise calculate hote hain?**  
    **A:** `useDashboardStats.js` aaj se pichle 12 Mondays back count karke 12×7 (84 days) ke local date keys (`YYYY-MM-DD`) banata hai aur har day ke `submissions` + `testAttempts` map karta hai.
49. **Q: Naye user (0 submissions) ke liye `DifficultyDonut` aur `CodingActivityChart` galat progress toh nahi dikhate?**  
    **A:** Nahi — empty state mein `CodingActivityChart` `0 submissions` aur `DifficultyDonut` `0/20`, `0/25`, `0/8` solved clearly dikhata hai; koi fake numbers generate nahi hote.
50. **Q: Coding Workspace aur Practice Exam pages par outer sidebar hide kyun kiya gaya hai?**  
    **A:** Taaki Monaco Editor, Locked Driver strips, Test Console, aur Practice Exam controls ko full viewport width aur distraction-free IDE focus mile (`isFullViewportRoute` check in `src/App.jsx`).
51. **Q: React component reusability Project mein kahan-kahan dikhti hai?**  
    **A:** `PerformanceGauge` Dashboard aur `TestResultsPage` dono mein reuse hota hai; `AnimatedTabs` filtering/analytics views mein reuse hota hai; `CodeEditorPanel` practice aur exam dono mein reuse hota hai; aur `FormattedInlineText`, `GlassCard`, `ProgressBar` poori app mein reuse hote hain.
52. **Q: Inline code formatting (`FormattedInlineText`) mein `dangerouslySetInnerHTML` kyun avoid kiya gaya?**  
    **A:** XSS security ke liye `src/utils/formatText.jsx` plain string ko regex se split karke safely JSX `<code>` elements render karta hai bina raw HTML injection ke.
53. **Q: Corbel UI adaptation ke time original author credit/license kaise respect kiya?**  
    **A:** Har extracted/adapted dashboard chart/metric component (`src/components/ui/*.jsx`) ke top par *Corbel by Code and Chill* attribution comment rakha gaya hai aur unrelated e-commerce logic completely hata di gayi hai.
