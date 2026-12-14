# CodeForge — 3 to 5 Minute Live Evaluation Demo Script

> Follow these exact steps during the PE-III evaluation demonstration on 14 December 2026.

## Step 1: Landing Page & Authentication (0:00 – 0:35)
1. Open the Landing Page (`/`) and point out the minimal developer hero (`Master Coding. Ace Your Exams.`), 5 supported language tags, the realistic split **Main.java Workspace Preview** card showing locked driver strips + `Accepted — 7/7 test cases passed`, and 6 platform capability cards.
2. Open `/register` briefly to demonstrate controlled form validation (blank/invalid email/mismatched password errors).
3. Switch to `/login` and sign in with your registered Supabase student account (verify the sidebar footer displays **Supabase Live** when `.env` is configured and Sign Out lives inside the topbar **Account menu** dropdown).

## Step 2: Collapsible Navigation & Student Dashboard (0:35 – 1:05)
1. Show `/dashboard` inside the collapsible `AppShell` sidebar: point out the 4 KPI **MetricCard** tiles (**Questions Solved**, **Submissions**, **Accuracy Rate**, **Practice Tests**), the 31-tick **PerformanceGauge**, **CodingActivityChart** (Daily/Weekly toggle), 12-week **ActivityHeatmap**, and **DifficultyDonut** — every metric derived via `useMemo` + `reduce()` from actual submission records (zero fake stats).
2. Point out **Language-Wise Progress**, **Java Topic Mastery**, and the **Recent Submissions** table.

## Step 3: Java Categories, ArrayList Topic & Clickable Table (1:05 – 1:35)
1. Click **Languages** -> **Java** (`/practice/java`) to show all 32 Java topics organized into 5 clear sections (**Java Fundamentals**, **Object-Oriented Programming**, **Collections Framework**, **Data Structures**, **Algorithms**), search box (debounced), and difficulty/status filters.
2. Open **19. ArrayList** (`/practice/java/java-arraylist`) or `/problems` clickable table (`Status`, `Question`, `Difficulty`, `Topic`, `Marks`, `Bookmark`) and select **Find Second Largest in ArrayList** (`/problem/java-second-largest-arraylist`).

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

## Step 7: Chitkara-Style 25-Mark Practice Exam (3:35 – 4:30)
1. Navigate to `/tests` and open **CE-Style Java Practice Test 01 (25 Marks)**.
2. Show the 5×1 MCQ + 2×5 Coding + 1×10 Coding structure, configurable timer, and click **Start Practice Test**.
3. Answer 1–2 MCQs, show question palette status indicators, switch to Q6 (`Find Second Largest in ArrayList`) showing the locked main method inside exam mode, and click **Submit Examination** -> confirm modal -> show `/results/:attemptId` animated **PerformanceGauge** and question-by-question breakdown.

## Step 8: Show Code Quality & Automated Tests (4:30 – 5:00)
1. Open terminal or IDE tab showing `npm test` (Jest + RTL suites passing), `npm run build` (lazy-loaded chunks), and `supabase/migrations/` SQL schema + RLS policies.
