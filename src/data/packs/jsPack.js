// ==============================================================================
// JavaScript Question Pack: 54 Questions across all 5 JS Categories (+1 existing = 55)
// ==============================================================================

import { buildMultiLangQuestion } from "./driverBuilders.js";

function jsParser(kind, fnName) {
  switch (kind) {
    case "int1":
      return `const _tok = _raw.trim().split(/\\s+/).filter(Boolean);\nconst n = _tok.length ? Number(_tok[0]) : 0;\nconst _res = ${fnName}(n);`;
    case "ints_a_b":
      return `const _tok = _raw.trim().split(/\\s+/).filter(Boolean);\nconst a = _tok.length > 0 ? Number(_tok[0]) : 0;\nconst b = _tok.length > 1 ? Number(_tok[1]) : 0;\nconst _res = ${fnName}(a, b);`;
    case "arr":
      return `const _tok = _raw.trim().split(/\\s+/).filter(Boolean);\nconst _n = _tok.length ? Number(_tok[0]) : 0;\nconst arr = _tok.slice(1, 1 + _n).map(Number);\nconst _res = ${fnName}(arr);`;
    case "arr_k":
      return `const _tok = _raw.trim().split(/\\s+/).filter(Boolean);\nconst _n = _tok.length ? Number(_tok[0]) : 0;\nconst arr = _tok.slice(1, 1 + _n).map(Number);\nconst k = _tok.length > 1 + _n ? Number(_tok[1 + _n]) : 0;\nconst _res = ${fnName}(arr, k);`;
    case "arr_arr":
      return `const _tok = _raw.trim().split(/\\s+/).filter(Boolean);\nlet _i = 0;\nconst _n1 = _i < _tok.length ? Number(_tok[_i++]) : 0;\nconst a = _tok.slice(_i, _i + _n1).map(Number); _i += _n1;\nconst _n2 = _i < _tok.length ? Number(_tok[_i++]) : 0;\nconst b = _tok.slice(_i, _i + _n2).map(Number);\nconst _res = ${fnName}(a, b);`;
    case "mat":
      return `const _tok = _raw.trim().split(/\\s+/).filter(Boolean);\nconst _r = _tok.length > 0 ? Number(_tok[0]) : 0;\nconst _c = _tok.length > 1 ? Number(_tok[1]) : 0;\nconst grid = [];\nfor (let r = 0; r < _r; r++) grid.push(_tok.slice(2 + r * _c, 2 + (r + 1) * _c).map(Number));\nconst _res = ${fnName}(grid);`;
    case "str_line":
      return `const s = _raw.replace(/\\r\\n/g, "\\n").split("\\n")[0] || "";\nconst _res = ${fnName}(s);`;
    case "str_tok":
      return `const _tok = _raw.trim().split(/\\s+/).filter(Boolean);\nconst s = _tok[0] || "";\nconst _res = ${fnName}(s);`;
    case "two_str":
      return `const _tok = _raw.trim().split(/\\s+/).filter(Boolean);\nconst a = _tok[0] || "";\nconst b = _tok[1] || "";\nconst _res = ${fnName}(a, b);`;
    case "str_arr":
      return `const _tok = _raw.trim().split(/\\s+/).filter(Boolean);\nconst _n = _tok.length ? Number(_tok[0]) : 0;\nconst words = _tok.slice(1, 1 + _n);\nconst _res = ${fnName}(words);`;
    default:
      return `const _res = null;`;
  }
}

function jsPrinter(outType) {
  switch (outType) {
    case "bool":
      return `console.log(_res ? "true" : "false");`;
    case "arr":
      return `console.log(!_res || _res.length === 0 ? "EMPTY" : _res.join(" "));`;
    case "mat":
      return `console.log(!_res || _res.length === 0 ? "EMPTY" : _res.map((r) => r.join(" ")).join("\\n"));`;
    default:
      return `console.log(String(_res));`;
  }
}

function jsQ({ id, title, topicId, topicName, subtopic, difficulty, marks, desc, inFmt, outFmt, cons, fn, kind, outType = "scalar", starter, hints = [], pub = [] }) {
  const fnName = fn.match(/function\s+([a-zA-Z0-9_]+)/)?.[1] || "solve";
  const lockedHeader = `const _fs = require("fs");`;
  const lockedFooter = `const _raw = _fs.readFileSync(0, "utf8");\n${jsParser(kind, fnName)}\n${jsPrinter(outType)}`;
  return buildMultiLangQuestion({
    id,
    title,
    language: "JavaScript",
    languageId: "javascript",
    topicId,
    topicName,
    subtopic,
    difficulty,
    marks: marks || (difficulty === "Hard" ? 10 : 5),
    description: desc,
    inputFormat: inFmt,
    outputFormat: outFmt,
    constraints: cons,
    functionSignature: fn,
    lockedHeader,
    lockedFooter,
    starterCode: starter,
    hints,
    publicTestCases: pub
  });
}

export const JS_PACK = [
  // --- 1. ES6+ Fundamentals (11 Qs) ---
  jsQ({
    id: "js-fun-digit-sum",
    title: "Sum of Digits Until One Digit",
    topicId: "js-fundamentals",
    topicName: "ES6+ Fundamentals",
    subtopic: "Math & Loops",
    difficulty: "Easy",
    desc: "Repeatedly sum digits of non-negative integer `n` until a single digit remains.",
    inFmt: "Non-negative integer n.",
    outFmt: "Single-digit integer.",
    cons: "0 <= n <= 10^15",
    fn: "function digitalRoot(n)",
    kind: "int1",
    starter: `function digitalRoot(n) {\n  return 0;\n}`,
    pub: [
      { stdin: "38", expectedOutput: "2", explanation: "3 + 8 = 11 -> 2." },
      { stdin: "0", expectedOutput: "0", explanation: "0 returns 0." }
    ]
  }),
  jsQ({
    id: "js-fun-gcd",
    title: "Euclidean GCD of Two Integers",
    topicId: "js-fundamentals",
    topicName: "ES6+ Fundamentals",
    subtopic: "Recursion",
    difficulty: "Easy",
    desc: "Return the greatest common divisor of two positive integers `a` and `b`.",
    inFmt: "a b",
    outFmt: "GCD integer.",
    cons: "1 <= a, b <= 10^9",
    fn: "function gcd(a, b)",
    kind: "ints_a_b",
    starter: `function gcd(a, b) {\n  return 1;\n}`,
    pub: [
      { stdin: "54 24", expectedOutput: "6", explanation: "gcd(54, 24) = 6." },
      { stdin: "17 13", expectedOutput: "1", explanation: "Coprime pair." }
    ]
  }),
  jsQ({
    id: "js-fun-is-prime",
    title: "Prime Number Checker",
    topicId: "js-fundamentals",
    topicName: "ES6+ Fundamentals",
    subtopic: "Conditionals & Loops",
    difficulty: "Easy",
    desc: "Return true if `n` is a prime number, else false.",
    inFmt: "Integer n.",
    outFmt: "true or false.",
    cons: "-10^9 <= n <= 10^9",
    fn: "function isPrime(n)",
    kind: "int1",
    outType: "bool",
    starter: `function isPrime(n) {\n  return false;\n}`,
    pub: [
      { stdin: "29", expectedOutput: "true", explanation: "29 is prime." },
      { stdin: "1", expectedOutput: "false", explanation: "1 is not prime." }
    ]
  }),
  jsQ({
    id: "js-fun-power-of-two",
    title: "Power of Two Check",
    topicId: "js-fundamentals",
    topicName: "ES6+ Fundamentals",
    subtopic: "Bitwise Logic",
    difficulty: "Easy",
    desc: "Return true if `n` is a positive exact power of two.",
    inFmt: "Integer n.",
    outFmt: "true or false.",
    cons: "-2^30 <= n <= 2^30",
    fn: "function isPowerOfTwo(n)",
    kind: "int1",
    outType: "bool",
    starter: `function isPowerOfTwo(n) {\n  return false;\n}`,
    pub: [
      { stdin: "16", expectedOutput: "true", explanation: "2^4 = 16." },
      { stdin: "0", expectedOutput: "false", explanation: "0 is not a power of 2." }
    ]
  }),
  jsQ({
    id: "js-fun-climb-stairs",
    title: "Climbing Stairs Ways",
    topicId: "js-fundamentals",
    topicName: "ES6+ Fundamentals",
    subtopic: "Dynamic Programming",
    difficulty: "Easy",
    desc: "Count distinct ways to reach top step `n` moving 1 or 2 steps per move.",
    inFmt: "Integer n.",
    outFmt: "Distinct ways.",
    cons: "0 <= n <= 45",
    fn: "function climbStairs(n)",
    kind: "int1",
    starter: `function climbStairs(n) {\n  return 1;\n}`,
    pub: [
      { stdin: "3", expectedOutput: "3", explanation: "3 combinations." },
      { stdin: "5", expectedOutput: "8", explanation: "8 combinations." }
    ]
  }),
  jsQ({
    id: "js-fun-count-bits",
    title: "Count Set Bits in Integer",
    topicId: "js-fundamentals",
    topicName: "ES6+ Fundamentals",
    subtopic: "Bitwise",
    difficulty: "Easy",
    desc: "Count `1` bits in the binary form of non-negative integer `n`.",
    inFmt: "Non-negative integer n.",
    outFmt: "Number of 1 bits.",
    cons: "0 <= n <= 2^31 - 1",
    fn: "function hammingWeight(n)",
    kind: "int1",
    starter: `function hammingWeight(n) {\n  return 0;\n}`,
    pub: [
      { stdin: "11", expectedOutput: "3", explanation: "1011 has 3 ones." },
      { stdin: "128", expectedOutput: "1", explanation: "Power of 2 has 1 one." }
    ]
  }),
  jsQ({
    id: "js-fun-fast-pow-mod",
    title: "Modular Exponentiation",
    topicId: "js-fundamentals",
    topicName: "ES6+ Fundamentals",
    subtopic: "Binary Exponentiation",
    difficulty: "Medium",
    desc: "Compute `(base ** exp) % 1000000007` using BigInt binary exponentiation.",
    inFmt: "Two non-negative integers a b.",
    outFmt: "Result mod 10^9 + 7.",
    cons: "0 <= a, b <= 10^9",
    fn: "function modPow(a, b)",
    kind: "ints_a_b",
    starter: `function modPow(a, b) {\n  return 0;\n}`,
    pub: [
      { stdin: "2 10", expectedOutput: "1024", explanation: "2^10 = 1024." },
      { stdin: "5 0", expectedOutput: "1", explanation: "Power 0 yields 1." }
    ]
  }),
  jsQ({
    id: "js-fun-flatten-nested-depth",
    title: "Triangular Numbers Count <= Target",
    topicId: "js-fundamentals",
    topicName: "ES6+ Fundamentals",
    subtopic: "Math & Binary Search",
    difficulty: "Easy",
    desc: "Arrange `n` coins into rows where row `i` requires `i` coins. Return the number of full rows formed.",
    inFmt: "Non-negative integer n.",
    outFmt: "Completed row count.",
    cons: "0 <= n <= 2^31 - 1",
    fn: "function arrangeCoins(n)",
    kind: "int1",
    starter: `function arrangeCoins(n) {\n  return 0;\n}`,
    pub: [
      { stdin: "5", expectedOutput: "2", explanation: "1 + 2 <= 5 < 1 + 2 + 3." },
      { stdin: "8", expectedOutput: "3", explanation: "1 + 2 + 3 = 6 <= 8." }
    ]
  }),
  jsQ({
    id: "js-fun-sieve-primes",
    title: "Count Primes Below N",
    topicId: "js-fundamentals",
    topicName: "ES6+ Fundamentals",
    subtopic: "Sieve",
    difficulty: "Medium",
    desc: "Count prime numbers strictly less than integer `n`.",
    inFmt: "Integer n.",
    outFmt: "Count of primes < n.",
    cons: "0 <= n <= 5*10^5",
    fn: "function countPrimes(n)",
    kind: "int1",
    starter: `function countPrimes(n) {\n  return 0;\n}`,
    pub: [
      { stdin: "10", expectedOutput: "4", explanation: "2, 3, 5, 7." },
      { stdin: "0", expectedOutput: "0", explanation: "None." }
    ]
  }),
  jsQ({
    id: "js-fun-fibonacci-mod",
    title: "Nth Fibonacci Mod 10^9+7",
    topicId: "js-fundamentals",
    topicName: "ES6+ Fundamentals",
    subtopic: "Iteration",
    difficulty: "Medium",
    desc: "Compute `F(n) % 1000000007` iteratively (`F(0)=0, F(1)=1`).",
    inFmt: "Non-negative integer n.",
    outFmt: "F(n) % 10^9+7.",
    cons: "0 <= n <= 10^5",
    fn: "function fibMod(n)",
    kind: "int1",
    starter: `function fibMod(n) {\n  return 0;\n}`,
    pub: [
      { stdin: "10", expectedOutput: "55", explanation: "10th Fibonacci." },
      { stdin: "50", expectedOutput: "586268941", explanation: "Reduced modulo 10^9+7." }
    ]
  }),
  jsQ({
    id: "js-fun-josephus",
    title: "Circular Elimination Winner",
    topicId: "js-fundamentals",
    topicName: "ES6+ Fundamentals",
    subtopic: "Recursion",
    difficulty: "Hard",
    desc: "With `n` players (`1..n`), eliminate every `k`-th person around the circle until one winner stays. Return the 1-based winner.",
    inFmt: "Two integers n k.",
    outFmt: "Winner label.",
    cons: "1 <= n, k <= 10^5",
    fn: "function findTheWinner(n, k)",
    kind: "ints_a_b",
    starter: `function findTheWinner(n, k) {\n  return 1;\n}`,
    pub: [
      { stdin: "5 2", expectedOutput: "3", explanation: "Survivor is 3." },
      { stdin: "6 5", expectedOutput: "1", explanation: "Survivor is 1." }
    ]
  }),

  // --- 2. Arrays & Intervals (11 Qs) ---
  jsQ({
    id: "js-arr-rotate-right",
    title: "Rotate Array Right by K",
    topicId: "js-arrays",
    topicName: "Arrays & Intervals",
    subtopic: "Array Manipulation",
    difficulty: "Easy",
    desc: "Rotate `arr` right by `k` steps.",
    inFmt: "n, n integers, k.",
    outFmt: "Rotated integers or EMPTY.",
    cons: "0 <= n <= 10^5",
    fn: "function rotateRight(arr, k)",
    kind: "arr_k",
    outType: "arr",
    starter: `function rotateRight(arr, k) {\n  return arr;\n}`,
    pub: [
      { stdin: "5\n1 2 3 4 5\n2", displayInput: "[1,2,3,4,5], k=2", expectedOutput: "4 5 1 2 3", explanation: "Last 2 moved to front." },
      { stdin: "2\n10 20\n4", displayInput: "[10,20], k=4", expectedOutput: "10 20", explanation: "Full cycles." }
    ]
  }),
  jsQ({
    id: "js-arr-move-zeros",
    title: "Move Zeros to End",
    topicId: "js-arrays",
    topicName: "Arrays & Intervals",
    subtopic: "Two Pointers",
    difficulty: "Easy",
    desc: "Shift all zeros to the right preserving non-zero order.",
    inFmt: "n followed by n integers.",
    outFmt: "Reordered array or EMPTY.",
    cons: "0 <= n <= 10^5",
    fn: "function moveZeros(arr)",
    kind: "arr",
    outType: "arr",
    starter: `function moveZeros(arr) {\n  return arr;\n}`,
    pub: [
      { stdin: "5\n0 1 0 3 12", displayInput: "[0,1,0,3,12]", expectedOutput: "1 3 12 0 0", explanation: "Stable partition." },
      { stdin: "2\n0 0", displayInput: "[0,0]", expectedOutput: "0 0", explanation: "All zeros." }
    ]
  }),
  jsQ({
    id: "js-arr-second-largest",
    title: "Second Largest Distinct Element",
    topicId: "js-arrays",
    topicName: "Arrays & Intervals",
    subtopic: "Single Pass",
    difficulty: "Easy",
    desc: "Find the second largest distinct value in `arr`, or `-1` if nonexistent.",
    inFmt: "n followed by n integers.",
    outFmt: "Second largest or -1.",
    cons: "0 <= n <= 10^5",
    fn: "function secondLargest(arr)",
    kind: "arr",
    starter: `function secondLargest(arr) {\n  return -1;\n}`,
    pub: [
      { stdin: "4\n10 20 20 5", displayInput: "[10,20,20,5]", expectedOutput: "10", explanation: "20 is max, 10 is second distinct." },
      { stdin: "2\n8 8", displayInput: "[8,8]", expectedOutput: "-1", explanation: "Only one distinct element." }
    ]
  }),
  jsQ({
    id: "js-arr-remove-dups-sorted",
    title: "Deduplicate Sorted Array",
    topicId: "js-arrays",
    topicName: "Arrays & Intervals",
    subtopic: "Two Pointers",
    difficulty: "Easy",
    desc: "Given a sorted integer array, return a deduplicated array preserving sorted order.",
    inFmt: "n followed by n sorted integers.",
    outFmt: "Unique values or EMPTY.",
    cons: "0 <= n <= 10^5",
    fn: "function uniqueSorted(arr)",
    kind: "arr",
    outType: "arr",
    starter: `function uniqueSorted(arr) {\n  return [];\n}`,
    pub: [
      { stdin: "6\n1 1 2 2 2 3", displayInput: "[1,1,2,2,2,3]", expectedOutput: "1 2 3", explanation: "Unique values kept." },
      { stdin: "0", displayInput: "[]", expectedOutput: "EMPTY", explanation: "Empty input." }
    ]
  }),
  jsQ({
    id: "js-arr-max-subarray",
    title: "Maximum Contiguous Subarray Sum",
    topicId: "js-arrays",
    topicName: "Arrays & Intervals",
    subtopic: "Kadane Algorithm",
    difficulty: "Medium",
    desc: "Find the largest sum among non-empty subarrays of `arr`.",
    inFmt: "n followed by n integers.",
    outFmt: "Maximum sum.",
    cons: "1 <= n <= 10^5",
    fn: "function maxSubArray(arr)",
    kind: "arr",
    starter: `function maxSubArray(arr) {\n  return 0;\n}`,
    pub: [
      { stdin: "9\n-2 1 -3 4 -1 2 1 -5 4", displayInput: "[-2,1,-3,4,-1,2,1,-5,4]", expectedOutput: "6", explanation: "[4,-1,2,1] = 6." },
      { stdin: "2\n-5 -2", displayInput: "[-5,-2]", expectedOutput: "-2", explanation: "Least negative subarray." }
    ]
  }),
  jsQ({
    id: "js-arr-product-except-self",
    title: "Product of Array Except Self",
    topicId: "js-arrays",
    topicName: "Arrays & Intervals",
    subtopic: "Prefix Products",
    difficulty: "Medium",
    desc: "Return array `out` where `out[i]` is the product of all elements except `arr[i]` without division.",
    inFmt: "n followed by n integers.",
    outFmt: "Space-separated products or EMPTY.",
    cons: "0 <= n <= 10^4",
    fn: "function productExceptSelf(arr)",
    kind: "arr",
    outType: "arr",
    starter: `function productExceptSelf(arr) {\n  return [];\n}`,
    pub: [
      { stdin: "4\n1 2 3 4", displayInput: "[1,2,3,4]", expectedOutput: "24 12 8 6", explanation: "Prefix * suffix products." },
      { stdin: "5\n-1 1 0 -3 3", displayInput: "[-1,1,0,-3,3]", expectedOutput: "0 0 9 0 0", explanation: "Handles zero correctly." }
    ]
  }),
  jsQ({
    id: "js-arr-merge-intervals",
    title: "Merge Overlapping Intervals",
    topicId: "js-arrays",
    topicName: "Arrays & Intervals",
    subtopic: "Intervals",
    difficulty: "Medium",
    desc: "Merge all overlapping `[start, end]` intervals in an `r x 2` matrix.",
    inFmt: "r 2 followed by rows.",
    outFmt: "Merged intervals or EMPTY.",
    cons: "0 <= r <= 10^4",
    fn: "function mergeIntervals(grid)",
    kind: "mat",
    outType: "mat",
    starter: `function mergeIntervals(grid) {\n  return grid;\n}`,
    pub: [
      { stdin: "4 2\n1 3\n2 6\n8 10\n15 18", displayInput: "[[1,3],[2,6],[8,10],[15,18]]", expectedOutput: "1 6\n8 10\n15 18", explanation: "[1,3] & [2,6] merge." },
      { stdin: "2 2\n1 4\n0 4", displayInput: "[[1,4],[0,4]]", expectedOutput: "0 4", explanation: "Sorted first." }
    ]
  }),
  jsQ({
    id: "js-arr-insert-interval",
    title: "Count Overlapping Meetings Rooms Needed",
    topicId: "js-arrays",
    topicName: "Arrays & Intervals",
    subtopic: "Intervals Sweep Line",
    difficulty: "Medium",
    desc: "Given `r` half-open `[start, end)` intervals, return the minimum number of meeting rooms needed concurrently.",
    inFmt: "r 2 followed by [start, end) pairs.",
    outFmt: "Minimum rooms required.",
    cons: "0 <= r <= 10^4",
    fn: "function minMeetingRooms(grid)",
    kind: "mat",
    starter: `function minMeetingRooms(grid) {\n  return 0;\n}`,
    pub: [
      { stdin: "3 2\n0 30\n5 10\n15 20", displayInput: "[[0,30],[5,10],[15,20]]", expectedOutput: "2", explanation: "0-30 overlaps with each shorter interval." },
      { stdin: "2 2\n7 10\n2 4", displayInput: "[[7,10],[2,4]]", expectedOutput: "1", explanation: "Disjoint schedules." }
    ]
  }),
  jsQ({
    id: "js-arr-spiral-matrix",
    title: "Spiral Matrix Order",
    topicId: "js-arrays",
    topicName: "Arrays & Intervals",
    subtopic: "Matrix",
    difficulty: "Medium",
    desc: "Traverse an `r x c` matrix in clockwise spiral order.",
    inFmt: "r c followed by grid values.",
    outFmt: "Spiral integers or EMPTY.",
    cons: "0 <= r, c <= 100",
    fn: "function spiralOrder(grid)",
    kind: "mat",
    outType: "arr",
    starter: `function spiralOrder(grid) {\n  return [];\n}`,
    pub: [
      { stdin: "3 3\n1 2 3\n4 5 6\n7 8 9", displayInput: "3x3 grid", expectedOutput: "1 2 3 6 9 8 7 4 5", explanation: "Clockwise border." },
      { stdin: "1 3\n7 8 9", displayInput: "[[7,8,9]]", expectedOutput: "7 8 9", explanation: "Single row." }
    ]
  }),
  jsQ({
    id: "js-arr-next-permutation",
    title: "Next Lexicographical Permutation",
    topicId: "js-arrays",
    topicName: "Arrays & Intervals",
    subtopic: "Array Transforms",
    difficulty: "Hard",
    desc: "Compute the next greater lexicographical permutation of `arr`, wrapping to ascending order if already at the maximum permutation.",
    inFmt: "n followed by n integers.",
    outFmt: "Next permutation or EMPTY.",
    cons: "0 <= n <= 10^4",
    fn: "function nextPermutation(arr)",
    kind: "arr",
    outType: "arr",
    starter: `function nextPermutation(arr) {\n  return arr;\n}`,
    pub: [
      { stdin: "3\n1 2 3", displayInput: "[1,2,3]", expectedOutput: "1 3 2", explanation: "Swap 2 and 3." },
      { stdin: "3\n3 2 1", displayInput: "[3,2,1]", expectedOutput: "1 2 3", explanation: "Wraps around to smallest." }
    ]
  }),
  jsQ({
    id: "js-arr-first-missing-pos",
    title: "First Missing Positive Integer",
    topicId: "js-arrays",
    topicName: "Arrays & Intervals",
    subtopic: "In-Place Cyclic Sort",
    difficulty: "Hard",
    desc: "Find the smallest positive integer (`>= 1`) missing from unsorted `arr`.",
    inFmt: "n followed by n integers.",
    outFmt: "Smallest missing positive.",
    cons: "0 <= n <= 10^5",
    fn: "function firstMissingPositive(arr)",
    kind: "arr",
    starter: `function firstMissingPositive(arr) {\n  return 1;\n}`,
    pub: [
      { stdin: "4\n3 4 -1 1", displayInput: "[3,4,-1,1]", expectedOutput: "2", explanation: "2 is smallest missing >= 1." },
      { stdin: "3\n7 8 9", displayInput: "[7,8,9]", expectedOutput: "1", explanation: "1 is absent." }
    ]
  }),

  // --- 3. Strings & Parsing (11 Qs) ---
  jsQ({
    id: "js-str-valid-palindrome",
    title: "Alphanumeric Palindrome",
    topicId: "js-strings",
    topicName: "Strings & Parsing",
    subtopic: "Regex & Two Pointers",
    difficulty: "Easy",
    desc: "Check if `s` is a palindrome ignoring case and non-alphanumeric characters.",
    inFmt: "Line string s.",
    outFmt: "true or false.",
    cons: "0 <= s.length <= 10^5",
    fn: "function isPalindrome(s)",
    kind: "str_line",
    outType: "bool",
    starter: `function isPalindrome(s) {\n  return true;\n}`,
    pub: [
      { stdin: "A man, a plan, a canal: Panama", expectedOutput: "true", explanation: "Valid alphanumeric palindrome." },
      { stdin: "race a car", expectedOutput: "false", explanation: "Not a palindrome." }
    ]
  }),
  jsQ({
    id: "js-str-reverse-words",
    title: "Reverse Words Cleanly",
    topicId: "js-strings",
    topicName: "Strings & Parsing",
    subtopic: "Parsing",
    difficulty: "Easy",
    desc: "Reverse whitespace-separated words in `s`, collapsing multiple spaces and trimming edges.",
    inFmt: "Line string s.",
    outFmt: "Reversed normalized string.",
    cons: "0 <= s.length <= 10^5",
    fn: "function reverseWords(s)",
    kind: "str_line",
    starter: `function reverseWords(s) {\n  return "";\n}`,
    pub: [
      { stdin: "  hello   world  ", expectedOutput: "world hello", explanation: "Normalized spaces." },
      { stdin: "one two three", expectedOutput: "three two one", explanation: "Reversed word order." }
    ]
  }),
  jsQ({
    id: "js-str-valid-anagram",
    title: "Valid Anagram",
    topicId: "js-strings",
    topicName: "Strings & Parsing",
    subtopic: "Character Map",
    difficulty: "Easy",
    desc: "Check if tokens `a` and `b` are anagrams.",
    inFmt: "Two strings a b.",
    outFmt: "true or false.",
    cons: "1 <= a.length, b.length <= 10^5",
    fn: "function isAnagram(a, b)",
    kind: "two_str",
    outType: "bool",
    starter: `function isAnagram(a, b) {\n  return false;\n}`,
    pub: [
      { stdin: "anagram nagaram", expectedOutput: "true", explanation: "Exact same counts." },
      { stdin: "rat car", expectedOutput: "false", explanation: "Mismatch." }
    ]
  }),
  jsQ({
    id: "js-str-longest-prefix",
    title: "Longest Common Prefix",
    topicId: "js-strings",
    topicName: "Strings & Parsing",
    subtopic: "Prefix",
    difficulty: "Easy",
    desc: "Return longest prefix common to all `n` words, or `\"NONE\"` if none.",
    inFmt: "n followed by n strings.",
    outFmt: "Common prefix or NONE.",
    cons: "0 <= n <= 5000",
    fn: "function longestCommonPrefix(words)",
    kind: "str_arr",
    starter: `function longestCommonPrefix(words) {\n  return "NONE";\n}`,
    pub: [
      { stdin: "3\nflower flow flight", expectedOutput: "fl", explanation: "fl." },
      { stdin: "2\ndog cat", expectedOutput: "NONE", explanation: "No shared prefix." }
    ]
  }),
  jsQ({
    id: "js-str-rle-compress",
    title: "Run-Length Encoding",
    topicId: "js-strings",
    topicName: "Strings & Parsing",
    subtopic: "Compression",
    difficulty: "Easy",
    desc: "Encode runs of identical characters as `<char><count>` (return `\"\"` for empty string).",
    inFmt: "Line string s.",
    outFmt: "Compressed string.",
    cons: "0 <= s.length <= 10^5",
    fn: "function compressString(s)",
    kind: "str_line",
    starter: `function compressString(s) {\n  return "";\n}`,
    pub: [
      { stdin: "aaabbc", expectedOutput: "a3b2c1", explanation: "Encoded consecutive runs." },
      { stdin: "x", expectedOutput: "x1", explanation: "Single char." }
    ]
  }),
  jsQ({
    id: "js-str-roman-to-int",
    title: "Roman Numeral to Integer",
    topicId: "js-strings",
    topicName: "Strings & Parsing",
    subtopic: "Parsing",
    difficulty: "Easy",
    desc: "Convert Roman numeral `s` (`1..3999`) to decimal integer.",
    inFmt: "Token s.",
    outFmt: "Integer value.",
    cons: "1 <= s.length <= 20",
    fn: "function romanToInt(s)",
    kind: "str_tok",
    starter: `function romanToInt(s) {\n  return 0;\n}`,
    pub: [
      { stdin: "MCMXCIV", expectedOutput: "1994", explanation: "1000+900+90+4." },
      { stdin: "LVIII", expectedOutput: "58", explanation: "50+5+3." }
    ]
  }),
  jsQ({
    id: "js-str-longest-unique",
    title: "Longest Substring Without Repeats",
    topicId: "js-strings",
    topicName: "Strings & Parsing",
    subtopic: "Sliding Window",
    difficulty: "Medium",
    desc: "Return max length of a substring with no duplicate characters.",
    inFmt: "Line string s.",
    outFmt: "Max length.",
    cons: "0 <= s.length <= 10^5",
    fn: "function lengthOfLongestSubstring(s)",
    kind: "str_line",
    starter: `function lengthOfLongestSubstring(s) {\n  return 0;\n}`,
    pub: [
      { stdin: "abcabcbb", expectedOutput: "3", explanation: "abc." },
      { stdin: "pwwkew", expectedOutput: "3", explanation: "wke." }
    ]
  }),
  jsQ({
    id: "js-str-longest-pal-sub",
    title: "Longest Palindromic Substring",
    topicId: "js-strings",
    topicName: "Strings & Parsing",
    subtopic: "Center Expansion",
    difficulty: "Medium",
    desc: "Return the earliest longest palindromic substring in `s`.",
    inFmt: "Token s.",
    outFmt: "Longest palindrome.",
    cons: "1 <= s.length <= 2000",
    fn: "function longestPalindrome(s)",
    kind: "str_tok",
    starter: `function longestPalindrome(s) {\n  return "";\n}`,
    pub: [
      { stdin: "babad", expectedOutput: "bab", explanation: "Earliest length 3." },
      { stdin: "cbbd", expectedOutput: "bb", explanation: "Length 2." }
    ]
  }),
  jsQ({
    id: "js-str-decode-nested",
    title: "Decode Nested Multiplier String",
    topicId: "js-strings",
    topicName: "Strings & Parsing",
    subtopic: "Stack Parsing",
    difficulty: "Medium",
    desc: "Expand `k[sub]` encoded segments supporting nested brackets.",
    inFmt: "Token s.",
    outFmt: "Expanded string.",
    cons: "1 <= s.length <= 500",
    fn: "function decodeString(s)",
    kind: "str_tok",
    starter: `function decodeString(s) {\n  return s;\n}`,
    pub: [
      { stdin: "3[a2[c]]", expectedOutput: "accaccacc", explanation: "Inner then outer." },
      { stdin: "2[ab]c", expectedOutput: "ababc", explanation: "abab + c." }
    ]
  }),
  jsQ({
    id: "js-str-camel-kebab",
    title: "Convert camelCase to kebab-case",
    topicId: "js-strings",
    topicName: "Strings & Parsing",
    subtopic: "Formatting",
    difficulty: "Easy",
    desc: "Convert a camelCase identifier into lowercase kebab-case by inserting `-` before uppercase letters (skip leading dash if first char uppercase).",
    inFmt: "Token s.",
    outFmt: "kebab-case token.",
    cons: "1 <= s.length <= 10^4",
    fn: "function toKebabCase(s)",
    kind: "str_tok",
    starter: `function toKebabCase(s) {\n  return s.toLowerCase();\n}`,
    pub: [
      { stdin: "camelCaseString", expectedOutput: "camel-case-string", explanation: "Breaks at C and S." },
      { stdin: "UserProfile", expectedOutput: "user-profile", explanation: "No leading hyphen." }
    ]
  }),
  jsQ({
    id: "js-str-min-window",
    title: "Minimum Window Substring",
    topicId: "js-strings",
    topicName: "Strings & Parsing",
    subtopic: "Sliding Window",
    difficulty: "Hard",
    desc: "Return shortest substring of `a` containing all characters of `b` with multiplicity, or `\"NONE\"`.",
    inFmt: "Two tokens a b.",
    outFmt: "Minimum covering window or NONE.",
    cons: "1 <= a.length, b.length <= 10^5",
    fn: "function minWindow(a, b)",
    kind: "two_str",
    starter: `function minWindow(a, b) {\n  return "NONE";\n}`,
    pub: [
      { stdin: "ADOBECODEBANC ABC", expectedOutput: "BANC", explanation: "Smallest covering substring." },
      { stdin: "a aa", expectedOutput: "NONE", explanation: "Impossible." }
    ]
  }),

  // --- 4. Map, Set & Frequency (11 Qs) ---
  jsQ({
    id: "js-map-two-sum",
    title: "Two Sum Index Lookup",
    topicId: "js-maps-sets",
    topicName: "Map, Set & Frequency",
    subtopic: "Map Lookup",
    difficulty: "Easy",
    desc: "Return 0-based `[i, j]` (`i < j`) summing to `target`, or `[-1, -1]`.",
    inFmt: "n, n integers, target.",
    outFmt: "Two indices.",
    cons: "0 <= n <= 10^5",
    fn: "function twoSum(arr, target)",
    kind: "arr_k",
    outType: "arr",
    starter: `function twoSum(arr, target) {\n  return [-1, -1];\n}`,
    pub: [
      { stdin: "4\n2 7 11 15\n9", displayInput: "[2,7,11,15], target=9", expectedOutput: "0 1", explanation: "2 + 7 = 9." },
      { stdin: "2\n1 2\n9", displayInput: "[1,2], target=9", expectedOutput: "-1 -1", explanation: "None." }
    ]
  }),
  jsQ({
    id: "js-map-first-unique",
    title: "First Non-Repeating Character",
    topicId: "js-maps-sets",
    topicName: "Map, Set & Frequency",
    subtopic: "Frequency Map",
    difficulty: "Easy",
    desc: "Return 0-based index of first character with frequency `1`, or `-1`.",
    inFmt: "Token s.",
    outFmt: "Index or -1.",
    cons: "1 <= s.length <= 10^5",
    fn: "function firstUniqChar(s)",
    kind: "str_tok",
    starter: `function firstUniqChar(s) {\n  return -1;\n}`,
    pub: [
      { stdin: "leetcode", expectedOutput: "0", explanation: "l." },
      { stdin: "aabb", expectedOutput: "-1", explanation: "None unique." }
    ]
  }),
  jsQ({
    id: "js-map-happy-number",
    title: "Happy Number Cycle Set",
    topicId: "js-maps-sets",
    topicName: "Map, Set & Frequency",
    subtopic: "Set",
    difficulty: "Easy",
    desc: "Detect if sum-of-squared-digits reaches `1` without looping endlessly.",
    inFmt: "Positive integer n.",
    outFmt: "true or false.",
    cons: "1 <= n <= 10^9",
    fn: "function isHappy(n)",
    kind: "int1",
    outType: "bool",
    starter: `function isHappy(n) {\n  return false;\n}`,
    pub: [
      { stdin: "19", expectedOutput: "true", explanation: "Reaches 1." },
      { stdin: "2", expectedOutput: "false", explanation: "Cycles forever." }
    ]
  }),
  jsQ({
    id: "js-map-set-intersection",
    title: "Sorted Set Intersection",
    topicId: "js-maps-sets",
    topicName: "Map, Set & Frequency",
    subtopic: "Set",
    difficulty: "Easy",
    desc: "Return unique common integers between `a` and `b` sorted ascending.",
    inFmt: "n1, n1 ints, n2, n2 ints.",
    outFmt: "Sorted common values or EMPTY.",
    cons: "0 <= n1, n2 <= 10^4",
    fn: "function setIntersection(a, b)",
    kind: "arr_arr",
    outType: "arr",
    starter: `function setIntersection(a, b) {\n  return [];\n}`,
    pub: [
      { stdin: "4\n1 2 2 1\n2\n2 2", displayInput: "[1,2,2,1] & [2,2]", expectedOutput: "2", explanation: "Common 2." },
      { stdin: "3\n4 9 5\n5\n9 4 9 8 4", displayInput: "[4,9,5] & [9,4,9,8,4]", expectedOutput: "4 9", explanation: "Sorted 4 9." }
    ]
  }),
  jsQ({
    id: "js-map-isomorphic",
    title: "Isomorphic Strings Check",
    topicId: "js-maps-sets",
    topicName: "Map, Set & Frequency",
    subtopic: "Bijective Map",
    difficulty: "Easy",
    desc: "Check if one-to-one character mapping transforms token `a` into token `b`.",
    inFmt: "a b",
    outFmt: "true or false.",
    cons: "1 <= len <= 10^5",
    fn: "function isIsomorphic(a, b)",
    kind: "two_str",
    outType: "bool",
    starter: `function isIsomorphic(a, b) {\n  return false;\n}`,
    pub: [
      { stdin: "egg add", expectedOutput: "true", explanation: "e->a, g->d." },
      { stdin: "foo bar", expectedOutput: "false", explanation: "o cannot split." }
    ]
  }),
  jsQ({
    id: "js-map-subarray-sum-k",
    title: "Count Subarrays With Sum K",
    topicId: "js-maps-sets",
    topicName: "Map, Set & Frequency",
    subtopic: "Prefix Sum Map",
    difficulty: "Medium",
    desc: "Return number of non-empty subarrays whose elements sum to `k`.",
    inFmt: "n, n integers, k.",
    outFmt: "Subarray count.",
    cons: "0 <= n <= 10^5",
    fn: "function subarraySum(arr, k)",
    kind: "arr_k",
    starter: `function subarraySum(arr, k) {\n  return 0;\n}`,
    pub: [
      { stdin: "3\n1 1 1\n2", displayInput: "[1,1,1], k=2", expectedOutput: "2", explanation: "Two subarrays sum to 2." },
      { stdin: "3\n1 2 3\n3", displayInput: "[1,2,3], k=3", expectedOutput: "2", explanation: "[1,2], [3]." }
    ]
  }),
  jsQ({
    id: "js-map-longest-consecutive",
    title: "Longest Consecutive Run",
    topicId: "js-maps-sets",
    topicName: "Map, Set & Frequency",
    subtopic: "Set",
    difficulty: "Medium",
    desc: "Find longest consecutive integer sequence length inside `arr` in `O(n)` time.",
    inFmt: "n followed by n integers.",
    outFmt: "Longest run length.",
    cons: "0 <= n <= 10^5",
    fn: "function longestConsecutive(arr)",
    kind: "arr",
    starter: `function longestConsecutive(arr) {\n  return 0;\n}`,
    pub: [
      { stdin: "6\n100 4 200 1 3 2", displayInput: "[100,4,200,1,3,2]", expectedOutput: "4", explanation: "1,2,3,4." },
      { stdin: "0", displayInput: "[]", expectedOutput: "0", explanation: "Empty." }
    ]
  }),
  jsQ({
    id: "js-map-top-k-freq",
    title: "Top K Frequent Elements",
    topicId: "js-maps-sets",
    topicName: "Map, Set & Frequency",
    subtopic: "Map & Sorting",
    difficulty: "Medium",
    desc: "Return top `k` frequent integers ordered by descending frequency then ascending integer value.",
    inFmt: "n, n integers, k.",
    outFmt: "k integers.",
    cons: "1 <= k <= unique values",
    fn: "function topKFrequent(arr, k)",
    kind: "arr_k",
    outType: "arr",
    starter: `function topKFrequent(arr, k) {\n  return [];\n}`,
    pub: [
      { stdin: "6\n1 1 1 2 2 3\n2", displayInput: "[1,1,1,2,2,3], k=2", expectedOutput: "1 2", explanation: "Top 2." },
      { stdin: "4\n5 4 5 4\n2", displayInput: "[5,4,5,4], k=2", expectedOutput: "4 5", explanation: "Tie broken ascending." }
    ]
  }),
  jsQ({
    id: "js-map-group-anagrams",
    title: "Group Anagrams Canonically",
    topicId: "js-maps-sets",
    topicName: "Map, Set & Frequency",
    subtopic: "Map Grouping",
    difficulty: "Medium",
    desc: "Group anagrams together, sort words inside each group alphabetically, and sort groups by their first word.",
    inFmt: "n followed by n words.",
    outFmt: "One group per line or EMPTY.",
    cons: "0 <= n <= 5000",
    fn: "function groupAnagrams(words)",
    kind: "str_arr",
    outType: "mat",
    starter: `function groupAnagrams(words) {\n  return [];\n}`,
    pub: [
      { stdin: "6\neat tea tan ate nat bat", expectedOutput: "ate eat tea\nbat\nnat tan", explanation: "Three groups sorted." },
      { stdin: "0", expectedOutput: "EMPTY", explanation: "None." }
    ]
  }),
  jsQ({
    id: "js-map-distinct-windows",
    title: "Distinct Values in K-Window",
    topicId: "js-maps-sets",
    topicName: "Map, Set & Frequency",
    subtopic: "Sliding Map",
    difficulty: "Medium",
    desc: "Return distinct element counts per contiguous window of size `k`.",
    inFmt: "n, n integers, k.",
    outFmt: "Counts per window or EMPTY.",
    cons: "1 <= k <= 10^5, 0 <= n <= 10^5",
    fn: "function distinctWindows(arr, k)",
    kind: "arr_k",
    outType: "arr",
    starter: `function distinctWindows(arr, k) {\n  return [];\n}`,
    pub: [
      { stdin: "7\n1 2 1 3 4 2 3\n4", displayInput: "[1,2,1,3,4,2,3], k=4", expectedOutput: "3 4 4 3", explanation: "Sliding Map counts." },
      { stdin: "3\n5 5 5\n2", displayInput: "[5,5,5], k=2", expectedOutput: "1 1", explanation: "Uniform values." }
    ]
  }),
  jsQ({
    id: "js-map-equal-0-1",
    title: "Longest Balanced Binary Subarray",
    topicId: "js-maps-sets",
    topicName: "Map, Set & Frequency",
    subtopic: "Prefix Balance Map",
    difficulty: "Hard",
    desc: "Given array of `0` and `1`, find longest contiguous subarray containing equal numbers of `0` and `1`.",
    inFmt: "n followed by n integers in {0,1}.",
    outFmt: "Max balanced length.",
    cons: "0 <= n <= 10^5",
    fn: "function findMaxLength(arr)",
    kind: "arr",
    starter: `function findMaxLength(arr) {\n  return 0;\n}`,
    pub: [
      { stdin: "3\n0 1 0", displayInput: "[0,1,0]", expectedOutput: "2", explanation: "[0,1] or [1,0]." },
      { stdin: "6\n0 0 1 0 0 1", displayInput: "[0,0,1,0,0,1]", expectedOutput: "4", explanation: "[1,0,0,1]." }
    ]
  }),

  // --- 5. Patterns, Stack & Searching (10 new + 1 existing = 11 Qs) ---
  jsQ({
    id: "js-alg-valid-parens",
    title: "Valid Bracket Sequence",
    topicId: "js-algorithms",
    topicName: "Patterns, Stack & Searching",
    subtopic: "Stack",
    difficulty: "Easy",
    desc: "Check if `s` (`()[]{}`) has balanced brackets.",
    inFmt: "Line string s.",
    outFmt: "true or false.",
    cons: "0 <= s.length <= 10^5",
    fn: "function isValidBrackets(s)",
    kind: "str_line",
    outType: "bool",
    starter: `function isValidBrackets(s) {\n  return false;\n}`,
    pub: [
      { stdin: "()[]{}", expectedOutput: "true", explanation: "All matched." },
      { stdin: "([)]", expectedOutput: "false", explanation: "Wrong closing order." }
    ]
  }),
  jsQ({
    id: "js-alg-binary-search",
    title: "Binary Search",
    topicId: "js-algorithms",
    topicName: "Patterns, Stack & Searching",
    subtopic: "Binary Search",
    difficulty: "Easy",
    desc: "Return 0-based index of `target` in sorted `arr`, or `-1`.",
    inFmt: "n, n sorted ints, target.",
    outFmt: "Index or -1.",
    cons: "0 <= n <= 10^5",
    fn: "function binarySearch(arr, target)",
    kind: "arr_k",
    starter: `function binarySearch(arr, target) {\n  return -1;\n}`,
    pub: [
      { stdin: "5\n1 3 5 7 9\n7", displayInput: "[1,3,5,7,9], target=7", expectedOutput: "3", explanation: "Index 3." },
      { stdin: "3\n2 4 6\n5", displayInput: "[2,4,6], target=5", expectedOutput: "-1", explanation: "Not found." }
    ]
  }),
  jsQ({
    id: "js-alg-next-greater",
    title: "Next Greater Element to Right",
    topicId: "js-algorithms",
    topicName: "Patterns, Stack & Searching",
    subtopic: "Monotonic Stack",
    difficulty: "Medium",
    desc: "For each index, find first strictly larger element to the right, or `-1`.",
    inFmt: "n followed by n integers.",
    outFmt: "Next greater list or EMPTY.",
    cons: "0 <= n <= 10^5",
    fn: "function nextGreater(arr)",
    kind: "arr",
    outType: "arr",
    starter: `function nextGreater(arr) {\n  return [];\n}`,
    pub: [
      { stdin: "4\n4 5 2 25", displayInput: "[4,5,2,25]", expectedOutput: "5 25 25 -1", explanation: "Monotonic stack." },
      { stdin: "3\n9 6 3", displayInput: "[9,6,3]", expectedOutput: "-1 -1 -1", explanation: "No greater right." }
    ]
  }),
  jsQ({
    id: "js-alg-daily-temps",
    title: "Daily Temperatures Wait Days",
    topicId: "js-algorithms",
    topicName: "Patterns, Stack & Searching",
    subtopic: "Monotonic Stack",
    difficulty: "Medium",
    desc: "Days to wait for a strictly warmer temperature (`0` if none).",
    inFmt: "n followed by n temps.",
    outFmt: "Wait days or EMPTY.",
    cons: "0 <= n <= 10^5",
    fn: "function dailyTemperatures(arr)",
    kind: "arr",
    outType: "arr",
    starter: `function dailyTemperatures(arr) {\n  return [];\n}`,
    pub: [
      { stdin: "5\n70 72 68 69 75", displayInput: "[70,72,68,69,75]", expectedOutput: "1 3 1 1 0", explanation: "Monotonic stack gaps." },
      { stdin: "2\n90 80", displayInput: "[90,80]", expectedOutput: "0 0", explanation: "Cooling." }
    ]
  }),
  jsQ({
    id: "js-alg-container-water",
    title: "Container With Most Water",
    topicId: "js-algorithms",
    topicName: "Patterns, Stack & Searching",
    subtopic: "Two Pointers",
    difficulty: "Medium",
    desc: "Maximize water area `(j - i) * min(h[i], h[j])`.",
    inFmt: "n followed by n heights.",
    outFmt: "Maximum area.",
    cons: "0 <= n <= 10^5",
    fn: "function maxArea(arr)",
    kind: "arr",
    starter: `function maxArea(arr) {\n  return 0;\n}`,
    pub: [
      { stdin: "9\n1 8 6 2 5 4 8 3 7", displayInput: "[1,8,6,2,5,4,8,3,7]", expectedOutput: "49", explanation: "7 * 7 = 49." },
      { stdin: "2\n1 1", displayInput: "[1,1]", expectedOutput: "1", explanation: "1 * 1 = 1." }
    ]
  }),
  jsQ({
    id: "js-alg-rotated-search",
    title: "Search in Rotated Sorted Array",
    topicId: "js-algorithms",
    topicName: "Patterns, Stack & Searching",
    subtopic: "Binary Search",
    difficulty: "Medium",
    desc: "Search `target` in rotated sorted distinct array (`-1` if absent).",
    inFmt: "n, n integers, target.",
    outFmt: "Index or -1.",
    cons: "0 <= n <= 10^5",
    fn: "function searchRotated(arr, target)",
    kind: "arr_k",
    starter: `function searchRotated(arr, target) {\n  return -1;\n}`,
    pub: [
      { stdin: "7\n4 5 6 7 0 1 2\n0", displayInput: "[4,5,6,7,0,1,2], target=0", expectedOutput: "4", explanation: "Index 4." },
      { stdin: "4\n3 4 1 2\n5", displayInput: "[3,4,1,2], target=5", expectedOutput: "-1", explanation: "Absent." }
    ]
  }),
  jsQ({
    id: "js-alg-min-subarray",
    title: "Minimal Length Subarray >= Target",
    topicId: "js-algorithms",
    topicName: "Patterns, Stack & Searching",
    subtopic: "Sliding Window",
    difficulty: "Medium",
    desc: "Shortest contiguous positive-integer subarray with sum `>= target`, or `0`.",
    inFmt: "n, n positive ints, target.",
    outFmt: "Minimal length or 0.",
    cons: "0 <= n <= 10^5",
    fn: "function minSubArrayLen(arr, target)",
    kind: "arr_k",
    starter: `function minSubArrayLen(arr, target) {\n  return 0;\n}`,
    pub: [
      { stdin: "6\n2 3 1 2 4 3\n7", displayInput: "[2,3,1,2,4,3], target=7", expectedOutput: "2", explanation: "[4,3]." },
      { stdin: "3\n1 1 1\n10", displayInput: "[1,1,1], target=10", expectedOutput: "0", explanation: "Impossible." }
    ]
  }),
  jsQ({
    id: "js-alg-coin-change",
    title: "Coin Change Minimum Coins",
    topicId: "js-algorithms",
    topicName: "Patterns, Stack & Searching",
    subtopic: "Dynamic Programming",
    difficulty: "Medium",
    desc: "Fewest coins summing to `amount`, or `-1`.",
    inFmt: "n, n denominations, amount.",
    outFmt: "Minimum coins or -1.",
    cons: "1 <= n <= 50, 0 <= amount <= 10^4",
    fn: "function coinChange(coins, amount)",
    kind: "arr_k",
    starter: `function coinChange(coins, amount) {\n  return -1;\n}`,
    pub: [
      { stdin: "3\n1 2 5\n11", displayInput: "[1,2,5], amount=11", expectedOutput: "3", explanation: "5+5+1." },
      { stdin: "1\n2\n3", displayInput: "[2], amount=3", expectedOutput: "-1", explanation: "Odd amount impossible." }
    ]
  }),
  jsQ({
    id: "js-alg-sliding-max",
    title: "Sliding Window Maximum",
    topicId: "js-algorithms",
    topicName: "Patterns, Stack & Searching",
    subtopic: "Monotonic Queue",
    difficulty: "Hard",
    desc: "Maximum element in every window of size `k` across `arr`.",
    inFmt: "n, n integers, k.",
    outFmt: "Window maxima or EMPTY.",
    cons: "1 <= k <= 10^5, 0 <= n <= 10^5",
    fn: "function maxSlidingWindow(arr, k)",
    kind: "arr_k",
    outType: "arr",
    starter: `function maxSlidingWindow(arr, k) {\n  return [];\n}`,
    pub: [
      { stdin: "8\n1 3 -1 -3 5 3 6 7\n3", displayInput: "[1,3,-1,-3,5,3,6,7], k=3", expectedOutput: "3 3 5 5 6 7", explanation: "Sliding max." },
      { stdin: "2\n1 2\n4", displayInput: "[1,2], k=4", expectedOutput: "EMPTY", explanation: "Window wider than array." }
    ]
  }),
  jsQ({
    id: "js-alg-trap-water",
    title: "Trapping Rain Water",
    topicId: "js-algorithms",
    topicName: "Patterns, Stack & Searching",
    subtopic: "Two Pointers",
    difficulty: "Hard",
    desc: "Compute trapped water units between elevation heights `arr`.",
    inFmt: "n followed by n non-negative heights.",
    outFmt: "Trapped units.",
    cons: "0 <= n <= 10^5",
    fn: "function trapWater(arr)",
    kind: "arr",
    starter: `function trapWater(arr) {\n  return 0;\n}`,
    pub: [
      { stdin: "12\n0 1 0 2 1 0 1 3 2 1 2 1", displayInput: "[0,1,0,2,1,0,1,3,2,1,2,1]", expectedOutput: "6", explanation: "6 trapped units." },
      { stdin: "6\n4 2 0 3 2 5", displayInput: "[4,2,0,3,2,5]", expectedOutput: "9", explanation: "9 trapped units." }
    ]
  })
];
