// ==============================================================================
// SERVER-ONLY Private Bank for C Pack (39 Questions)
// ==============================================================================

import { C_PACK } from "../../src/data/packs/cPack.js";
import { buildServerDriver } from "../../src/data/packs/driverBuilders.js";

const SOLS = {
  // --- 1. C Fundamentals & Loops ---
  "c-fun-digital-root": {
    ref: `int digitalRoot(long long n) {
    return n == 0 ? 0 : (int)(1 + (n - 1) % 9);
}`,
    hidden: [
      { stdin: "9", expectedOutput: "9" },
      { stdin: "999999999999", expectedOutput: "9" },
      { stdin: "12345", expectedOutput: "6" },
      { stdin: "100", expectedOutput: "1" },
      { stdin: "987654321", expectedOutput: "9" }
    ]
  },
  "c-fun-gcd": {
    ref: `long long gcd(long long a, long long b) {
    while (b) { long long t = a % b; a = b; b = t; }
    return a;
}`,
    hidden: [
      { stdin: "1 1", expectedOutput: "1" },
      { stdin: "15 15", expectedOutput: "15" },
      { stdin: "100 25", expectedOutput: "25" },
      { stdin: "48 180", expectedOutput: "12" },
      { stdin: "999983 2", expectedOutput: "1" }
    ]
  },
  "c-fun-is-prime": {
    ref: `int isPrime(long long n) {
    if (n < 2) return 0;
    if (n < 4) return 1;
    if (n % 2 == 0 || n % 3 == 0) return 0;
    for (long long i = 5; i * i <= n; i += 6) {
        if (n % i == 0 || n % (i + 2) == 0) return 0;
    }
    return 1;
}`,
    hidden: [
      { stdin: "-7", expectedOutput: "false" },
      { stdin: "0", expectedOutput: "false" },
      { stdin: "2", expectedOutput: "true" },
      { stdin: "999983", expectedOutput: "true" },
      { stdin: "1000001", expectedOutput: "false" }
    ]
  },
  "c-fun-count-bits": {
    ref: `int countSetBits(long long n) {
    int c = 0;
    while (n > 0) { n &= (n - 1); c++; }
    return c;
}`,
    hidden: [
      { stdin: "1", expectedOutput: "1" },
      { stdin: "15", expectedOutput: "4" },
      { stdin: "1024", expectedOutput: "1" },
      { stdin: "2147483647", expectedOutput: "31" },
      { stdin: "255", expectedOutput: "8" }
    ]
  },
  "c-fun-reverse-int": {
    ref: `int reverseInt32(long long n) {
    long long rev = 0;
    int sign = n < 0 ? -1 : 1;
    long long x = n < 0 ? -n : n;
    while (x > 0) {
        rev = rev * 10 + (x % 10);
        x /= 10;
    }
    rev *= sign;
    if (rev < INT_MIN || rev > INT_MAX) return 0;
    return (int)rev;
}`,
    hidden: [
      { stdin: "0", expectedOutput: "0" },
      { stdin: "123", expectedOutput: "321" },
      { stdin: "-2147483648", expectedOutput: "0" },
      { stdin: "-123456", expectedOutput: "-654321" },
      { stdin: "1000", expectedOutput: "1" }
    ]
  },
  "c-fun-fibonacci": {
    ref: `long long fibMod(long long n) {
    const long long MOD = 1000000007LL;
    if (n <= 1) return n;
    long long a = 0, b = 1;
    for (long long i = 2; i <= n; i++) {
        long long c = (a + b) % MOD;
        a = b; b = c;
    }
    return b;
}`,
    hidden: [
      { stdin: "0", expectedOutput: "0" },
      { stdin: "1", expectedOutput: "1" },
      { stdin: "2", expectedOutput: "1" },
      { stdin: "50", expectedOutput: "586268941" },
      { stdin: "1000", expectedOutput: "517691607" }
    ]
  },
  "c-fun-power-mod": {
    ref: `long long modPow(long long a, long long b) {
    const long long MOD = 1000000007LL;
    long long base = ((a % MOD) + MOD) % MOD, ans = 1;
    while (b > 0) {
        if (b & 1LL) ans = (ans * base) % MOD;
        base = (base * base) % MOD;
        b >>= 1LL;
    }
    return ans;
}`,
    hidden: [
      { stdin: "0 0", expectedOutput: "1" },
      { stdin: "0 5", expectedOutput: "0" },
      { stdin: "2 1000000000", expectedOutput: "140625001" },
      { stdin: "1000000006 2", expectedOutput: "1" },
      { stdin: "3 0", expectedOutput: "1" }
    ]
  },
  "c-fun-trailing-zeros": {
    ref: `long long trailingZeros(long long n) {
    long long ans = 0;
    while (n >= 5) { n /= 5; ans += n; }
    return ans;
}`,
    hidden: [
      { stdin: "0", expectedOutput: "0" },
      { stdin: "5", expectedOutput: "1" },
      { stdin: "100", expectedOutput: "24" },
      { stdin: "1000", expectedOutput: "249" },
      { stdin: "1000000000", expectedOutput: "249999998" }
    ]
  },
  "c-fun-sieve-primes": {
    ref: `int countPrimes(long long n) {
    if (n < 3) return 0;
    char *p = (char *)malloc((size_t)n);
    memset(p, 1, (size_t)n);
    p[0] = p[1] = 0;
    for (long long i = 2; i * i < n; i++) {
        if (p[i]) for (long long j = i * i; j < n; j += i) p[j] = 0;
    }
    int cnt = 0;
    for (long long i = 2; i < n; i++) cnt += p[i];
    free(p);
    return cnt;
}`,
    hidden: [
      { stdin: "0", expectedOutput: "0" },
      { stdin: "3", expectedOutput: "1" },
      { stdin: "100", expectedOutput: "25" },
      { stdin: "1000", expectedOutput: "168" },
      { stdin: "10000", expectedOutput: "1229" }
    ]
  },
  "c-fun-josephus": {
    ref: `long long josephus(long long n, long long k) {
    long long ans = 0;
    for (long long i = 2; i <= n; i++) ans = (ans + k) % i;
    return ans + 1;
}`,
    hidden: [
      { stdin: "1 5", expectedOutput: "1" },
      { stdin: "7 3", expectedOutput: "4" },
      { stdin: "10 1", expectedOutput: "10" },
      { stdin: "41 2", expectedOutput: "19" },
      { stdin: "1000 7", expectedOutput: "404" }
    ]
  },

  // --- 2. Arrays & Matrices ---
  "c-arr-second-largest": {
    ref: `int secondLargest(const int *arr, int n) {
    int h1 = 0, h2 = 0, m1 = 0, m2 = 0;
    for (int i = 0; i < n; i++) {
        int x = arr[i];
        if (!h1 || x > m1) {
            if (h1) { m2 = m1; h2 = 1; }
            m1 = x; h1 = 1;
        } else if (x < m1 && (!h2 || x > m2)) {
            m2 = x; h2 = 1;
        }
    }
    return h2 ? m2 : -1;
}`,
    hidden: [
      { stdin: "0", expectedOutput: "-1" },
      { stdin: "1\n9", expectedOutput: "-1" },
      { stdin: "4\n-5 -2 -2 -10", expectedOutput: "-5" },
      { stdin: "4\n1 2 3 4", expectedOutput: "3" },
      { stdin: "5\n50 50 49 49 1", expectedOutput: "49" }
    ]
  },
  "c-arr-rotate-right": {
    ref: `static void revSeg(int *a, int l, int r) {
    while (l < r) { int t = a[l]; a[l++] = a[r]; a[r--] = t; }
}
void rotateRight(int *arr, int n, int k) {
    if (n <= 1) return;
    k = ((k % n) + n) % n;
    if (k == 0) return;
    revSeg(arr, 0, n - 1);
    revSeg(arr, 0, k - 1);
    revSeg(arr, k, n - 1);
}`,
    hidden: [
      { stdin: "0\n3", expectedOutput: "EMPTY" },
      { stdin: "1\n42\n99", expectedOutput: "42" },
      { stdin: "4\n1 2 3 4\n0", expectedOutput: "1 2 3 4" },
      { stdin: "4\n1 2 3 4\n5", expectedOutput: "4 1 2 3" },
      { stdin: "5\n-1 -2 3 4 5\n3", expectedOutput: "3 4 5 -1 -2" }
    ]
  },
  "c-arr-move-zeros": {
    ref: `void moveZeros(int *arr, int n) {
    int w = 0;
    for (int i = 0; i < n; i++) if (arr[i] != 0) arr[w++] = arr[i];
    while (w < n) arr[w++] = 0;
}`,
    hidden: [
      { stdin: "0", expectedOutput: "EMPTY" },
      { stdin: "1\n0", expectedOutput: "0" },
      { stdin: "4\n1 2 3 4", expectedOutput: "1 2 3 4" },
      { stdin: "5\n0 -1 0 2 0", expectedOutput: "-1 2 0 0 0" },
      { stdin: "3\n0 0 5", expectedOutput: "5 0 0" }
    ]
  },
  "c-arr-dedup-sorted": {
    ref: `int removeDuplicates(int *arr, int n) {
    if (n == 0) return 0;
    int w = 1;
    for (int i = 1; i < n; i++) if (arr[i] != arr[i - 1]) arr[w++] = arr[i];
    return w;
}`,
    hidden: [
      { stdin: "1\n7", expectedOutput: "7" },
      { stdin: "4\n5 5 5 5", expectedOutput: "5" },
      { stdin: "5\n-3 -3 -1 0 0", expectedOutput: "-3 -1 0" },
      { stdin: "4\n1 2 3 4", expectedOutput: "1 2 3 4" },
      { stdin: "6\n-10 -10 10 10 20 20", expectedOutput: "-10 10 20" }
    ]
  },
  "c-arr-max-subarray": {
    ref: `long long maxSubArray(const int *arr, int n) {
    long long cur = arr[0], best = arr[0];
    for (int i = 1; i < n; i++) {
        cur = (cur + arr[i] > arr[i]) ? cur + arr[i] : arr[i];
        if (cur > best) best = cur;
    }
    return best;
}`,
    hidden: [
      { stdin: "1\n-7", expectedOutput: "-7" },
      { stdin: "1\n42", expectedOutput: "42" },
      { stdin: "4\n1 2 3 4", expectedOutput: "10" },
      { stdin: "5\n5 -9 6 1 -2", expectedOutput: "7" },
      { stdin: "6\n0 0 -1 0 0 0", expectedOutput: "0" }
    ]
  },
  "c-arr-majority": {
    ref: `int majorityElement(const int *arr, int n) {
    int cand = arr[0], cnt = 0;
    for (int i = 0; i < n; i++) {
        if (cnt == 0) cand = arr[i];
        cnt += (arr[i] == cand) ? 1 : -1;
    }
    return cand;
}`,
    hidden: [
      { stdin: "1\n99", expectedOutput: "99" },
      { stdin: "5\n-1 -1 2 -1 3", expectedOutput: "-1" },
      { stdin: "3\n0 0 1", expectedOutput: "0" },
      { stdin: "5\n5 4 5 4 5", expectedOutput: "5" },
      { stdin: "4\n7 7 7 1", expectedOutput: "7" }
    ]
  },
  "c-arr-equilibrium": {
    ref: `int pivotIndex(const int *arr, int n) {
    long long total = 0, left = 0;
    for (int i = 0; i < n; i++) total += arr[i];
    for (int i = 0; i < n; i++) {
        if (left == total - left - arr[i]) return i;
        left += arr[i];
    }
    return -1;
}`,
    hidden: [
      { stdin: "0", expectedOutput: "-1" },
      { stdin: "1\n0", expectedOutput: "0" },
      { stdin: "3\n2 1 -1", expectedOutput: "0" },
      { stdin: "4\n-1 -1 -1 0", expectedOutput: "1" },
      { stdin: "5\n1 2 0 2 1", expectedOutput: "2" }
    ]
  },
  "c-arr-matrix-diag-sum": {
    ref: `long long diagonalSum(const int *flat, int r, int c) {
    long long s = 0;
    for (int i = 0; i < r; i++) {
        s += flat[i * c + i];
        if (i != r - 1 - i) s += flat[i * c + (r - 1 - i)];
    }
    return s;
}`,
    hidden: [
      { stdin: "0 0", expectedOutput: "0" },
      { stdin: "1 1\n9", expectedOutput: "9" },
      { stdin: "3 3\n1 1 1\n1 1 1\n1 1 1", expectedOutput: "5" },
      { stdin: "4 4\n1 0 0 2\n0 3 4 0\n0 5 6 0\n7 0 0 8", expectedOutput: "36" },
      { stdin: "2 2\n-5 5\n5 -5", expectedOutput: "0" }
    ]
  },
  "c-arr-trap-water": {
    ref: `long long trapWater(const int *arr, int n) {
    int l = 0, r = n - 1;
    long long lm = 0, rm = 0, total = 0;
    while (l < r) {
        if (arr[l] < arr[r]) {
            if (arr[l] > lm) lm = arr[l];
            total += lm - arr[l++];
        } else {
            if (arr[r] > rm) rm = arr[r];
            total += rm - arr[r--];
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

  // --- 3. Strings & Characters ---
  "c-str-reverse-inplace": {
    ref: `void reverseString(char *s) {
    int l = 0, r = (int)strlen(s) - 1;
    while (l < r) { char t = s[l]; s[l++] = s[r]; s[r--] = t; }
}`,
    hidden: [
      { stdin: "", expectedOutput: "" },
      { stdin: "a", expectedOutput: "a" },
      { stdin: "racecar", expectedOutput: "racecar" },
      { stdin: "12 34", expectedOutput: "43 21" },
      { stdin: "hello", expectedOutput: "olleh" }
    ]
  },
  "c-str-alpha-palindrome": {
    ref: `int isAlphaPalindrome(const char *s) {
    int l = 0, r = (int)strlen(s) - 1;
    while (l < r) {
        while (l < r && !isalnum((unsigned char)s[l])) l++;
        while (l < r && !isalnum((unsigned char)s[r])) r--;
        if (tolower((unsigned char)s[l]) != tolower((unsigned char)s[r])) return 0;
        l++; r--;
    }
    return 1;
}`,
    hidden: [
      { stdin: "", expectedOutput: "true" },
      { stdin: "   !@#", expectedOutput: "true" },
      { stdin: "12321", expectedOutput: "true" },
      { stdin: "0P", expectedOutput: "false" },
      { stdin: "No lemon, no melon!", expectedOutput: "true" }
    ]
  },
  "c-str-valid-anagram": {
    ref: `int isAnagram(const char *a, const char *b) {
    if (strlen(a) != strlen(b)) return 0;
    int cnt[256] = {0};
    for (size_t i = 0; a[i]; i++) cnt[(unsigned char)a[i]]++;
    for (size_t i = 0; b[i]; i++) if (--cnt[(unsigned char)b[i]] < 0) return 0;
    return 1;
}`,
    hidden: [
      { stdin: "listen silent", expectedOutput: "true" },
      { stdin: "a ab", expectedOutput: "false" },
      { stdin: "aabb abab", expectedOutput: "true" },
      { stdin: "aa bb", expectedOutput: "false" },
      { stdin: "x x", expectedOutput: "true" }
    ]
  },
  "c-str-word-count": {
    ref: `int countWords(const char *s) {
    int count = 0, inWord = 0;
    for (size_t i = 0; s[i]; i++) {
        if (isspace((unsigned char)s[i])) inWord = 0;
        else if (!inWord) { inWord = 1; count++; }
    }
    return count;
}`,
    hidden: [
      { stdin: "", expectedOutput: "0" },
      { stdin: "single", expectedOutput: "1" },
      { stdin: "one  two   three    four", expectedOutput: "4" },
      { stdin: "a b c d e", expectedOutput: "5" },
      { stdin: "  padded ", expectedOutput: "1" }
    ]
  },
  "c-str-first-unique": {
    ref: `int firstUniqueChar(const char *s) {
    int cnt[256] = {0};
    for (size_t i = 0; s[i]; i++) cnt[(unsigned char)s[i]]++;
    for (size_t i = 0; s[i]; i++) if (cnt[(unsigned char)s[i]] == 1) return (int)i;
    return -1;
}`,
    hidden: [
      { stdin: "z", expectedOutput: "0" },
      { stdin: "loveleetcode", expectedOutput: "2" },
      { stdin: "zz", expectedOutput: "-1" },
      { stdin: "aabbc", expectedOutput: "4" },
      { stdin: "abcabc", expectedOutput: "-1" }
    ]
  },
  "c-str-is-rotation": {
    ref: `int isRotation(const char *a, const char *b) {
    size_t la = strlen(a), lb = strlen(b);
    if (la != lb) return 0;
    char *dbl = (char *)malloc(2 * la + 1);
    memcpy(dbl, a, la);
    memcpy(dbl + la, a, la);
    dbl[2 * la] = '\\0';
    int ok = strstr(dbl, b) != NULL;
    free(dbl);
    return ok;
}`,
    hidden: [
      { stdin: "a a", expectedOutput: "true" },
      { stdin: "ab a", expectedOutput: "false" },
      { stdin: "waterbottle erbottlewat", expectedOutput: "true" },
      { stdin: "abcd acbd", expectedOutput: "false" },
      { stdin: "zz zz", expectedOutput: "true" }
    ]
  },
  "c-str-atoi-strict": {
    ref: `int myAtoi(const char *s) {
    int i = 0;
    while (s[i] == ' ') i++;
    int sign = 1;
    if (s[i] == '+' || s[i] == '-') { if (s[i] == '-') sign = -1; i++; }
    long long val = 0;
    while (isdigit((unsigned char)s[i])) {
        val = val * 10 + (s[i] - '0');
        if (sign * val > INT_MAX) return INT_MAX;
        if (sign * val < INT_MIN) return INT_MIN;
        i++;
    }
    return (int)(sign * val);
}`,
    hidden: [
      { stdin: "", expectedOutput: "0" },
      { stdin: "   +007", expectedOutput: "7" },
      { stdin: "-91283472332", expectedOutput: "-2147483648" },
      { stdin: "91283472332", expectedOutput: "2147483647" },
      { stdin: "4193 with words", expectedOutput: "4193" }
    ]
  },
  "c-str-longest-unique": {
    ref: `int lengthOfLongestSubstring(const char *s) {
    int last[256];
    for (int i = 0; i < 256; i++) last[i] = -1;
    int l = 0, best = 0;
    for (int r = 0; s[r]; r++) {
        unsigned char c = (unsigned char)s[r];
        if (last[c] >= l) l = last[c] + 1;
        last[c] = r;
        if (r - l + 1 > best) best = r - l + 1;
    }
    return best;
}`,
    hidden: [
      { stdin: "", expectedOutput: "0" },
      { stdin: " ", expectedOutput: "1" },
      { stdin: "pwwkew", expectedOutput: "3" },
      { stdin: "abcdef", expectedOutput: "6" },
      { stdin: "abba", expectedOutput: "2" }
    ]
  },
  "c-str-balanced-brackets": {
    ref: `int isBalanced(const char *s) {
    size_t n = strlen(s);
    char *st = (char *)malloc(n + 1);
    size_t top = 0;
    int ok = 1;
    for (size_t i = 0; i < n; i++) {
        char c = s[i];
        if (c == '(') st[top++] = ')';
        else if (c == '[') st[top++] = ']';
        else if (c == '{') st[top++] = '}';
        else if (top == 0 || st[--top] != c) { ok = 0; break; }
    }
    if (top != 0) ok = 0;
    free(st);
    return ok;
}`,
    hidden: [
      { stdin: "", expectedOutput: "true" },
      { stdin: "(((", expectedOutput: "false" },
      { stdin: "]", expectedOutput: "false" },
      { stdin: "{[()]}", expectedOutput: "true" },
      { stdin: "(]", expectedOutput: "false" }
    ]
  },
  "c-str-edit-distance": {
    ref: `int editDistance(const char *a, const char *b) {
    int m = (int)strlen(a), n = (int)strlen(b);
    int *dp = (int *)malloc((size_t)(n + 1) * sizeof(int));
    for (int j = 0; j <= n; j++) dp[j] = j;
    for (int i = 1; i <= m; i++) {
        int prev = dp[0];
        dp[0] = i;
        for (int j = 1; j <= n; j++) {
            int cur = dp[j];
            if (a[i - 1] == b[j - 1]) dp[j] = prev;
            else {
                int mn = prev < dp[j] ? prev : dp[j];
                if (dp[j - 1] < mn) mn = dp[j - 1];
                dp[j] = 1 + mn;
            }
            prev = cur;
        }
    }
    int ans = dp[n];
    free(dp);
    return ans;
}`,
    hidden: [
      { stdin: "abc abc", expectedOutput: "0" },
      { stdin: "a b", expectedOutput: "1" },
      { stdin: "kitten sitting", expectedOutput: "3" },
      { stdin: "sunday saturday", expectedOutput: "3" },
      { stdin: "ab acd", expectedOutput: "2" }
    ]
  },

  // --- 4. Pointers, Searching & Sorting ---
  "c-ptr-binary-search": {
    ref: `int binarySearch(const int *arr, int n, int target) {
    int lo = 0, hi = n - 1;
    while (lo <= hi) {
        int mid = lo + (hi - lo) / 2;
        if (arr[mid] == target) return mid;
        if (arr[mid] < target) lo = mid + 1; else hi = mid - 1;
    }
    return -1;
}`,
    hidden: [
      { stdin: "0\n4", expectedOutput: "-1" },
      { stdin: "1\n7\n7", expectedOutput: "0" },
      { stdin: "4\n-5 -2 0 9\n-5", expectedOutput: "0" },
      { stdin: "4\n-5 -2 0 9\n9", expectedOutput: "3" },
      { stdin: "4\n-5 -2 0 9\n1", expectedOutput: "-1" }
    ]
  },
  "c-ptr-two-sum-sorted": {
    ref: `void twoSumSorted(const int *arr, int n, int target, int *out1, int *out2) {
    int l = 0, r = n - 1;
    while (l < r) {
        int s = arr[l] + arr[r];
        if (s == target) { *out1 = l; *out2 = r; return; }
        if (s < target) l++; else r--;
    }
    *out1 = -1; *out2 = -1;
}`,
    hidden: [
      { stdin: "0\n5", expectedOutput: "-1 -1" },
      { stdin: "2\n-1 0\n-1", expectedOutput: "0 1" },
      { stdin: "5\n-5 -2 0 3 8\n1", expectedOutput: "1 3" },
      { stdin: "4\n1 5 5 9\n10", expectedOutput: "0 3" },
      { stdin: "1\n5\n10", expectedOutput: "-1 -1" }
    ]
  },
  "c-ptr-count-occurrences": {
    ref: `static int lowerB(const int *a, int n, int t) {
    int lo = 0, hi = n;
    while (lo < hi) { int m = lo + (hi - lo) / 2; if (a[m] < t) lo = m + 1; else hi = m; }
    return lo;
}
int countSorted(const int *arr, int n, int target) {
    int l = lowerB(arr, n, target);
    int r = lowerB(arr, n, target + 1);
    return r - l;
}`,
    hidden: [
      { stdin: "0\n3", expectedOutput: "0" },
      { stdin: "5\n4 4 4 4 4\n4", expectedOutput: "5" },
      { stdin: "4\n1 2 3 4\n1", expectedOutput: "1" },
      { stdin: "4\n-5 -5 0 2\n-5", expectedOutput: "2" },
      { stdin: "3\n1 2 3\n-1", expectedOutput: "0" }
    ]
  },
  "c-ptr-dutch-flag": {
    ref: `void sort012(int *arr, int n) {
    int l = 0, m = 0, h = n - 1;
    while (m <= h) {
        if (arr[m] == 0) { int t = arr[l]; arr[l++] = arr[m]; arr[m++] = t; }
        else if (arr[m] == 1) m++;
        else { int t = arr[m]; arr[m] = arr[h]; arr[h--] = t; }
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
  "c-ptr-merge-sort": {
    ref: `static int cmpInt(const void *a, const void *b) {
    int x = *(const int *)a, y = *(const int *)b;
    return (x > y) - (x < y);
}
void sortArray(int *arr, int n) {
    if (n > 1) qsort(arr, (size_t)n, sizeof(int), cmpInt);
}`,
    hidden: [
      { stdin: "1\n7", expectedOutput: "7" },
      { stdin: "4\n4 3 2 1", expectedOutput: "1 2 3 4" },
      { stdin: "5\n-5 0 -10 2 2", expectedOutput: "-10 -5 0 2 2" },
      { stdin: "3\n9 9 9", expectedOutput: "9 9 9" },
      { stdin: "6\n3 -1 4 1 -5 9", expectedOutput: "-5 -1 1 3 4 9" }
    ]
  },
  "c-ptr-rotated-search": {
    ref: `int searchRotated(const int *arr, int n, int target) {
    int lo = 0, hi = n - 1;
    while (lo <= hi) {
        int mid = lo + (hi - lo) / 2;
        if (arr[mid] == target) return mid;
        if (arr[lo] <= arr[mid]) {
            if (arr[lo] <= target && target < arr[mid]) hi = mid - 1;
            else lo = mid + 1;
        } else {
            if (arr[mid] < target && target <= arr[hi]) lo = mid + 1;
            else hi = mid - 1;
        }
    }
    return -1;
}`,
    hidden: [
      { stdin: "0\n1", expectedOutput: "-1" },
      { stdin: "1\n1\n1", expectedOutput: "0" },
      { stdin: "2\n3 1\n1", expectedOutput: "1" },
      { stdin: "5\n5 1 2 3 4\n5", expectedOutput: "0" },
      { stdin: "5\n5 1 2 3 4\n4", expectedOutput: "4" }
    ]
  },
  "c-ptr-mountain-peak": {
    ref: `int peakIndex(const int *arr, int n) {
    int lo = 0, hi = n - 1;
    while (lo < hi) {
        int mid = lo + (hi - lo) / 2;
        if (arr[mid] < arr[mid + 1]) lo = mid + 1; else hi = mid;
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
  "c-ptr-koko-bananas": {
    ref: `int minEatingSpeed(const int *piles, int n, int h) {
    int lo = 1, hi = 1;
    for (int i = 0; i < n; i++) if (piles[i] > hi) hi = piles[i];
    while (lo < hi) {
        int mid = lo + (hi - lo) / 2;
        long long hrs = 0;
        for (int i = 0; i < n; i++) hrs += (piles[i] + (long long)mid - 1) / mid;
        if (hrs <= h) hi = mid; else lo = mid + 1;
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
  "c-ptr-container-water": {
    ref: `long long maxArea(const int *arr, int n) {
    int l = 0, r = n - 1;
    long long best = 0;
    while (l < r) {
        long long h = arr[l] < arr[r] ? arr[l] : arr[r];
        long long area = (long long)(r - l) * h;
        if (area > best) best = area;
        if (arr[l] < arr[r]) l++; else r--;
    }
    return best;
}`,
    hidden: [
      { stdin: "0", expectedOutput: "0" },
      { stdin: "1\n9", expectedOutput: "0" },
      { stdin: "5\n4 3 2 1 4", expectedOutput: "16" },
      { stdin: "4\n0 0 0 0", expectedOutput: "0" },
      { stdin: "4\n1 10 10 1", expectedOutput: "10" }
    ]
  },
  "c-ptr-count-inversions": {
    ref: `static long long mergeSortInv(int *a, int *t, int l, int r) {
    if (l >= r) return 0;
    int m = l + (r - l) / 2;
    long long inv = mergeSortInv(a, t, l, m) + mergeSortInv(a, t, m + 1, r);
    int i = l, j = m + 1, k = l;
    while (i <= m && j <= r) {
        if (a[i] <= a[j]) t[k++] = a[i++];
        else { inv += (m - i + 1); t[k++] = a[j++]; }
    }
    while (i <= m) t[k++] = a[i++];
    while (j <= r) t[k++] = a[j++];
    for (int x = l; x <= r; x++) a[x] = t[x];
    return inv;
}
long long countInversions(const int *arr, int n) {
    if (n < 2) return 0;
    int *copy = (int *)malloc((size_t)n * sizeof(int));
    int *tmp = (int *)malloc((size_t)n * sizeof(int));
    memcpy(copy, arr, (size_t)n * sizeof(int));
    long long ans = mergeSortInv(copy, tmp, 0, n - 1);
    free(copy); free(tmp);
    return ans;
}`,
    hidden: [
      { stdin: "0", expectedOutput: "0" },
      { stdin: "1\n10", expectedOutput: "0" },
      { stdin: "5\n1 2 3 4 5", expectedOutput: "0" },
      { stdin: "5\n5 5 2 2 1", expectedOutput: "8" },
      { stdin: "6\n8 4 2 1 3 0", expectedOutput: "13" }
    ]
  }
};

export const C_PRIV = Object.fromEntries(
  C_PACK.map((q) => {
    const s = SOLS[q.id];
    return [q.id, buildServerDriver(q, s.ref, s.hidden)];
  })
);
