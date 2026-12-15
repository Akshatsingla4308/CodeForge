// ==============================================================================
// SERVER-ONLY Private Bank for Python Pack (64 Questions)
// ==============================================================================

import { PYTHON_PACK } from "../../src/data/packs/pythonPack.js";
import { buildServerDriver } from "../../src/data/packs/driverBuilders.js";

const SOLS = {
  // --- 1. Python Fundamentals ---
  "py-fun-digital-root": {
    ref: `def digital_root(n):
    return 0 if n == 0 else 1 + (n - 1) % 9`,
    hidden: [
      { stdin: "9", expectedOutput: "9" },
      { stdin: "999999999999", expectedOutput: "9" },
      { stdin: "12345", expectedOutput: "6" },
      { stdin: "100", expectedOutput: "1" },
      { stdin: "987654321", expectedOutput: "9" }
    ]
  },
  "py-fun-collatz-steps": {
    ref: `def collatz_steps(n):
    steps = 0
    while n > 1:
        n = n // 2 if n % 2 == 0 else 3 * n + 1
        steps += 1
    return steps`,
    hidden: [
      { stdin: "2", expectedOutput: "1" },
      { stdin: "3", expectedOutput: "7" },
      { stdin: "19", expectedOutput: "20" },
      { stdin: "27", expectedOutput: "111" },
      { stdin: "16", expectedOutput: "4" }
    ]
  },
  "py-fun-gcd-lcm": {
    ref: `def gcd_lcm(a, b):
    g = math.gcd(a, b)
    return [g, (a // g) * b]`,
    hidden: [
      { stdin: "1 1", expectedOutput: "1 1" },
      { stdin: "15 15", expectedOutput: "15 15" },
      { stdin: "100 25", expectedOutput: "25 100" },
      { stdin: "999983 2", expectedOutput: "1 1999966" },
      { stdin: "48 180", expectedOutput: "12 720" }
    ]
  },
  "py-fun-is-prime": {
    ref: `def is_prime(n):
    if n < 2:
        return False
    if n < 4:
        return True
    if n % 2 == 0 or n % 3 == 0:
        return False
    i = 5
    while i * i <= n:
        if n % i == 0 or n % (i + 2) == 0:
            return False
        i += 6
    return True`,
    hidden: [
      { stdin: "-7", expectedOutput: "false" },
      { stdin: "0", expectedOutput: "false" },
      { stdin: "2", expectedOutput: "true" },
      { stdin: "999983", expectedOutput: "true" },
      { stdin: "1000001", expectedOutput: "false" }
    ]
  },
  "py-fun-power-mod": {
    ref: `def mod_pow(base, exp):
    return pow(base, exp, 1000000007)`,
    hidden: [
      { stdin: "0 0", expectedOutput: "1" },
      { stdin: "0 5", expectedOutput: "0" },
      { stdin: "2 1000000000", expectedOutput: "140625001" },
      { stdin: "1000000006 2", expectedOutput: "1" },
      { stdin: "5 13", expectedOutput: "220703118" }
    ]
  },
  "py-fun-count-set-bits": {
    ref: `def count_bits(n):
    return n.bit_count() if hasattr(n, "bit_count") else bin(n).count("1")`,
    hidden: [
      { stdin: "1", expectedOutput: "1" },
      { stdin: "15", expectedOutput: "4" },
      { stdin: "1024", expectedOutput: "1" },
      { stdin: "2147483647", expectedOutput: "31" },
      { stdin: "255", expectedOutput: "8" }
    ]
  },
  "py-fun-armstrong": {
    ref: `def is_narcissistic(n):
    if n < 0:
        return False
    s = str(n)
    k = len(s)
    return sum(int(c) ** k for c in s) == n`,
    hidden: [
      { stdin: "0", expectedOutput: "true" },
      { stdin: "9", expectedOutput: "true" },
      { stdin: "-153", expectedOutput: "false" },
      { stdin: "9474", expectedOutput: "true" },
      { stdin: "9475", expectedOutput: "false" }
    ]
  },
  "py-fun-fibonacci": {
    ref: `def fib_mod(n):
    MOD = 1000000007
    if n <= 1:
        return n
    a, b = 0, 1
    for _ in range(2, n + 1):
        a, b = b, (a + b) % MOD
    return b`,
    hidden: [
      { stdin: "1", expectedOutput: "1" },
      { stdin: "2", expectedOutput: "1" },
      { stdin: "50", expectedOutput: "586268941" },
      { stdin: "100", expectedOutput: "687995182" },
      { stdin: "1000", expectedOutput: "517691607" }
    ]
  },
  "py-fun-climbing-stairs": {
    ref: `def climb_ways(n):
    if n <= 1:
        return 1
    a, b = 1, 1
    for _ in range(2, n + 1):
        a, b = b, a + b
    return b`,
    hidden: [
      { stdin: "0", expectedOutput: "1" },
      { stdin: "1", expectedOutput: "1" },
      { stdin: "2", expectedOutput: "2" },
      { stdin: "10", expectedOutput: "89" },
      { stdin: "45", expectedOutput: "1836311903" }
    ]
  },
  "py-fun-trailing-zeros": {
    ref: `def trailing_zeros(n):
    ans = 0
    while n >= 5:
        n //= 5
        ans += n
    return ans`,
    hidden: [
      { stdin: "0", expectedOutput: "0" },
      { stdin: "5", expectedOutput: "1" },
      { stdin: "100", expectedOutput: "24" },
      { stdin: "1000", expectedOutput: "249" },
      { stdin: "1000000000", expectedOutput: "249999998" }
    ]
  },
  "py-fun-reverse-int-32": {
    ref: `def reverse_signed(x):
    sign = -1 if x < 0 else 1
    r = int(str(abs(x))[::-1]) * sign
    return r if -2147483648 <= r <= 2147483647 else 0`,
    hidden: [
      { stdin: "0", expectedOutput: "0" },
      { stdin: "123", expectedOutput: "321" },
      { stdin: "-2147483648", expectedOutput: "0" },
      { stdin: "-123456", expectedOutput: "-654321" },
      { stdin: "1000", expectedOutput: "1" }
    ]
  },
  "py-fun-sieve-count": {
    ref: `def count_primes(n):
    if n < 3:
        return 0
    sieve = bytearray([1]) * n
    sieve[0] = sieve[1] = 0
    for i in range(2, int(n ** 0.5) + 1):
        if sieve[i]:
            sieve[i * i:n:i] = bytearray(len(range(i * i, n, i)))
    return sum(sieve)`,
    hidden: [
      { stdin: "0", expectedOutput: "0" },
      { stdin: "3", expectedOutput: "1" },
      { stdin: "100", expectedOutput: "25" },
      { stdin: "1000", expectedOutput: "168" },
      { stdin: "10000", expectedOutput: "1229" }
    ]
  },
  "py-fun-josephus": {
    ref: `def josephus_winner(n, k):
    ans = 0
    for i in range(2, n + 1):
        ans = (ans + k) % i
    return ans + 1`,
    hidden: [
      { stdin: "1 5", expectedOutput: "1" },
      { stdin: "7 3", expectedOutput: "4" },
      { stdin: "10 1", expectedOutput: "10" },
      { stdin: "41 2", expectedOutput: "19" },
      { stdin: "1000 7", expectedOutput: "404" }
    ]
  },

  // --- 2. Lists & Matrices ---
  "py-lst-second-largest": {
    ref: `def second_largest(arr):
    vals = sorted(set(arr), reverse=True)
    return vals[1] if len(vals) >= 2 else -1`,
    hidden: [
      { stdin: "0", expectedOutput: "-1" },
      { stdin: "1\n9", expectedOutput: "-1" },
      { stdin: "4\n-5 -2 -2 -10", expectedOutput: "-5" },
      { stdin: "4\n1 2 3 4", expectedOutput: "3" },
      { stdin: "5\n50 50 49 49 1", expectedOutput: "49" }
    ]
  },
  "py-lst-rotate-right": {
    ref: `def rotate_right(arr, k):
    if not arr:
        return []
    k %= len(arr)
    return arr[-k:] + arr[:-k] if k else arr[:]`,
    hidden: [
      { stdin: "0\n3", expectedOutput: "EMPTY" },
      { stdin: "1\n42\n99", expectedOutput: "42" },
      { stdin: "4\n1 2 3 4\n0", expectedOutput: "1 2 3 4" },
      { stdin: "4\n1 2 3 4\n5", expectedOutput: "4 1 2 3" },
      { stdin: "5\n-1 -2 3 4 5\n3", expectedOutput: "3 4 5 -1 -2" }
    ]
  },
  "py-lst-move-zeros": {
    ref: `def move_zeros(arr):
    nz = [x for x in arr if x != 0]
    return nz + [0] * (len(arr) - len(nz))`,
    hidden: [
      { stdin: "0", expectedOutput: "EMPTY" },
      { stdin: "1\n0", expectedOutput: "0" },
      { stdin: "4\n1 2 3 4", expectedOutput: "1 2 3 4" },
      { stdin: "5\n0 -1 0 2 0", expectedOutput: "-1 2 0 0 0" },
      { stdin: "3\n0 0 5", expectedOutput: "5 0 0" }
    ]
  },
  "py-lst-missing-num": {
    ref: `def missing_number(arr):
    n = len(arr)
    return n * (n + 1) // 2 - sum(arr)`,
    hidden: [
      { stdin: "1\n0", expectedOutput: "1" },
      { stdin: "1\n1", expectedOutput: "0" },
      { stdin: "5\n5 4 3 1 0", expectedOutput: "2" },
      { stdin: "4\n0 1 2 3", expectedOutput: "4" },
      { stdin: "6\n6 2 0 4 1 3", expectedOutput: "5" }
    ]
  },
  "py-lst-max-subarray": {
    ref: `def max_subarray(arr):
    cur = best = arr[0]
    for x in arr[1:]:
        cur = max(x, cur + x)
        best = max(best, cur)
    return best`,
    hidden: [
      { stdin: "1\n-7", expectedOutput: "-7" },
      { stdin: "1\n42", expectedOutput: "42" },
      { stdin: "4\n1 2 3 4", expectedOutput: "10" },
      { stdin: "5\n5 -9 6 1 -2", expectedOutput: "7" },
      { stdin: "6\n0 0 -1 0 0 0", expectedOutput: "0" }
    ]
  },
  "py-lst-product-except-self": {
    ref: `def product_except_self(arr):
    n = len(arr)
    res = [1] * n
    p = 1
    for i in range(n):
        res[i] = p
        p *= arr[i]
    p = 1
    for i in range(n - 1, -1, -1):
        res[i] *= p
        p *= arr[i]
    return res`,
    hidden: [
      { stdin: "0", expectedOutput: "EMPTY" },
      { stdin: "1\n9", expectedOutput: "1" },
      { stdin: "3\n0 0 5", expectedOutput: "0 0 0" },
      { stdin: "3\n-2 3 -4", expectedOutput: "-12 8 -6" },
      { stdin: "4\n2 2 2 2", expectedOutput: "8 8 8 8" }
    ]
  },
  "py-lst-majority-element": {
    ref: `def majority_element(arr):
    cand = None
    cnt = 0
    for x in arr:
        if cnt == 0:
            cand = x
        cnt += 1 if x == cand else -1
    return cand`,
    hidden: [
      { stdin: "1\n99", expectedOutput: "99" },
      { stdin: "5\n-1 -1 2 -1 3", expectedOutput: "-1" },
      { stdin: "3\n0 0 1", expectedOutput: "0" },
      { stdin: "5\n5 4 5 4 5", expectedOutput: "5" },
      { stdin: "4\n7 7 7 1", expectedOutput: "7" }
    ]
  },
  "py-lst-spiral-matrix": {
    ref: `def spiral_order(grid):
    if not grid or not grid[0]:
        return []
    top, bot, left, right = 0, len(grid) - 1, 0, len(grid[0]) - 1
    out = []
    while top <= bot and left <= right:
        for c in range(left, right + 1): out.append(grid[top][c])
        top += 1
        for r in range(top, bot + 1): out.append(grid[r][right])
        right -= 1
        if top <= bot:
            for c in range(right, left - 1, -1): out.append(grid[bot][c])
            bot -= 1
        if left <= right:
            for r in range(bot, top - 1, -1): out.append(grid[r][left])
            left += 1
    return out`,
    hidden: [
      { stdin: "0 0", expectedOutput: "EMPTY" },
      { stdin: "1 4\n1 2 3 4", expectedOutput: "1 2 3 4" },
      { stdin: "4 1\n1\n2\n3\n4", expectedOutput: "1 2 3 4" },
      { stdin: "1 1\n7", expectedOutput: "7" },
      { stdin: "3 4\n1 2 3 4\n5 6 7 8\n9 10 11 12", expectedOutput: "1 2 3 4 8 12 11 10 9 5 6 7" }
    ]
  },
  "py-lst-rotate-matrix-90": {
    ref: `def rotate_matrix(grid):
    if not grid or not grid[0]:
        return []
    n = len(grid)
    return [[grid[n - 1 - c][r] for c in range(n)] for r in range(n)]`,
    hidden: [
      { stdin: "0 0", expectedOutput: "EMPTY" },
      { stdin: "3 3\n1 2 3\n4 5 6\n7 8 9", expectedOutput: "7 4 1\n8 5 2\n9 6 3" },
      { stdin: "2 2\n-1 0\n2 3", expectedOutput: "2 -1\n3 0" },
      { stdin: "2 2\n5 5\n5 5", expectedOutput: "5 5\n5 5" },
      { stdin: "3 3\n9 8 7\n6 5 4\n3 2 1", expectedOutput: "3 6 9\n2 5 8\n1 4 7" }
    ]
  },
  "py-lst-kth-largest": {
    ref: `def kth_largest(arr, k):
    h = []
    for x in arr:
        heapq.heappush(h, x)
        if len(h) > k:
            heapq.heappop(h)
    return h[0]`,
    hidden: [
      { stdin: "1\n10\n1", expectedOutput: "10" },
      { stdin: "4\n-1 -2 -3 -4\n2", expectedOutput: "-2" },
      { stdin: "5\n5 5 5 5 5\n3", expectedOutput: "5" },
      { stdin: "5\n1 2 3 4 5\n5", expectedOutput: "1" },
      { stdin: "5\n1 2 3 4 5\n1", expectedOutput: "5" }
    ]
  },
  "py-lst-merge-intervals": {
    ref: `def merge_intervals(intervals):
    if not intervals:
        return []
    intervals = sorted(intervals)
    out = [list(intervals[0])]
    for s, e in intervals[1:]:
        if s <= out[-1][1]:
            out[-1][1] = max(out[-1][1], e)
        else:
            out.append([s, e])
    return out`,
    hidden: [
      { stdin: "0 2", expectedOutput: "EMPTY" },
      { stdin: "1 2\n3 7", expectedOutput: "3 7" },
      { stdin: "3 2\n1 4\n4 5\n5 9", expectedOutput: "1 9" },
      { stdin: "3 2\n1 10\n2 3\n4 6", expectedOutput: "1 10" },
      { stdin: "3 2\n-5 -2\n-3 0\n2 4", expectedOutput: "-5 0\n2 4" }
    ]
  },
  "py-lst-first-missing-pos": {
    ref: `def first_missing_positive(arr):
    n = len(arr)
    for i in range(n):
        while 1 <= arr[i] <= n and arr[arr[i] - 1] != arr[i]:
            j = arr[i] - 1
            arr[i], arr[j] = arr[j], arr[i]
    for i in range(n):
        if arr[i] != i + 1:
            return i + 1
    return n + 1`,
    hidden: [
      { stdin: "0", expectedOutput: "1" },
      { stdin: "1\n1", expectedOutput: "2" },
      { stdin: "3\n1 2 3", expectedOutput: "4" },
      { stdin: "4\n-1 -2 -3 0", expectedOutput: "1" },
      { stdin: "5\n1 1 2 2 4", expectedOutput: "3" }
    ]
  },
  "py-lst-lis-length": {
    ref: `def lis_length(arr):
    import bisect
    tails = []
    for x in arr:
        i = bisect.bisect_left(tails, x)
        if i == len(tails):
            tails.append(x)
        else:
            tails[i] = x
    return len(tails)`,
    hidden: [
      { stdin: "0", expectedOutput: "0" },
      { stdin: "1\n5", expectedOutput: "1" },
      { stdin: "5\n5 4 3 2 1", expectedOutput: "1" },
      { stdin: "5\n1 2 3 4 5", expectedOutput: "5" },
      { stdin: "6\n0 1 0 3 2 3", expectedOutput: "4" }
    ]
  },

  // --- 3. Strings & Parsing ---
  "py-str-valid-palindrome": {
    ref: `def is_alpha_palindrome(s):
    clean = [c.lower() for c in s if c.isalnum()]
    return clean == clean[::-1]`,
    hidden: [
      { stdin: "", expectedOutput: "true" },
      { stdin: "   !@# ", expectedOutput: "true" },
      { stdin: "12321", expectedOutput: "true" },
      { stdin: "0P", expectedOutput: "false" },
      { stdin: "No lemon, no melon!", expectedOutput: "true" }
    ]
  },
  "py-str-reverse-words": {
    ref: `def reverse_words(s):
    return " ".join(reversed(s.split()))`,
    hidden: [
      { stdin: "   ", expectedOutput: "" },
      { stdin: "single", expectedOutput: "single" },
      { stdin: "a good   example", expectedOutput: "example good a" },
      { stdin: "  one two three  ", expectedOutput: "three two one" },
      { stdin: "x   y", expectedOutput: "y x" }
    ]
  },
  "py-str-valid-anagram": {
    ref: `def is_anagram(a, b):
    return len(a) == len(b) and Counter(a) == Counter(b)`,
    hidden: [
      { stdin: "listen silent", expectedOutput: "true" },
      { stdin: "a ab", expectedOutput: "false" },
      { stdin: "aabb abab", expectedOutput: "true" },
      { stdin: "aa bb", expectedOutput: "false" },
      { stdin: "x x", expectedOutput: "true" }
    ]
  },
  "py-str-longest-prefix": {
    ref: `def longest_common_prefix(words):
    if not words:
        return "NONE"
    pref = words[0]
    for w in words[1:]:
        while not w.startswith(pref):
            pref = pref[:-1]
            if not pref:
                return "NONE"
    return pref`,
    hidden: [
      { stdin: "0", expectedOutput: "NONE" },
      { stdin: "1\nhello", expectedOutput: "hello" },
      { stdin: "3\ninterspecies interstellar interstate", expectedOutput: "inters" },
      { stdin: "2\nabc xyz", expectedOutput: "NONE" },
      { stdin: "2\npre prefix", expectedOutput: "pre" }
    ]
  },
  "py-str-run-length": {
    ref: `def compress_rle(s):
    if not s:
        return ""
    out = []
    cnt = 1
    for i in range(1, len(s) + 1):
        if i < len(s) and s[i] == s[i - 1]:
            cnt += 1
        else:
            out.append(f"{s[i - 1]}{cnt}")
            cnt = 1
    return "".join(out)`,
    hidden: [
      { stdin: "", expectedOutput: "" },
      { stdin: "z", expectedOutput: "z1" },
      { stdin: "aaaaa", expectedOutput: "a5" },
      { stdin: "aabbcc", expectedOutput: "a2b2c2" },
      { stdin: "abbba", expectedOutput: "a1b3a1" }
    ]
  },
  "py-str-roman-to-int": {
    ref: `def roman_to_int(s):
    val = {'I': 1, 'V': 5, 'X': 10, 'L': 50, 'C': 100, 'D': 500, 'M': 1000}
    total = 0
    for i, c in enumerate(s):
        if i + 1 < len(s) and val[c] < val[s[i + 1]]:
            total -= val[c]
        else:
            total += val[c]
    return total`,
    hidden: [
      { stdin: "III", expectedOutput: "3" },
      { stdin: "IV", expectedOutput: "4" },
      { stdin: "IX", expectedOutput: "9" },
      { stdin: "MMMCMXCIX", expectedOutput: "3999" },
      { stdin: "CDXLIV", expectedOutput: "444" }
    ]
  },
  "py-str-longest-unique-sub": {
    ref: `def longest_unique_substring(s):
    seen = {}
    l = best = 0
    for r, c in enumerate(s):
        if c in seen and seen[c] >= l:
            l = seen[c] + 1
        seen[c] = r
        best = max(best, r - l + 1)
    return best`,
    hidden: [
      { stdin: "", expectedOutput: "0" },
      { stdin: " ", expectedOutput: "1" },
      { stdin: "pwwkew", expectedOutput: "3" },
      { stdin: "abcdef", expectedOutput: "6" },
      { stdin: "abba", expectedOutput: "2" }
    ]
  },
  "py-str-longest-palindrome-sub": {
    ref: `def longest_palindrome(s):
    if not s:
        return ""
    best_l = best_len = 0
    def expand(l, r):
        nonlocal best_l, best_len
        while l >= 0 and r < len(s) and s[l] == s[r]:
            if r - l + 1 > best_len:
                best_l, best_len = l, r - l + 1
            l -= 1
            r += 1
    for i in range(len(s)):
        expand(i, i)
        expand(i, i + 1)
    return s[best_l:best_l + best_len]`,
    hidden: [
      { stdin: "a", expectedOutput: "a" },
      { stdin: "ac", expectedOutput: "a" },
      { stdin: "racecar", expectedOutput: "racecar" },
      { stdin: "forgeeksskeegfor", expectedOutput: "geeksskeeg" },
      { stdin: "aaaa", expectedOutput: "aaaa" }
    ]
  },
  "py-str-is-rotation": {
    ref: `def is_rotation(a, b):
    return len(a) == len(b) and b in (a + a)`,
    hidden: [
      { stdin: "a a", expectedOutput: "true" },
      { stdin: "ab a", expectedOutput: "false" },
      { stdin: "waterbottle erbottlewat", expectedOutput: "true" },
      { stdin: "abcd acbd", expectedOutput: "false" },
      { stdin: "zz zz", expectedOutput: "true" }
    ]
  },
  "py-str-decode-nested": {
    ref: `def decode_string(s):
    st = []
    cur, k = [], 0
    for c in s:
        if c.isdigit():
            k = k * 10 + int(c)
        elif c == '[':
            st.append(("".join(cur), k))
            cur, k = [], 0
        elif c == ']':
            prev, rep = st.pop()
            cur = [prev + "".join(cur) * rep]
        else:
            cur.append(c)
    return "".join(cur)`,
    hidden: [
      { stdin: "plain", expectedOutput: "plain" },
      { stdin: "1[z]", expectedOutput: "z" },
      { stdin: "10[a]", expectedOutput: "aaaaaaaaaa" },
      { stdin: "2[abc]3[cd]ef", expectedOutput: "abcabccdcdcdef" },
      { stdin: "2[x2[y]]", expectedOutput: "xyyxyy" }
    ]
  },
  "py-str-min-anagram-steps": {
    ref: `def min_steps_anagram(a, b):
    ca, cb = Counter(a), Counter(b)
    return sum((ca - cb).values())`,
    hidden: [
      { stdin: "anagram mangaar", expectedOutput: "0" },
      { stdin: "abc def", expectedOutput: "3" },
      { stdin: "aaa bbb", expectedOutput: "3" },
      { stdin: "aabbcc abbbcc", expectedOutput: "1" },
      { stdin: "z z", expectedOutput: "0" }
    ]
  },
  "py-str-min-window": {
    ref: `def min_window(a, b):
    need = Counter(b)
    missing = len(b)
    l = best_l = 0
    best_len = float("inf")
    for r, ch in enumerate(a):
        if need[ch] > 0:
            missing -= 1
        need[ch] -= 1
        while missing == 0:
            if r - l + 1 < best_len:
                best_l, best_len = l, r - l + 1
            lc = a[l]
            need[lc] += 1
            if need[lc] > 0:
                missing += 1
            l += 1
    return "NONE" if best_len == float("inf") else a[best_l:best_l + best_len]`,
    hidden: [
      { stdin: "a a", expectedOutput: "a" },
      { stdin: "ab b", expectedOutput: "b" },
      { stdin: "bba ab", expectedOutput: "ba" },
      { stdin: "xyz w", expectedOutput: "NONE" },
      { stdin: "aaflslflfldkalskaaa aaa", expectedOutput: "aaa" }
    ]
  },
  "py-str-edit-distance": {
    ref: `def edit_distance(a, b):
    m, n = len(a), len(b)
    dp = list(range(n + 1))
    for i in range(1, m + 1):
        prev = dp[0]
        dp[0] = i
        for j in range(1, n + 1):
            cur = dp[j]
            if a[i - 1] == b[j - 1]:
                dp[j] = prev
            else:
                dp[j] = 1 + min(prev, dp[j], dp[j - 1])
            prev = cur
    return dp[n]`,
    hidden: [
      { stdin: "abc abc", expectedOutput: "0" },
      { stdin: "a b", expectedOutput: "1" },
      { stdin: "kitten sitting", expectedOutput: "3" },
      { stdin: "sunday saturday", expectedOutput: "3" },
      { stdin: "ab acd", expectedOutput: "2" }
    ]
  },

  // --- 4. Dictionaries & Sets ---
  "py-dct-first-unique": {
    ref: `def first_unique_char(s):
    cnt = Counter(s)
    for i, c in enumerate(s):
        if cnt[c] == 1:
            return i
    return -1`,
    hidden: [
      { stdin: "z", expectedOutput: "0" },
      { stdin: "loveleetcode", expectedOutput: "2" },
      { stdin: "zz", expectedOutput: "-1" },
      { stdin: "aabbc", expectedOutput: "4" },
      { stdin: "abcabc", expectedOutput: "-1" }
    ]
  },
  "py-dct-two-sum": {
    ref: `def two_sum(arr, target):
    seen = {}
    for i, x in enumerate(arr):
        need = target - x
        if need in seen:
            return [seen[need], i]
        if x not in seen:
            seen[x] = i
    return [-1, -1]`,
    hidden: [
      { stdin: "0\n5", expectedOutput: "-1 -1" },
      { stdin: "2\n3 3\n6", expectedOutput: "0 1" },
      { stdin: "4\n-1 -2 -3 -4\n-6", expectedOutput: "1 3" },
      { stdin: "3\n3 2 4\n6", expectedOutput: "1 2" },
      { stdin: "4\n0 4 3 0\n0", expectedOutput: "0 3" }
    ]
  },
  "py-dct-happy-number": {
    ref: `def is_happy(n):
    seen = set()
    while n != 1 and n not in seen:
        seen.add(n)
        n = sum(int(d) ** 2 for d in str(n))
    return n == 1`,
    hidden: [
      { stdin: "1", expectedOutput: "true" },
      { stdin: "7", expectedOutput: "true" },
      { stdin: "4", expectedOutput: "false" },
      { stdin: "100", expectedOutput: "true" },
      { stdin: "116", expectedOutput: "false" }
    ]
  },
  "py-dct-intersection": {
    ref: `def sorted_intersection(a, b):
    return sorted(set(a) & set(b))`,
    hidden: [
      { stdin: "0\n2\n1 2", expectedOutput: "EMPTY" },
      { stdin: "2\n1 2\n2\n3 4", expectedOutput: "EMPTY" },
      { stdin: "3\n5 5 5\n2\n5 5", expectedOutput: "5" },
      { stdin: "4\n-1 -2 3 4\n3\n4 -2 9", expectedOutput: "-2 4" },
      { stdin: "3\n1 2 3\n3\n3 2 1", expectedOutput: "1 2 3" }
    ]
  },
  "py-dct-symmetric-diff": {
    ref: `def symmetric_diff(a, b):
    return sorted(set(a) ^ set(b))`,
    hidden: [
      { stdin: "0\n0", expectedOutput: "EMPTY" },
      { stdin: "0\n2\n3 1", expectedOutput: "1 3" },
      { stdin: "3\n1 2 3\n3\n4 5 6", expectedOutput: "1 2 3 4 5 6" },
      { stdin: "2\n-1 2\n2\n2 -3", expectedOutput: "-3 -1" },
      { stdin: "3\n9 8 7\n3\n7 8 9", expectedOutput: "EMPTY" }
    ]
  },
  "py-dct-isomorphic": {
    ref: `def is_isomorphic(a, b):
    if len(a) != len(b):
        return False
    m1, m2 = {}, {}
    for c1, c2 in zip(a, b):
        if m1.get(c1, c2) != c2 or m2.get(c2, c1) != c1:
            return False
        m1[c1] = c2
        m2[c2] = c1
    return True`,
    hidden: [
      { stdin: "paper title", expectedOutput: "true" },
      { stdin: "badc baba", expectedOutput: "false" },
      { stdin: "a aa", expectedOutput: "false" },
      { stdin: "x y", expectedOutput: "true" },
      { stdin: "ab aa", expectedOutput: "false" }
    ]
  },
  "py-dct-subarray-sum-k": {
    ref: `def subarray_sum(arr, k):
    pref = defaultdict(int, {0: 1})
    s = ans = 0
    for x in arr:
        s += x
        ans += pref[s - k]
        pref[s] += 1
    return ans`,
    hidden: [
      { stdin: "0\n0", expectedOutput: "0" },
      { stdin: "3\n0 0 0\n0", expectedOutput: "6" },
      { stdin: "5\n1 -1 1 -1 1\n0", expectedOutput: "6" },
      { stdin: "4\n3 4 7 -7\n7", expectedOutput: "3" },
      { stdin: "1\n5\n5", expectedOutput: "1" }
    ]
  },
  "py-dct-top-k-freq": {
    ref: `def top_k_frequent(arr, k):
    cnt = Counter(arr)
    items = sorted(cnt.items(), key=lambda kv: (-kv[1], kv[0]))
    return [x for x, _ in items[:k]]`,
    hidden: [
      { stdin: "1\n1\n1", expectedOutput: "1" },
      { stdin: "5\n4 4 6 6 2\n2", expectedOutput: "4 6" },
      { stdin: "4\n3 2 1 4\n4", expectedOutput: "1 2 3 4" },
      { stdin: "6\n-1 -1 0 0 0 2\n2", expectedOutput: "0 -1" },
      { stdin: "3\n9 9 9\n1", expectedOutput: "9" }
    ]
  },
  "py-dct-longest-consecutive": {
    ref: `def longest_consecutive(arr):
    s = set(arr)
    best = 0
    for x in s:
        if x - 1 not in s:
            y = x
            while y in s:
                y += 1
            best = max(best, y - x)
    return best`,
    hidden: [
      { stdin: "1\n42", expectedOutput: "1" },
      { stdin: "5\n10 20 30 40 50", expectedOutput: "1" },
      { stdin: "7\n0 3 7 2 5 8 4", expectedOutput: "4" },
      { stdin: "5\n-2 -1 0 1 1", expectedOutput: "4" },
      { stdin: "4\n1 2 2 3", expectedOutput: "3" }
    ]
  },
  "py-dct-group-anagrams": {
    ref: `def group_anagrams(words):
    groups = defaultdict(list)
    for w in words:
        groups["".join(sorted(w))].append(w)
    res = [sorted(g) for g in groups.values()]
    res.sort(key=lambda g: g[0])
    return res`,
    hidden: [
      { stdin: "0", expectedOutput: "EMPTY" },
      { stdin: "1\nhello", expectedOutput: "hello" },
      { stdin: "3\nabc bca cab", expectedOutput: "abc bca cab" },
      { stdin: "4\nzz aa bb a", expectedOutput: "a\naa\nbb\nzz" },
      { stdin: "4\nrat tar arc car", expectedOutput: "arc car\nrat tar" }
    ]
  },
  "py-dct-distinct-window": {
    ref: `def distinct_in_windows(arr, k):
    n = len(arr)
    if k <= 0 or k > n:
        return []
    freq = Counter(arr[:k])
    out = [len(freq)]
    for i in range(k, n):
        freq[arr[i]] += 1
        lv = arr[i - k]
        freq[lv] -= 1
        if freq[lv] == 0:
            del freq[lv]
        out.append(len(freq))
    return out`,
    hidden: [
      { stdin: "0\n2", expectedOutput: "EMPTY" },
      { stdin: "3\n1 2 3\n5", expectedOutput: "EMPTY" },
      { stdin: "5\n1 2 3 4 5\n1", expectedOutput: "1 1 1 1 1" },
      { stdin: "5\n1 2 3 4 5\n5", expectedOutput: "5" },
      { stdin: "6\n-1 -1 0 1 1 0\n3", expectedOutput: "2 3 2 2" }
    ]
  },
  "py-dct-equal-0-1": {
    ref: `def find_max_balanced(arr):
    first = {0: -1}
    bal = best = 0
    for i, x in enumerate(arr):
        bal += 1 if x == 1 else -1
        if bal in first:
            best = max(best, i - first[bal])
        else:
            first[bal] = i
    return best`,
    hidden: [
      { stdin: "0", expectedOutput: "0" },
      { stdin: "3\n1 1 1", expectedOutput: "0" },
      { stdin: "2\n0 1", expectedOutput: "2" },
      { stdin: "6\n0 1 1 0 1 0", expectedOutput: "6" },
      { stdin: "7\n1 1 1 0 1 0 0", expectedOutput: "6" }
    ]
  },

  // --- 5. Algorithms & Patterns ---
  "py-alg-valid-parens": {
    ref: `def is_valid_brackets(s):
    pair = {'(': ')', '[': ']', '{': '}'}
    st = []
    for c in s:
        if c in pair:
            st.append(pair[c])
        elif not st or st.pop() != c:
            return False
    return not st`,
    hidden: [
      { stdin: "", expectedOutput: "true" },
      { stdin: "(((", expectedOutput: "false" },
      { stdin: "]", expectedOutput: "false" },
      { stdin: "()[]{}", expectedOutput: "true" },
      { stdin: "([)]", expectedOutput: "false" }
    ]
  },
  "py-alg-binary-search": {
    ref: `def binary_search(arr, target):
    lo, hi = 0, len(arr) - 1
    while lo <= hi:
        mid = (lo + hi) // 2
        if arr[mid] == target:
            return mid
        if arr[mid] < target:
            lo = mid + 1
        else:
            hi = mid - 1
    return -1`,
    hidden: [
      { stdin: "0\n4", expectedOutput: "-1" },
      { stdin: "1\n7\n7", expectedOutput: "0" },
      { stdin: "4\n-5 -2 0 9\n-5", expectedOutput: "0" },
      { stdin: "4\n-5 -2 0 9\n9", expectedOutput: "3" },
      { stdin: "4\n-5 -2 0 9\n1", expectedOutput: "-1" }
    ]
  },
  "py-alg-next-greater": {
    ref: `def next_greater(arr):
    res = [-1] * len(arr)
    st = []
    for i, x in enumerate(arr):
        while st and arr[st[-1]] < x:
            res[st.pop()] = x
        st.append(i)
    return res`,
    hidden: [
      { stdin: "0", expectedOutput: "EMPTY" },
      { stdin: "1\n8", expectedOutput: "-1" },
      { stdin: "4\n1 1 1 2", expectedOutput: "2 2 2 -1" },
      { stdin: "5\n1 3 2 4 1", expectedOutput: "3 4 4 -1 -1" },
      { stdin: "4\n-5 -2 -10 0", expectedOutput: "-2 0 0 -1" }
    ]
  },
  "py-alg-daily-temps": {
    ref: `def daily_temperatures(arr):
    res = [0] * len(arr)
    st = []
    for i, t in enumerate(arr):
        while st and arr[st[-1]] < t:
            j = st.pop()
            res[j] = i - j
        st.append(i)
    return res`,
    hidden: [
      { stdin: "0", expectedOutput: "EMPTY" },
      { stdin: "1\n70", expectedOutput: "0" },
      { stdin: "4\n50 50 50 50", expectedOutput: "0 0 0 0" },
      { stdin: "4\n30 40 50 60", expectedOutput: "1 1 1 0" },
      { stdin: "5\n80 60 65 70 90", expectedOutput: "4 1 1 1 0" }
    ]
  },
  "py-alg-container-water": {
    ref: `def max_water_area(arr):
    l, r, best = 0, len(arr) - 1, 0
    while l < r:
        best = max(best, (r - l) * min(arr[l], arr[r]))
        if arr[l] < arr[r]:
            l += 1
        else:
            r -= 1
    return best`,
    hidden: [
      { stdin: "0", expectedOutput: "0" },
      { stdin: "1\n9", expectedOutput: "0" },
      { stdin: "5\n4 3 2 1 4", expectedOutput: "16" },
      { stdin: "4\n0 0 0 0", expectedOutput: "0" },
      { stdin: "4\n1 10 10 1", expectedOutput: "10" }
    ]
  },
  "py-alg-rotated-search": {
    ref: `def search_rotated(arr, target):
    lo, hi = 0, len(arr) - 1
    while lo <= hi:
        mid = (lo + hi) // 2
        if arr[mid] == target:
            return mid
        if arr[lo] <= arr[mid]:
            if arr[lo] <= target < arr[mid]:
                hi = mid - 1
            else:
                lo = mid + 1
        else:
            if arr[mid] < target <= arr[hi]:
                lo = mid + 1
            else:
                hi = mid - 1
    return -1`,
    hidden: [
      { stdin: "0\n1", expectedOutput: "-1" },
      { stdin: "1\n1\n1", expectedOutput: "0" },
      { stdin: "2\n3 1\n1", expectedOutput: "1" },
      { stdin: "5\n5 1 2 3 4\n5", expectedOutput: "0" },
      { stdin: "5\n5 1 2 3 4\n4", expectedOutput: "4" }
    ]
  },
  "py-alg-koko-bananas": {
    ref: `def min_eating_speed(piles, h):
    lo, hi = 1, max(piles)
    while lo < hi:
        mid = (lo + hi) // 2
        if sum((p + mid - 1) // mid for p in piles) <= h:
            hi = mid
        else:
            lo = mid + 1
    return lo`,
    hidden: [
      { stdin: "1\n10\n1", expectedOutput: "10" },
      { stdin: "1\n10\n20", expectedOutput: "1" },
      { stdin: "5\n30 11 23 4 20\n6", expectedOutput: "23" },
      { stdin: "4\n5 5 5 5\n8", expectedOutput: "3" },
      { stdin: "3\n1 1 1\n3", expectedOutput: "1" }
    ]
  },
  "py-alg-min-size-sub": {
    ref: `def min_subarray_len(arr, target):
    l = s = 0
    best = len(arr) + 1
    for r, x in enumerate(arr):
        s += x
        while s >= target:
            best = min(best, r - l + 1)
            s -= arr[l]
            l += 1
    return 0 if best > len(arr) else best`,
    hidden: [
      { stdin: "0\n5", expectedOutput: "0" },
      { stdin: "3\n1 4 4\n4", expectedOutput: "1" },
      { stdin: "4\n1 2 3 4\n10", expectedOutput: "4" },
      { stdin: "4\n5 1 2 4\n7", expectedOutput: "3" },
      { stdin: "2\n2 2\n5", expectedOutput: "0" }
    ]
  },
  "py-alg-house-robber": {
    ref: `def rob_max(arr):
    prev2 = prev1 = 0
    for x in arr:
        prev2, prev1 = prev1, max(prev1, prev2 + x)
    return prev1`,
    hidden: [
      { stdin: "0", expectedOutput: "0" },
      { stdin: "1\n9", expectedOutput: "9" },
      { stdin: "2\n5 9", expectedOutput: "9" },
      { stdin: "4\n2 1 1 2", expectedOutput: "4" },
      { stdin: "5\n10 5 1 5 10", expectedOutput: "21" }
    ]
  },
  "py-alg-coin-change": {
    ref: `def coin_change(coins, amount):
    dp = [amount + 1] * (amount + 1)
    dp[0] = 0
    for a in range(1, amount + 1):
        for c in coins:
            if c <= a:
                dp[a] = min(dp[a], dp[a - c] + 1)
    return -1 if dp[amount] > amount else dp[amount]`,
    hidden: [
      { stdin: "1\n1\n0", expectedOutput: "0" },
      { stdin: "1\n1\n2", expectedOutput: "2" },
      { stdin: "3\n2 5 10\n27", expectedOutput: "4" },
      { stdin: "2\n3 7\n5", expectedOutput: "-1" },
      { stdin: "4\n1 3 4 5\n7", expectedOutput: "2" }
    ]
  },
  "py-alg-num-islands": {
    ref: `def count_islands(grid):
    if not grid or not grid[0]:
        return 0
    R, C = len(grid), len(grid[0])
    ans = 0
    for r in range(R):
        for c in range(C):
            if grid[r][c] == 1:
                ans += 1
                q = deque([(r, c)])
                grid[r][c] = 0
                while q:
                    cr, cc = q.popleft()
                    for dr, dc in ((1, 0), (-1, 0), (0, 1), (0, -1)):
                        nr, nc = cr + dr, cc + dc
                        if 0 <= nr < R and 0 <= nc < C and grid[nr][nc] == 1:
                            grid[nr][nc] = 0
                            q.append((nr, nc))
    return ans`,
    hidden: [
      { stdin: "0 0", expectedOutput: "0" },
      { stdin: "1 1\n1", expectedOutput: "1" },
      { stdin: "2 2\n1 0\n0 1", expectedOutput: "2" },
      { stdin: "3 3\n1 1 1\n1 0 1\n1 1 1", expectedOutput: "1" },
      { stdin: "2 3\n1 0 1\n0 1 0", expectedOutput: "3" }
    ]
  },
  "py-alg-sliding-win-max": {
    ref: `def sliding_window_max(arr, k):
    n = len(arr)
    if n == 0 or k <= 0 or k > n:
        return []
    dq = deque()
    out = []
    for i, x in enumerate(arr):
        while dq and dq[0] <= i - k:
            dq.popleft()
        while dq and arr[dq[-1]] <= x:
            dq.pop()
        dq.append(i)
        if i >= k - 1:
            out.append(arr[dq[0]])
    return out`,
    hidden: [
      { stdin: "0\n1", expectedOutput: "EMPTY" },
      { stdin: "1\n7\n1", expectedOutput: "7" },
      { stdin: "4\n9 7 5 3\n2", expectedOutput: "9 7 5" },
      { stdin: "5\n-7 -8 -5 -6 -4\n3", expectedOutput: "-5 -5 -4" },
      { stdin: "4\n5 5 5 5\n4", expectedOutput: "5" }
    ]
  },
  "py-alg-trap-water": {
    ref: `def trap_water(arr):
    l, r = 0, len(arr) - 1
    lm = rm = total = 0
    while l < r:
        if arr[l] < arr[r]:
            lm = max(lm, arr[l])
            total += lm - arr[l]
            l += 1
        else:
            rm = max(rm, arr[r])
            total += rm - arr[r]
            r -= 1
    return total`,
    hidden: [
      { stdin: "0", expectedOutput: "0" },
      { stdin: "2\n3 5", expectedOutput: "0" },
      { stdin: "3\n3 0 3", expectedOutput: "3" },
      { stdin: "4\n1 2 3 4", expectedOutput: "0" },
      { stdin: "5\n5 0 2 0 4", expectedOutput: "10" }
    ]
  },
  "py-alg-largest-rect": {
    ref: `def largest_rectangle(arr):
    st = []
    best = 0
    for i in range(len(arr) + 1):
        h = 0 if i == len(arr) else arr[i]
        while st and arr[st[-1]] >= h:
            height = arr[st.pop()]
            width = i if not st else i - st[-1] - 1
            best = max(best, height * width)
        st.append(i)
    return best`,
    hidden: [
      { stdin: "0", expectedOutput: "0" },
      { stdin: "1\n9", expectedOutput: "9" },
      { stdin: "4\n0 0 0 0", expectedOutput: "0" },
      { stdin: "5\n1 2 3 4 5", expectedOutput: "9" },
      { stdin: "5\n5 4 3 2 1", expectedOutput: "9" }
    ]
  }
};

export const PYTHON_PRIV = Object.fromEntries(
  PYTHON_PACK.map((q) => {
    const s = SOLS[q.id];
    return [q.id, buildServerDriver(q, s.ref, s.hidden)];
  })
);
