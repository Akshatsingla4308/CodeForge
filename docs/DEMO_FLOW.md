# CodeForge — 3 to 5 Minute Live Evaluation Demo Script

> Follow these exact steps during the PE-III evaluation demonstration on 14 December 2026.

## Step 1: Login / Registration (0:00 – 0:35)
1. Open the Landing Page (`/`) and point out the hero (`Master Coding. Ace Your Exams.`), 5 supported language chips, and glassmorphic feature cards explaining Chitkara-style practice with real Judge0 execution.
2. Open `/register` briefly to demonstrate controlled form validation (blank/invalid email/mismatched password errors).
3. Switch to `/login` and sign in with your registered Supabase student account (verify the navbar badge displays **Supabase Live** when `.env` is configured).

## Step 2: Student Dashboard (0:35 – 1:05)
1. Show `/dashboard`: point out the 4 animated **MetricCard** KPIs (**Questions Solved**, **Submissions**, **Accuracy Rate**, **Practice Tests**), the 31-tick **PerformanceGauge**, **CodingActivityChart** (Daily/Weekly toggle), 12-week **ActivityHeatmap**, and **DifficultyDonut** — every metric derived via `useMemo` + `reduce()` from actual submission records (zero fake stats).
2. Point out **Language-Wise Progress**, **Java Topic Mastery**, and the **Recent Submissions** table.

## Step 3: Select Java & ArrayList Topic (1:05 – 1:35)
1. Click **Java Practice (32 Topics)** -> opens `/practice/java`.
2. Show the 32 Java topics grid (`Basic Input and Output` through `Sliding Window`), search box (debounced), difficulty tabs, and sort dropdown.
3. Click **19. ArrayList** (`/practice/java/java-arraylist`) and open **Find Second Largest in ArrayList** (`/problem/java-second-largest-arraylist`).

## Step 4: Explain Locked Main Method & Monaco Workspace (1:35 – 2:15)
1. Point to the left panel: Problem Statement, Signature, Constraints, Sample Cases, Collapsible Hints, and History tab.
2. Point to the right panel:
   - Read-only **LOCKED HEADER** (`class Solution {`)
   - Editable **Monaco Editor** (`public static int secondLargest(ArrayList<Integer> list)`)
   - Read-only **LOCKED MAIN METHOD** (`public class Main { ... Scanner ... }`).
3. Explain: *"Sir/Ma'am, students don't write `Scanner` boilerplate. On Submit, the backend `/api/submit` reconstructs the full `Main.java` using a trusted server-side driver template so students cannot alter test evaluation."*

## Step 5: Fail First, Then Pass on Real Judge0 Compiler (2:15 – 3:10)
1. Click **Run Code** with the starter code (`return -1;`): show **Public Test Case 1: Failed** with Input, Expected `34`, and Actual `-1`.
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
3. Click **Run Code**: both public test cases pass.
4. Click **Submit Code**: show `Test Cases Passed: 7/7` (2 Public + 5 Hidden Test Cases), noting that hidden inputs/expected outputs stay protected on the backend.

## Step 6: Bookmark & Updated Progress (3:10 – 3:35)
1. Click **Bookmark**, visit `/bookmarks`, add a quick note, and save.
2. Visit `/dashboard` or `/submissions` to verify solved count, accuracy %, and code snapshot updated immediately.

## Step 7: Chitkara-Style 25-Mark Practice Exam (3:35 – 4:30)
1. Navigate to `/tests` and open **CE-Style Java Practice Test 01 (25 Marks)**.
2. Show the 5×1 MCQ + 2×5 Coding + 1×10 Coding structure, configurable timer, and click **Start Practice Test**.
3. Answer 1–2 MCQs, show question palette status indicators, switch to Q6 (`Find Second Largest in ArrayList`) showing the locked main method inside exam mode, and click **Submit Examination** -> confirm modal -> show `/results/:attemptId` animated **PerformanceGauge** and question-by-question breakdown.

## Step 8: Show Code Quality & Automated Tests (4:30 – 5:00)
1. Open terminal or IDE tab showing `npm test` (Jest + RTL suites passing), `npm run build` (lazy-loaded chunks), and `supabase/migrations/` SQL schema + RLS policies.
