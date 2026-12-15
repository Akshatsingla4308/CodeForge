// ==============================================================================
// SERVER-ONLY Private Bank for Java Pack 2 (Arrays & Strings - 35 Qs)
// ==============================================================================

import { JAVA_PACK_2 } from "../../src/data/packs/javaPack2.js";
import { buildServerDriver } from "../../src/data/packs/driverBuilders.js";

const SOLS = {
  "java-arr-kadane-max": {
    ref: `    public static long maxSubarraySum(int[] nums) {
        long cur = nums[0], best = nums[0];
        for (int i = 1; i < nums.length; i++) {
            cur = Math.max((long) nums[i], cur + nums[i]);
            best = Math.max(best, cur);
        }
        return best;
    }`,
    hidden: [
      { stdin: "1\n7", expectedOutput: "7" },
      { stdin: "1\n-9", expectedOutput: "-9" },
      { stdin: "5\n5 4 -1 7 8", expectedOutput: "23" },
      { stdin: "4\n-1 -2 0 -3", expectedOutput: "0" },
      { stdin: "6\n3 -5 4 -1 2 -6", expectedOutput: "5" }
    ]
  },
  "java-arr-product-except-self": {
    ref: `    public static long[] productExceptSelf(int[] nums) {
        int n = nums.length;
        long[] res = new long[n];
        long pref = 1;
        for (int i = 0; i < n; i++) {
            res[i] = pref;
            pref *= nums[i];
        }
        long suf = 1;
        for (int i = n - 1; i >= 0; i--) {
            res[i] *= suf;
            suf *= nums[i];
        }
        return res;
    }`,
    hidden: [
      { stdin: "1\n99", expectedOutput: "1" },
      { stdin: "3\n0 0 5", expectedOutput: "0 0 0" },
      { stdin: "4\n-2 3 -4 5", expectedOutput: "-60 40 -30 24" },
      { stdin: "2\n10 20", expectedOutput: "20 10" },
      { stdin: "4\n2 2 2 2", expectedOutput: "8 8 8 8" }
    ]
  },
  "java-arr-rotate-right-k": {
    ref: `    private static void rev(int[] a, int l, int r) {
        while (l < r) { int t = a[l]; a[l++] = a[r]; a[r--] = t; }
    }
    public static void rotateArray(int[] nums, int k) {
        int n = nums.length;
        if (n <= 1) return;
        k %= n;
        if (k == 0) return;
        rev(nums, 0, n - 1);
        rev(nums, 0, k - 1);
        rev(nums, k, n - 1);
    }`,
    hidden: [
      { stdin: "0\n3", expectedOutput: "EMPTY" },
      { stdin: "1\n42\n1000", expectedOutput: "42" },
      { stdin: "4\n1 2 3 4\n0", expectedOutput: "1 2 3 4" },
      { stdin: "4\n1 2 3 4\n4", expectedOutput: "1 2 3 4" },
      { stdin: "6\n-1 -2 3 4 5 6\n5", expectedOutput: "-2 3 4 5 6 -1" }
    ]
  },
  "java-arr-equilibrium-pivot": {
    ref: `    public static int pivotIndex(int[] nums) {
        long total = 0;
        for (int x : nums) total += x;
        long left = 0;
        for (int i = 0; i < nums.length; i++) {
            if (left == total - left - nums[i]) return i;
            left += nums[i];
        }
        return -1;
    }`,
    hidden: [
      { stdin: "0", expectedOutput: "-1" },
      { stdin: "3\n2 1 -1", expectedOutput: "0" },
      { stdin: "3\n-1 1 2", expectedOutput: "2" },
      { stdin: "4\n0 0 0 0", expectedOutput: "0" },
      { stdin: "1\n99", expectedOutput: "0" }
    ]
  },
  "java-arr-leaders": {
    ref: `    public static List<Integer> findLeaders(int[] nums) {
        List<Integer> out = new ArrayList<>();
        if (nums.length == 0) return out;
        int maxR = Integer.MIN_VALUE;
        for (int i = nums.length - 1; i >= 0; i--) {
            if (nums[i] >= maxR) {
                out.add(nums[i]);
                maxR = nums[i];
            }
        }
        Collections.reverse(out);
        return out;
    }`,
    hidden: [
      { stdin: "0", expectedOutput: "EMPTY" },
      { stdin: "1\n-5", expectedOutput: "-5" },
      { stdin: "4\n1 2 3 4", expectedOutput: "4" },
      { stdin: "4\n4 3 2 1", expectedOutput: "4 3 2 1" },
      { stdin: "5\n10 5 10 3 4", expectedOutput: "10 10 4" }
    ]
  },
  "java-arr-majority-moore": {
    ref: `    public static int majorityElement(int[] nums) {
        int cand = 0, cnt = 0;
        for (int x : nums) {
            if (cnt == 0) { cand = x; cnt = 1; }
            else if (x == cand) cnt++;
            else cnt--;
        }
        int verify = 0;
        for (int x : nums) if (x == cand) verify++;
        return verify > nums.length / 2 ? cand : Integer.MIN_VALUE;
    }`,
    hidden: [
      { stdin: "1\n99", expectedOutput: "99" },
      { stdin: "2\n5 5", expectedOutput: "5" },
      { stdin: "2\n5 6", expectedOutput: "-2147483648" },
      { stdin: "5\n-1 -1 2 -1 3", expectedOutput: "-1" },
      { stdin: "6\n1 1 1 2 2 2", expectedOutput: "-2147483648" }
    ]
  },
  "java-arr-missing-number": {
    ref: `    public static int missingNumber(int[] nums) {
        int xor = nums.length;
        for (int i = 0; i < nums.length; i++) {
            xor ^= i ^ nums[i];
        }
        return xor;
    }`,
    hidden: [
      { stdin: "1\n0", expectedOutput: "1" },
      { stdin: "1\n1", expectedOutput: "0" },
      { stdin: "5\n4 2 0 5 1", expectedOutput: "3" },
      { stdin: "4\n1 2 3 4", expectedOutput: "0" },
      { stdin: "6\n0 1 2 3 4 5", expectedOutput: "6" }
    ]
  },
  "java-arr-buy-sell-stock": {
    ref: `    public static int maxProfit(int[] prices) {
        int minP = Integer.MAX_VALUE, best = 0;
        for (int p : prices) {
            if (p < minP) minP = p;
            else best = Math.max(best, p - minP);
        }
        return best;
    }`,
    hidden: [
      { stdin: "0", expectedOutput: "0" },
      { stdin: "1\n10", expectedOutput: "0" },
      { stdin: "5\n1 2 3 4 5", expectedOutput: "4" },
      { stdin: "6\n3 8 1 4 2 10", expectedOutput: "9" },
      { stdin: "3\n5 5 5", expectedOutput: "0" }
    ]
  },
  "java-arr-buy-sell-multiple": {
    ref: `    public static long maxTotalProfit(int[] prices) {
        long profit = 0;
        for (int i = 1; i < prices.length; i++) {
            if (prices[i] > prices[i - 1]) profit += prices[i] - prices[i - 1];
        }
        return profit;
    }`,
    hidden: [
      { stdin: "0", expectedOutput: "0" },
      { stdin: "1\n4", expectedOutput: "0" },
      { stdin: "4\n7 6 4 3", expectedOutput: "0" },
      { stdin: "4\n1 5 2 8", expectedOutput: "10" },
      { stdin: "5\n2 2 5 5 10", expectedOutput: "8" }
    ]
  },
  "java-arr-max-product-subarray": {
    ref: `    public static long maxProductSubarray(int[] nums) {
        long curMax = nums[0], curMin = nums[0], best = nums[0];
        for (int i = 1; i < nums.length; i++) {
            long x = nums[i];
            long nextMax = Math.max(x, Math.max(curMax * x, curMin * x));
            long nextMin = Math.min(x, Math.min(curMax * x, curMin * x));
            curMax = nextMax;
            curMin = nextMin;
            best = Math.max(best, curMax);
        }
        return best;
    }`,
    hidden: [
      { stdin: "1\n-5", expectedOutput: "-5" },
      { stdin: "4\n-2 3 -4 1", expectedOutput: "24" },
      { stdin: "4\n0 2 0 3", expectedOutput: "3" },
      { stdin: "4\n-2 0 -3 0", expectedOutput: "0" },
      { stdin: "5\n2 -5 -2 -4 3", expectedOutput: "24" }
    ]
  },
  "java-arr-diagonal-sum": {
    ref: `    public static long diagonalSum(int[][] mat) {
        int n = mat.length;
        long sum = 0;
        for (int i = 0; i < n; i++) {
            sum += mat[i][i];
            if (n - 1 - i != i) sum += mat[i][n - 1 - i];
        }
        return sum;
    }`,
    hidden: [
      { stdin: "0 0", expectedOutput: "0" },
      { stdin: "1 1\n42", expectedOutput: "42" },
      { stdin: "4 4\n1 1 1 1\n1 1 1 1\n1 1 1 1\n1 1 1 1", expectedOutput: "8" },
      { stdin: "3 3\n-1 0 2\n0 -5 0\n3 0 -4", expectedOutput: "-5" },
      { stdin: "2 2\n5 10\n20 30", expectedOutput: "65" }
    ]
  },
  "java-arr-transpose-matrix": {
    ref: `    public static int[][] transposeMatrix(int[][] mat) {
        int r = mat.length, c = mat[0].length;
        int[][] res = new int[c][r];
        for (int i = 0; i < r; i++) {
            for (int j = 0; j < c; j++) res[j][i] = mat[i][j];
        }
        return res;
    }`,
    hidden: [
      { stdin: "1 3\n1 2 3", expectedOutput: "1\n2\n3" },
      { stdin: "3 1\n1\n2\n3", expectedOutput: "1 2 3" },
      { stdin: "2 2\n1 2\n3 4", expectedOutput: "1 3\n2 4" },
      { stdin: "2 2\n0 -5\n7 9", expectedOutput: "0 7\n-5 9" },
      { stdin: "3 3\n1 2 3\n4 5 6\n7 8 9", expectedOutput: "1 4 7\n2 5 8\n3 6 9" }
    ]
  },
  "java-arr-rotate-matrix-90": {
    ref: `    public static int[][] rotateMatrix90(int[][] mat) {
        int n = mat.length;
        for (int i = 0; i < n; i++) {
            for (int j = i + 1; j < n; j++) {
                int tmp = mat[i][j]; mat[i][j] = mat[j][i]; mat[j][i] = tmp;
            }
        }
        for (int i = 0; i < n; i++) {
            int l = 0, r = n - 1;
            while (l < r) { int t = mat[i][l]; mat[i][l++] = mat[i][r]; mat[i][r--] = t; }
        }
        return mat;
    }`,
    hidden: [
      { stdin: "1 1\n5", expectedOutput: "5" },
      { stdin: "2 2\n-1 2\n3 -4", expectedOutput: "3 -1\n-4 2" },
      { stdin: "4 4\n1 2 3 4\n5 6 7 8\n9 10 11 12\n13 14 15 16", expectedOutput: "13 9 5 1\n14 10 6 2\n15 11 7 3\n16 12 8 4" },
      { stdin: "3 3\n0 1 0\n0 1 0\n0 1 0", expectedOutput: "0 0 0\n1 1 1\n0 0 0" },
      { stdin: "2 2\n9 9\n9 9", expectedOutput: "9 9\n9 9" }
    ]
  },
  "java-arr-spiral-order": {
    ref: `    public static List<Integer> spiralOrder(int[][] mat) {
        List<Integer> out = new ArrayList<>();
        if (mat.length == 0 || mat[0].length == 0) return out;
        int top = 0, bottom = mat.length - 1, left = 0, right = mat[0].length - 1;
        while (top <= bottom && left <= right) {
            for (int j = left; j <= right; j++) out.add(mat[top][j]);
            top++;
            for (int i = top; i <= bottom; i++) out.add(mat[i][right]);
            right--;
            if (top <= bottom) {
                for (int j = right; j >= left; j--) out.add(mat[bottom][j]);
                bottom--;
            }
            if (left <= right) {
                for (int i = bottom; i >= top; i--) out.add(mat[i][left]);
                left++;
            }
        }
        return out;
    }`,
    hidden: [
      { stdin: "0 0", expectedOutput: "EMPTY" },
      { stdin: "1 1\n8", expectedOutput: "8" },
      { stdin: "3 1\n1\n2\n3", expectedOutput: "1 2 3" },
      { stdin: "3 4\n1 2 3 4\n5 6 7 8\n9 10 11 12", expectedOutput: "1 2 3 4 8 12 11 10 9 5 6 7" },
      { stdin: "2 2\n1 2\n3 4", expectedOutput: "1 2 4 3" }
    ]
  },
  "java-arr-merge-intervals": {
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
      { stdin: "1 2\n5 9", expectedOutput: "5 9" },
      { stdin: "3 2\n6 8\n1 9\n2 4", expectedOutput: "1 9" },
      { stdin: "3 2\n10 12\n1 3\n5 7", expectedOutput: "1 3\n5 7\n10 12" },
      { stdin: "2 2\n-5 0\n-2 4", expectedOutput: "-5 4" }
    ]
  },
  "java-arr-next-permutation": {
    ref: `    private static void swap(int[] a, int i, int j) { int t = a[i]; a[i] = a[j]; a[j] = t; }
    private static void rev(int[] a, int l, int r) { while (l < r) swap(a, l++, r--); }
    public static void nextPermutation(int[] nums) {
        int i = nums.length - 2;
        while (i >= 0 && nums[i] >= nums[i + 1]) i--;
        if (i >= 0) {
            int j = nums.length - 1;
            while (nums[j] <= nums[i]) j--;
            swap(nums, i, j);
        }
        rev(nums, i + 1, nums.length - 1);
    }`,
    hidden: [
      { stdin: "1\n1", expectedOutput: "1" },
      { stdin: "3\n1 1 5", expectedOutput: "1 5 1" },
      { stdin: "4\n1 3 5 4", expectedOutput: "1 4 3 5" },
      { stdin: "4\n2 2 2 2", expectedOutput: "2 2 2 2" },
      { stdin: "5\n1 5 8 4 7", expectedOutput: "1 5 8 7 4" }
    ]
  },
  "java-arr-circular-kadane": {
    ref: `    public static long maxCircularSum(int[] nums) {
        long total = 0, maxSum = nums[0], curMax = 0, minSum = nums[0], curMin = 0;
        for (int x : nums) {
            curMax = Math.max(curMax + x, x);
            maxSum = Math.max(maxSum, curMax);
            curMin = Math.min(curMin + x, x);
            minSum = Math.min(minSum, curMin);
            total += x;
        }
        return maxSum > 0 ? Math.max(maxSum, total - minSum) : maxSum;
    }`,
    hidden: [
      { stdin: "1\n-8", expectedOutput: "-8" },
      { stdin: "4\n1 -2 3 -2", expectedOutput: "3" },
      { stdin: "5\n3 -1 2 -1 4", expectedOutput: "8" },
      { stdin: "4\n-1 -2 -3 -4", expectedOutput: "-1" },
      { stdin: "4\n8 -8 9 -9", expectedOutput: "9" }
    ]
  },
  "java-arr-zero-sum-count": {
    ref: `    public static long countZeroSumSubarrays(int[] nums) {
        HashMap<Long, Long> map = new HashMap<>();
        map.put(0L, 1L);
        long sum = 0, count = 0;
        for (int x : nums) {
            sum += x;
            long prev = map.getOrDefault(sum, 0L);
            count += prev;
            map.put(sum, prev + 1);
        }
        return count;
    }`,
    hidden: [
      { stdin: "0", expectedOutput: "0" },
      { stdin: "1\n0", expectedOutput: "1" },
      { stdin: "4\n1 -1 1 -1", expectedOutput: "4" },
      { stdin: "4\n1 2 3 4", expectedOutput: "0" },
      { stdin: "5\n2 -2 0 3 -3", expectedOutput: "6" }
    ]
  },
  "java-arr-max-gap": {
    ref: `    public static int maximumGap(int[] nums) {
        if (nums.length < 2) return 0;
        int[] copy = nums.clone();
        Arrays.sort(copy);
        int gap = 0;
        for (int i = 1; i < copy.length; i++) {
            gap = Math.max(gap, copy[i] - copy[i - 1]);
        }
        return gap;
    }`,
    hidden: [
      { stdin: "0", expectedOutput: "0" },
      { stdin: "2\n10 10", expectedOutput: "0" },
      { stdin: "5\n1 100 50 25 2", expectedOutput: "50" },
      { stdin: "4\n-10 -20 5 0", expectedOutput: "10" },
      { stdin: "3\n0 1000000 500000", expectedOutput: "500000" }
    ]
  },

  // --- Strings ---
  "java-str-valid-anagram": {
    ref: `    public static boolean isAnagram(String s, String t) {
        if (s.length() != t.length()) return false;
        int[] cnt = new int[256];
        for (int i = 0; i < s.length(); i++) {
            cnt[s.charAt(i)]++;
            cnt[t.charAt(i)]--;
        }
        for (int c : cnt) if (c != 0) return false;
        return true;
    }`,
    hidden: [
      { stdin: "a a", expectedOutput: "true" },
      { stdin: "ab a", expectedOutput: "false" },
      { stdin: "anagram nagaram", expectedOutput: "true" },
      { stdin: "aacc ccac", expectedOutput: "false" },
      { stdin: "codeforge forgecode", expectedOutput: "true" }
    ]
  },
  "java-str-longest-common-prefix": {
    ref: `    public static String longestCommonPrefix(String[] strs) {
        if (strs.length == 0) return "NONE";
        String pref = strs[0];
        for (int i = 1; i < strs.length; i++) {
            while (!strs[i].startsWith(pref)) {
                pref = pref.substring(0, pref.length() - 1);
                if (pref.isEmpty()) return "NONE";
            }
        }
        return pref.isEmpty() ? "NONE" : pref;
    }`,
    hidden: [
      { stdin: "1\nsingle", expectedOutput: "single" },
      { stdin: "3\nab a abc", expectedOutput: "a" },
      { stdin: "3\njava java java", expectedOutput: "java" },
      { stdin: "2\nhello world", expectedOutput: "NONE" },
      { stdin: "4\ninterview internal internet interval", expectedOutput: "inter" }
    ]
  },
  "java-str-compression": {
    ref: `    public static String compressString(String s) {
        StringBuilder sb = new StringBuilder();
        int i = 0, n = s.length();
        while (i < n) {
            char ch = s.charAt(i);
            int j = i;
            while (j < n && s.charAt(j) == ch) j++;
            sb.append(ch);
            if (j - i > 1) sb.append(j - i);
            i = j;
        }
        return sb.toString();
    }`,
    hidden: [
      { stdin: "a", expectedOutput: "a" },
      { stdin: "aaaaaaa", expectedOutput: "a7" },
      { stdin: "aabbbccccd", expectedOutput: "a2b3c4d" },
      { stdin: "aba", expectedOutput: "aba" },
      { stdin: "zzzzzzzzaa", expectedOutput: "z8a2" }
    ]
  },
  "java-str-reverse-words": {
    ref: `    public static String reverseWords(String s) {
        String trimmed = s.trim();
        if (trimmed.isEmpty()) return "EMPTY";
        String[] parts = trimmed.split("\\\\s+");
        StringBuilder sb = new StringBuilder();
        for (int i = parts.length - 1; i >= 0; i--) {
            if (sb.length() > 0) sb.append(' ');
            sb.append(parts[i]);
        }
        return sb.toString();
    }`,
    hidden: [
      { stdin: "   ", expectedOutput: "EMPTY" },
      { stdin: "one two", expectedOutput: "two one" },
      { stdin: "a   b   c   d", expectedOutput: "d c b a" },
      { stdin: "Java 17", expectedOutput: "17 Java" },
      { stdin: "  singleWord  ", expectedOutput: "singleWord" }
    ]
  },
  "java-str-isomorphic": {
    ref: `    public static boolean isIsomorphic(String s, String t) {
        if (s.length() != t.length()) return false;
        int[] m1 = new int[256], m2 = new int[256];
        for (int i = 0; i < s.length(); i++) {
            char c1 = s.charAt(i), c2 = t.charAt(i);
            if (m1[c1] != m2[c2]) return false;
            m1[c1] = i + 1;
            m2[c2] = i + 1;
        }
        return true;
    }`,
    hidden: [
      { stdin: "egg add", expectedOutput: "true" },
      { stdin: "ab aa", expectedOutput: "false" },
      { stdin: "badc baba", expectedOutput: "false" },
      { stdin: "x y", expectedOutput: "true" },
      { stdin: "abca zyxz", expectedOutput: "true" }
    ]
  },
  "java-str-rotation-check": {
    ref: `    public static boolean isRotation(String s, String goal) {
        return s.length() == goal.length() && (s + s).contains(goal);
    }`,
    hidden: [
      { stdin: "a a", expectedOutput: "true" },
      { stdin: "ab a", expectedOutput: "false" },
      { stdin: "waterbottle erbottlewat", expectedOutput: "true" },
      { stdin: "aa aa", expectedOutput: "true" },
      { stdin: "rotation tionrotat", expectedOutput: "false" }
    ]
  },
  "java-str-roman-to-int": {
    ref: `    private static int val(char c) {
        switch (c) {
            case 'I': return 1; case 'V': return 5; case 'X': return 10;
            case 'L': return 50; case 'C': return 100; case 'D': return 500;
            default: return 1000;
        }
    }
    public static int romanToInt(String s) {
        int sum = 0;
        for (int i = 0; i < s.length(); i++) {
            int v = val(s.charAt(i));
            if (i + 1 < s.length() && v < val(s.charAt(i + 1))) sum -= v;
            else sum += v;
        }
        return sum;
    }`,
    hidden: [
      { stdin: "I", expectedOutput: "1" },
      { stdin: "IV", expectedOutput: "4" },
      { stdin: "IX", expectedOutput: "9" },
      { stdin: "MMMCMXCIX", expectedOutput: "3999" },
      { stdin: "CDXLIV", expectedOutput: "444" }
    ]
  },
  "java-str-int-to-roman": {
    ref: `    public static String intToRoman(int n) {
        int[] vals = {1000,900,500,400,100,90,50,40,10,9,5,4,1};
        String[] syms = {"M","CM","D","CD","C","XC","L","XL","X","IX","V","IV","I"};
        StringBuilder sb = new StringBuilder();
        for (int i = 0; i < vals.length; i++) {
            while (n >= vals[i]) {
                n -= vals[i];
                sb.append(syms[i]);
            }
        }
        return sb.toString();
    }`,
    hidden: [
      { stdin: "1", expectedOutput: "I" },
      { stdin: "4", expectedOutput: "IV" },
      { stdin: "58", expectedOutput: "LVIII" },
      { stdin: "3999", expectedOutput: "MMMCMXCIX" },
      { stdin: "444", expectedOutput: "CDXLIV" }
    ]
  },
  "java-str-longest-palin-substr": {
    ref: `    public static String longestPalindrome(String s) {
        if (s.length() <= 1) return s;
        int start = 0, maxLen = 1;
        for (int i = 0; i < s.length(); i++) {
            int[][] centers = {{i, i}, {i, i + 1}};
            for (int[] c : centers) {
                int l = c[0], r = c[1];
                while (l >= 0 && r < s.length() && s.charAt(l) == s.charAt(r)) {
                    int len = r - l + 1;
                    if (len > maxLen) { start = l; maxLen = len; }
                    l--; r++;
                }
            }
        }
        return s.substring(start, start + maxLen);
    }`,
    hidden: [
      { stdin: "a", expectedOutput: "a" },
      { stdin: "racecar", expectedOutput: "racecar" },
      { stdin: "abacdfgdcaba", expectedOutput: "aba" },
      { stdin: "aaaa", expectedOutput: "aaaa" },
      { stdin: "xyz", expectedOutput: "x" }
    ]
  },
  "java-str-decode-nested": {
    ref: `    public static String decodeString(String s) {
        Deque<Integer> counts = new ArrayDeque<>();
        Deque<StringBuilder> stack = new ArrayDeque<>();
        StringBuilder cur = new StringBuilder();
        int k = 0;
        for (char c : s.toCharArray()) {
            if (Character.isDigit(c)) {
                k = k * 10 + (c - '0');
            } else if (c == '[') {
                counts.push(k);
                stack.push(cur);
                cur = new StringBuilder();
                k = 0;
            } else if (c == ']') {
                int rep = counts.pop();
                StringBuilder prev = stack.pop();
                for (int i = 0; i < rep; i++) prev.append(cur);
                cur = prev;
            } else {
                cur.append(c);
            }
        }
        return cur.toString();
    }`,
    hidden: [
      { stdin: "abc", expectedOutput: "abc" },
      { stdin: "10[a]", expectedOutput: "aaaaaaaaaa" },
      { stdin: "3[a]2[bc]", expectedOutput: "aaabcbc" },
      { stdin: "2[2[y]pq4[2[jk]e1[f]]]", expectedOutput: "yypqjkjkefjkjkefjkjkefjkjkefyypqjkjkefjkjkefjkjkefjkjkef" },
      { stdin: "1[z]", expectedOutput: "z" }
    ]
  },
  "java-str-min-window-substr": {
    ref: `    public static String minWindowSubstring(String s, String t) {
        if (s.length() < t.length()) return "NONE";
        int[] need = new int[256];
        for (int i = 0; i < t.length(); i++) need[t.charAt(i)]++;
        int required = t.length(), left = 0, bestLen = Integer.MAX_VALUE, bestStart = 0;
        for (int right = 0; right < s.length(); right++) {
            if (need[s.charAt(right)]-- > 0) required--;
            while (required == 0) {
                if (right - left + 1 < bestLen) {
                    bestLen = right - left + 1;
                    bestStart = left;
                }
                if (++need[s.charAt(left)] > 0) required++;
                left++;
            }
        }
        return bestLen == Integer.MAX_VALUE ? "NONE" : s.substring(bestStart, bestStart + bestLen);
    }`,
    hidden: [
      { stdin: "a a", expectedOutput: "a" },
      { stdin: "abc xyz", expectedOutput: "NONE" },
      { stdin: "aaflslflsldkalskaaa aaa", expectedOutput: "aaa" },
      { stdin: "cabwefgewcwaefgcf cae", expectedOutput: "cwae" },
      { stdin: "bdab ab", expectedOutput: "ab" }
    ]
  },
  "java-str-count-palindromic-substrings": {
    ref: `    public static int countPalindromicSubstrings(String s) {
        int count = 0;
        for (int i = 0; i < s.length(); i++) {
            for (int d = 0; d <= 1; d++) {
                int l = i, r = i + d;
                while (l >= 0 && r < s.length() && s.charAt(l) == s.charAt(r)) {
                    count++; l--; r++;
                }
            }
        }
        return count;
    }`,
    hidden: [
      { stdin: "a", expectedOutput: "1" },
      { stdin: "abba", expectedOutput: "6" },
      { stdin: "racecar", expectedOutput: "10" },
      { stdin: "abab", expectedOutput: "6" },
      { stdin: "bbbbb", expectedOutput: "15" }
    ]
  },
  "java-str-multiply-strings": {
    ref: `    public static String multiplyNumericStrings(String num1, String num2) {
        if (num1.equals("0") || num2.equals("0")) return "0";
        int m = num1.length(), n = num2.length();
        int[] res = new int[m + n];
        for (int i = m - 1; i >= 0; i--) {
            for (int j = n - 1; j >= 0; j--) {
                int mul = (num1.charAt(i) - '0') * (num2.charAt(j) - '0');
                int sum = mul + res[i + j + 1];
                res[i + j + 1] = sum % 10;
                res[i + j] += sum / 10;
            }
        }
        StringBuilder sb = new StringBuilder();
        for (int p : res) {
            if (!(sb.length() == 0 && p == 0)) sb.append(p);
        }
        return sb.length() == 0 ? "0" : sb.toString();
    }`,
    hidden: [
      { stdin: "0 0", expectedOutput: "0" },
      { stdin: "2 3", expectedOutput: "6" },
      { stdin: "999 999", expectedOutput: "998001" },
      { stdin: "123456789 987654321", expectedOutput: "121932631112635269" },
      { stdin: "10000 10000", expectedOutput: "100000000" }
    ]
  },
  "java-str-compare-versions": {
    ref: `    public static int compareVersion(String v1, String v2) {
        String[] a = v1.split("\\\\.");
        String[] b = v2.split("\\\\.");
        int len = Math.max(a.length, b.length);
        for (int i = 0; i < len; i++) {
            int n1 = i < a.length ? Integer.parseInt(a[i]) : 0;
            int n2 = i < b.length ? Integer.parseInt(b[i]) : 0;
            if (n1 < n2) return -1;
            if (n1 > n2) return 1;
        }
        return 0;
    }`,
    hidden: [
      { stdin: "1.0 1.0.0.0", expectedOutput: "0" },
      { stdin: "0.1 1.1", expectedOutput: "-1" },
      { stdin: "1.0.1 1", expectedOutput: "1" },
      { stdin: "7.5.2.4 7.5.3", expectedOutput: "-1" },
      { stdin: "2.10 2.2", expectedOutput: "1" }
    ]
  },
  "java-str-validate-ipv4-count": {
    ref: `    public static boolean isValidIPv4(String ip) {
        String[] parts = ip.split("\\\\.", -1);
        if (parts.length != 4) return false;
        for (String p : parts) {
            if (p.isEmpty() || p.length() > 3) return false;
            if (p.length() > 1 && p.charAt(0) == '0') return false;
            for (int i = 0; i < p.length(); i++) {
                if (!Character.isDigit(p.charAt(i))) return false;
            }
            int v = Integer.parseInt(p);
            if (v < 0 || v > 255) return false;
        }
        return true;
    }`,
    hidden: [
      { stdin: "0.0.0.0", expectedOutput: "true" },
      { stdin: "255.255.255.255", expectedOutput: "true" },
      { stdin: "256.1.1.1", expectedOutput: "false" },
      { stdin: "1.2.3.4.", expectedOutput: "false" },
      { stdin: "12.0.1.-1", expectedOutput: "false" }
    ]
  },
  "java-str-atoi-safe": {
    ref: `    public static int myAtoi(String s) {
        int i = 0, n = s.length();
        while (i < n && s.charAt(i) == ' ') i++;
        if (i == n) return 0;
        int sign = 1;
        if (s.charAt(i) == '-' || s.charAt(i) == '+') {
            if (s.charAt(i) == '-') sign = -1;
            i++;
        }
        long ans = 0;
        while (i < n && Character.isDigit(s.charAt(i))) {
            ans = ans * 10 + (s.charAt(i) - '0');
            if (sign == 1 && ans >= Integer.MAX_VALUE) return Integer.MAX_VALUE;
            if (sign == -1 && -ans <= Integer.MIN_VALUE) return Integer.MIN_VALUE;
            i++;
        }
        return (int) (sign * ans);
    }`,
    hidden: [
      { stdin: "", expectedOutput: "0" },
      { stdin: "words and 987", expectedOutput: "0" },
      { stdin: "+1234", expectedOutput: "1234" },
      { stdin: "-91283472332", expectedOutput: "-2147483648" },
      { stdin: "4193 with words", expectedOutput: "4193" }
    ]
  }
};

export const JAVA_PRIV_2 = Object.fromEntries(
  JAVA_PACK_2.map((q) => {
    const s = SOLS[q.id];
    return [q.id, buildServerDriver(q, s.ref, s.hidden)];
  })
);
