// ==============================================================================
// C Question Pack: 39 Questions across all 4 C Categories (+1 existing = 40)
// ==============================================================================

import { buildMultiLangQuestion } from "./driverBuilders.js";

function cParserAndPrint(kind, outType, fnName) {
  let body = "";
  if (kind === "ll1") {
    body = `    long long n = 0;\n    if (scanf("%lld", &n) != 1) n = 0;\n    ${outType === "ll" ? "long long" : "int"} _res = ${fnName}(n);\n`;
  } else if (kind === "ll2") {
    body = `    long long a = 0, b = 0;\n    if (scanf("%lld %lld", &a, &b) != 2) { a = 0; b = 0; }\n    ${outType === "ll" ? "long long" : "int"} _res = ${fnName}(a, b);\n`;
  } else if (kind === "arr") {
    body = `    int n = 0;\n    if (scanf("%d", &n) != 1) n = 0;\n    int *arr = (int *)malloc((size_t)(n > 0 ? n : 1) * sizeof(int));\n    for (int i = 0; i < n; i++) scanf("%d", &arr[i]);\n`;
    if (outType === "void_arr") {
      body += `    ${fnName}(arr, n);\n    if (n == 0) printf("EMPTY\\n");\n    else { for (int i = 0; i < n; i++) printf("%s%d", i ? " " : "", arr[i]); printf("\\n"); }\n    free(arr);\n    return 0;`;
      return body;
    }
    body += `    ${outType === "ll" ? "long long" : "int"} _res = ${fnName}(arr, n);\n    free(arr);\n`;
  } else if (kind === "arr_k") {
    body = `    int n = 0;\n    if (scanf("%d", &n) != 1) n = 0;\n    int *arr = (int *)malloc((size_t)(n > 0 ? n : 1) * sizeof(int));\n    for (int i = 0; i < n; i++) scanf("%d", &arr[i]);\n    int k = 0; if (scanf("%d", &k) != 1) k = 0;\n`;
    if (outType === "void_arr") {
      body += `    ${fnName}(arr, n, k);\n    if (n == 0) printf("EMPTY\\n");\n    else { for (int i = 0; i < n; i++) printf("%s%d", i ? " " : "", arr[i]); printf("\\n"); }\n    free(arr);\n    return 0;`;
      return body;
    }
    body += `    ${outType === "ll" ? "long long" : "int"} _res = ${fnName}(arr, n, k);\n    free(arr);\n`;
  } else if (kind === "arr_pair") {
    body = `    int n = 0;\n    if (scanf("%d", &n) != 1) n = 0;\n    int *arr = (int *)malloc((size_t)(n > 0 ? n : 1) * sizeof(int));\n    for (int i = 0; i < n; i++) scanf("%d", &arr[i]);\n    int k = 0; if (scanf("%d", &k) != 1) k = 0;\n    int r1 = -1, r2 = -1;\n    ${fnName}(arr, n, k, &r1, &r2);\n    printf("%d %d\\n", r1, r2);\n    free(arr);\n    return 0;`;
    return body;
  } else if (kind === "arr_dedup") {
    body = `    int n = 0;\n    if (scanf("%d", &n) != 1) n = 0;\n    int *arr = (int *)malloc((size_t)(n > 0 ? n : 1) * sizeof(int));\n    for (int i = 0; i < n; i++) scanf("%d", &arr[i]);\n    int _len = ${fnName}(arr, n);\n    if (_len <= 0) printf("EMPTY\\n");\n    else { for (int i = 0; i < _len; i++) printf("%s%d", i ? " " : "", arr[i]); printf("\\n"); }\n    free(arr);\n    return 0;`;
    return body;
  } else if (kind === "mat") {
    body = `    int r = 0, c = 0;\n    if (scanf("%d %d", &r, &c) != 2) { r = 0; c = 0; }\n    int *flat = (int *)malloc((size_t)(r * c > 0 ? r * c : 1) * sizeof(int));\n    for (int i = 0; i < r * c; i++) scanf("%d", &flat[i]);\n    ${outType === "ll" ? "long long" : "int"} _res = ${fnName}(flat, r, c);\n    free(flat);\n`;
  } else if (kind === "str_line") {
    body = `    char *s = (char *)malloc(200005);\n    s[0] = '\\0';\n    if (fgets(s, 200004, stdin)) { size_t len = strlen(s); while (len > 0 && (s[len - 1] == '\\n' || s[len - 1] == '\\r')) s[--len] = '\\0'; }\n`;
    if (outType === "void_str") {
      body += `    ${fnName}(s);\n    printf("%s\\n", s);\n    free(s);\n    return 0;`;
      return body;
    }
    body += `    int _res = ${fnName}(s);\n    free(s);\n`;
  } else if (kind === "str_tok") {
    body = `    char *s = (char *)malloc(100005);\n    s[0] = '\\0';\n    if (scanf("%100000s", s) != 1) s[0] = '\\0';\n`;
    if (outType === "void_str") {
      body += `    ${fnName}(s);\n    printf("%s\\n", s);\n    free(s);\n    return 0;`;
      return body;
    }
    body += `    int _res = ${fnName}(s);\n    free(s);\n`;
  } else if (kind === "two_str") {
    body = `    char *a = (char *)malloc(100005), *b = (char *)malloc(100005);\n    a[0] = '\\0'; b[0] = '\\0';\n    scanf("%100000s %100000s", a, b);\n    int _res = ${fnName}(a, b);\n    free(a); free(b);\n`;
  }

  if (outType === "bool") {
    body += `    printf("%s\\n", _res ? "true" : "false");\n    return 0;`;
  } else if (outType === "ll") {
    body += `    printf("%lld\\n", _res);\n    return 0;`;
  } else {
    body += `    printf("%d\\n", _res);\n    return 0;`;
  }
  return body;
}

function cQ({ id, title, topicId, topicName, subtopic, difficulty, marks, desc, inFmt, outFmt, cons, fn, kind, outType = "int", starter, hints = [], pub = [] }) {
  const fnName = fn.match(/([a-zA-Z0-9_]+)\s*\(/)?.[1] || "solve";
  const lockedHeader = `#include <stdio.h>\n#include <stdlib.h>\n#include <string.h>\n#include <ctype.h>\n#include <limits.h>\n`;
  const lockedFooter = `\nint main(void) {\n${cParserAndPrint(kind, outType, fnName)}\n}`;
  return buildMultiLangQuestion({
    id,
    title,
    language: "C",
    languageId: "c",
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

export const C_PACK = [
  // --- 1. C Fundamentals & Loops (10 Qs) ---
  cQ({
    id: "c-fun-digital-root",
    title: "Digital Root Reducer",
    topicId: "c-fundamentals",
    topicName: "C Fundamentals & Loops",
    subtopic: "Loops & Math",
    difficulty: "Easy",
    desc: "Repeatedly sum all digits of non-negative integer `n` until a single digit remains.",
    inFmt: "Non-negative long long n.",
    outFmt: "Single-digit int.",
    cons: "0 <= n <= 10^18",
    fn: "int digitalRoot(long long n)",
    kind: "ll1",
    starter: `int digitalRoot(long long n) {\n    return 0;\n}`,
    pub: [
      { stdin: "38", expectedOutput: "2", explanation: "3+8=11 -> 2." },
      { stdin: "0", expectedOutput: "0", explanation: "Zero returns zero." }
    ]
  }),
  cQ({
    id: "c-fun-gcd",
    title: "Greatest Common Divisor",
    topicId: "c-fundamentals",
    topicName: "C Fundamentals & Loops",
    subtopic: "Euclidean Algorithm",
    difficulty: "Easy",
    desc: "Compute GCD of two positive integers `a` and `b`.",
    inFmt: "a b",
    outFmt: "GCD integer.",
    cons: "1 <= a, b <= 10^12",
    fn: "long long gcd(long long a, long long b)",
    kind: "ll2",
    outType: "ll",
    starter: `long long gcd(long long a, long long b) {\n    return 1;\n}`,
    pub: [
      { stdin: "54 24", expectedOutput: "6", explanation: "gcd(54,24)=6." },
      { stdin: "17 13", expectedOutput: "1", explanation: "Coprime." }
    ]
  }),
  cQ({
    id: "c-fun-is-prime",
    title: "Prime Number Checker",
    topicId: "c-fundamentals",
    topicName: "C Fundamentals & Loops",
    subtopic: "Conditionals & Loops",
    difficulty: "Easy",
    desc: "Return `1` (true) if `n` is prime, else `0` (false).",
    inFmt: "Integer n.",
    outFmt: "true or false.",
    cons: "-10^9 <= n <= 10^12",
    fn: "int isPrime(long long n)",
    kind: "ll1",
    outType: "bool",
    starter: `int isPrime(long long n) {\n    return 0;\n}`,
    pub: [
      { stdin: "29", expectedOutput: "true", explanation: "29 is prime." },
      { stdin: "1", expectedOutput: "false", explanation: "1 is not prime." }
    ]
  }),
  cQ({
    id: "c-fun-count-bits",
    title: "Count Set Binary Bits",
    topicId: "c-fundamentals",
    topicName: "C Fundamentals & Loops",
    subtopic: "Bitwise Operators",
    difficulty: "Easy",
    desc: "Count `1` bits in binary form of non-negative `n`.",
    inFmt: "Non-negative long long n.",
    outFmt: "Bit count.",
    cons: "0 <= n <= 10^15",
    fn: "int countSetBits(long long n)",
    kind: "ll1",
    starter: `int countSetBits(long long n) {\n    return 0;\n}`,
    pub: [
      { stdin: "11", expectedOutput: "3", explanation: "1011 has 3 ones." },
      { stdin: "0", expectedOutput: "0", explanation: "Zero has 0." }
    ]
  }),
  cQ({
    id: "c-fun-reverse-int",
    title: "Reverse Decimal Digits Safely",
    topicId: "c-fundamentals",
    topicName: "C Fundamentals & Loops",
    subtopic: "Loops & Overflow Guard",
    difficulty: "Medium",
    desc: "Reverse digits of `n`; return `0` if outside signed 32-bit `[-2147483648, 2147483647]`.",
    inFmt: "Signed integer n.",
    outFmt: "Reversed 32-bit int or 0.",
    cons: "-2^31 <= n <= 2^31 - 1",
    fn: "int reverseInt32(long long n)",
    kind: "ll1",
    starter: `int reverseInt32(long long n) {\n    return 0;\n}`,
    pub: [
      { stdin: "-120", expectedOutput: "-21", explanation: "Sign kept, trailing zero dropped." },
      { stdin: "1534236469", expectedOutput: "0", explanation: "Overflow returns 0." }
    ]
  }),
  cQ({
    id: "c-fun-fibonacci",
    title: "Iterative Fibonacci Modulo 10^9+7",
    topicId: "c-fundamentals",
    topicName: "C Fundamentals & Loops",
    subtopic: "Loops",
    difficulty: "Easy",
    desc: "Compute `F(n) % 1000000007` (`F(0)=0, F(1)=1`).",
    inFmt: "Non-negative integer n.",
    outFmt: "Fibonacci modulo 10^9+7.",
    cons: "0 <= n <= 10^6",
    fn: "long long fibMod(long long n)",
    kind: "ll1",
    outType: "ll",
    starter: `long long fibMod(long long n) {\n    return 0;\n}`,
    pub: [
      { stdin: "10", expectedOutput: "55", explanation: "F(10)=55." },
      { stdin: "100", expectedOutput: "687995182", explanation: "Mod 10^9+7." }
    ]
  }),
  cQ({
    id: "c-fun-power-mod",
    title: "Modular Fast Power",
    topicId: "c-fundamentals",
    topicName: "C Fundamentals & Loops",
    subtopic: "Binary Exponentiation",
    difficulty: "Medium",
    desc: "Compute `(a^b) % 1000000007` using 64-bit modular squaring.",
    inFmt: "a b",
    outFmt: "Result mod 10^9+7.",
    cons: "0 <= a, b <= 10^9",
    fn: "long long modPow(long long a, long long b)",
    kind: "ll2",
    outType: "ll",
    starter: `long long modPow(long long a, long long b) {\n    return 0;\n}`,
    pub: [
      { stdin: "2 10", expectedOutput: "1024", explanation: "2^10 = 1024." },
      { stdin: "5 13", expectedOutput: "220703118", explanation: "Mod 10^9+7." }
    ]
  }),
  cQ({
    id: "c-fun-trailing-zeros",
    title: "Trailing Zeros in N Factorial",
    topicId: "c-fundamentals",
    topicName: "C Fundamentals & Loops",
    subtopic: "Number Theory",
    difficulty: "Easy",
    desc: "Count trailing zeros in `n!`.",
    inFmt: "Non-negative n.",
    outFmt: "Zero count.",
    cons: "0 <= n <= 10^9",
    fn: "long long trailingZeros(long long n)",
    kind: "ll1",
    outType: "ll",
    starter: `long long trailingZeros(long long n) {\n    return 0;\n}`,
    pub: [
      { stdin: "25", expectedOutput: "6", explanation: "6 factors of 5." },
      { stdin: "4", expectedOutput: "0", explanation: "24 has none." }
    ]
  }),
  cQ({
    id: "c-fun-sieve-primes",
    title: "Count Primes Below N",
    topicId: "c-fundamentals",
    topicName: "C Fundamentals & Loops",
    subtopic: "Sieve",
    difficulty: "Medium",
    desc: "Count prime numbers strictly less than `n`.",
    inFmt: "Integer n.",
    outFmt: "Count of primes < n.",
    cons: "0 <= n <= 5*10^5",
    fn: "int countPrimes(long long n)",
    kind: "ll1",
    starter: `int countPrimes(long long n) {\n    return 0;\n}`,
    pub: [
      { stdin: "10", expectedOutput: "4", explanation: "2,3,5,7." },
      { stdin: "2", expectedOutput: "0", explanation: "None < 2." }
    ]
  }),
  cQ({
    id: "c-fun-josephus",
    title: "Josephus Circular Survivor",
    topicId: "c-fundamentals",
    topicName: "C Fundamentals & Loops",
    subtopic: "Iteration & Recursion",
    difficulty: "Hard",
    desc: "With `n` people numbered `1..n`, eliminate every `k`-th step; return the survivor's 1-based position.",
    inFmt: "n k",
    outFmt: "1-based winner.",
    cons: "1 <= n, k <= 10^5",
    fn: "long long josephus(long long n, long long k)",
    kind: "ll2",
    outType: "ll",
    starter: `long long josephus(long long n, long long k) {\n    return 1;\n}`,
    pub: [
      { stdin: "5 2", expectedOutput: "3", explanation: "Winner 3." },
      { stdin: "6 5", expectedOutput: "1", explanation: "Winner 1." }
    ]
  }),

  // --- 2. Arrays & Matrices (9 new + 1 existing = 10 Qs) ---
  cQ({
    id: "c-arr-second-largest",
    title: "Second Largest Distinct Value",
    topicId: "c-arrays",
    topicName: "Arrays & Matrices",
    subtopic: "Array Scan",
    difficulty: "Easy",
    desc: "Return second largest distinct element in `arr[0..n-1]`, or `-1` if nonexistent.",
    inFmt: "n followed by n integers.",
    outFmt: "Second largest distinct or -1.",
    cons: "0 <= n <= 10^5",
    fn: "int secondLargest(const int *arr, int n)",
    kind: "arr",
    starter: `int secondLargest(const int *arr, int n) {\n    return -1;\n}`,
    pub: [
      { stdin: "5\n10 5 20 20 8", displayInput: "[10,5,20,20,8]", expectedOutput: "10", explanation: "20 max, 10 second." },
      { stdin: "3\n7 7 7", displayInput: "[7,7,7]", expectedOutput: "-1", explanation: "Only one distinct." }
    ]
  }),
  cQ({
    id: "c-arr-rotate-right",
    title: "In-Place Right Rotation by K",
    topicId: "c-arrays",
    topicName: "Arrays & Matrices",
    subtopic: "Reversal",
    difficulty: "Easy",
    desc: "Rotate `arr[0..n-1]` right by `k` steps in-place using O(1) extra space.",
    inFmt: "n, n integers, k.",
    outFmt: "Rotated array or EMPTY.",
    cons: "0 <= n <= 10^5",
    fn: "void rotateRight(int *arr, int n, int k)",
    kind: "arr_k",
    outType: "void_arr",
    starter: `void rotateRight(int *arr, int n, int k) {\n    // Reverse 3 segments\n}`,
    pub: [
      { stdin: "5\n1 2 3 4 5\n2", displayInput: "[1,2,3,4,5], k=2", expectedOutput: "4 5 1 2 3", explanation: "Rotated right by 2." },
      { stdin: "3\n1 2 3\n6", displayInput: "[1,2,3], k=6", expectedOutput: "1 2 3", explanation: "Full cycle." }
    ]
  }),
  cQ({
    id: "c-arr-move-zeros",
    title: "Move Zeros Preserving Relative Order",
    topicId: "c-arrays",
    topicName: "Arrays & Matrices",
    subtopic: "In-Place Partition",
    difficulty: "Easy",
    desc: "Move all `0` values to the right while preserving relative non-zero order.",
    inFmt: "n followed by n integers.",
    outFmt: "Reordered array or EMPTY.",
    cons: "0 <= n <= 10^5",
    fn: "void moveZeros(int *arr, int n)",
    kind: "arr",
    outType: "void_arr",
    starter: `void moveZeros(int *arr, int n) {\n}`,
    pub: [
      { stdin: "5\n0 1 0 3 12", displayInput: "[0,1,0,3,12]", expectedOutput: "1 3 12 0 0", explanation: "Zeros moved right." },
      { stdin: "2\n0 0", displayInput: "[0,0]", expectedOutput: "0 0", explanation: "Unchanged zeros." }
    ]
  }),
  cQ({
    id: "c-arr-dedup-sorted",
    title: "Deduplicate Sorted Array In-Place",
    topicId: "c-arrays",
    topicName: "Arrays & Matrices",
    subtopic: "Two Pointers",
    difficulty: "Easy",
    desc: "Remove duplicates in-place from sorted `arr` and return the new logical length `k` (first `k` elements printed).",
    inFmt: "n followed by n sorted integers.",
    outFmt: "Deduplicated sequence or EMPTY.",
    cons: "0 <= n <= 10^5",
    fn: "int removeDuplicates(int *arr, int n)",
    kind: "arr_dedup",
    starter: `int removeDuplicates(int *arr, int n) {\n    return n;\n}`,
    pub: [
      { stdin: "6\n1 1 2 2 2 3", displayInput: "[1,1,2,2,2,3]", expectedOutput: "1 2 3", explanation: "Returns length 3." },
      { stdin: "0", displayInput: "[]", expectedOutput: "EMPTY", explanation: "Length 0." }
    ]
  }),
  cQ({
    id: "c-arr-max-subarray",
    title: "Maximum Subarray Sum (Kadane)",
    topicId: "c-arrays",
    topicName: "Arrays & Matrices",
    subtopic: "Kadane Algorithm",
    difficulty: "Medium",
    desc: "Compute the largest sum among non-empty contiguous subarrays (`long long`).",
    inFmt: "n followed by n integers.",
    outFmt: "Maximum sum.",
    cons: "1 <= n <= 10^5",
    fn: "long long maxSubArray(const int *arr, int n)",
    kind: "arr",
    outType: "ll",
    starter: `long long maxSubArray(const int *arr, int n) {\n    return 0;\n}`,
    pub: [
      { stdin: "9\n-2 1 -3 4 -1 2 1 -5 4", displayInput: "[-2,1,-3,4,-1,2,1,-5,4]", expectedOutput: "6", explanation: "[4,-1,2,1]=6." },
      { stdin: "2\n-5 -2", displayInput: "[-5,-2]", expectedOutput: "-2", explanation: "All negatives." }
    ]
  }),
  cQ({
    id: "c-arr-majority",
    title: "Majority Element (> n/2)",
    topicId: "c-arrays",
    topicName: "Arrays & Matrices",
    subtopic: "Boyer-Moore Voting",
    difficulty: "Easy",
    desc: "Return the element appearing strictly more than `n / 2` times.",
    inFmt: "n followed by n integers.",
    outFmt: "Majority integer.",
    cons: "1 <= n <= 10^5",
    fn: "int majorityElement(const int *arr, int n)",
    kind: "arr",
    starter: `int majorityElement(const int *arr, int n) {\n    return arr[0];\n}`,
    pub: [
      { stdin: "7\n2 2 1 1 1 2 2", displayInput: "[2,2,1,1,1,2,2]", expectedOutput: "2", explanation: "2 occurs 4/7 times." },
      { stdin: "3\n3 2 3", displayInput: "[3,2,3]", expectedOutput: "3", explanation: "3 occurs 2/3 times." }
    ]
  }),
  cQ({
    id: "c-arr-equilibrium",
    title: "First Pivot Index (Equal Left/Right Sum)",
    topicId: "c-arrays",
    topicName: "Arrays & Matrices",
    subtopic: "Prefix Sums",
    difficulty: "Easy",
    desc: "Find smallest index `i` where sum strictly left of `i` equals sum strictly right of `i`, or `-1`.",
    inFmt: "n followed by n integers.",
    outFmt: "Pivot index or -1.",
    cons: "0 <= n <= 10^5",
    fn: "int pivotIndex(const int *arr, int n)",
    kind: "arr",
    starter: `int pivotIndex(const int *arr, int n) {\n    return -1;\n}`,
    pub: [
      { stdin: "6\n1 7 3 6 5 6", displayInput: "[1,7,3,6,5,6]", expectedOutput: "3", explanation: "1+7+3 = 11 = 5+6." },
      { stdin: "3\n1 2 3", displayInput: "[1,2,3]", expectedOutput: "-1", explanation: "None." }
    ]
  }),
  cQ({
    id: "c-arr-matrix-diag-sum",
    title: "Square Matrix Diagonals Sum",
    topicId: "c-arrays",
    topicName: "Arrays & Matrices",
    subtopic: "2D Matrices",
    difficulty: "Easy",
    desc: "Given a flat row-major `r x c` square matrix (`r == c`), compute the sum of primary and secondary diagonals without double-counting the center cell.",
    inFmt: "r c followed by r*c ints.",
    outFmt: "Diagonal sum.",
    cons: "0 <= r == c <= 100",
    fn: "long long diagonalSum(const int *flat, int r, int c)",
    kind: "mat",
    outType: "ll",
    starter: `long long diagonalSum(const int *flat, int r, int c) {\n    return 0;\n}`,
    pub: [
      { stdin: "3 3\n1 2 3\n4 5 6\n7 8 9", displayInput: "3x3 1..9", expectedOutput: "25", explanation: "1+5+9 + 3+7 = 25." },
      { stdin: "2 2\n1 2\n3 4", displayInput: "2x2 [[1,2],[3,4]]", expectedOutput: "10", explanation: "1+4+2+3=10." }
    ]
  }),
  cQ({
    id: "c-arr-trap-water",
    title: "Trapping Rain Water in C",
    topicId: "c-arrays",
    topicName: "Arrays & Matrices",
    subtopic: "Two Pointers",
    difficulty: "Hard",
    desc: "Compute trapped rainwater between vertical bar heights `arr[0..n-1]` using O(1) extra space.",
    inFmt: "n followed by n non-negative heights.",
    outFmt: "Water volume.",
    cons: "0 <= n <= 10^5",
    fn: "long long trapWater(const int *arr, int n)",
    kind: "arr",
    outType: "ll",
    starter: `long long trapWater(const int *arr, int n) {\n    return 0;\n}`,
    pub: [
      { stdin: "12\n0 1 0 2 1 0 1 3 2 1 2 1", displayInput: "[0,1,0,2,1,0,1,3,2,1,2,1]", expectedOutput: "6", explanation: "6 trapped units." },
      { stdin: "6\n4 2 0 3 2 5", displayInput: "[4,2,0,3,2,5]", expectedOutput: "9", explanation: "9 trapped units." }
    ]
  }),

  // --- 3. Strings & Characters (10 Qs) ---
  cQ({
    id: "c-str-reverse-inplace",
    title: "Reverse C String In-Place",
    topicId: "c-strings",
    topicName: "Strings & Characters",
    subtopic: "Char Pointers",
    difficulty: "Easy",
    desc: "Reverse null-terminated string `s` in-place.",
    inFmt: "Line string s.",
    outFmt: "Reversed string.",
    cons: "0 <= strlen(s) <= 10^5",
    fn: "void reverseString(char *s)",
    kind: "str_line",
    outType: "void_str",
    starter: `void reverseString(char *s) {\n}`,
    pub: [
      { stdin: "CodeForge", expectedOutput: "egroFedoC", explanation: "Reversed chars." },
      { stdin: "abc", expectedOutput: "cba", explanation: "Swapped ends." }
    ]
  }),
  cQ({
    id: "c-str-alpha-palindrome",
    title: "Case-Insensitive Alphanumeric Palindrome",
    topicId: "c-strings",
    topicName: "Strings & Characters",
    subtopic: "Character Checks",
    difficulty: "Easy",
    desc: "Return `1` if `s` is palindromic ignoring case and non-alphanumeric chars, else `0`.",
    inFmt: "Line string s.",
    outFmt: "true or false.",
    cons: "0 <= strlen(s) <= 10^5",
    fn: "int isAlphaPalindrome(const char *s)",
    kind: "str_line",
    outType: "bool",
    starter: `int isAlphaPalindrome(const char *s) {\n    return 1;\n}`,
    pub: [
      { stdin: "A man, a plan, a canal: Panama", expectedOutput: "true", explanation: "Palindrome." },
      { stdin: "race a car", expectedOutput: "false", explanation: "Not palindromic." }
    ]
  }),
  cQ({
    id: "c-str-valid-anagram",
    title: "Anagram Check via ASCII Histogram",
    topicId: "c-strings",
    topicName: "Strings & Characters",
    subtopic: "Frequency Table",
    difficulty: "Easy",
    desc: "Return `1` if strings `a` and `b` are exact anagrams, else `0`.",
    inFmt: "Two whitespace tokens a b.",
    outFmt: "true or false.",
    cons: "1 <= len <= 10^5",
    fn: "int isAnagram(const char *a, const char *b)",
    kind: "two_str",
    outType: "bool",
    starter: `int isAnagram(const char *a, const char *b) {\n    return 0;\n}`,
    pub: [
      { stdin: "anagram nagaram", expectedOutput: "true", explanation: "Match." },
      { stdin: "rat car", expectedOutput: "false", explanation: "Mismatch." }
    ]
  }),
  cQ({
    id: "c-str-word-count",
    title: "Count Words in Line",
    topicId: "c-strings",
    topicName: "Strings & Characters",
    subtopic: "Lexical Scan",
    difficulty: "Easy",
    desc: "Count whitespace-separated words in line `s`.",
    inFmt: "Line string s.",
    outFmt: "Word count.",
    cons: "0 <= strlen(s) <= 10^5",
    fn: "int countWords(const char *s)",
    kind: "str_line",
    starter: `int countWords(const char *s) {\n    return 0;\n}`,
    pub: [
      { stdin: "  hello   c   world ", expectedOutput: "3", explanation: "3 words." },
      { stdin: "   ", expectedOutput: "0", explanation: "Only spaces." }
    ]
  }),
  cQ({
    id: "c-str-first-unique",
    title: "First Non-Repeating Character Index",
    topicId: "c-strings",
    topicName: "Strings & Characters",
    subtopic: "ASCII Count",
    difficulty: "Easy",
    desc: "Return 0-based index of first character appearing once, or `-1`.",
    inFmt: "Token s.",
    outFmt: "Index or -1.",
    cons: "1 <= strlen(s) <= 10^5",
    fn: "int firstUniqueChar(const char *s)",
    kind: "str_tok",
    starter: `int firstUniqueChar(const char *s) {\n    return -1;\n}`,
    pub: [
      { stdin: "leetcode", expectedOutput: "0", explanation: "'l' appears once." },
      { stdin: "aabb", expectedOutput: "-1", explanation: "No unique char." }
    ]
  }),
  cQ({
    id: "c-str-is-rotation",
    title: "Circular String Rotation Check",
    topicId: "c-strings",
    topicName: "Strings & Characters",
    subtopic: "String Matching",
    difficulty: "Easy",
    desc: "Return `1` if `b` is a circular rotation of `a`, else `0`.",
    inFmt: "a b",
    outFmt: "true or false.",
    cons: "1 <= len <= 10^4",
    fn: "int isRotation(const char *a, const char *b)",
    kind: "two_str",
    outType: "bool",
    starter: `int isRotation(const char *a, const char *b) {\n    return 0;\n}`,
    pub: [
      { stdin: "abcde cdeab", expectedOutput: "true", explanation: "Circular rotation." },
      { stdin: "abc acb", expectedOutput: "false", explanation: "Not rotated." }
    ]
  }),
  cQ({
    id: "c-str-atoi-strict",
    title: "Parse Clamped Signed Integer (myAtoi)",
    topicId: "c-strings",
    topicName: "Strings & Characters",
    subtopic: "String Parsing",
    difficulty: "Medium",
    desc: "Parse leading-space-skipped optional sign + digits clamped to `[INT_MIN, INT_MAX]` (`0` if non-numeric start).",
    inFmt: "Line string s.",
    outFmt: "Clamped 32-bit int.",
    cons: "0 <= strlen(s) <= 200",
    fn: "int myAtoi(const char *s)",
    kind: "str_line",
    starter: `int myAtoi(const char *s) {\n    return 0;\n}`,
    pub: [
      { stdin: "   -42abc", expectedOutput: "-42", explanation: "Stops at 'a'." },
      { stdin: "words 99", expectedOutput: "0", explanation: "Starts with letters." }
    ]
  }),
  cQ({
    id: "c-str-longest-unique",
    title: "Longest Substring Without Repeating Characters",
    topicId: "c-strings",
    topicName: "Strings & Characters",
    subtopic: "Sliding Window",
    difficulty: "Medium",
    desc: "Find length of longest substring of `s` without duplicate characters.",
    inFmt: "Line string s.",
    outFmt: "Max length.",
    cons: "0 <= strlen(s) <= 10^5",
    fn: "int lengthOfLongestSubstring(const char *s)",
    kind: "str_line",
    starter: `int lengthOfLongestSubstring(const char *s) {\n    return 0;\n}`,
    pub: [
      { stdin: "abcabcbb", expectedOutput: "3", explanation: "abc." },
      { stdin: "bbbbb", expectedOutput: "1", explanation: "Single char." }
    ]
  }),
  cQ({
    id: "c-str-balanced-brackets",
    title: "Balanced Brackets Check Using Array Stack",
    topicId: "c-strings",
    topicName: "Strings & Characters",
    subtopic: "Char Array Stack",
    difficulty: "Medium",
    desc: "Check if `()[]{}` sequence in line `s` is cleanly balanced.",
    inFmt: "Line string s.",
    outFmt: "true or false.",
    cons: "0 <= strlen(s) <= 10^5",
    fn: "int isBalanced(const char *s)",
    kind: "str_line",
    outType: "bool",
    starter: `int isBalanced(const char *s) {\n    return 0;\n}`,
    pub: [
      { stdin: "()[]{}", expectedOutput: "true", explanation: "Balanced." },
      { stdin: "([)]", expectedOutput: "false", explanation: "Misnested." }
    ]
  }),
  cQ({
    id: "c-str-edit-distance",
    title: "Levenshtein Edit Distance",
    topicId: "c-strings",
    topicName: "Strings & Characters",
    subtopic: "Dynamic Programming",
    difficulty: "Hard",
    desc: "Minimum edits (insert/delete/replace) to convert `a` into `b`.",
    inFmt: "Two strings a b.",
    outFmt: "Edit count.",
    cons: "1 <= strlen <= 1000",
    fn: "int editDistance(const char *a, const char *b)",
    kind: "two_str",
    starter: `int editDistance(const char *a, const char *b) {\n    return 0;\n}`,
    pub: [
      { stdin: "horse ros", expectedOutput: "3", explanation: "3 edits." },
      { stdin: "intention execution", expectedOutput: "5", explanation: "5 edits." }
    ]
  }),

  // --- 4. Pointers, Searching & Sorting (10 Qs) ---
  cQ({
    id: "c-ptr-binary-search",
    title: "Binary Search With Pointer Arithmetic",
    topicId: "c-pointers-algorithms",
    topicName: "Pointers, Searching & Sorting",
    subtopic: "Binary Search",
    difficulty: "Easy",
    desc: "Return 0-based index of `target` in sorted `arr[0..n-1]`, or `-1`.",
    inFmt: "n, n sorted ints, target.",
    outFmt: "Index or -1.",
    cons: "0 <= n <= 10^5",
    fn: "int binarySearch(const int *arr, int n, int target)",
    kind: "arr_k",
    starter: `int binarySearch(const int *arr, int n, int target) {\n    return -1;\n}`,
    pub: [
      { stdin: "5\n1 3 5 7 9\n7", displayInput: "[1,3,5,7,9], target=7", expectedOutput: "3", explanation: "Index 3." },
      { stdin: "4\n2 4 6 8\n5", displayInput: "[2,4,6,8], target=5", expectedOutput: "-1", explanation: "Not found." }
    ]
  }),
  cQ({
    id: "c-ptr-two-sum-sorted",
    title: "Sorted Two Sum via Pointer Parameters",
    topicId: "c-pointers-algorithms",
    topicName: "Pointers, Searching & Sorting",
    subtopic: "Two Pointers & Output Ptrs",
    difficulty: "Easy",
    desc: "Find 0-based indices `i < j` in sorted `arr` summing to `target`, writing them into `*out1` and `*out2` (`-1, -1` if none).",
    inFmt: "n, n sorted ints, target.",
    outFmt: "Two indices.",
    cons: "0 <= n <= 10^5",
    fn: "void twoSumSorted(const int *arr, int n, int target, int *out1, int *out2)",
    kind: "arr_pair",
    starter: `void twoSumSorted(const int *arr, int n, int target, int *out1, int *out2) {\n    *out1 = -1; *out2 = -1;\n}`,
    pub: [
      { stdin: "4\n2 7 11 15\n9", displayInput: "[2,7,11,15], target=9", expectedOutput: "0 1", explanation: "0 and 1." },
      { stdin: "2\n1 2\n10", displayInput: "[1,2], target=10", expectedOutput: "-1 -1", explanation: "None." }
    ]
  }),
  cQ({
    id: "c-ptr-count-occurrences",
    title: "Count Target Occurrences in Sorted Array",
    topicId: "c-pointers-algorithms",
    topicName: "Pointers, Searching & Sorting",
    subtopic: "Binary Search",
    difficulty: "Easy",
    desc: "Count how many times `target` occurs in sorted `arr` in `O(log n)` time.",
    inFmt: "n, n sorted ints, target.",
    outFmt: "Frequency count.",
    cons: "0 <= n <= 10^5",
    fn: "int countSorted(const int *arr, int n, int target)",
    kind: "arr_k",
    starter: `int countSorted(const int *arr, int n, int target) {\n    return 0;\n}`,
    pub: [
      { stdin: "7\n1 1 2 2 2 2 3\n2", displayInput: "[1,1,2,2,2,2,3], target=2", expectedOutput: "4", explanation: "Four 2s." },
      { stdin: "3\n1 2 3\n9", displayInput: "[1,2,3], target=9", expectedOutput: "0", explanation: "None." }
    ]
  }),
  cQ({
    id: "c-ptr-dutch-flag",
    title: "3-Way Partition Sort (0, 1, 2)",
    topicId: "c-pointers-algorithms",
    topicName: "Pointers, Searching & Sorting",
    subtopic: "Pointer Swapping",
    difficulty: "Medium",
    desc: "Sort values `{0, 1, 2}` in-place in a single pass.",
    inFmt: "n followed by n values in {0,1,2}.",
    outFmt: "Sorted values or EMPTY.",
    cons: "0 <= n <= 10^5",
    fn: "void sort012(int *arr, int n)",
    kind: "arr",
    outType: "void_arr",
    starter: `void sort012(int *arr, int n) {\n}`,
    pub: [
      { stdin: "6\n2 0 2 1 1 0", displayInput: "[2,0,2,1,1,0]", expectedOutput: "0 0 1 1 2 2", explanation: "3-way swap." },
      { stdin: "3\n2 0 1", displayInput: "[2,0,1]", expectedOutput: "0 1 2", explanation: "Sorted." }
    ]
  }),
  cQ({
    id: "c-ptr-merge-sort",
    title: "Sort Array Using O(n log n) Algorithm",
    topicId: "c-pointers-algorithms",
    topicName: "Pointers, Searching & Sorting",
    subtopic: "Merge Sort / qsort",
    difficulty: "Medium",
    desc: "Sort `arr[0..n-1]` ascending in-place handling `n <= 10^5`.",
    inFmt: "n followed by n integers.",
    outFmt: "Sorted integers or EMPTY.",
    cons: "0 <= n <= 10^5",
    fn: "void sortArray(int *arr, int n)",
    kind: "arr",
    outType: "void_arr",
    starter: `void sortArray(int *arr, int n) {\n}`,
    pub: [
      { stdin: "5\n5 1 4 2 8", displayInput: "[5,1,4,2,8]", expectedOutput: "1 2 4 5 8", explanation: "Sorted ascending." },
      { stdin: "0", displayInput: "[]", expectedOutput: "EMPTY", explanation: "Empty." }
    ]
  }),
  cQ({
    id: "c-ptr-rotated-search",
    title: "Search in Rotated Sorted Array",
    topicId: "c-pointers-algorithms",
    topicName: "Pointers, Searching & Sorting",
    subtopic: "Binary Search",
    difficulty: "Medium",
    desc: "Search `target` in rotated sorted distinct array (`-1` if absent).",
    inFmt: "n, n integers, target.",
    outFmt: "Index or -1.",
    cons: "0 <= n <= 10^5",
    fn: "int searchRotated(const int *arr, int n, int target)",
    kind: "arr_k",
    starter: `int searchRotated(const int *arr, int n, int target) {\n    return -1;\n}`,
    pub: [
      { stdin: "7\n4 5 6 7 0 1 2\n0", displayInput: "[4,5,6,7,0,1,2], target=0", expectedOutput: "4", explanation: "Index 4." },
      { stdin: "7\n4 5 6 7 0 1 2\n3", displayInput: "[4,5,6,7,0,1,2], target=3", expectedOutput: "-1", explanation: "Absent." }
    ]
  }),
  cQ({
    id: "c-ptr-mountain-peak",
    title: "Peak Index in Mountain Array",
    topicId: "c-pointers-algorithms",
    topicName: "Pointers, Searching & Sorting",
    subtopic: "Binary Search",
    difficulty: "Medium",
    desc: "Return unique peak index in mountain array (`n >= 3`).",
    inFmt: "n followed by n integers.",
    outFmt: "Peak index.",
    cons: "3 <= n <= 10^5",
    fn: "int peakIndex(const int *arr, int n)",
    kind: "arr",
    starter: `int peakIndex(const int *arr, int n) {\n    return 0;\n}`,
    pub: [
      { stdin: "4\n0 10 5 2", displayInput: "[0,10,5,2]", expectedOutput: "1", explanation: "Peak 10 at index 1." },
      { stdin: "5\n2 5 9 12 3", displayInput: "[2,5,9,12,3]", expectedOutput: "3", explanation: "Peak 12 at index 3." }
    ]
  }),
  cQ({
    id: "c-ptr-koko-bananas",
    title: "Minimum Eating Speed Within H Hours",
    topicId: "c-pointers-algorithms",
    topicName: "Pointers, Searching & Sorting",
    subtopic: "Binary Search on Answer",
    difficulty: "Medium",
    desc: "Return smallest eating speed `k` so all piles finish in `<= h` hours.",
    inFmt: "n, n piles, h.",
    outFmt: "Minimum speed.",
    cons: "1 <= n <= 10^4",
    fn: "int minEatingSpeed(const int *piles, int n, int h)",
    kind: "arr_k",
    starter: `int minEatingSpeed(const int *piles, int n, int h) {\n    return 1;\n}`,
    pub: [
      { stdin: "4\n3 6 7 11\n8", displayInput: "[3,6,7,11], h=8", expectedOutput: "4", explanation: "k=4." },
      { stdin: "5\n30 11 23 4 20\n5", displayInput: "[30,11,23,4,20], h=5", expectedOutput: "30", explanation: "Max pile." }
    ]
  }),
  cQ({
    id: "c-ptr-container-water",
    title: "Container With Most Water",
    topicId: "c-pointers-algorithms",
    topicName: "Pointers, Searching & Sorting",
    subtopic: "Two Pointers",
    difficulty: "Hard",
    desc: "Find max water area `(j - i) * min(h[i], h[j])`.",
    inFmt: "n followed by n heights.",
    outFmt: "Long long max area.",
    cons: "0 <= n <= 10^5",
    fn: "long long maxArea(const int *arr, int n)",
    kind: "arr",
    outType: "ll",
    starter: `long long maxArea(const int *arr, int n) {\n    return 0;\n}`,
    pub: [
      { stdin: "9\n1 8 6 2 5 4 8 3 7", displayInput: "[1,8,6,2,5,4,8,3,7]", expectedOutput: "49", explanation: "7*7=49." },
      { stdin: "2\n1 1", displayInput: "[1,1]", expectedOutput: "1", explanation: "1*1=1." }
    ]
  }),
  cQ({
    id: "c-ptr-count-inversions",
    title: "Count Array Inversions",
    topicId: "c-pointers-algorithms",
    topicName: "Pointers, Searching & Sorting",
    subtopic: "Merge Sort",
    difficulty: "Hard",
    desc: "Count pairs `i < j` where `arr[i] > arr[j]` using `O(n log n)` merge sort.",
    inFmt: "n followed by n integers.",
    outFmt: "Long long inversion count.",
    cons: "0 <= n <= 10^5",
    fn: "long long countInversions(const int *arr, int n)",
    kind: "arr",
    outType: "ll",
    starter: `long long countInversions(const int *arr, int n) {\n    return 0;\n}`,
    pub: [
      { stdin: "5\n2 4 1 3 5", displayInput: "[2,4,1,3,5]", expectedOutput: "3", explanation: "(2,1),(4,1),(4,3)." },
      { stdin: "4\n4 3 2 1", displayInput: "[4,3,2,1]", expectedOutput: "6", explanation: "6 inversions." }
    ]
  })
];
