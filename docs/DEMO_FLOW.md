# CodeForge — 3 to 5 Minute Live Evaluation Demo Script

> Follow these exact steps during the PE-III evaluation demonstration on 14 December 2026.

## Step 1: Landing Page & Authentication (0:00 – 0:35)
1. Open the Landing Page (`/`) and point out the minimal developer hero (`Practice smarter. Code with confidence.`), 5 supported languages (`31` topics · `436` problems), and interactive **Main.java Preview** card showing collapsible locked code + `Accepted — 7/7 test cases passed`.
2. Open `/register` briefly to demonstrate controlled form validation (blank/invalid email/mismatched password errors).
3. Switch to `/login` and sign in with your registered Supabase student account (compact account popover at the bottom of the left sidebar).

## Step 2: Sticky Sidebar & Student Dashboard (0:35 – 1:05)
1. Show `/dashboard` inside the full-height sticky `AppShell` sidebar (`LEARN`: Dashboard, Practice, Problems; `ASSESS`: Practice Tests, Test History; `PERSONAL`: Submissions, Bookmarks; `Ctrl+K` Command Search): point out the 4 compact KPI cells (**Problems solved** `of 436`, **Submission accuracy**, **Practice tests**, **Active streak**), **Recommended Starting Problems**, **Focus Topics**, **Languages**, **Coding Activity** (`12`-week `ActivityHeatmap`), and **Practice Assessments** — every metric derived cleanly via `useDashboardStats()`.

## Step 3: 12 Consolidated Java Topics, Topic Question Page & Problems Library (1:05 – 1:35)
1. Click **Practice** -> **Java** (`/practice/java`) to display the **12 major categories** (`220` Java problems) with per-topic progress and zero redundant tables below.
2. Click **Arrays** (`/practice/java/arrays`) to view all `20` Arrays problems with subtopic chips, search, difficulty filter, and `Topic Practice Test` CTA, or open **Lists** (`/practice/java/lists`) -> `/problem/java-second-largest-arraylist` (`Find Second Largest in ArrayList`).

## Step 4: Explain Full-Viewport IDE Workspace & Locked Main Method (1:35 – 2:15)
1. Point out the clean 48px IDE top toolbar (`Back`, title, difficulty, language, bookmark, `Reset`, secondary `Run Code`, primary `Submit Code`, Account dropdown) with zero outer sidebar clutter, plus the draggable center split divider.
2. On the left panel: Problem Statement (with formatted inline `<code>` pills), Signature, Constraints, Sample Cases, Collapsible Hints tab, and History tab.
3. On the right panel (`Main.java` header bar with `Expand Driver`):
   - Compact collapsed **Locked header (read-only)** (`import java.util.*; class Solution {`)
   - Editable `codeforge-zinc` **Monaco Editor** (`public static int secondLargest(ArrayList<Integer> list)`)
   - Compact collapsible **Locked main() driver (server-enforced read-only)**.
4. Explain: *"Sir/Ma'am, students focus strictly on the method body without `Scanner` boilerplate. On Submit, `/api/submit` reconstructs `Main.java` on the backend using a trusted server-side driver template so students cannot tamper with test evaluation."*

## Step 5: Fail First, Then Pass on Real Judge0 Compiler (2:15 – 3:10)
1. Click **Run Code** with incorrect starter code (`return -1;`): the collapsible bottom Console opens showing **Partially Passed — 1/2 test cases passed** (or **Wrong Answer**), clickable test pills, Input, Expected `34`, and Actual `-1`.
2. Enter the working solution:
   ```java
   if (list == null || list.size() < 2) return -1;
   long max1 = Long.MIN_VALUE, max2 = Long.MIN_VALUE;
   for (int num : list) {
       if (num > max1) { max2 = max1; max1 = num; }
       else if (num > max2 && num != max1) { max2 = num; }
   }
   return max2 == Long.MIN_VALUE ? -1 : (int) max2;
   ```
3. Click **Run Code**: all public test cases pass.
4. Click **Submit Code**: Console displays **Accepted — 7/7 test cases passed** (`Test Cases Passed: 7/7`, 2 Public + 5 Hidden), with hidden inputs/expected outputs strictly protected on the backend.

## Step 6: Bookmark & Updated Progress (3:10 – 3:35)
1. Click **Bookmark**, visit `/bookmarks`, add a quick note, and save.
2. Visit `/dashboard` or `/submissions` to verify solved count, accuracy %, and code snapshot updated immediately.

## Step 7: Dynamic 8-Mode Practice Exams & Immutable Persistence (3:35 – 4:30)
1. Navigate to `/tests` to showcase **8 Examination Modes** (**CE-Style Mock Test**, **Coding Sprint**, **Mixed Challenge**, **Collections Test**, **OOP Test**, **Data Structures & Algorithms**, **Topic Practice Test**, and **Custom Test Builder**) drawing randomly from **132 Java MCQs** + **436 verified coding problems** with anti-repetition tracking (`question_exposure`).
2. Start **CE-Style Mock Test (25 Marks)**: server persists `generated_exam_attempts` + `generated_exam_items` at `/tests/attempt/:attemptId`.
3. Answer Q1, reload the browser page to confirm the exact same questions & draft restore cleanly, switch to a coding item with collapsed **Locked code**, click **Submit Test** -> `/results/:attemptId` showing scored results and **Test History** (`/tests/history`) preserving both legacy and new attempts.

## Step 8: Show Code Quality & Verification Results (4:30 – 5:00)
1. Show `npm test` (`8` suites / `28` passing tests), `npm run build`, and `node scripts/verifySupabase.mjs` verifying all `20` PostgreSQL tables + strict RLS policies (`001`–`005`).
