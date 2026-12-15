// ==============================================================================
// SERVER-ONLY Private Bank for Java Pack 5 (Stack/Queue, Search/Sort, Patterns - 45 Qs)
// ==============================================================================

import { JAVA_PACK_5 } from "../../src/data/packs/javaPack5.js";
import { buildServerDriver } from "../../src/data/packs/driverBuilders.js";

const SOLS = {
  "java-sq-valid-parens": {
    ref: `    public static boolean isBalanced(String s) {
        Deque<Character> st = new ArrayDeque<>();
        for (int i = 0; i < s.length(); i++) {
            char c = s.charAt(i);
            if (c == '(') st.push(')');
            else if (c == '[') st.push(']');
            else if (c == '{') st.push('}');
            else if (st.isEmpty() || st.pop() != c) return false;
        }
        return st.isEmpty();
    }`,
    hidden: [
      { stdin: "", expectedOutput: "true" },
      { stdin: "]", expectedOutput: "false" },
      { stdin: "(((", expectedOutput: "false" },
      { stdin: "{[()()]}", expectedOutput: "true" },
      { stdin: "(]", expectedOutput: "false" }
    ]
  },
  "java-sq-reverse-k-queue": {
    ref: `    public static int[] reverseFirstK(int[] arr, int k) {
        if (arr.length == 0 || k <= 0) return arr;
        int limit = Math.min(k, arr.length);
        Queue<Integer> q = new ArrayDeque<>();
        for (int x : arr) q.offer(x);
        Deque<Integer> st = new ArrayDeque<>();
        for (int i = 0; i < limit; i++) st.push(q.poll());
        while (!st.isEmpty()) q.offer(st.pop());
        for (int i = 0; i < arr.length - limit; i++) q.offer(q.poll());
        int[] out = new int[arr.length];
        for (int i = 0; i < arr.length; i++) out[i] = q.poll();
        return out;
    }`,
    hidden: [
      { stdin: "0\n2", expectedOutput: "EMPTY" },
      { stdin: "1\n7\n5", expectedOutput: "7" },
      { stdin: "4\n1 2 3 4\n4", expectedOutput: "4 3 2 1" },
      { stdin: "4\n1 2 3 4\n10", expectedOutput: "4 3 2 1" },
      { stdin: "6\n-1 -2 3 4 5 6\n2", expectedOutput: "-2 -1 3 4 5 6" }
    ]
  },
  "java-sq-queue-two-stacks": {
    ref: `    public static List<Integer> simulateQueue(String[] ops) {
        Deque<Integer> in = new ArrayDeque<>(), out = new ArrayDeque<>();
        List<Integer> res = new ArrayList<>();
        for (String op : ops) {
            if (op.startsWith("ENQ_")) {
                in.push(Integer.parseInt(op.substring(4)));
            } else {
                if (out.isEmpty()) while (!in.isEmpty()) out.push(in.pop());
                if (op.equals("DEQ")) res.add(out.isEmpty() ? -1 : out.pop());
                else if (op.equals("PEEK")) res.add(out.isEmpty() ? -1 : out.peek());
            }
        }
        return res;
    }`,
    hidden: [
      { stdin: "2\nENQ_1 ENQ_2", expectedOutput: "EMPTY" },
      { stdin: "6\nENQ_1 ENQ_2 DEQ ENQ_3 DEQ DEQ", expectedOutput: "1 2 3" },
      { stdin: "4\nPEEK ENQ_-5 PEEK DEQ", expectedOutput: "-1 -5 -5" },
      { stdin: "5\nENQ_4 DEQ DEQ ENQ_9 PEEK", expectedOutput: "4 -1 9" },
      { stdin: "4\nENQ_10 ENQ_20 PEEK PEEK", expectedOutput: "10 10" }
    ]
  },
  "java-sq-stack-two-queues": {
    ref: `    public static List<Integer> simulateStack(String[] ops) {
        Queue<Integer> q = new ArrayDeque<>();
        List<Integer> res = new ArrayList<>();
        for (String op : ops) {
            if (op.startsWith("PUSH_")) {
                int v = Integer.parseInt(op.substring(5));
                int sz = q.size();
                q.offer(v);
                for (int i = 0; i < sz; i++) q.offer(q.poll());
            } else if (op.equals("POP")) {
                res.add(q.isEmpty() ? -1 : q.poll());
            } else if (op.equals("TOP")) {
                res.add(q.isEmpty() ? -1 : q.peek());
            }
        }
        return res;
    }`,
    hidden: [
      { stdin: "2\nPUSH_1 PUSH_2", expectedOutput: "EMPTY" },
      { stdin: "6\nPUSH_1 PUSH_2 POP PUSH_3 POP POP", expectedOutput: "2 3 1" },
      { stdin: "4\nTOP PUSH_-9 TOP POP", expectedOutput: "-1 -9 -9" },
      { stdin: "5\nPUSH_7 POP POP PUSH_8 TOP", expectedOutput: "7 -1 8" },
      { stdin: "4\nPUSH_3 PUSH_4 TOP TOP", expectedOutput: "4 4" }
    ]
  },
  "java-sq-min-stack-ops": {
    ref: `    public static List<Integer> runMinStack(String[] ops) {
        Deque<int[]> st = new ArrayDeque<>();
        List<Integer> res = new ArrayList<>();
        for (String op : ops) {
            if (op.startsWith("PUSH_")) {
                int v = Integer.parseInt(op.substring(5));
                int mn = st.isEmpty() ? v : Math.min(v, st.peek()[1]);
                st.push(new int[]{v, mn});
            } else if (op.equals("POP")) {
                if (!st.isEmpty()) st.pop();
            } else if (op.equals("TOP")) {
                res.add(st.isEmpty() ? -1 : st.peek()[0]);
            } else if (op.equals("MIN")) {
                res.add(st.isEmpty() ? -1 : st.peek()[1]);
            }
        }
        return res;
    }`,
    hidden: [
      { stdin: "2\nPOP TOP", expectedOutput: "-1" },
      { stdin: "6\nPUSH_4 PUSH_4 MIN POP MIN POP", expectedOutput: "4 4" },
      { stdin: "7\nPUSH_-2 PUSH_0 PUSH_-3 MIN POP TOP MIN", expectedOutput: "-3 0 -2" },
      { stdin: "4\nPUSH_10 POP TOP MIN", expectedOutput: "-1 -1" },
      { stdin: "5\nPUSH_3 PUSH_1 PUSH_2 MIN TOP", expectedOutput: "1 2" }
    ]
  },
  "java-sq-next-greater": {
    ref: `    public static int[] nextGreaterRight(int[] arr) {
        int n = arr.length;
        int[] ans = new int[n];
        Arrays.fill(ans, -1);
        Deque<Integer> st = new ArrayDeque<>();
        for (int i = 0; i < n; i++) {
            while (!st.isEmpty() && arr[st.peek()] < arr[i]) {
                ans[st.pop()] = arr[i];
            }
            st.push(i);
        }
        return ans;
    }`,
    hidden: [
      { stdin: "0", expectedOutput: "EMPTY" },
      { stdin: "1\n7", expectedOutput: "-1" },
      { stdin: "4\n2 2 2 3", expectedOutput: "3 3 3 -1" },
      { stdin: "5\n1 3 2 4 1", expectedOutput: "3 4 4 -1 -1" },
      { stdin: "4\n-5 -2 -10 0", expectedOutput: "-2 0 0 -1" }
    ]
  },
  "java-sq-daily-temps": {
    ref: `    public static int[] daysToWarmer(int[] temps) {
        int n = temps.length;
        int[] res = new int[n];
        Deque<Integer> st = new ArrayDeque<>();
        for (int i = 0; i < n; i++) {
            while (!st.isEmpty() && temps[st.peek()] < temps[i]) {
                int j = st.pop();
                res[j] = i - j;
            }
            st.push(i);
        }
        return res;
    }`,
    hidden: [
      { stdin: "0", expectedOutput: "EMPTY" },
      { stdin: "1\n75", expectedOutput: "0" },
      { stdin: "4\n60 60 60 60", expectedOutput: "0 0 0 0" },
      { stdin: "4\n80 70 60 90", expectedOutput: "3 2 1 0" },
      { stdin: "5\n55 60 58 58 65", expectedOutput: "1 3 2 1 0" }
    ]
  },
  "java-sq-stock-span": {
    ref: `    public static int[] calculateSpan(int[] prices) {
        int n = prices.length;
        int[] span = new int[n];
        Deque<Integer> st = new ArrayDeque<>();
        for (int i = 0; i < n; i++) {
            while (!st.isEmpty() && prices[st.peek()] <= prices[i]) st.pop();
            span[i] = st.isEmpty() ? (i + 1) : (i - st.peek());
            st.push(i);
        }
        return span;
    }`,
    hidden: [
      { stdin: "0", expectedOutput: "EMPTY" },
      { stdin: "1\n50", expectedOutput: "1" },
      { stdin: "4\n40 40 40 40", expectedOutput: "1 2 3 4" },
      { stdin: "4\n50 40 30 20", expectedOutput: "1 1 1 1" },
      { stdin: "5\n10 5 12 8 15", expectedOutput: "1 1 3 1 5" }
    ]
  },
  "java-sq-eval-postfix": {
    ref: `    public static int evalRPN(String[] tokens) {
        Deque<Integer> st = new ArrayDeque<>();
        for (String t : tokens) {
            if (t.equals("+")) st.push(st.pop() + st.pop());
            else if (t.equals("*")) st.push(st.pop() * st.pop());
            else if (t.equals("-")) { int b = st.pop(), a = st.pop(); st.push(a - b); }
            else if (t.equals("/")) { int b = st.pop(), a = st.pop(); st.push(a / b); }
            else st.push(Integer.parseInt(t));
        }
        return st.peek();
    }`,
    hidden: [
      { stdin: "1\n42", expectedOutput: "42" },
      { stdin: "3\n6 -2 /", expectedOutput: "-3" },
      { stdin: "5\n5 10 - 2 *", expectedOutput: "-10" },
      { stdin: "13\n10 6 9 3 + -11 * / * 17 + 5 +", expectedOutput: "22" },
      { stdin: "3\n-7 2 /", expectedOutput: "-3" }
    ]
  },
  "java-sq-decode-string": {
    ref: `    public static String decodeString(String s) {
        Deque<Integer> counts = new ArrayDeque<>();
        Deque<StringBuilder> builders = new ArrayDeque<>();
        StringBuilder cur = new StringBuilder();
        int k = 0;
        for (int i = 0; i < s.length(); i++) {
            char c = s.charAt(i);
            if (Character.isDigit(c)) {
                k = k * 10 + (c - '0');
            } else if (c == '[') {
                counts.push(k);
                builders.push(cur);
                cur = new StringBuilder();
                k = 0;
            } else if (c == ']') {
                int rep = counts.pop();
                StringBuilder prev = builders.pop();
                for (int r = 0; r < rep; r++) prev.append(cur);
                cur = prev;
            } else {
                cur.append(c);
            }
        }
        return cur.toString();
    }`,
    hidden: [
      { stdin: "abc", expectedOutput: "abc" },
      { stdin: "2[abc]3[cd]ef", expectedOutput: "abcabccdcdcdef" },
      { stdin: "10[a]", expectedOutput: "aaaaaaaaaa" },
      { stdin: "2[a2[b2[c]]]", expectedOutput: "abccbccabccbcc" },
      { stdin: "1[z]", expectedOutput: "z" }
    ]
  },
  "java-sq-circular-queue": {
    ref: `    public static List<Integer> runCircularQueue(int cap, String[] ops) {
        int[] buf = new int[cap];
        int head = 0, size = 0;
        List<Integer> out = new ArrayList<>();
        for (String op : ops) {
            if (op.startsWith("ENQ_")) {
                if (size == cap) out.add(0);
                else {
                    buf[(head + size) % cap] = Integer.parseInt(op.substring(4));
                    size++;
                    out.add(1);
                }
            } else if (op.equals("DEQ")) {
                if (size == 0) out.add(0);
                else {
                    head = (head + 1) % cap;
                    size--;
                    out.add(1);
                }
            } else if (op.equals("FRONT")) {
                out.add(size == 0 ? -1 : buf[head]);
            } else if (op.equals("REAR")) {
                out.add(size == 0 ? -1 : buf[(head + size - 1) % cap]);
            }
        }
        return out;
    }`,
    hidden: [
      { stdin: "1\n4\nENQ_5 ENQ_6 FRONT REAR", expectedOutput: "1 0 5 5" },
      { stdin: "3\n6\nFRONT REAR DEQ ENQ_9 FRONT REAR", expectedOutput: "-1 -1 0 1 9 9" },
      { stdin: "2\n7\nENQ_1 ENQ_2 DEQ ENQ_3 FRONT REAR DEQ", expectedOutput: "1 1 1 1 2 3 1" },
      { stdin: "3\n2\nDEQ FRONT", expectedOutput: "0 -1" },
      { stdin: "2\n4\nENQ_-4 ENQ_5 FRONT REAR", expectedOutput: "1 1 -4 5" }
    ]
  },
  "java-sq-sliding-window-max": {
    ref: `    public static int[] maxSlidingWindow(int[] nums, int k) {
        int n = nums.length;
        if (n == 0 || k <= 0 || k > n) return new int[0];
        int[] out = new int[n - k + 1];
        Deque<Integer> dq = new ArrayDeque<>();
        for (int i = 0; i < n; i++) {
            while (!dq.isEmpty() && dq.peekFirst() <= i - k) dq.pollFirst();
            while (!dq.isEmpty() && nums[dq.peekLast()] <= nums[i]) dq.pollLast();
            dq.offerLast(i);
            if (i >= k - 1) out[i - k + 1] = nums[dq.peekFirst()];
        }
        return out;
    }`,
    hidden: [
      { stdin: "0\n2", expectedOutput: "EMPTY" },
      { stdin: "3\n1 2 3\n5", expectedOutput: "EMPTY" },
      { stdin: "4\n9 7 5 3\n2", expectedOutput: "9 7 5" },
      { stdin: "5\n-7 -8 -5 -6 -4\n3", expectedOutput: "-5 -5 -4" },
      { stdin: "4\n5 5 5 5\n4", expectedOutput: "5" }
    ]
  },
  "java-sq-largest-rect-hist": {
    ref: `    public static int largestRectangleArea(int[] heights) {
        int n = heights.length, best = 0;
        Deque<Integer> st = new ArrayDeque<>();
        for (int i = 0; i <= n; i++) {
            int h = (i == n) ? 0 : heights[i];
            while (!st.isEmpty() && heights[st.peek()] >= h) {
                int height = heights[st.pop()];
                int width = st.isEmpty() ? i : i - st.peek() - 1;
                best = Math.max(best, height * width);
            }
            st.push(i);
        }
        return best;
    }`,
    hidden: [
      { stdin: "0", expectedOutput: "0" },
      { stdin: "1\n9", expectedOutput: "9" },
      { stdin: "4\n0 0 0 0", expectedOutput: "0" },
      { stdin: "5\n1 2 3 4 5", expectedOutput: "9" },
      { stdin: "5\n5 4 3 2 1", expectedOutput: "9" }
    ]
  },
  "java-sq-basic-calc": {
    ref: `    public static int evaluateInfix(String s) {
        Deque<Integer> st = new ArrayDeque<>();
        int res = 0, num = 0, sign = 1;
        for (int i = 0; i < s.length(); i++) {
            char c = s.charAt(i);
            if (Character.isDigit(c)) {
                num = num * 10 + (c - '0');
            } else if (c == '+' || c == '-') {
                res += sign * num;
                num = 0;
                sign = (c == '+') ? 1 : -1;
            } else if (c == '(') {
                st.push(res);
                st.push(sign);
                res = 0;
                sign = 1;
            } else if (c == ')') {
                res += sign * num;
                num = 0;
                res *= st.pop();
                res += st.pop();
            }
        }
        return res + sign * num;
    }`,
    hidden: [
      { stdin: "42", expectedOutput: "42" },
      { stdin: "-2 + (3 - 1)", expectedOutput: "0" },
      { stdin: "-(3+(4-5))", expectedOutput: "-2" },
      { stdin: "1 - (2 - (3 - 4))", expectedOutput: "-2" },
      { stdin: "100 - 50 + 25 - (10 + 15)", expectedOutput: "50" }
    ]
  },

  // ---------------- 10. Searching and Sorting ----------------
  "java-ss-binary-search": {
    ref: `    public static int binarySearch(int[] arr, int target) {
        int lo = 0, hi = arr.length - 1;
        while (lo <= hi) {
            int mid = lo + (hi - lo) / 2;
            if (arr[mid] == target) return mid;
            if (arr[mid] < target) lo = mid + 1;
            else hi = mid - 1;
        }
        return -1;
    }`,
    hidden: [
      { stdin: "0\n5", expectedOutput: "-1" },
      { stdin: "1\n7\n7", expectedOutput: "0" },
      { stdin: "1\n7\n3", expectedOutput: "-1" },
      { stdin: "5\n-10 -3 0 4 9\n-10", expectedOutput: "0" },
      { stdin: "5\n-10 -3 0 4 9\n9", expectedOutput: "4" }
    ]
  },
  "java-ss-first-last-pos": {
    ref: `    public static int[] searchRange(int[] nums, int target) {
        return new int[]{bound(nums, target, true), bound(nums, target, false)};
    }
    private static int bound(int[] nums, int t, boolean first) {
        int lo = 0, hi = nums.length - 1, ans = -1;
        while (lo <= hi) {
            int mid = lo + (hi - lo) / 2;
            if (nums[mid] == t) {
                ans = mid;
                if (first) hi = mid - 1;
                else lo = mid + 1;
            } else if (nums[mid] < t) lo = mid + 1;
            else hi = mid - 1;
        }
        return ans;
    }`,
    hidden: [
      { stdin: "0\n1", expectedOutput: "-1 -1" },
      { stdin: "1\n5\n5", expectedOutput: "0 0" },
      { stdin: "4\n2 2 2 2\n2", expectedOutput: "0 3" },
      { stdin: "5\n1 3 5 7 9\n1", expectedOutput: "0 0" },
      { stdin: "5\n1 3 5 7 9\n9", expectedOutput: "4 4" }
    ]
  },
  "java-ss-search-insert": {
    ref: `    public static int searchInsert(int[] nums, int target) {
        int lo = 0, hi = nums.length;
        while (lo < hi) {
            int mid = lo + (hi - lo) / 2;
            if (nums[mid] < target) lo = mid + 1;
            else hi = mid;
        }
        return lo;
    }`,
    hidden: [
      { stdin: "0\n5", expectedOutput: "0" },
      { stdin: "4\n1 3 5 6\n0", expectedOutput: "0" },
      { stdin: "4\n1 3 5 6\n7", expectedOutput: "4" },
      { stdin: "1\n10\n10", expectedOutput: "0" },
      { stdin: "3\n-5 0 5\n3", expectedOutput: "2" }
    ]
  },
  "java-ss-count-occurrences": {
    ref: `    public static int countSortedTarget(int[] nums, int target) {
        int lo = 0, hi = nums.length;
        while (lo < hi) {
            int mid = lo + (hi - lo) / 2;
            if (nums[mid] < target) lo = mid + 1;
            else hi = mid;
        }
        int first = lo;
        lo = 0; hi = nums.length;
        while (lo < hi) {
            int mid = lo + (hi - lo) / 2;
            if (nums[mid] <= target) lo = mid + 1;
            else hi = mid;
        }
        return lo - first;
    }`,
    hidden: [
      { stdin: "0\n3", expectedOutput: "0" },
      { stdin: "5\n4 4 4 4 4\n4", expectedOutput: "5" },
      { stdin: "4\n1 2 3 4\n1", expectedOutput: "1" },
      { stdin: "4\n-5 -5 0 2\n-5", expectedOutput: "2" },
      { stdin: "3\n1 2 3\n-1", expectedOutput: "0" }
    ]
  },
  "java-ss-rotated-search": {
    ref: `    public static int searchRotated(int[] nums, int target) {
        int lo = 0, hi = nums.length - 1;
        while (lo <= hi) {
            int mid = lo + (hi - lo) / 2;
            if (nums[mid] == target) return mid;
            if (nums[lo] <= nums[mid]) {
                if (nums[lo] <= target && target < nums[mid]) hi = mid - 1;
                else lo = mid + 1;
            } else {
                if (nums[mid] < target && target <= nums[hi]) lo = mid + 1;
                else hi = mid - 1;
            }
        }
        return -1;
    }`,
    hidden: [
      { stdin: "0\n1", expectedOutput: "-1" },
      { stdin: "1\n1\n0", expectedOutput: "-1" },
      { stdin: "1\n1\n1", expectedOutput: "0" },
      { stdin: "2\n3 1\n1", expectedOutput: "1" },
      { stdin: "6\n10 12 15 2 5 8\n12", expectedOutput: "1" }
    ]
  },
  "java-ss-rotated-min": {
    ref: `    public static int findMinRotated(int[] nums) {
        int lo = 0, hi = nums.length - 1;
        while (lo < hi) {
            int mid = lo + (hi - lo) / 2;
            if (nums[mid] > nums[hi]) lo = mid + 1;
            else hi = mid;
        }
        return nums[lo];
    }`,
    hidden: [
      { stdin: "1\n7", expectedOutput: "7" },
      { stdin: "2\n2 1", expectedOutput: "1" },
      { stdin: "7\n4 5 6 7 0 1 2", expectedOutput: "0" },
      { stdin: "5\n-1 0 1 2 -3", expectedOutput: "-3" },
      { stdin: "3\n2 3 1", expectedOutput: "1" }
    ]
  },
  "java-ss-mountain-peak": {
    ref: `    public static int peakIndexInMountain(int[] arr) {
        int lo = 0, hi = arr.length - 1;
        while (lo < hi) {
            int mid = lo + (hi - lo) / 2;
            if (arr[mid] < arr[mid + 1]) lo = mid + 1;
            else hi = mid;
        }
        return lo;
    }`,
    hidden: [
      { stdin: "3\n0 1 0", expectedOutput: "1" },
      { stdin: "5\n1 3 5 4 2", expectedOutput: "2" },
      { stdin: "5\n1 2 3 9 0", expectedOutput: "3" },
      { stdin: "4\n-5 20 10 -2", expectedOutput: "1" },
      { stdin: "6\n1 4 8 12 7 3", expectedOutput: "3" }
    ]
  },
  "java-ss-koko-bananas": {
    ref: `    public static int minEatingSpeed(int[] piles, int h) {
        int lo = 1, hi = 1;
        for (int p : piles) hi = Math.max(hi, p);
        while (lo < hi) {
            int mid = lo + (hi - lo) / 2;
            long hrs = 0;
            for (int p : piles) hrs += (p + mid - 1L) / mid;
            if (hrs <= h) hi = mid;
            else lo = mid + 1;
        }
        return lo;
    }`,
    hidden: [
      { stdin: "1\n10\n1", expectedOutput: "10" },
      { stdin: "1\n10\n100", expectedOutput: "1" },
      { stdin: "5\n30 11 23 4 20\n6", expectedOutput: "23" },
      { stdin: "3\n1000000000 1000000000 1000000000\n3", expectedOutput: "1000000000" },
      { stdin: "4\n5 5 5 5\n8", expectedOutput: "3" }
    ]
  },
  "java-ss-ship-packages": {
    ref: `    public static int shipWithinDays(int[] weights, int days) {
        int lo = 0, hi = 0;
        for (int w : weights) { lo = Math.max(lo, w); hi += w; }
        while (lo < hi) {
            int mid = lo + (hi - lo) / 2;
            int used = 1, cur = 0;
            for (int w : weights) {
                if (cur + w > mid) { used++; cur = 0; }
                cur += w;
            }
            if (used <= days) hi = mid;
            else lo = mid + 1;
        }
        return lo;
    }`,
    hidden: [
      { stdin: "5\n1 2 3 1 1\n4", expectedOutput: "3" },
      { stdin: "4\n10 10 10 10\n4", expectedOutput: "10" },
      { stdin: "4\n10 10 10 10\n1", expectedOutput: "40" },
      { stdin: "1\n7\n1", expectedOutput: "7" },
      { stdin: "6\n2 4 6 8 10 12\n3", expectedOutput: "18" }
    ]
  },
  "java-ss-dutch-flag": {
    ref: `    public static void sortColors(int[] nums) {
        int low = 0, mid = 0, high = nums.length - 1;
        while (mid <= high) {
            if (nums[mid] == 0) { int t = nums[low]; nums[low++] = nums[mid]; nums[mid++] = t; }
            else if (nums[mid] == 1) mid++;
            else { int t = nums[mid]; nums[mid] = nums[high]; nums[high--] = t; }
        }
    }`,
    hidden: [
      { stdin: "0", expectedOutput: "EMPTY" },
      { stdin: "1\n1", expectedOutput: "1" },
      { stdin: "4\n2 2 0 0", expectedOutput: "0 0 2 2" },
      { stdin: "5\n0 1 2 0 1", expectedOutput: "0 0 1 1 2" },
      { stdin: "3\n2 1 0", expectedOutput: "0 1 2" }
    ]
  },
  "java-ss-merge-intervals": {
    ref: `    public static int[][] mergeIntervals(int[][] intervals) {
        if (intervals.length == 0) return new int[0][0];
        Arrays.sort(intervals, (a, b) -> a[0] != b[0] ? Integer.compare(a[0], b[0]) : Integer.compare(a[1], b[1]));
        List<int[]> merged = new ArrayList<>();
        for (int[] cur : intervals) {
            if (merged.isEmpty() || merged.get(merged.size() - 1)[1] < cur[0]) {
                merged.add(new int[]{cur[0], cur[1]});
            } else {
                merged.get(merged.size() - 1)[1] = Math.max(merged.get(merged.size() - 1)[1], cur[1]);
            }
        }
        return merged.toArray(new int[0][]);
    }`,
    hidden: [
      { stdin: "0 2", expectedOutput: "EMPTY" },
      { stdin: "2 2\n5 10\n1 3", expectedOutput: "1 3\n5 10" },
      { stdin: "3 2\n1 10\n2 5\n6 8", expectedOutput: "1 10" },
      { stdin: "3 2\n-5 -1\n-2 3\n4 6", expectedOutput: "-5 3\n4 6" },
      { stdin: "1 2\n7 7", expectedOutput: "7 7" }
    ]
  },
  "java-ss-custom-rank-sort": {
    ref: `    public static int[][] sortLeaderboard(int[][] rows) {
        Arrays.sort(rows, (a, b) -> a[1] != b[1] ? Integer.compare(b[1], a[1]) : Integer.compare(a[0], b[0]));
        return rows;
    }`,
    hidden: [
      { stdin: "0 2", expectedOutput: "EMPTY" },
      { stdin: "3 2\n30 50\n10 50\n20 50", expectedOutput: "10 50\n20 50\n30 50" },
      { stdin: "2 2\n1 -10\n2 0", expectedOutput: "2 0\n1 -10" },
      { stdin: "4 2\n4 10\n2 30\n1 30\n3 20", expectedOutput: "1 30\n2 30\n3 20\n4 10" },
      { stdin: "2 2\n99 100\n1 99", expectedOutput: "99 100\n1 99" }
    ]
  },
  "java-ss-aggressive-cows": {
    ref: `    public static int maxMinDistance(int[] stalls, int k) {
        Arrays.sort(stalls);
        int lo = 1, hi = stalls[stalls.length - 1] - stalls[0], ans = 0;
        while (lo <= hi) {
            int mid = lo + (hi - lo) / 2;
            int cnt = 1, last = stalls[0];
            for (int i = 1; i < stalls.length; i++) {
                if (stalls[i] - last >= mid) { cnt++; last = stalls[i]; }
            }
            if (cnt >= k) { ans = mid; lo = mid + 1; }
            else hi = mid - 1;
        }
        return ans;
    }`,
    hidden: [
      { stdin: "3\n1 2 3\n3", expectedOutput: "1" },
      { stdin: "2\n0 1000000000\n2", expectedOutput: "1000000000" },
      { stdin: "6\n10 1 2 7 5 12\n3", expectedOutput: "5" },
      { stdin: "4\n2 6 11 16\n3", expectedOutput: "5" },
      { stdin: "5\n0 3 4 7 10\n4", expectedOutput: "3" }
    ]
  },
  "java-ss-split-array-largest-sum": {
    ref: `    public static int splitArrayMinMax(int[] nums, int k) {
        int lo = 0, hi = 0;
        for (int x : nums) { lo = Math.max(lo, x); hi += x; }
        while (lo < hi) {
            int mid = lo + (hi - lo) / 2;
            int pieces = 1, cur = 0;
            for (int x : nums) {
                if (cur + x > mid) { pieces++; cur = 0; }
                cur += x;
            }
            if (pieces <= k) hi = mid;
            else lo = mid + 1;
        }
        return lo;
    }`,
    hidden: [
      { stdin: "1\n99\n1", expectedOutput: "99" },
      { stdin: "4\n0 0 0 0\n2", expectedOutput: "0" },
      { stdin: "5\n1 2 3 4 5\n2", expectedOutput: "9" },
      { stdin: "5\n1 2 3 4 5\n5", expectedOutput: "5" },
      { stdin: "6\n10 20 30 40 50 60\n3", expectedOutput: "90" }
    ]
  },
  "java-ss-count-inversions": {
    ref: `    public static long countInversions(int[] arr) {
        if (arr.length < 2) return 0L;
        int[] copy = Arrays.copyOf(arr, arr.length);
        int[] tmp = new int[arr.length];
        return sortCount(copy, tmp, 0, arr.length - 1);
    }
    private static long sortCount(int[] a, int[] t, int l, int r) {
        if (l >= r) return 0L;
        int m = l + (r - l) / 2;
        long inv = sortCount(a, t, l, m) + sortCount(a, t, m + 1, r);
        int i = l, j = m + 1, k = l;
        while (i <= m && j <= r) {
            if (a[i] <= a[j]) t[k++] = a[i++];
            else { inv += (m - i + 1); t[k++] = a[j++]; }
        }
        while (i <= m) t[k++] = a[i++];
        while (j <= r) t[k++] = a[j++];
        for (int x = l; x <= r; x++) a[x] = t[x];
        return inv;
    }`,
    hidden: [
      { stdin: "0", expectedOutput: "0" },
      { stdin: "1\n10", expectedOutput: "0" },
      { stdin: "5\n1 2 3 4 5", expectedOutput: "0" },
      { stdin: "5\n5 5 2 2 1", expectedOutput: "8" },
      { stdin: "6\n8 4 2 1 3 0", expectedOutput: "13" }
    ]
  },
  "java-ss-median-two-sorted": {
    ref: `    public static double findMedianSortedArrays(int[] a, int[] b) {
        if (a.length > b.length) return findMedianSortedArrays(b, a);
        int m = a.length, n = b.length;
        int lo = 0, hi = m;
        while (lo <= hi) {
            int i = (lo + hi) / 2;
            int j = (m + n + 1) / 2 - i;
            int maxLeftA = (i == 0) ? Integer.MIN_VALUE : a[i - 1];
            int minRightA = (i == m) ? Integer.MAX_VALUE : a[i];
            int maxLeftB = (j == 0) ? Integer.MIN_VALUE : b[j - 1];
            int minRightB = (j == n) ? Integer.MAX_VALUE : b[j];
            if (maxLeftA <= minRightB && maxLeftB <= minRightA) {
                if ((m + n) % 2 == 0) {
                    return (Math.max(maxLeftA, maxLeftB) + Math.min(minRightA, minRightB)) / 2.0;
                }
                return Math.max(maxLeftA, maxLeftB);
            } else if (maxLeftA > minRightB) hi = i - 1;
            else lo = i + 1;
        }
        return 0.0;
    }`,
    hidden: [
      { stdin: "0\n1\n5", expectedOutput: "5.00" },
      { stdin: "2\n0 0\n2\n0 0", expectedOutput: "0.00" },
      { stdin: "2\n-5 -3\n2\n-1 2", expectedOutput: "-2.00" },
      { stdin: "3\n1 3 8\n4\n2 4 6 9", expectedOutput: "4.00" },
      { stdin: "1\n10\n0", expectedOutput: "10.00" }
    ]
  },

  // ---------------- 11. Problem-Solving Patterns ----------------
  "java-pat-two-sum-sorted": {
    ref: `    public static int[] twoSumSorted(int[] numbers, int target) {
        int l = 0, r = numbers.length - 1;
        while (l < r) {
            int s = numbers[l] + numbers[r];
            if (s == target) return new int[]{l, r};
            if (s < target) l++; else r--;
        }
        return new int[]{-1, -1};
    }`,
    hidden: [
      { stdin: "0\n5", expectedOutput: "-1 -1" },
      { stdin: "2\n-1 0\n-1", expectedOutput: "0 1" },
      { stdin: "4\n1 2 3 4\n10", expectedOutput: "-1 -1" },
      { stdin: "5\n-5 -2 0 3 8\n1", expectedOutput: "1 3" },
      { stdin: "4\n1 5 5 9\n10", expectedOutput: "0 3" }
    ]
  },
  "java-pat-max-sum-k": {
    ref: `    public static long maxWindowSum(int[] arr, int k) {
        if (k <= 0 || k > arr.length) return 0L;
        long sum = 0;
        for (int i = 0; i < k; i++) sum += arr[i];
        long best = sum;
        for (int i = k; i < arr.length; i++) {
            sum += arr[i] - arr[i - k];
            best = Math.max(best, sum);
        }
        return best;
    }`,
    hidden: [
      { stdin: "3\n1 2 3\n5", expectedOutput: "0" },
      { stdin: "1\n1000000000\n1", expectedOutput: "1000000000" },
      { stdin: "4\n1000000000 1000000000 1000000000 1\n3", expectedOutput: "3000000000" },
      { stdin: "5\n4 -1 2 1 -5\n2", expectedOutput: "3" },
      { stdin: "3\n7 7 7\n3", expectedOutput: "21" }
    ]
  },
  "java-pat-container-water": {
    ref: `    public static int maxArea(int[] height) {
        int l = 0, r = height.length - 1, best = 0;
        while (l < r) {
            best = Math.max(best, (r - l) * Math.min(height[l], height[r]));
            if (height[l] < height[r]) l++; else r--;
        }
        return best;
    }`,
    hidden: [
      { stdin: "0", expectedOutput: "0" },
      { stdin: "1\n10", expectedOutput: "0" },
      { stdin: "5\n4 3 2 1 4", expectedOutput: "16" },
      { stdin: "3\n1 2 1", expectedOutput: "2" },
      { stdin: "4\n0 0 0 0", expectedOutput: "0" }
    ]
  },
  "java-pat-three-sum": {
    ref: `    public static int countUniqueZeroTriplets(int[] nums) {
        Arrays.sort(nums);
        int count = 0;
        for (int i = 0; i + 2 < nums.length; i++) {
            if (i > 0 && nums[i] == nums[i - 1]) continue;
            int l = i + 1, r = nums.length - 1;
            while (l < r) {
                int s = nums[i] + nums[l] + nums[r];
                if (s == 0) {
                    count++;
                    while (l < r && nums[l] == nums[l + 1]) l++;
                    while (l < r && nums[r] == nums[r - 1]) r--;
                    l++; r--;
                } else if (s < 0) l++;
                else r--;
            }
        }
        return count;
    }`,
    hidden: [
      { stdin: "2\n0 0", expectedOutput: "0" },
      { stdin: "4\n0 0 0 0", expectedOutput: "1" },
      { stdin: "3\n1 2 -2", expectedOutput: "0" },
      { stdin: "7\n-2 0 1 1 2 -1 -1", expectedOutput: "4" },
      { stdin: "5\n-1 -1 2 2 0", expectedOutput: "1" }
    ]
  },
  "java-pat-min-size-subarray": {
    ref: `    public static int minSubArrayLen(int[] nums, int target) {
        int l = 0, sum = 0, best = Integer.MAX_VALUE;
        for (int r = 0; r < nums.length; r++) {
            sum += nums[r];
            while (sum >= target) {
                best = Math.min(best, r - l + 1);
                sum -= nums[l++];
            }
        }
        return best == Integer.MAX_VALUE ? 0 : best;
    }`,
    hidden: [
      { stdin: "0\n1", expectedOutput: "0" },
      { stdin: "3\n1 4 4\n4", expectedOutput: "1" },
      { stdin: "5\n1 2 3 4 5\n15", expectedOutput: "5" },
      { stdin: "5\n1 2 3 4 5\n16", expectedOutput: "0" },
      { stdin: "4\n5 1 3 5\n7", expectedOutput: "2" }
    ]
  },
  "java-pat-longest-repeating-rep": {
    ref: `    public static int characterReplacement(String s, int k) {
        int[] freq = new int[26];
        int l = 0, maxF = 0, best = 0;
        for (int r = 0; r < s.length(); r++) {
            maxF = Math.max(maxF, ++freq[s.charAt(r) - 'A']);
            while ((r - l + 1) - maxF > k) {
                freq[s.charAt(l++) - 'A']--;
            }
            best = Math.max(best, r - l + 1);
        }
        return best;
    }`,
    hidden: [
      { stdin: "A\n0", expectedOutput: "1" },
      { stdin: "AAAA\n0", expectedOutput: "4" },
      { stdin: "ABCD\n2", expectedOutput: "3" },
      { stdin: "ABBB\n2", expectedOutput: "4" },
      { stdin: "KRSCDCSONAJNHLBMDQGIFCPEKPOHQIHLTDIQGEKLRLCQNBOHNDQGHJPNDQPERNFSSSRDEQLFPCCCARFMDLHADJADAGNNSBNCJQOF\n4", expectedOutput: "7" }
    ]
  },
  "java-pat-fruit-baskets": {
    ref: `    public static int maxTwoTypes(int[] fruits) {
        Map<Integer, Integer> map = new HashMap<>();
        int l = 0, best = 0;
        for (int r = 0; r < fruits.length; r++) {
            map.merge(fruits[r], 1, Integer::sum);
            while (map.size() > 2) {
                int lv = fruits[l++];
                int nc = map.get(lv) - 1;
                if (nc == 0) map.remove(lv); else map.put(lv, nc);
            }
            best = Math.max(best, r - l + 1);
        }
        return best;
    }`,
    hidden: [
      { stdin: "0", expectedOutput: "0" },
      { stdin: "1\n7", expectedOutput: "1" },
      { stdin: "4\n1 1 1 1", expectedOutput: "4" },
      { stdin: "4\n1 2 3 4", expectedOutput: "2" },
      { stdin: "7\n3 3 3 1 2 1 1", expectedOutput: "4" }
    ]
  },
  "java-pat-range-sum-queries": {
    ref: `    public static long[] rangeSums(int[] nums, int[][] queries) {
        long[] pref = new long[nums.length + 1];
        for (int i = 0; i < nums.length; i++) pref[i + 1] = pref[i] + nums[i];
        long[] ans = new long[queries.length];
        for (int i = 0; i < queries.length; i++) {
            ans[i] = pref[queries[i][1] + 1] - pref[queries[i][0]];
        }
        return ans;
    }`,
    hidden: [
      { stdin: "3\n1 2 3\n0 2", expectedOutput: "EMPTY" },
      { stdin: "1\n-4\n1 2\n0 0", expectedOutput: "-4" },
      { stdin: "4\n1000000000 1000000000 1000000000 1000000000\n1 2\n0 3", expectedOutput: "4000000000" },
      { stdin: "4\n1 2 3 4\n2 2\n0 0\n3 3", expectedOutput: "1 4" },
      { stdin: "3\n-2 0 2\n2 2\n0 1\n0 2", expectedOutput: "-2 0" }
    ]
  },
  "java-pat-subarray-div-k": {
    ref: `    public static int subarraysDivByK(int[] nums, int k) {
        int[] cnt = new int[k];
        cnt[0] = 1;
        int rem = 0, total = 0;
        for (int x : nums) {
            rem = ((rem + x) % k + k) % k;
            total += cnt[rem]++;
        }
        return total;
    }`,
    hidden: [
      { stdin: "0\n5", expectedOutput: "0" },
      { stdin: "3\n0 0 0\n3", expectedOutput: "6" },
      { stdin: "3\n-1 2 9\n2", expectedOutput: "2" },
      { stdin: "2\n-5 -5\n5", expectedOutput: "3" },
      { stdin: "4\n1 2 3 4\n5", expectedOutput: "2" }
    ]
  },
  "java-pat-max-points-cards": {
    ref: `    public static int maxCardScore(int[] cardPoints, int k) {
        int n = cardPoints.length, total = 0;
        for (int x : cardPoints) total += x;
        int rem = n - k;
        if (rem == 0) return total;
        int win = 0;
        for (int i = 0; i < rem; i++) win += cardPoints[i];
        int minWin = win;
        for (int i = rem; i < n; i++) {
            win += cardPoints[i] - cardPoints[i - rem];
            minWin = Math.min(minWin, win);
        }
        return total - minWin;
    }`,
    hidden: [
      { stdin: "4\n9 7 7 9\n4", expectedOutput: "32" },
      { stdin: "3\n1 1000 1\n1", expectedOutput: "1" },
      { stdin: "7\n9 7 7 9 7 7 9\n3", expectedOutput: "25" },
      { stdin: "4\n10 1 1 20\n2", expectedOutput: "30" },
      { stdin: "3\n5 100 1\n1", expectedOutput: "5" }
    ]
  },
  "java-pat-trapping-rain-water": {
    ref: `    public static int trapWater(int[] height) {
        int l = 0, r = height.length - 1, lMax = 0, rMax = 0, total = 0;
        while (l < r) {
            if (height[l] < height[r]) {
                lMax = Math.max(lMax, height[l]);
                total += lMax - height[l++];
            } else {
                rMax = Math.max(rMax, height[r]);
                total += rMax - height[r--];
            }
        }
        return total;
    }`,
    hidden: [
      { stdin: "0", expectedOutput: "0" },
      { stdin: "2\n3 5", expectedOutput: "0" },
      { stdin: "3\n3 0 3", expectedOutput: "3" },
      { stdin: "4\n1 2 3 4", expectedOutput: "0" },
      { stdin: "5\n5 0 2 0 4", expectedOutput: "10" }
    ]
  },
  "java-pat-min-window-substr": {
    ref: `    public static String minWindowSubstring(String s, String t) {
        if (s.length() < t.length()) return "NONE";
        int[] need = new int[128];
        int required = 0;
        for (int i = 0; i < t.length(); i++) {
            if (need[t.charAt(i)]++ == 0) required++;
        }
        int[] win = new int[128];
        int formed = 0, l = 0, bestLen = Integer.MAX_VALUE, bestL = 0;
        for (int r = 0; r < s.length(); r++) {
            char c = s.charAt(r);
            if (++win[c] == need[c]) formed++;
            while (formed == required) {
                if (r - l + 1 < bestLen) { bestLen = r - l + 1; bestL = l; }
                char lc = s.charAt(l++);
                if (win[lc]-- == need[lc]) formed--;
            }
        }
        return bestLen == Integer.MAX_VALUE ? "NONE" : s.substring(bestL, bestL + bestLen);
    }`,
    hidden: [
      { stdin: "a\na", expectedOutput: "a" },
      { stdin: "ab\nb", expectedOutput: "b" },
      { stdin: "abc\nd", expectedOutput: "NONE" },
      { stdin: "aaflslflfldkalskaaa\naaa", expectedOutput: "aaa" },
      { stdin: "bba\nab", expectedOutput: "ba" }
    ]
  },
  "java-pat-exact-k-distinct": {
    ref: `    public static int subarraysWithKDistinct(int[] nums, int k) {
        return atMost(nums, k) - atMost(nums, k - 1);
    }
    private static int atMost(int[] nums, int k) {
        if (k == 0) return 0;
        Map<Integer, Integer> map = new HashMap<>();
        int l = 0, total = 0;
        for (int r = 0; r < nums.length; r++) {
            map.merge(nums[r], 1, Integer::sum);
            while (map.size() > k) {
                int lv = nums[l++];
                int nc = map.get(lv) - 1;
                if (nc == 0) map.remove(lv); else map.put(lv, nc);
            }
            total += r - l + 1;
        }
        return total;
    }`,
    hidden: [
      { stdin: "3\n1 1 1\n1", expectedOutput: "6" },
      { stdin: "3\n1 1 1\n2", expectedOutput: "0" },
      { stdin: "4\n1 2 3 4\n4", expectedOutput: "1" },
      { stdin: "4\n1 2 1 2\n2", expectedOutput: "6" },
      { stdin: "1\n9\n1", expectedOutput: "1" }
    ]
  },
  "java-pat-min-ops-reduce-x": {
    ref: `    public static int minOperationsToZero(int[] nums, int x) {
        int total = 0;
        for (int v : nums) total += v;
        int target = total - x;
        if (target < 0) return -1;
        if (target == 0) return nums.length;
        int l = 0, cur = 0, bestMid = -1;
        for (int r = 0; r < nums.length; r++) {
            cur += nums[r];
            while (cur > target && l <= r) cur -= nums[l++];
            if (cur == target) bestMid = Math.max(bestMid, r - l + 1);
        }
        return bestMid == -1 ? -1 : nums.length - bestMid;
    }`,
    hidden: [
      { stdin: "3\n1 1 1\n3", expectedOutput: "3" },
      { stdin: "5\n3 2 20 1 1\n10", expectedOutput: "-1" },
      { stdin: "5\n3 2 20 1 1\n5", expectedOutput: "2" },
      { stdin: "4\n5 1 4 2\n6", expectedOutput: "2" },
      { stdin: "1\n4\n4", expectedOutput: "1" }
    ]
  },
  "java-pat-bounded-max-subarrays": {
    ref: `    public static int countBoundedMax(int[] nums, int left, int right) {
        return atMost(nums, right) - atMost(nums, left - 1);
    }
    private static int atMost(int[] nums, int bound) {
        int cur = 0, total = 0;
        for (int x : nums) {
            cur = (x <= bound) ? cur + 1 : 0;
            total += cur;
        }
        return total;
    }`,
    hidden: [
      { stdin: "3\n2 2 2\n2 2", expectedOutput: "6" },
      { stdin: "3\n1 1 1\n2 5", expectedOutput: "0" },
      { stdin: "3\n10 10 10\n2 5", expectedOutput: "0" },
      { stdin: "4\n1 3 2 4\n2 3", expectedOutput: "5" },
      { stdin: "1\n5\n5 10", expectedOutput: "1" }
    ]
  }
};

export const JAVA_PRIV_5 = Object.fromEntries(
  JAVA_PACK_5.map((q) => {
    const s = SOLS[q.id];
    return [q.id, buildServerDriver(q, s.ref, s.hidden)];
  })
);
