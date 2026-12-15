// ==============================================================================
// SERVER-ONLY Private Bank for JavaScript Pack (54 Questions)
// ==============================================================================

import { JS_PACK } from "../../src/data/packs/jsPack.js";
import { buildServerDriver } from "../../src/data/packs/driverBuilders.js";

const SOLS = {
  // --- 1. ES6+ Fundamentals ---
  "js-fun-digit-sum": {
    ref: `function digitalRoot(n) {
  return n === 0 ? 0 : 1 + ((n - 1) % 9);
}`,
    hidden: [
      { stdin: "9", expectedOutput: "9" },
      { stdin: "12345", expectedOutput: "6" },
      { stdin: "100", expectedOutput: "1" },
      { stdin: "999999999", expectedOutput: "9" },
      { stdin: "987654321", expectedOutput: "9" }
    ]
  },
  "js-fun-gcd": {
    ref: `function gcd(a, b) {
  while (b !== 0) { const t = a % b; a = b; b = t; }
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
  "js-fun-is-prime": {
    ref: `function isPrime(n) {
  if (n < 2) return false;
  if (n < 4) return true;
  if (n % 2 === 0 || n % 3 === 0) return false;
  for (let i = 5; i * i <= n; i += 6) {
    if (n % i === 0 || n % (i + 2) === 0) return false;
  }
  return true;
}`,
    hidden: [
      { stdin: "-5", expectedOutput: "false" },
      { stdin: "0", expectedOutput: "false" },
      { stdin: "2", expectedOutput: "true" },
      { stdin: "999983", expectedOutput: "true" },
      { stdin: "1000001", expectedOutput: "false" }
    ]
  },
  "js-fun-power-of-two": {
    ref: `function isPowerOfTwo(n) {
  return n > 0 && (n & (n - 1)) === 0;
}`,
    hidden: [
      { stdin: "1", expectedOutput: "true" },
      { stdin: "2", expectedOutput: "true" },
      { stdin: "-16", expectedOutput: "false" },
      { stdin: "1023", expectedOutput: "false" },
      { stdin: "1073741824", expectedOutput: "true" }
    ]
  },
  "js-fun-climb-stairs": {
    ref: `function climbStairs(n) {
  if (n <= 1) return 1;
  let a = 1, b = 1;
  for (let i = 2; i <= n; i++) { const c = a + b; a = b; b = c; }
  return b;
}`,
    hidden: [
      { stdin: "0", expectedOutput: "1" },
      { stdin: "1", expectedOutput: "1" },
      { stdin: "2", expectedOutput: "2" },
      { stdin: "10", expectedOutput: "89" },
      { stdin: "45", expectedOutput: "1836311903" }
    ]
  },
  "js-fun-count-bits": {
    ref: `function hammingWeight(n) {
  let c = 0, x = n >>> 0;
  while (x > 0) { x &= x - 1; c++; }
  return c;
}`,
    hidden: [
      { stdin: "0", expectedOutput: "0" },
      { stdin: "1", expectedOutput: "1" },
      { stdin: "15", expectedOutput: "4" },
      { stdin: "255", expectedOutput: "8" },
      { stdin: "2147483647", expectedOutput: "31" }
    ]
  },
  "js-fun-fast-pow-mod": {
    ref: `function modPow(a, b) {
  const MOD = 1000000007n;
  let base = BigInt(a) % MOD, exp = BigInt(b), ans = 1n;
  while (exp > 0n) {
    if (exp & 1n) ans = (ans * base) % MOD;
    base = (base * base) % MOD;
    exp >>= 1n;
  }
  return Number(ans);
}`,
    hidden: [
      { stdin: "0 0", expectedOutput: "1" },
      { stdin: "0 5", expectedOutput: "0" },
      { stdin: "5 13", expectedOutput: "220703118" },
      { stdin: "2 1000000000", expectedOutput: "140625001" },
      { stdin: "1000000006 2", expectedOutput: "1" }
    ]
  },
  "js-fun-flatten-nested-depth": {
    ref: `function arrangeCoins(n) {
  let lo = 0, hi = n;
  while (lo <= hi) {
    const mid = Math.floor((lo + hi) / 2);
    const need = (mid * (mid + 1)) / 2;
    if (need === n) return mid;
    if (need < n) lo = mid + 1; else hi = mid - 1;
  }
  return hi;
}`,
    hidden: [
      { stdin: "0", expectedOutput: "0" },
      { stdin: "1", expectedOutput: "1" },
      { stdin: "3", expectedOutput: "2" },
      { stdin: "6", expectedOutput: "3" },
      { stdin: "1804289383", expectedOutput: "60070" }
    ]
  },
  "js-fun-sieve-primes": {
    ref: `function countPrimes(n) {
  if (n < 3) return 0;
  const isP = new Uint8Array(n);
  isP.fill(1);
  isP[0] = isP[1] = 0;
  for (let i = 2; i * i < n; i++) {
    if (isP[i]) for (let j = i * i; j < n; j += i) isP[j] = 0;
  }
  let c = 0;
  for (let i = 2; i < n; i++) c += isP[i];
  return c;
}`,
    hidden: [
      { stdin: "2", expectedOutput: "0" },
      { stdin: "3", expectedOutput: "1" },
      { stdin: "100", expectedOutput: "25" },
      { stdin: "1000", expectedOutput: "168" },
      { stdin: "10000", expectedOutput: "1229" }
    ]
  },
  "js-fun-fibonacci-mod": {
    ref: `function fibMod(n) {
  const MOD = 1000000007;
  if (n <= 1) return n;
  let a = 0, b = 1;
  for (let i = 2; i <= n; i++) { const c = (a + b) % MOD; a = b; b = c; }
  return b;
}`,
    hidden: [
      { stdin: "0", expectedOutput: "0" },
      { stdin: "1", expectedOutput: "1" },
      { stdin: "2", expectedOutput: "1" },
      { stdin: "100", expectedOutput: "687995182" },
      { stdin: "1000", expectedOutput: "517691607" }
    ]
  },
  "js-fun-josephus": {
    ref: `function findTheWinner(n, k) {
  let ans = 0;
  for (let i = 2; i <= n; i++) ans = (ans + k) % i;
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

  // --- 2. Arrays & Intervals ---
  "js-arr-rotate-right": {
    ref: `function rotateRight(arr, k) {
  const n = arr.length;
  if (!n) return [];
  const s = ((k % n) + n) % n;
  return s === 0 ? arr.slice() : arr.slice(n - s).concat(arr.slice(0, n - s));
}`,
    hidden: [
      { stdin: "0\n3", expectedOutput: "EMPTY" },
      { stdin: "1\n9\n5", expectedOutput: "9" },
      { stdin: "4\n1 2 3 4\n0", expectedOutput: "1 2 3 4" },
      { stdin: "4\n1 2 3 4\n5", expectedOutput: "4 1 2 3" },
      { stdin: "5\n-1 -2 3 4 5\n3", expectedOutput: "3 4 5 -1 -2" }
    ]
  },
  "js-arr-move-zeros": {
    ref: `function moveZeros(arr) {
  let w = 0;
  for (let i = 0; i < arr.length; i++) if (arr[i] !== 0) arr[w++] = arr[i];
  while (w < arr.length) arr[w++] = 0;
  return arr;
}`,
    hidden: [
      { stdin: "0", expectedOutput: "EMPTY" },
      { stdin: "1\n0", expectedOutput: "0" },
      { stdin: "4\n1 2 3 4", expectedOutput: "1 2 3 4" },
      { stdin: "5\n0 -1 0 2 0", expectedOutput: "-1 2 0 0 0" },
      { stdin: "3\n0 0 5", expectedOutput: "5 0 0" }
    ]
  },
  "js-arr-second-largest": {
    ref: `function secondLargest(arr) {
  let max1 = -Infinity, max2 = -Infinity;
  for (const x of arr) {
    if (x > max1) { max2 = max1; max1 = x; }
    else if (x < max1 && x > max2) max2 = x;
  }
  return max2 === -Infinity ? -1 : max2;
}`,
    hidden: [
      { stdin: "0", expectedOutput: "-1" },
      { stdin: "1\n9", expectedOutput: "-1" },
      { stdin: "4\n-5 -2 -2 -10", expectedOutput: "-5" },
      { stdin: "4\n1 2 3 4", expectedOutput: "3" },
      { stdin: "5\n50 50 49 49 1", expectedOutput: "49" }
    ]
  },
  "js-arr-remove-dups-sorted": {
    ref: `function uniqueSorted(arr) {
  if (!arr.length) return [];
  const out = [arr[0]];
  for (let i = 1; i < arr.length; i++) if (arr[i] !== arr[i - 1]) out.push(arr[i]);
  return out;
}`,
    hidden: [
      { stdin: "1\n7", expectedOutput: "7" },
      { stdin: "4\n5 5 5 5", expectedOutput: "5" },
      { stdin: "5\n-3 -3 -1 0 0", expectedOutput: "-3 -1 0" },
      { stdin: "4\n1 2 3 4", expectedOutput: "1 2 3 4" },
      { stdin: "6\n-10 -10 10 10 20 20", expectedOutput: "-10 10 20" }
    ]
  },
  "js-arr-max-subarray": {
    ref: `function maxSubArray(arr) {
  let cur = arr[0], best = arr[0];
  for (let i = 1; i < arr.length; i++) {
    cur = Math.max(arr[i], cur + arr[i]);
    best = Math.max(best, cur);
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
  "js-arr-product-except-self": {
    ref: `function productExceptSelf(arr) {
  const n = arr.length;
  if (!n) return [];
  const res = new Array(n).fill(1);
  let p = 1;
  for (let i = 0; i < n; i++) { res[i] = p; p *= arr[i]; }
  p = 1;
  for (let i = n - 1; i >= 0; i--) { res[i] *= p; p *= arr[i]; }
  return res.map((v) => Object.is(v, -0) ? 0 : v);
}`,
    hidden: [
      { stdin: "0", expectedOutput: "EMPTY" },
      { stdin: "1\n9", expectedOutput: "1" },
      { stdin: "3\n0 0 5", expectedOutput: "0 0 0" },
      { stdin: "3\n-2 3 -4", expectedOutput: "-12 8 -6" },
      { stdin: "4\n2 2 2 2", expectedOutput: "8 8 8 8" }
    ]
  },
  "js-arr-merge-intervals": {
    ref: `function mergeIntervals(grid) {
  if (!grid.length) return [];
  const sorted = grid.slice().sort((a, b) => a[0] - b[0] || a[1] - b[1]);
  const out = [[sorted[0][0], sorted[0][1]]];
  for (let i = 1; i < sorted.length; i++) {
    const [s, e] = sorted[i];
    if (s <= out[out.length - 1][1]) out[out.length - 1][1] = Math.max(out[out.length - 1][1], e);
    else out.push([s, e]);
  }
  return out;
}`,
    hidden: [
      { stdin: "0 2", expectedOutput: "EMPTY" },
      { stdin: "1 2\n3 7", expectedOutput: "3 7" },
      { stdin: "3 2\n1 4\n4 5\n5 9", expectedOutput: "1 9" },
      { stdin: "3 2\n1 10\n2 3\n4 6", expectedOutput: "1 10" },
      { stdin: "3 2\n-5 -2\n-3 0\n2 4", expectedOutput: "-5 0\n2 4" }
    ]
  },
  "js-arr-insert-interval": {
    ref: `function minMeetingRooms(grid) {
  if (!grid.length) return 0;
  const starts = grid.map((r) => r[0]).sort((a, b) => a - b);
  const ends = grid.map((r) => r[1]).sort((a, b) => a - b);
  let rooms = 0, e = 0;
  for (let s = 0; s < starts.length; s++) {
    if (starts[s] < ends[e]) rooms++; else e++;
  }
  return rooms;
}`,
    hidden: [
      { stdin: "0 2", expectedOutput: "0" },
      { stdin: "1 2\n1 5", expectedOutput: "1" },
      { stdin: "3 2\n0 10\n10 20\n20 30", expectedOutput: "1" },
      { stdin: "3 2\n1 10\n2 9\n3 8", expectedOutput: "3" },
      { stdin: "4 2\n0 5\n5 10\n1 6\n6 12", expectedOutput: "2" }
    ]
  },
  "js-arr-spiral-matrix": {
    ref: `function spiralOrder(grid) {
  if (!grid.length || !grid[0].length) return [];
  let top = 0, bot = grid.length - 1, left = 0, right = grid[0].length - 1;
  const out = [];
  while (top <= bot && left <= right) {
    for (let c = left; c <= right; c++) out.push(grid[top][c]);
    top++;
    for (let r = top; r <= bot; r++) out.push(grid[r][right]);
    right--;
    if (top <= bot) { for (let c = right; c >= left; c--) out.push(grid[bot][c]); bot--; }
    if (left <= right) { for (let r = bot; r >= top; r--) out.push(grid[r][left]); left++; }
  }
  return out;
}`,
    hidden: [
      { stdin: "0 0", expectedOutput: "EMPTY" },
      { stdin: "1 1\n8", expectedOutput: "8" },
      { stdin: "3 1\n1\n2\n3", expectedOutput: "1 2 3" },
      { stdin: "2 3\n1 2 3\n4 5 6", expectedOutput: "1 2 3 6 5 4" },
      { stdin: "3 4\n1 2 3 4\n5 6 7 8\n9 10 11 12", expectedOutput: "1 2 3 4 8 12 11 10 9 5 6 7" }
    ]
  },
  "js-arr-next-permutation": {
    ref: `function nextPermutation(arr) {
  const n = arr.length;
  if (!n) return [];
  const a = arr.slice();
  let i = n - 2;
  while (i >= 0 && a[i] >= a[i + 1]) i--;
  if (i >= 0) {
    let j = n - 1;
    while (a[j] <= a[i]) j--;
    [a[i], a[j]] = [a[j], a[i]];
  }
  let l = i + 1, r = n - 1;
  while (l < r) { [a[l], a[r]] = [a[r], a[l]]; l++; r--; }
  return a;
}`,
    hidden: [
      { stdin: "0", expectedOutput: "EMPTY" },
      { stdin: "1\n5", expectedOutput: "5" },
      { stdin: "3\n1 1 5", expectedOutput: "1 5 1" },
      { stdin: "4\n1 3 5 4", expectedOutput: "1 4 3 5" },
      { stdin: "3\n2 2 2", expectedOutput: "2 2 2" }
    ]
  },
  "js-arr-first-missing-pos": {
    ref: `function firstMissingPositive(arr) {
  const n = arr.length;
  for (let i = 0; i < n; i++) {
    while (arr[i] >= 1 && arr[i] <= n && arr[arr[i] - 1] !== arr[i]) {
      const j = arr[i] - 1;
      [arr[i], arr[j]] = [arr[j], arr[i]];
    }
  }
  for (let i = 0; i < n; i++) if (arr[i] !== i + 1) return i + 1;
  return n + 1;
}`,
    hidden: [
      { stdin: "0", expectedOutput: "1" },
      { stdin: "1\n1", expectedOutput: "2" },
      { stdin: "3\n1 2 3", expectedOutput: "4" },
      { stdin: "4\n-1 -2 0 0", expectedOutput: "1" },
      { stdin: "5\n1 1 2 2 4", expectedOutput: "3" }
    ]
  },

  // --- 3. Strings & Parsing ---
  "js-str-valid-palindrome": {
    ref: `function isPalindrome(s) {
  const clean = s.toLowerCase().replace(/[^a-z0-9]/g, "");
  let l = 0, r = clean.length - 1;
  while (l < r) if (clean[l++] !== clean[r--]) return false;
  return true;
}`,
    hidden: [
      { stdin: "", expectedOutput: "true" },
      { stdin: "   !@#", expectedOutput: "true" },
      { stdin: "12321", expectedOutput: "true" },
      { stdin: "0P", expectedOutput: "false" },
      { stdin: "No lemon, no melon!", expectedOutput: "true" }
    ]
  },
  "js-str-reverse-words": {
    ref: `function reverseWords(s) {
  return s.trim().split(/\\s+/).filter(Boolean).reverse().join(" ");
}`,
    hidden: [
      { stdin: "   ", expectedOutput: "" },
      { stdin: "word", expectedOutput: "word" },
      { stdin: "a good   example", expectedOutput: "example good a" },
      { stdin: "x   y", expectedOutput: "y x" },
      { stdin: "   alpha beta  ", expectedOutput: "beta alpha" }
    ]
  },
  "js-str-valid-anagram": {
    ref: `function isAnagram(a, b) {
  if (a.length !== b.length) return false;
  const cnt = new Map();
  for (const ch of a) cnt.set(ch, (cnt.get(ch) || 0) + 1);
  for (const ch of b) {
    const v = cnt.get(ch) || 0;
    if (v === 0) return false;
    cnt.set(ch, v - 1);
  }
  return true;
}`,
    hidden: [
      { stdin: "listen silent", expectedOutput: "true" },
      { stdin: "a ab", expectedOutput: "false" },
      { stdin: "aabb abab", expectedOutput: "true" },
      { stdin: "aa bb", expectedOutput: "false" },
      { stdin: "x x", expectedOutput: "true" }
    ]
  },
  "js-str-longest-prefix": {
    ref: `function longestCommonPrefix(words) {
  if (!words.length) return "NONE";
  let p = words[0];
  for (let i = 1; i < words.length; i++) {
    while (!words[i].startsWith(p)) {
      p = p.slice(0, -1);
      if (!p) return "NONE";
    }
  }
  return p;
}`,
    hidden: [
      { stdin: "0", expectedOutput: "NONE" },
      { stdin: "1\nhello", expectedOutput: "hello" },
      { stdin: "3\ninterspecies interstellar interstate", expectedOutput: "inters" },
      { stdin: "2\nabc xyz", expectedOutput: "NONE" },
      { stdin: "2\npre prefix", expectedOutput: "pre" }
    ]
  },
  "js-str-rle-compress": {
    ref: `function compressString(s) {
  if (!s) return "";
  let out = "", cnt = 1;
  for (let i = 1; i <= s.length; i++) {
    if (i < s.length && s[i] === s[i - 1]) cnt++;
    else { out += s[i - 1] + cnt; cnt = 1; }
  }
  return out;
}`,
    hidden: [
      { stdin: "", expectedOutput: "" },
      { stdin: "aaaaa", expectedOutput: "a5" },
      { stdin: "abcd", expectedOutput: "a1b1c1d1" },
      { stdin: "aabbcc", expectedOutput: "a2b2c2" },
      { stdin: "abbba", expectedOutput: "a1b3a1" }
    ]
  },
  "js-str-roman-to-int": {
    ref: `function romanToInt(s) {
  const m = { I: 1, V: 5, X: 10, L: 50, C: 100, D: 500, M: 1000 };
  let total = 0;
  for (let i = 0; i < s.length; i++) {
    if (i + 1 < s.length && m[s[i]] < m[s[i + 1]]) total -= m[s[i]];
    else total += m[s[i]];
  }
  return total;
}`,
    hidden: [
      { stdin: "III", expectedOutput: "3" },
      { stdin: "IV", expectedOutput: "4" },
      { stdin: "IX", expectedOutput: "9" },
      { stdin: "MMMCMXCIX", expectedOutput: "3999" },
      { stdin: "CDXLIV", expectedOutput: "444" }
    ]
  },
  "js-str-longest-unique": {
    ref: `function lengthOfLongestSubstring(s) {
  const last = new Map();
  let l = 0, best = 0;
  for (let r = 0; r < s.length; r++) {
    if (last.has(s[r]) && last.get(s[r]) >= l) l = last.get(s[r]) + 1;
    last.set(s[r], r);
    best = Math.max(best, r - l + 1);
  }
  return best;
}`,
    hidden: [
      { stdin: "", expectedOutput: "0" },
      { stdin: " ", expectedOutput: "1" },
      { stdin: "bbbbb", expectedOutput: "1" },
      { stdin: "abcdef", expectedOutput: "6" },
      { stdin: "abba", expectedOutput: "2" }
    ]
  },
  "js-str-longest-pal-sub": {
    ref: `function longestPalindrome(s) {
  if (!s) return "";
  let bestL = 0, bestLen = 1;
  function expand(l, r) {
    while (l >= 0 && r < s.length && s[l] === s[r]) {
      if (r - l + 1 > bestLen) { bestL = l; bestLen = r - l + 1; }
      l--; r++;
    }
  }
  for (let i = 0; i < s.length; i++) { expand(i, i); expand(i, i + 1); }
  return s.slice(bestL, bestL + bestLen);
}`,
    hidden: [
      { stdin: "a", expectedOutput: "a" },
      { stdin: "ac", expectedOutput: "a" },
      { stdin: "racecar", expectedOutput: "racecar" },
      { stdin: "forgeeksskeegfor", expectedOutput: "geeksskeeg" },
      { stdin: "aaaa", expectedOutput: "aaaa" }
    ]
  },
  "js-str-decode-nested": {
    ref: `function decodeString(s) {
  const st = [];
  let cur = "", k = 0;
  for (const c of s) {
    if (c >= "0" && c <= "9") k = k * 10 + Number(c);
    else if (c === "[") { st.push([cur, k]); cur = ""; k = 0; }
    else if (c === "]") { const [prev, rep] = st.pop(); cur = prev + cur.repeat(rep); }
    else cur += c;
  }
  return cur;
}`,
    hidden: [
      { stdin: "plain", expectedOutput: "plain" },
      { stdin: "1[z]", expectedOutput: "z" },
      { stdin: "10[a]", expectedOutput: "aaaaaaaaaa" },
      { stdin: "2[abc]3[cd]ef", expectedOutput: "abcabccdcdcdef" },
      { stdin: "2[x2[y]]", expectedOutput: "xyyxyy" }
    ]
  },
  "js-str-camel-kebab": {
    ref: `function toKebabCase(s) {
  return s.replace(/([A-Z])/g, (m, p1, offset) => (offset > 0 ? "-" : "") + p1.toLowerCase());
}`,
    hidden: [
      { stdin: "hello", expectedOutput: "hello" },
      { stdin: "fooBar", expectedOutput: "foo-bar" },
      { stdin: "MyAPI", expectedOutput: "my-a-p-i" },
      { stdin: "aBC", expectedOutput: "a-b-c" },
      { stdin: "userId", expectedOutput: "user-id" }
    ]
  },
  "js-str-min-window": {
    ref: `function minWindow(s, t) {
  const need = new Map();
  for (const c of t) need.set(c, (need.get(c) || 0) + 1);
  let missing = t.length, l = 0, bestL = 0, bestLen = Infinity;
  for (let r = 0; r < s.length; r++) {
    const c = s[r];
    if ((need.get(c) || 0) > 0) missing--;
    need.set(c, (need.get(c) || 0) - 1);
    while (missing === 0) {
      if (r - l + 1 < bestLen) { bestL = l; bestLen = r - l + 1; }
      const lc = s[l++];
      need.set(lc, (need.get(lc) || 0) + 1);
      if (need.get(lc) > 0) missing++;
    }
  }
  return bestLen === Infinity ? "NONE" : s.slice(bestL, bestL + bestLen);
}`,
    hidden: [
      { stdin: "a a", expectedOutput: "a" },
      { stdin: "ab b", expectedOutput: "b" },
      { stdin: "bba ab", expectedOutput: "ba" },
      { stdin: "xyz w", expectedOutput: "NONE" },
      { stdin: "aaflslflfldkalskaaa aaa", expectedOutput: "aaa" }
    ]
  },

  // --- 4. Map, Set & Frequency ---
  "js-map-two-sum": {
    ref: `function twoSum(arr, target) {
  const seen = new Map();
  for (let i = 0; i < arr.length; i++) {
    const need = target - arr[i];
    if (seen.has(need)) return [seen.get(need), i];
    if (!seen.has(arr[i])) seen.set(arr[i], i);
  }
  return [-1, -1];
}`,
    hidden: [
      { stdin: "0\n5", expectedOutput: "-1 -1" },
      { stdin: "2\n3 3\n6", expectedOutput: "0 1" },
      { stdin: "4\n-1 -2 -3 -4\n-6", expectedOutput: "1 3" },
      { stdin: "3\n3 2 4\n6", expectedOutput: "1 2" },
      { stdin: "4\n0 4 3 0\n0", expectedOutput: "0 3" }
    ]
  },
  "js-map-first-unique": {
    ref: `function firstUniqChar(s) {
  const cnt = new Map();
  for (const c of s) cnt.set(c, (cnt.get(c) || 0) + 1);
  for (let i = 0; i < s.length; i++) if (cnt.get(s[i]) === 1) return i;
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
  "js-map-happy-number": {
    ref: `function isHappy(n) {
  const seen = new Set();
  while (n !== 1 && !seen.has(n)) {
    seen.add(n);
    let next = 0, cur = n;
    while (cur > 0) { const d = cur % 10; next += d * d; cur = Math.floor(cur / 10); }
    n = next;
  }
  return n === 1;
}`,
    hidden: [
      { stdin: "1", expectedOutput: "true" },
      { stdin: "7", expectedOutput: "true" },
      { stdin: "4", expectedOutput: "false" },
      { stdin: "100", expectedOutput: "true" },
      { stdin: "116", expectedOutput: "false" }
    ]
  },
  "js-map-set-intersection": {
    ref: `function setIntersection(a, b) {
  const sb = new Set(b);
  const out = [];
  for (const x of new Set(a)) if (sb.has(x)) out.push(x);
  return out.sort((x, y) => x - y);
}`,
    hidden: [
      { stdin: "0\n2\n1 2", expectedOutput: "EMPTY" },
      { stdin: "2\n1 2\n2\n3 4", expectedOutput: "EMPTY" },
      { stdin: "3\n5 5 5\n2\n5 5", expectedOutput: "5" },
      { stdin: "4\n-1 -2 3 4\n3\n4 -2 9", expectedOutput: "-2 4" },
      { stdin: "3\n1 2 3\n3\n3 2 1", expectedOutput: "1 2 3" }
    ]
  },
  "js-map-isomorphic": {
    ref: `function isIsomorphic(a, b) {
  if (a.length !== b.length) return false;
  const m1 = new Map(), m2 = new Map();
  for (let i = 0; i < a.length; i++) {
    if ((m1.has(a[i]) && m1.get(a[i]) !== b[i]) || (m2.has(b[i]) && m2.get(b[i]) !== a[i])) return false;
    m1.set(a[i], b[i]);
    m2.set(b[i], a[i]);
  }
  return true;
}`,
    hidden: [
      { stdin: "paper title", expectedOutput: "true" },
      { stdin: "badc baba", expectedOutput: "false" },
      { stdin: "a aa", expectedOutput: "false" },
      { stdin: "x y", expectedOutput: "true" },
      { stdin: "ab aa", expectedOutput: "false" }
    ]
  },
  "js-map-subarray-sum-k": {
    ref: `function subarraySum(arr, k) {
  const pref = new Map([[0, 1]]);
  let s = 0, ans = 0;
  for (const x of arr) {
    s += x;
    ans += pref.get(s - k) || 0;
    pref.set(s, (pref.get(s) || 0) + 1);
  }
  return ans;
}`,
    hidden: [
      { stdin: "0\n0", expectedOutput: "0" },
      { stdin: "3\n0 0 0\n0", expectedOutput: "6" },
      { stdin: "5\n1 -1 1 -1 1\n0", expectedOutput: "6" },
      { stdin: "4\n3 4 7 -7\n7", expectedOutput: "3" },
      { stdin: "1\n5\n5", expectedOutput: "1" }
    ]
  },
  "js-map-longest-consecutive": {
    ref: `function longestConsecutive(arr) {
  const s = new Set(arr);
  let best = 0;
  for (const x of s) {
    if (!s.has(x - 1)) {
      let y = x;
      while (s.has(y)) y++;
      best = Math.max(best, y - x);
    }
  }
  return best;
}`,
    hidden: [
      { stdin: "1\n42", expectedOutput: "1" },
      { stdin: "5\n10 20 30 40 50", expectedOutput: "1" },
      { stdin: "7\n0 3 7 2 5 8 4", expectedOutput: "4" },
      { stdin: "5\n-2 -1 0 1 1", expectedOutput: "4" },
      { stdin: "4\n1 2 2 3", expectedOutput: "3" }
    ]
  },
  "js-map-top-k-freq": {
    ref: `function topKFrequent(arr, k) {
  const cnt = new Map();
  for (const x of arr) cnt.set(x, (cnt.get(x) || 0) + 1);
  return [...cnt.entries()]
    .sort((a, b) => b[1] - a[1] || a[0] - b[0])
    .slice(0, k)
    .map((e) => e[0]);
}`,
    hidden: [
      { stdin: "1\n1\n1", expectedOutput: "1" },
      { stdin: "5\n4 4 6 6 2\n2", expectedOutput: "4 6" },
      { stdin: "4\n3 2 1 4\n4", expectedOutput: "1 2 3 4" },
      { stdin: "6\n-1 -1 0 0 0 2\n2", expectedOutput: "0 -1" },
      { stdin: "3\n9 9 9\n1", expectedOutput: "9" }
    ]
  },
  "js-map-group-anagrams": {
    ref: `function groupAnagrams(words) {
  const groups = new Map();
  for (const w of words) {
    const key = w.split("").sort().join("");
    if (!groups.has(key)) groups.set(key, []);
    groups.get(key).push(w);
  }
  return [...groups.values()]
    .map((g) => g.slice().sort())
    .sort((a, b) => (a[0] < b[0] ? -1 : a[0] > b[0] ? 1 : 0));
}`,
    hidden: [
      { stdin: "1\nhello", expectedOutput: "hello" },
      { stdin: "3\nabc bca cab", expectedOutput: "abc bca cab" },
      { stdin: "4\nzz aa bb a", expectedOutput: "a\naa\nbb\nzz" },
      { stdin: "4\nrat tar arc car", expectedOutput: "arc car\nrat tar" },
      { stdin: "2\nab ba", expectedOutput: "ab ba" }
    ]
  },
  "js-map-distinct-windows": {
    ref: `function distinctWindows(arr, k) {
  const n = arr.length;
  if (k <= 0 || k > n) return [];
  const freq = new Map();
  for (let i = 0; i < k; i++) freq.set(arr[i], (freq.get(arr[i]) || 0) + 1);
  const out = [freq.size];
  for (let i = k; i < n; i++) {
    freq.set(arr[i], (freq.get(arr[i]) || 0) + 1);
    const lv = arr[i - k];
    const nv = freq.get(lv) - 1;
    if (nv === 0) freq.delete(lv); else freq.set(lv, nv);
    out.push(freq.size);
  }
  return out;
}`,
    hidden: [
      { stdin: "0\n2", expectedOutput: "EMPTY" },
      { stdin: "3\n1 2 3\n5", expectedOutput: "EMPTY" },
      { stdin: "5\n1 2 3 4 5\n1", expectedOutput: "1 1 1 1 1" },
      { stdin: "5\n1 2 3 4 5\n5", expectedOutput: "5" },
      { stdin: "6\n-1 -1 0 1 1 0\n3", expectedOutput: "2 3 2 2" }
    ]
  },
  "js-map-equal-0-1": {
    ref: `function findMaxLength(arr) {
  const first = new Map([[0, -1]]);
  let bal = 0, best = 0;
  for (let i = 0; i < arr.length; i++) {
    bal += arr[i] === 1 ? 1 : -1;
    if (first.has(bal)) best = Math.max(best, i - first.get(bal));
    else first.set(bal, i);
  }
  return best;
}`,
    hidden: [
      { stdin: "0", expectedOutput: "0" },
      { stdin: "3\n1 1 1", expectedOutput: "0" },
      { stdin: "2\n0 1", expectedOutput: "2" },
      { stdin: "6\n0 1 1 0 1 0", expectedOutput: "6" },
      { stdin: "7\n1 1 1 0 1 0 0", expectedOutput: "6" }
    ]
  },

  // --- 5. Patterns, Stack & Searching ---
  "js-alg-valid-parens": {
    ref: `function isValidBrackets(s) {
  const st = [];
  for (const c of s) {
    if (c === "(") st.push(")");
    else if (c === "[") st.push("]");
    else if (c === "{") st.push("}");
    else if (!st.length || st.pop() !== c) return false;
  }
  return st.length === 0;
}`,
    hidden: [
      { stdin: "", expectedOutput: "true" },
      { stdin: "(((", expectedOutput: "false" },
      { stdin: "]", expectedOutput: "false" },
      { stdin: "{[()]}", expectedOutput: "true" },
      { stdin: "(]", expectedOutput: "false" }
    ]
  },
  "js-alg-binary-search": {
    ref: `function binarySearch(arr, target) {
  let lo = 0, hi = arr.length - 1;
  while (lo <= hi) {
    const mid = (lo + hi) >> 1;
    if (arr[mid] === target) return mid;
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
  "js-alg-next-greater": {
    ref: `function nextGreater(arr) {
  const res = new Array(arr.length).fill(-1);
  const st = [];
  for (let i = 0; i < arr.length; i++) {
    while (st.length && arr[st[st.length - 1]] < arr[i]) res[st.pop()] = arr[i];
    st.push(i);
  }
  return res;
}`,
    hidden: [
      { stdin: "0", expectedOutput: "EMPTY" },
      { stdin: "1\n8", expectedOutput: "-1" },
      { stdin: "4\n1 1 1 2", expectedOutput: "2 2 2 -1" },
      { stdin: "5\n1 3 2 4 1", expectedOutput: "3 4 4 -1 -1" },
      { stdin: "4\n-5 -2 -10 0", expectedOutput: "-2 0 0 -1" }
    ]
  },
  "js-alg-daily-temps": {
    ref: `function dailyTemperatures(arr) {
  const res = new Array(arr.length).fill(0);
  const st = [];
  for (let i = 0; i < arr.length; i++) {
    while (st.length && arr[st[st.length - 1]] < arr[i]) {
      const j = st.pop();
      res[j] = i - j;
    }
    st.push(i);
  }
  return res;
}`,
    hidden: [
      { stdin: "0", expectedOutput: "EMPTY" },
      { stdin: "1\n70", expectedOutput: "0" },
      { stdin: "4\n50 50 50 50", expectedOutput: "0 0 0 0" },
      { stdin: "4\n30 40 50 60", expectedOutput: "1 1 1 0" },
      { stdin: "5\n80 60 65 70 90", expectedOutput: "4 1 1 1 0" }
    ]
  },
  "js-alg-container-water": {
    ref: `function maxArea(arr) {
  let l = 0, r = arr.length - 1, best = 0;
  while (l < r) {
    best = Math.max(best, (r - l) * Math.min(arr[l], arr[r]));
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
  "js-alg-rotated-search": {
    ref: `function searchRotated(arr, target) {
  let lo = 0, hi = arr.length - 1;
  while (lo <= hi) {
    const mid = (lo + hi) >> 1;
    if (arr[mid] === target) return mid;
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
  "js-alg-min-subarray": {
    ref: `function minSubArrayLen(arr, target) {
  let l = 0, sum = 0, best = Infinity;
  for (let r = 0; r < arr.length; r++) {
    sum += arr[r];
    while (sum >= target) { best = Math.min(best, r - l + 1); sum -= arr[l++]; }
  }
  return best === Infinity ? 0 : best;
}`,
    hidden: [
      { stdin: "0\n5", expectedOutput: "0" },
      { stdin: "3\n1 4 4\n4", expectedOutput: "1" },
      { stdin: "4\n1 2 3 4\n10", expectedOutput: "4" },
      { stdin: "4\n5 1 2 4\n7", expectedOutput: "3" },
      { stdin: "2\n2 2\n5", expectedOutput: "0" }
    ]
  },
  "js-alg-coin-change": {
    ref: `function coinChange(coins, amount) {
  const dp = new Array(amount + 1).fill(amount + 1);
  dp[0] = 0;
  for (let a = 1; a <= amount; a++) {
    for (const c of coins) if (c <= a) dp[a] = Math.min(dp[a], dp[a - c] + 1);
  }
  return dp[amount] > amount ? -1 : dp[amount];
}`,
    hidden: [
      { stdin: "1\n1\n0", expectedOutput: "0" },
      { stdin: "1\n1\n2", expectedOutput: "2" },
      { stdin: "3\n2 5 10\n27", expectedOutput: "4" },
      { stdin: "2\n3 7\n5", expectedOutput: "-1" },
      { stdin: "4\n1 3 4 5\n7", expectedOutput: "2" }
    ]
  },
  "js-alg-sliding-max": {
    ref: `function maxSlidingWindow(arr, k) {
  const n = arr.length;
  if (!n || k <= 0 || k > n) return [];
  const dq = [], out = [];
  let head = 0;
  for (let i = 0; i < n; i++) {
    while (head < dq.length && dq[head] <= i - k) head++;
    while (dq.length > head && arr[dq[dq.length - 1]] <= arr[i]) dq.pop();
    dq.push(i);
    if (i >= k - 1) out.push(arr[dq[head]]);
  }
  return out;
}`,
    hidden: [
      { stdin: "0\n1", expectedOutput: "EMPTY" },
      { stdin: "1\n7\n1", expectedOutput: "7" },
      { stdin: "4\n9 7 5 3\n2", expectedOutput: "9 7 5" },
      { stdin: "5\n-7 -8 -5 -6 -4\n3", expectedOutput: "-5 -5 -4" },
      { stdin: "4\n5 5 5 5\n4", expectedOutput: "5" }
    ]
  },
  "js-alg-trap-water": {
    ref: `function trapWater(arr) {
  let l = 0, r = arr.length - 1, lm = 0, rm = 0, total = 0;
  while (l < r) {
    if (arr[l] < arr[r]) { lm = Math.max(lm, arr[l]); total += lm - arr[l++]; }
    else { rm = Math.max(rm, arr[r]); total += rm - arr[r--]; }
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
  }
};

export const JS_PRIV = Object.fromEntries(
  JS_PACK.map((q) => {
    const s = SOLS[q.id];
    return [q.id, buildServerDriver(q, s.ref, s.hidden)];
  })
);
