// ==============================================================================
// SERVER-ONLY Private Bank for Java Pack 1
// Contains reference solutions, trusted server drivers, and >=5 hidden cases each.
// ==============================================================================

import { JAVA_PACK_1 } from "../../src/data/packs/javaPack1.js";
import { buildServerDriver } from "../../src/data/packs/driverBuilders.js";

const SOLS = {
  "java-fund-leap-year-days": {
    ref: `    public static int daysInMonth(int year, int month) {
        if (month < 1 || month > 12) return -1;
        if (month == 2) {
            boolean leap = (year % 400 == 0) || (year % 4 == 0 && year % 100 != 0);
            return leap ? 29 : 28;
        }
        if (month == 4 || month == 6 || month == 9 || month == 11) return 30;
        return 31;
    }`,
    hidden: [
      { stdin: "2000 2", expectedOutput: "29" },
      { stdin: "2023 2", expectedOutput: "28" },
      { stdin: "2025 4", expectedOutput: "30" },
      { stdin: "2025 12", expectedOutput: "31" },
      { stdin: "2024 13", expectedOutput: "-1" }
    ]
  },
  "java-fund-armstrong": {
    ref: `    public static boolean isArmstrong(int n) {
        if (n < 0) return false;
        if (n == 0) return true;
        int d = 0, tmp = n;
        while (tmp > 0) { d++; tmp /= 10; }
        long sum = 0;
        tmp = n;
        while (tmp > 0) {
            int digit = tmp % 10;
            long p = 1;
            for (int i = 0; i < d; i++) p *= digit;
            sum += p;
            tmp /= 10;
        }
        return sum == n;
    }`,
    hidden: [
      { stdin: "0", expectedOutput: "true" },
      { stdin: "9", expectedOutput: "true" },
      { stdin: "370", expectedOutput: "true" },
      { stdin: "9474", expectedOutput: "true" },
      { stdin: "10", expectedOutput: "false" }
    ]
  },
  "java-fund-reverse-int-safe": {
    ref: `    public static int reverseSafe(int x) {
        long rev = 0;
        while (x != 0) {
            rev = rev * 10 + (x % 10);
            x /= 10;
        }
        if (rev > Integer.MAX_VALUE || rev < Integer.MIN_VALUE) return 0;
        return (int) rev;
    }`,
    hidden: [
      { stdin: "0", expectedOutput: "0" },
      { stdin: "123", expectedOutput: "321" },
      { stdin: "-2147483648", expectedOutput: "0" },
      { stdin: "1000", expectedOutput: "1" },
      { stdin: "-901", expectedOutput: "-109" }
    ]
  },
  "java-fund-trailing-zeroes": {
    ref: `    public static long trailingZeroes(long n) {
        long count = 0;
        while (n >= 5) {
            n /= 5;
            count += n;
        }
        return count;
    }`,
    hidden: [
      { stdin: "0", expectedOutput: "0" },
      { stdin: "5", expectedOutput: "1" },
      { stdin: "100", expectedOutput: "24" },
      { stdin: "1000", expectedOutput: "249" },
      { stdin: "1000000000", expectedOutput: "249999998" }
    ]
  },
  "java-fund-count-set-bits": {
    ref: `    public static int countSetBits(int n) {
        int c = 0;
        while (n > 0) {
            n &= (n - 1);
            c++;
        }
        return c;
    }`,
    hidden: [
      { stdin: "1", expectedOutput: "1" },
      { stdin: "7", expectedOutput: "3" },
      { stdin: "1024", expectedOutput: "1" },
      { stdin: "1023", expectedOutput: "10" },
      { stdin: "2147483647", expectedOutput: "31" }
    ]
  },
  "java-fund-decimal-to-binary": {
    ref: `    public static String toBinary(int n) {
        if (n == 0) return "0";
        StringBuilder sb = new StringBuilder();
        while (n > 0) {
            sb.append(n & 1);
            n >>>= 1;
        }
        return sb.reverse().toString();
    }`,
    hidden: [
      { stdin: "1", expectedOutput: "1" },
      { stdin: "2", expectedOutput: "10" },
      { stdin: "15", expectedOutput: "1111" },
      { stdin: "255", expectedOutput: "11111111" },
      { stdin: "1025", expectedOutput: "10000000001" }
    ]
  },
  "java-fund-prime-factors-sum": {
    ref: `    public static long sumDistinctPrimeFactors(long n) {
        if (n <= 1) return 0;
        long sum = 0;
        for (long d = 2; d * d <= n; d++) {
            if (n % d == 0) {
                sum += d;
                while (n % d == 0) n /= d;
            }
        }
        if (n > 1) sum += n;
        return sum;
    }`,
    hidden: [
      { stdin: "2", expectedOutput: "2" },
      { stdin: "16", expectedOutput: "2" },
      { stdin: "97", expectedOutput: "97" },
      { stdin: "210", expectedOutput: "17" },
      { stdin: "999999937", expectedOutput: "999999937" }
    ]
  },
  "java-fund-count-primes-upto": {
    ref: `    public static int countPrimesBelow(int n) {
        if (n <= 2) return 0;
        boolean[] comp = new boolean[n];
        int cnt = 0;
        for (int i = 2; i < n; i++) {
            if (!comp[i]) {
                cnt++;
                if ((long) i * i < n) {
                    for (int j = i * i; j < n; j += i) comp[j] = true;
                }
            }
        }
        return cnt;
    }`,
    hidden: [
      { stdin: "0", expectedOutput: "0" },
      { stdin: "3", expectedOutput: "1" },
      { stdin: "100", expectedOutput: "25" },
      { stdin: "1000", expectedOutput: "168" },
      { stdin: "100000", expectedOutput: "9592" }
    ]
  },
  "java-fund-collatz-steps": {
    ref: `    public static int collatzSteps(long n) {
        int steps = 0;
        while (n > 1) {
            if ((n & 1L) == 0) n /= 2;
            else n = 3 * n + 1;
            steps++;
        }
        return steps;
    }`,
    hidden: [
      { stdin: "2", expectedOutput: "1" },
      { stdin: "3", expectedOutput: "7" },
      { stdin: "19", expectedOutput: "20" },
      { stdin: "27", expectedOutput: "111" },
      { stdin: "100", expectedOutput: "25" }
    ]
  },
  "java-fund-power-of-three": {
    ref: `    public static boolean isPowerOfThree(int n) {
        if (n <= 0) return false;
        while (n % 3 == 0) n /= 3;
        return n == 1;
    }`,
    hidden: [
      { stdin: "1", expectedOutput: "true" },
      { stdin: "9", expectedOutput: "true" },
      { stdin: "-27", expectedOutput: "false" },
      { stdin: "45", expectedOutput: "false" },
      { stdin: "1162261467", expectedOutput: "true" }
    ]
  },

  // --- Functions and Recursion ---
  "java-func-fast-mod-pow": {
    ref: `    public static long modPow(long base, long exp, long mod) {
        base = ((base % mod) + mod) % mod;
        long res = 1 % mod;
        while (exp > 0) {
            if ((exp & 1L) == 1) res = (res * base) % mod;
            base = (base * base) % mod;
            exp >>= 1;
        }
        return res;
    }`,
    hidden: [
      { stdin: "3 5 1", expectedOutput: "0" },
      { stdin: "0 0 100", expectedOutput: "1" },
      { stdin: "0 5 100", expectedOutput: "0" },
      { stdin: "1234567 891011 1000000007", expectedOutput: "884528673" },
      { stdin: "7 13 19", expectedOutput: "7" }
    ]
  },
  "java-func-josephus-winner": {
    ref: `    public static int findWinner(int n, int k) {
        int ans = 0;
        for (int i = 2; i <= n; i++) ans = (ans + k) % i;
        return ans + 1;
    }`,
    hidden: [
      { stdin: "6 5", expectedOutput: "1" },
      { stdin: "7 3", expectedOutput: "4" },
      { stdin: "10 1", expectedOutput: "10" },
      { stdin: "100 7", expectedOutput: "50" },
      { stdin: "2 2", expectedOutput: "1" }
    ]
  },
  "java-func-hanoi-moves": {
    ref: `    public static long hanoiMoves(int n) {
        if (n <= 0) return 0L;
        return 2L * hanoiMoves(n - 1) + 1L;
    }`,
    hidden: [
      { stdin: "1", expectedOutput: "1" },
      { stdin: "2", expectedOutput: "3" },
      { stdin: "4", expectedOutput: "15" },
      { stdin: "10", expectedOutput: "1023" },
      { stdin: "30", expectedOutput: "1073741823" }
    ]
  },
  "java-func-staircase-ways": {
    ref: `    public static long climbStairs(int n) {
        long MOD = 1000000007L;
        if (n <= 1) return 1L;
        long a = 1, b = 1;
        for (int i = 2; i <= n; i++) {
            long c = (a + b) % MOD;
            a = b;
            b = c;
        }
        return b;
    }`,
    hidden: [
      { stdin: "1", expectedOutput: "1" },
      { stdin: "2", expectedOutput: "2" },
      { stdin: "5", expectedOutput: "8" },
      { stdin: "45", expectedOutput: "836311896" },
      { stdin: "1000", expectedOutput: "107579939" }
    ]
  },
  "java-func-tribonacci": {
    ref: `    public static long tribonacci(int n) {
        long MOD = 1000000007L;
        if (n == 0) return 0;
        if (n <= 2) return 1;
        long a = 0, b = 1, c = 1;
        for (int i = 3; i <= n; i++) {
            long d = (a + b + c) % MOD;
            a = b; b = c; c = d;
        }
        return c;
    }`,
    hidden: [
      { stdin: "1", expectedOutput: "1" },
      { stdin: "2", expectedOutput: "1" },
      { stdin: "5", expectedOutput: "7" },
      { stdin: "25", expectedOutput: "1389537" },
      { stdin: "50", expectedOutput: "568701031" }
    ]
  },
  "java-func-array-is-sorted": {
    ref: `    private static boolean check(int[] arr, int i) {
        if (i >= arr.length - 1) return true;
        if (arr[i] > arr[i + 1]) return false;
        return check(arr, i + 1);
    }
    public static boolean isSorted(int[] arr) {
        return check(arr, 0);
    }`,
    hidden: [
      { stdin: "0", expectedOutput: "true" },
      { stdin: "1\n42", expectedOutput: "true" },
      { stdin: "5\n-10 -5 0 0 8", expectedOutput: "true" },
      { stdin: "4\n10 20 30 29", expectedOutput: "false" },
      { stdin: "3\n5 5 5", expectedOutput: "true" }
    ]
  },
  "java-func-binary-no-consec-ones": {
    ref: `    public static long countValidBinaryStrings(int n) {
        long MOD = 1000000007L;
        if (n == 0) return 1;
        long zeroEnd = 1, oneEnd = 1;
        for (int i = 2; i <= n; i++) {
            long nextZero = (zeroEnd + oneEnd) % MOD;
            long nextOne = zeroEnd;
            zeroEnd = nextZero;
            oneEnd = nextOne;
        }
        return (zeroEnd + oneEnd) % MOD;
    }`,
    hidden: [
      { stdin: "0", expectedOutput: "1" },
      { stdin: "2", expectedOutput: "3" },
      { stdin: "4", expectedOutput: "8" },
      { stdin: "5", expectedOutput: "13" },
      { stdin: "60", expectedOutput: "739509517" }
    ]
  },
  "java-func-subset-sum-exists": {
    ref: `    public static boolean hasSubsetSum(int[] nums, int target) {
        boolean[] dp = new boolean[target + 1];
        dp[0] = true;
        for (int x : nums) {
            for (int s = target; s >= x; s--) {
                if (dp[s - x]) dp[s] = true;
            }
        }
        return dp[target];
    }`,
    hidden: [
      { stdin: "0\n0", expectedOutput: "true" },
      { stdin: "0\n5", expectedOutput: "false" },
      { stdin: "1\n7\n7", expectedOutput: "true" },
      { stdin: "4\n1 5 11 5\n11", expectedOutput: "true" },
      { stdin: "4\n2 4 8 16\n1", expectedOutput: "false" }
    ]
  },
  "java-func-catalan-brackets": {
    ref: `    public static long countParenthesesWays(int n) {
        long MOD = 1000000007L;
        long[] dp = new long[n + 1];
        dp[0] = 1;
        for (int i = 1; i <= n; i++) {
            for (int j = 0; j < i; j++) {
                dp[i] = (dp[i] + dp[j] * dp[i - 1 - j]) % MOD;
            }
        }
        return dp[n];
    }`,
    hidden: [
      { stdin: "1", expectedOutput: "1" },
      { stdin: "2", expectedOutput: "2" },
      { stdin: "4", expectedOutput: "14" },
      { stdin: "5", expectedOutput: "42" },
      { stdin: "20", expectedOutput: "564120378" }
    ]
  },
  "java-func-coin-change-ways": {
    ref: `    public static long coinCombinations(int[] coins, int amount) {
        long MOD = 1000000007L;
        long[] dp = new long[amount + 1];
        dp[0] = 1;
        for (int c : coins) {
            for (int s = c; s <= amount; s++) {
                dp[s] = (dp[s] + dp[s - c]) % MOD;
            }
        }
        return dp[amount];
    }`,
    hidden: [
      { stdin: "3\n1 2 5\n0", expectedOutput: "1" },
      { stdin: "2\n3 5\n1", expectedOutput: "0" },
      { stdin: "3\n1 2 3\n4", expectedOutput: "4" },
      { stdin: "1\n10\n10", expectedOutput: "1" },
      { stdin: "4\n1 2 5 10\n100", expectedOutput: "2156" }
    ]
  },
  "java-func-generate-valid-parens": {
    ref: `    private static void dfs(int open, int close, int n, StringBuilder cur, List<String> out) {
        if (cur.length() == 2 * n) { out.add(cur.toString()); return; }
        if (open < n) {
            cur.append('(');
            dfs(open + 1, close, n, cur, out);
            cur.deleteCharAt(cur.length() - 1);
        }
        if (close < open) {
            cur.append(')');
            dfs(open, close + 1, n, cur, out);
            cur.deleteCharAt(cur.length() - 1);
        }
    }
    public static List<String> generateParentheses(int n) {
        List<String> out = new ArrayList<>();
        if (n == 0) return out;
        dfs(0, 0, n, new StringBuilder(), out);
        return out;
    }`,
    hidden: [
      { stdin: "0", expectedOutput: "EMPTY" },
      { stdin: "3", expectedOutput: "((())) (()()) (())() ()(()) ()()()" },
      { stdin: "1", expectedOutput: "()" },
      { stdin: "2", expectedOutput: "(()) ()()" },
      { stdin: "4", expectedOutput: "(((()))) ((()())) ((())()) ((()))() (()(())) (()()()) (()())() (())(()) (())()() ()((())) ()(()()) ()(())() ()()(()) ()()()()" }
    ]
  },
  "java-func-generate-subsets-sum": {
    ref: `    public static long countSubseqWithSum(int[] nums, int target) {
        long MOD = 1000000007L;
        long[] dp = new long[target + 1];
        dp[0] = 1;
        for (int x : nums) {
            for (int s = target; s >= x; s--) {
                dp[s] = (dp[s] + dp[s - x]) % MOD;
            }
        }
        return dp[target];
    }`,
    hidden: [
      { stdin: "0\n0", expectedOutput: "1" },
      { stdin: "1\n0\n0", expectedOutput: "2" },
      { stdin: "4\n1 1 1 1\n2", expectedOutput: "6" },
      { stdin: "3\n2 3 5\n5", expectedOutput: "2" },
      { stdin: "3\n10 20 30\n5", expectedOutput: "0" }
    ]
  },
  "java-func-edit-distance": {
    ref: `    public static int editDistance(String w1, String w2) {
        int m = w1.length(), n = w2.length();
        int[][] dp = new int[m + 1][n + 1];
        for (int i = 0; i <= m; i++) dp[i][0] = i;
        for (int j = 0; j <= n; j++) dp[0][j] = j;
        for (int i = 1; i <= m; i++) {
            for (int j = 1; j <= n; j++) {
                if (w1.charAt(i - 1) == w2.charAt(j - 1)) dp[i][j] = dp[i - 1][j - 1];
                else dp[i][j] = 1 + Math.min(dp[i - 1][j - 1], Math.min(dp[i - 1][j], dp[i][j - 1]));
            }
        }
        return dp[m][n];
    }`,
    hidden: [
      { stdin: "\n", expectedOutput: "0" },
      { stdin: "a\n", expectedOutput: "1" },
      { stdin: "\nabc", expectedOutput: "3" },
      { stdin: "intention\nexecution", expectedOutput: "5" },
      { stdin: "kitten\nsitting", expectedOutput: "3" }
    ]
  },
  "java-func-decode-ways": {
    ref: `    public static long decodeWays(String s) {
        long MOD = 1000000007L;
        if (s.isEmpty() || s.charAt(0) == '0') return 0;
        int n = s.length();
        long[] dp = new long[n + 1];
        dp[0] = 1;
        dp[1] = 1;
        for (int i = 2; i <= n; i++) {
            if (s.charAt(i - 1) != '0') dp[i] = (dp[i] + dp[i - 1]) % MOD;
            int two = Integer.parseInt(s.substring(i - 2, i));
            if (two >= 10 && two <= 26) dp[i] = (dp[i] + dp[i - 2]) % MOD;
        }
        return dp[n];
    }`,
    hidden: [
      { stdin: "12", expectedOutput: "2" },
      { stdin: "10", expectedOutput: "1" },
      { stdin: "100", expectedOutput: "0" },
      { stdin: "11106", expectedOutput: "2" },
      { stdin: "2611055971756562", expectedOutput: "4" }
    ]
  },
  "java-func-unique-grid-paths": {
    ref: `    public static long uniquePaths(int m, int n) {
        long MOD = 1000000007L;
        long[] dp = new long[n];
        Arrays.fill(dp, 1);
        for (int i = 1; i < m; i++) {
            for (int j = 1; j < n; j++) {
                dp[j] = (dp[j] + dp[j - 1]) % MOD;
            }
        }
        return dp[n - 1];
    }`,
    hidden: [
      { stdin: "1 1", expectedOutput: "1" },
      { stdin: "3 2", expectedOutput: "3" },
      { stdin: "3 3", expectedOutput: "6" },
      { stdin: "10 10", expectedOutput: "48620" },
      { stdin: "50 50", expectedOutput: "267422234" }
    ]
  },
  "java-func-house-robber": {
    ref: `    public static long maxNonAdjacentSum(int[] nums) {
        long prev2 = 0, prev1 = 0;
        for (int x : nums) {
            long cur = Math.max(prev1, prev2 + x);
            prev2 = prev1;
            prev1 = cur;
        }
        return prev1;
    }`,
    hidden: [
      { stdin: "0", expectedOutput: "0" },
      { stdin: "4\n1 2 3 1", expectedOutput: "4" },
      { stdin: "2\n5 1", expectedOutput: "5" },
      { stdin: "5\n0 0 0 0 0", expectedOutput: "0" },
      { stdin: "6\n5 5 10 100 10 5", expectedOutput: "110" }
    ]
  }
};

export const JAVA_PRIV_1 = Object.fromEntries(
  JAVA_PACK_1.map((q) => {
    const s = SOLS[q.id];
    return [q.id, buildServerDriver(q, s.ref, s.hidden)];
  })
);
