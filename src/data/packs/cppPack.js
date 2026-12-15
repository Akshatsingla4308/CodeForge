// ==============================================================================
// C++ Question Pack: 54 Questions across all 5 C++ Categories (+1 existing = 55)
// ==============================================================================

import { buildMultiLangQuestion } from "./driverBuilders.js";

function cppParser(kind, fnCall) {
  switch (kind) {
    case "int1":
      return `    long long n = 0;\n    cin >> n;\n    auto _res = ${fnCall}(n);`;
    case "ints_a_b":
      return `    long long a = 0, b = 0;\n    cin >> a >> b;\n    auto _res = ${fnCall}(a, b);`;
    case "arr":
      return `    int n = 0;\n    if (!(cin >> n)) n = 0;\n    vector<int> arr(n);\n    for (int i = 0; i < n; i++) cin >> arr[i];\n    auto _res = ${fnCall}(arr);`;
    case "arr_k":
      return `    int n = 0;\n    if (!(cin >> n)) n = 0;\n    vector<int> arr(n);\n    for (int i = 0; i < n; i++) cin >> arr[i];\n    int k = 0; cin >> k;\n    auto _res = ${fnCall}(arr, k);`;
    case "arr_arr":
      return `    int n1 = 0; if (!(cin >> n1)) n1 = 0;\n    vector<int> a(n1); for (int i = 0; i < n1; i++) cin >> a[i];\n    int n2 = 0; if (!(cin >> n2)) n2 = 0;\n    vector<int> b(n2); for (int i = 0; i < n2; i++) cin >> b[i];\n    auto _res = ${fnCall}(a, b);`;
    case "mat":
      return `    int r = 0, c = 0;\n    if (!(cin >> r >> c)) { r = 0; c = 0; }\n    vector<vector<int>> grid(r, vector<int>(c));\n    for (int i = 0; i < r; i++) for (int j = 0; j < c; j++) cin >> grid[i][j];\n    auto _res = ${fnCall}(grid);`;
    case "str_line":
      return `    string s;\n    getline(cin, s);\n    if (!s.empty() && s.back() == '\\r') s.pop_back();\n    auto _res = ${fnCall}(s);`;
    case "str_tok":
      return `    string s;\n    cin >> s;\n    auto _res = ${fnCall}(s);`;
    case "two_str":
      return `    string a, b;\n    cin >> a >> b;\n    auto _res = ${fnCall}(a, b);`;
    case "str_arr":
      return `    int n = 0; if (!(cin >> n)) n = 0;\n    vector<string> words(n);\n    for (int i = 0; i < n; i++) cin >> words[i];\n    auto _res = ${fnCall}(words);`;
    default:
      return ``;
  }
}

function cppPrinter(outType) {
  switch (outType) {
    case "bool":
      return `    cout << (_res ? "true" : "false") << "\\n";`;
    case "vec":
      return `    if (_res.empty()) cout << "EMPTY\\n";\n    else { for (size_t i = 0; i < _res.size(); i++) cout << (i ? " " : "") << _res[i]; cout << "\\n"; }`;
    case "mat":
      return `    if (_res.empty()) cout << "EMPTY\\n";\n    else { for (auto &row : _res) { for (size_t j = 0; j < row.size(); j++) cout << (j ? " " : "") << row[j]; cout << "\\n"; } }`;
    case "mat_str":
      return `    if (_res.empty()) cout << "EMPTY\\n";\n    else { for (auto &row : _res) { for (size_t j = 0; j < row.size(); j++) cout << (j ? " " : "") << row[j]; cout << "\\n"; } }`;
    case "double2":
      return `    cout << fixed << setprecision(2) << _res << "\\n";`;
    default:
      return `    cout << _res << "\\n";`;
  }
}

function cppQ({ id, title, topicId, topicName, subtopic, difficulty, marks, desc, inFmt, outFmt, cons, fn, kind, outType = "scalar", starter, hints = [], pub = [] }) {
  const fnName = fn.match(/([a-zA-Z0-9_]+)\s*\(/)?.[1] || "solve";
  const lockedHeader = `#include <iostream>\n#include <vector>\n#include <string>\n#include <algorithm>\n#include <unordered_map>\n#include <unordered_set>\n#include <map>\n#include <set>\n#include <stack>\n#include <queue>\n#include <deque>\n#include <iomanip>\n#include <climits>\nusing namespace std;\n`;
  const lockedFooter = `\nint main() {\n    ios::sync_with_stdio(false);\n    cin.tie(nullptr);\n${cppParser(kind, fnName)}\n${cppPrinter(outType)}\n    return 0;\n}`;
  return buildMultiLangQuestion({
    id,
    title,
    language: "C++",
    languageId: "cpp",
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

export const CPP_PACK = [
  // --- 1. C++ Fundamentals & Functions (11 Qs) ---
  cppQ({
    id: "cpp-fun-digital-root",
    title: "Digital Root of Integer",
    topicId: "cpp-fundamentals",
    topicName: "C++ Fundamentals & Functions",
    subtopic: "Loops & Math",
    difficulty: "Easy",
    desc: "Repeatedly sum all digits of non-negative integer `n` until a single digit remains.",
    inFmt: "Non-negative long long n.",
    outFmt: "Single-digit integer.",
    cons: "0 <= n <= 10^18",
    fn: "int digitalRoot(long long n)",
    kind: "int1",
    starter: `int digitalRoot(long long n) {\n    return 0;\n}`,
    pub: [
      { stdin: "38", expectedOutput: "2", explanation: "3 + 8 = 11 -> 2." },
      { stdin: "0", expectedOutput: "0", explanation: "Zero returns zero." }
    ]
  }),
  cppQ({
    id: "cpp-fun-gcd",
    title: "Euclidean GCD Calculator",
    topicId: "cpp-fundamentals",
    topicName: "C++ Fundamentals & Functions",
    subtopic: "Recursion",
    difficulty: "Easy",
    desc: "Compute the greatest common divisor of two positive 64-bit integers `a` and `b`.",
    inFmt: "Two positive integers a b.",
    outFmt: "GCD integer.",
    cons: "1 <= a, b <= 10^15",
    fn: "long long gcdVal(long long a, long long b)",
    kind: "ints_a_b",
    starter: `long long gcdVal(long long a, long long b) {\n    return 1;\n}`,
    pub: [
      { stdin: "54 24", expectedOutput: "6", explanation: "gcd(54, 24) = 6." },
      { stdin: "17 13", expectedOutput: "1", explanation: "Coprime numbers." }
    ]
  }),
  cppQ({
    id: "cpp-fun-is-prime",
    title: "Primality Test",
    topicId: "cpp-fundamentals",
    topicName: "C++ Fundamentals & Functions",
    subtopic: "Conditionals & Loops",
    difficulty: "Easy",
    desc: "Return true if `n` is prime, else false.",
    inFmt: "Integer n.",
    outFmt: "true or false.",
    cons: "-10^9 <= n <= 10^12",
    fn: "bool isPrime(long long n)",
    kind: "int1",
    outType: "bool",
    starter: `bool isPrime(long long n) {\n    return false;\n}`,
    pub: [
      { stdin: "29", expectedOutput: "true", explanation: "29 is prime." },
      { stdin: "1", expectedOutput: "false", explanation: "1 is not prime." }
    ]
  }),
  cppQ({
    id: "cpp-fun-power-mod",
    title: "Binary Modular Exponentiation",
    topicId: "cpp-fundamentals",
    topicName: "C++ Fundamentals & Functions",
    subtopic: "Fast Power",
    difficulty: "Medium",
    desc: "Compute `(a^b) % 1000000007` using O(log b) binary exponentiation (`0^0 = 1`).",
    inFmt: "Two non-negative integers a b.",
    outFmt: "Modulo 10^9 + 7 result.",
    cons: "0 <= a, b <= 10^12",
    fn: "long long modPow(long long a, long long b)",
    kind: "ints_a_b",
    starter: `long long modPow(long long a, long long b) {\n    return 0;\n}`,
    pub: [
      { stdin: "2 10", expectedOutput: "1024", explanation: "2^10 = 1024." },
      { stdin: "5 13", expectedOutput: "220703118", explanation: "5^13 mod 1000000007." }
    ]
  }),
  cppQ({
    id: "cpp-fun-count-bits",
    title: "Count Set Bits in 64-Bit Integer",
    topicId: "cpp-fundamentals",
    topicName: "C++ Fundamentals & Functions",
    subtopic: "Bitwise Logic",
    difficulty: "Easy",
    desc: "Return the number of set (`1`) bits in non-negative integer `n`.",
    inFmt: "Non-negative long long n.",
    outFmt: "Count of 1 bits.",
    cons: "0 <= n <= 10^15",
    fn: "int countBits(long long n)",
    kind: "int1",
    starter: `int countBits(long long n) {\n    return 0;\n}`,
    pub: [
      { stdin: "11", expectedOutput: "3", explanation: "Binary 1011 has 3 ones." },
      { stdin: "0", expectedOutput: "0", explanation: "0 has zero bits." }
    ]
  }),
  cppQ({
    id: "cpp-fun-trailing-zeros",
    title: "Factorial Trailing Zeroes",
    topicId: "cpp-fundamentals",
    topicName: "C++ Fundamentals & Functions",
    subtopic: "Number Theory",
    difficulty: "Easy",
    desc: "Count trailing zeros in `n!`.",
    inFmt: "Non-negative integer n.",
    outFmt: "Count of trailing zeroes.",
    cons: "0 <= n <= 10^9",
    fn: "long long trailingZeroes(long long n)",
    kind: "int1",
    starter: `long long trailingZeroes(long long n) {\n    return 0;\n}`,
    pub: [
      { stdin: "25", expectedOutput: "6", explanation: "25/5 + 25/25 = 6." },
      { stdin: "4", expectedOutput: "0", explanation: "24 has no trailing zero." }
    ]
  }),
  cppQ({
    id: "cpp-fun-fibonacci",
    title: "Nth Fibonacci Modulo 10^9+7",
    topicId: "cpp-fundamentals",
    topicName: "C++ Fundamentals & Functions",
    subtopic: "Iteration",
    difficulty: "Easy",
    desc: "Given `F(0)=0, F(1)=1`, compute `F(n) % 1000000007`.",
    inFmt: "Non-negative integer n.",
    outFmt: "Fibonacci modulo 10^9+7.",
    cons: "0 <= n <= 10^6",
    fn: "long long fibMod(long long n)",
    kind: "int1",
    starter: `long long fibMod(long long n) {\n    return 0;\n}`,
    pub: [
      { stdin: "10", expectedOutput: "55", explanation: "F(10) = 55." },
      { stdin: "100", expectedOutput: "687995182", explanation: "Reduced mod 10^9+7." }
    ]
  }),
  cppQ({
    id: "cpp-fun-sieve",
    title: "Count Primes Strictly Less Than N",
    topicId: "cpp-fundamentals",
    topicName: "C++ Fundamentals & Functions",
    subtopic: "Sieve",
    difficulty: "Medium",
    desc: "Count all prime numbers `< n` using the Sieve of Eratosthenes.",
    inFmt: "Integer n.",
    outFmt: "Count of primes < n.",
    cons: "0 <= n <= 5*10^5",
    fn: "int countPrimes(long long n)",
    kind: "int1",
    starter: `int countPrimes(long long n) {\n    return 0;\n}`,
    pub: [
      { stdin: "10", expectedOutput: "4", explanation: "2, 3, 5, 7." },
      { stdin: "2", expectedOutput: "0", explanation: "No prime < 2." }
    ]
  }),
  cppQ({
    id: "cpp-fun-tower-moves",
    title: "Tower of Hanoi Minimum Moves Modulo 10^9+7",
    topicId: "cpp-fundamentals",
    topicName: "C++ Fundamentals & Functions",
    subtopic: "Recursion",
    difficulty: "Easy",
    desc: "Compute `(2^n - 1) % 1000000007`, the minimum moves for `n` disks in Tower of Hanoi.",
    inFmt: "Non-negative integer n.",
    outFmt: "Minimum moves mod 10^9+7.",
    cons: "0 <= n <= 10^9",
    fn: "long long hanoiMoves(long long n)",
    kind: "int1",
    starter: `long long hanoiMoves(long long n) {\n    return 0;\n}`,
    pub: [
      { stdin: "3", expectedOutput: "7", explanation: "2^3 - 1 = 7." },
      { stdin: "0", expectedOutput: "0", explanation: "No disks." }
    ]
  }),
  cppQ({
    id: "cpp-fun-climbing-stairs",
    title: "Climbing Stairs Ways",
    topicId: "cpp-fundamentals",
    topicName: "C++ Fundamentals & Functions",
    subtopic: "Dynamic Programming",
    difficulty: "Easy",
    desc: "Return number of distinct ways to climb `n` stairs by 1 or 2 steps at a time.",
    inFmt: "Integer n.",
    outFmt: "Total ways.",
    cons: "0 <= n <= 50",
    fn: "long long climbStairs(long long n)",
    kind: "int1",
    starter: `long long climbStairs(long long n) {\n    return 1;\n}`,
    pub: [
      { stdin: "3", expectedOutput: "3", explanation: "3 ways." },
      { stdin: "5", expectedOutput: "8", explanation: "8 ways." }
    ]
  }),
  cppQ({
    id: "cpp-fun-josephus",
    title: "Josephus Circle Winner",
    topicId: "cpp-fundamentals",
    topicName: "C++ Fundamentals & Functions",
    subtopic: "Recursion",
    difficulty: "Hard",
    desc: "Eliminate every `k`-th player around a circle of `n` (`1..n`). Return the surviving 1-based position.",
    inFmt: "Two integers n k.",
    outFmt: "1-based winner.",
    cons: "1 <= n, k <= 10^5",
    fn: "long long josephus(long long n, long long k)",
    kind: "ints_a_b",
    starter: `long long josephus(long long n, long long k) {\n    return 1;\n}`,
    pub: [
      { stdin: "5 2", expectedOutput: "3", explanation: "Position 3 survives." },
      { stdin: "6 5", expectedOutput: "1", explanation: "Position 1 survives." }
    ]
  }),

  // --- 2. Arrays & Strings (11 Qs) ---
  cppQ({
    id: "cpp-as-second-largest",
    title: "Second Largest Distinct Value",
    topicId: "cpp-arrays-strings",
    topicName: "Arrays & Strings",
    subtopic: "Vector Arrays",
    difficulty: "Easy",
    desc: "Return the second largest distinct value in vector `arr`, or `-1` if nonexistent.",
    inFmt: "n followed by n integers.",
    outFmt: "Second largest distinct or -1.",
    cons: "0 <= n <= 10^5",
    fn: "int secondLargest(const vector<int>& arr)",
    kind: "arr",
    starter: `int secondLargest(const vector<int>& arr) {\n    return -1;\n}`,
    pub: [
      { stdin: "5\n10 5 20 20 8", displayInput: "[10,5,20,20,8]", expectedOutput: "10", explanation: "20 is max, 10 is second." },
      { stdin: "3\n7 7 7", displayInput: "[7,7,7]", expectedOutput: "-1", explanation: "Only one unique integer." }
    ]
  }),
  cppQ({
    id: "cpp-as-rotate-right",
    title: "Rotate Vector Right by K",
    topicId: "cpp-arrays-strings",
    topicName: "Arrays & Strings",
    subtopic: "Reversal Algorithm",
    difficulty: "Easy",
    desc: "Rotate `arr` right by `k` steps in-place.",
    inFmt: "n, n integers, k.",
    outFmt: "Rotated integers or EMPTY.",
    cons: "0 <= n <= 10^5",
    fn: "vector<int> rotateRight(vector<int> arr, int k)",
    kind: "arr_k",
    outType: "vec",
    starter: `vector<int> rotateRight(vector<int> arr, int k) {\n    return arr;\n}`,
    pub: [
      { stdin: "5\n1 2 3 4 5\n2", displayInput: "[1,2,3,4,5], k=2", expectedOutput: "4 5 1 2 3", explanation: "Rotated right by 2." },
      { stdin: "3\n1 2 3\n6", displayInput: "[1,2,3], k=6", expectedOutput: "1 2 3", explanation: "Full cycle." }
    ]
  }),
  cppQ({
    id: "cpp-as-max-subarray",
    title: "Maximum Subarray Sum",
    topicId: "cpp-arrays-strings",
    topicName: "Arrays & Strings",
    subtopic: "Kadane Algorithm",
    difficulty: "Medium",
    desc: "Compute maximum sum of any non-empty contiguous subarray.",
    inFmt: "n followed by n integers.",
    outFmt: "Long long max sum.",
    cons: "1 <= n <= 10^5",
    fn: "long long maxSubArray(const vector<int>& arr)",
    kind: "arr",
    starter: `long long maxSubArray(const vector<int>& arr) {\n    return 0;\n}`,
    pub: [
      { stdin: "9\n-2 1 -3 4 -1 2 1 -5 4", displayInput: "[-2,1,-3,4,-1,2,1,-5,4]", expectedOutput: "6", explanation: "[4,-1,2,1] = 6." },
      { stdin: "2\n-5 -2", displayInput: "[-5,-2]", expectedOutput: "-2", explanation: "All negatives." }
    ]
  }),
  cppQ({
    id: "cpp-as-product-except-self",
    title: "Product of Vector Except Self",
    topicId: "cpp-arrays-strings",
    topicName: "Arrays & Strings",
    subtopic: "Prefix Products",
    difficulty: "Medium",
    desc: "Compute `res[i] = product of all elements except arr[i]` using 64-bit integers and no division.",
    inFmt: "n followed by n integers.",
    outFmt: "Products or EMPTY.",
    cons: "0 <= n <= 10^4",
    fn: "vector<long long> productExceptSelf(const vector<int>& arr)",
    kind: "arr",
    outType: "vec",
    starter: `vector<long long> productExceptSelf(const vector<int>& arr) {\n    return {};\n}`,
    pub: [
      { stdin: "4\n1 2 3 4", displayInput: "[1,2,3,4]", expectedOutput: "24 12 8 6", explanation: "Prefix * suffix." },
      { stdin: "5\n-1 1 0 -3 3", displayInput: "[-1,1,0,-3,3]", expectedOutput: "0 0 9 0 0", explanation: "Zero handling." }
    ]
  }),
  cppQ({
    id: "cpp-as-spiral-matrix",
    title: "Spiral Matrix Traversal",
    topicId: "cpp-arrays-strings",
    topicName: "Arrays & Strings",
    subtopic: "2D Matrix",
    difficulty: "Medium",
    desc: "Return all elements of an `r x c` matrix in clockwise spiral order.",
    inFmt: "r c followed by r rows of c integers.",
    outFmt: "Spiral order or EMPTY.",
    cons: "0 <= r, c <= 100",
    fn: "vector<int> spiralOrder(const vector<vector<int>>& grid)",
    kind: "mat",
    outType: "vec",
    starter: `vector<int> spiralOrder(const vector<vector<int>>& grid) {\n    return {};\n}`,
    pub: [
      { stdin: "3 3\n1 2 3\n4 5 6\n7 8 9", displayInput: "3x3 grid", expectedOutput: "1 2 3 6 9 8 7 4 5", explanation: "Clockwise border." },
      { stdin: "2 3\n1 2 3\n4 5 6", displayInput: "2x3 grid", expectedOutput: "1 2 3 6 5 4", explanation: "Rectangular." }
    ]
  }),
  cppQ({
    id: "cpp-as-valid-palindrome",
    title: "Alphanumeric Palindrome",
    topicId: "cpp-arrays-strings",
    topicName: "Arrays & Strings",
    subtopic: "Strings",
    difficulty: "Easy",
    desc: "Ignore non-alphanumeric chars and case differences; determine if line `s` is palindromic.",
    inFmt: "Single line string s.",
    outFmt: "true or false.",
    cons: "0 <= s.size() <= 10^5",
    fn: "bool isAlphaPalindrome(const string& s)",
    kind: "str_line",
    outType: "bool",
    starter: `bool isAlphaPalindrome(const string& s) {\n    return true;\n}`,
    pub: [
      { stdin: "A man, a plan, a canal: Panama", expectedOutput: "true", explanation: "Valid palindrome." },
      { stdin: "race a car", expectedOutput: "false", explanation: "Not palindromic." }
    ]
  }),
  cppQ({
    id: "cpp-as-reverse-words",
    title: "Reverse Words in Line",
    topicId: "cpp-arrays-strings",
    topicName: "Arrays & Strings",
    subtopic: "String Stream",
    difficulty: "Easy",
    desc: "Reverse the order of words in `s`, collapsing multiple spaces and trimming edges.",
    inFmt: "Line string s.",
    outFmt: "Reversed normalized string.",
    cons: "0 <= s.size() <= 10^5",
    fn: "string reverseWords(const string& s)",
    kind: "str_line",
    starter: `string reverseWords(const string& s) {\n    return "";\n}`,
    pub: [
      { stdin: "  the sky   is blue  ", expectedOutput: "blue is sky the", explanation: "Single-spaced words." },
      { stdin: "hello world", expectedOutput: "world hello", explanation: "Swapped." }
    ]
  }),
  cppQ({
    id: "cpp-as-valid-anagram",
    title: "Exact Anagram Check",
    topicId: "cpp-arrays-strings",
    topicName: "Arrays & Strings",
    subtopic: "Strings",
    difficulty: "Easy",
    desc: "Check whether two tokens `a` and `b` are anagrams.",
    inFmt: "Two strings a b.",
    outFmt: "true or false.",
    cons: "1 <= a.size(), b.size() <= 10^5",
    fn: "bool isAnagram(const string& a, const string& b)",
    kind: "two_str",
    outType: "bool",
    starter: `bool isAnagram(const string& a, const string& b) {\n    return false;\n}`,
    pub: [
      { stdin: "anagram nagaram", expectedOutput: "true", explanation: "Match." },
      { stdin: "rat car", expectedOutput: "false", explanation: "Mismatch." }
    ]
  }),
  cppQ({
    id: "cpp-as-longest-unique",
    title: "Longest Substring Without Repeating Characters",
    topicId: "cpp-arrays-strings",
    topicName: "Arrays & Strings",
    subtopic: "Sliding Window",
    difficulty: "Medium",
    desc: "Return length of longest substring of line `s` with all unique characters.",
    inFmt: "Line string s.",
    outFmt: "Integer max length.",
    cons: "0 <= s.size() <= 10^5",
    fn: "int longestUniqueSubstr(const string& s)",
    kind: "str_line",
    starter: `int longestUniqueSubstr(const string& s) {\n    return 0;\n}`,
    pub: [
      { stdin: "abcabcbb", expectedOutput: "3", explanation: "abc." },
      { stdin: "bbbbb", expectedOutput: "1", explanation: "Single char." }
    ]
  }),
  cppQ({
    id: "cpp-as-longest-palindrome",
    title: "Longest Palindromic Substring",
    topicId: "cpp-arrays-strings",
    topicName: "Arrays & Strings",
    subtopic: "Center Expansion",
    difficulty: "Medium",
    desc: "Return the earliest longest palindromic substring in `s`.",
    inFmt: "Token s.",
    outFmt: "Palindromic substring.",
    cons: "1 <= s.size() <= 2000",
    fn: "string longestPalindrome(const string& s)",
    kind: "str_tok",
    starter: `string longestPalindrome(const string& s) {\n    return s.empty() ? "" : s.substr(0, 1);\n}`,
    pub: [
      { stdin: "babad", expectedOutput: "bab", explanation: "Earliest length 3." },
      { stdin: "cbbd", expectedOutput: "bb", explanation: "Even palindrome." }
    ]
  }),
  cppQ({
    id: "cpp-as-edit-distance",
    title: "Levenshtein Edit Distance",
    topicId: "cpp-arrays-strings",
    topicName: "Arrays & Strings",
    subtopic: "Dynamic Programming",
    difficulty: "Hard",
    desc: "Find minimum single-character insertions, deletions, or substitutions to turn `a` into `b`.",
    inFmt: "Two strings a b.",
    outFmt: "Minimum edits.",
    cons: "1 <= a.size(), b.size() <= 1000",
    fn: "int editDistance(const string& a, const string& b)",
    kind: "two_str",
    starter: `int editDistance(const string& a, const string& b) {\n    return 0;\n}`,
    pub: [
      { stdin: "horse ros", expectedOutput: "3", explanation: "3 edits." },
      { stdin: "intention execution", expectedOutput: "5", explanation: "5 edits." }
    ]
  }),

  // --- 3. STL Containers (10 new + 1 existing = 11 Qs) ---
  cppQ({
    id: "cpp-stl-two-sum",
    title: "Two Sum via unordered_map",
    topicId: "cpp-stl-containers",
    topicName: "STL Containers",
    subtopic: "unordered_map",
    difficulty: "Easy",
    desc: "Return 0-based `[i, j]` (`i < j`) summing to `target`, or `[-1, -1]`.",
    inFmt: "n, n integers, target.",
    outFmt: "Two indices.",
    cons: "0 <= n <= 10^5",
    fn: "vector<int> twoSum(const vector<int>& arr, int target)",
    kind: "arr_k",
    outType: "vec",
    starter: `vector<int> twoSum(const vector<int>& arr, int target) {\n    return {-1, -1};\n}`,
    pub: [
      { stdin: "4\n2 7 11 15\n9", displayInput: "[2,7,11,15], target=9", expectedOutput: "0 1", explanation: "2 + 7 = 9." },
      { stdin: "3\n1 2 3\n9", displayInput: "[1,2,3], target=9", expectedOutput: "-1 -1", explanation: "Absent." }
    ]
  }),
  cppQ({
    id: "cpp-stl-intersection",
    title: "Sorted Set Intersection",
    topicId: "cpp-stl-containers",
    topicName: "STL Containers",
    subtopic: "std::set",
    difficulty: "Easy",
    desc: "Return sorted unique elements present in both `a` and `b`.",
    inFmt: "n1, n1 ints, n2, n2 ints.",
    outFmt: "Sorted common values or EMPTY.",
    cons: "0 <= n1, n2 <= 10^4",
    fn: "vector<int> sortedIntersection(const vector<int>& a, const vector<int>& b)",
    kind: "arr_arr",
    outType: "vec",
    starter: `vector<int> sortedIntersection(const vector<int>& a, const vector<int>& b) {\n    return {};\n}`,
    pub: [
      { stdin: "4\n1 2 2 1\n2\n2 2", displayInput: "[1,2,2,1] & [2,2]", expectedOutput: "2", explanation: "Unique 2." },
      { stdin: "3\n4 9 5\n5\n9 4 9 8 4", displayInput: "[4,9,5] & [9,4,9,8,4]", expectedOutput: "4 9", explanation: "Sorted intersection." }
    ]
  }),
  cppQ({
    id: "cpp-stl-valid-parens",
    title: "Valid Brackets Using std::stack",
    topicId: "cpp-stl-containers",
    topicName: "STL Containers",
    subtopic: "std::stack",
    difficulty: "Easy",
    desc: "Verify if bracket line `s` (`()[]{}`) is balanced.",
    inFmt: "Bracket line s.",
    outFmt: "true or false.",
    cons: "0 <= s.size() <= 10^5",
    fn: "bool isBalanced(const string& s)",
    kind: "str_line",
    outType: "bool",
    starter: `bool isBalanced(const string& s) {\n    return false;\n}`,
    pub: [
      { stdin: "()[]{}", expectedOutput: "true", explanation: "All matched." },
      { stdin: "([)]", expectedOutput: "false", explanation: "Mismatched nesting." }
    ]
  }),
  cppQ({
    id: "cpp-stl-next-greater",
    title: "Next Greater Element via Monotonic Stack",
    topicId: "cpp-stl-containers",
    topicName: "STL Containers",
    subtopic: "std::stack",
    difficulty: "Medium",
    desc: "For each index, find first strictly greater element to its right (`-1` if none).",
    inFmt: "n followed by n integers.",
    outFmt: "Next greater values or EMPTY.",
    cons: "0 <= n <= 10^5",
    fn: "vector<int> nextGreater(const vector<int>& arr)",
    kind: "arr",
    outType: "vec",
    starter: `vector<int> nextGreater(const vector<int>& arr) {\n    return {};\n}`,
    pub: [
      { stdin: "4\n4 5 2 25", displayInput: "[4,5,2,25]", expectedOutput: "5 25 25 -1", explanation: "Next greater." },
      { stdin: "3\n9 6 3", displayInput: "[9,6,3]", expectedOutput: "-1 -1 -1", explanation: "Decreasing." }
    ]
  }),
  cppQ({
    id: "cpp-stl-kth-largest",
    title: "Kth Largest Element Using priority_queue",
    topicId: "cpp-stl-containers",
    topicName: "STL Containers",
    subtopic: "priority_queue",
    difficulty: "Medium",
    desc: "Find the `k`-th largest element in `arr` (`1 <= k <= arr.size()`) using a min-heap.",
    inFmt: "n, n integers, k.",
    outFmt: "Kth largest element.",
    cons: "1 <= k <= n <= 10^5",
    fn: "int kthLargest(const vector<int>& arr, int k)",
    kind: "arr_k",
    starter: `int kthLargest(const vector<int>& arr, int k) {\n    return 0;\n}`,
    pub: [
      { stdin: "6\n3 2 1 5 6 4\n2", displayInput: "[3,2,1,5,6,4], k=2", expectedOutput: "5", explanation: "Min-heap of size k." },
      { stdin: "9\n3 2 3 1 2 4 5 5 6\n4", displayInput: "[3,2,3,1,2,4,5,5,6], k=4", expectedOutput: "4", explanation: "4th largest." }
    ]
  }),
  cppQ({
    id: "cpp-stl-top-k-freq",
    title: "Top K Frequent Values",
    topicId: "cpp-stl-containers",
    topicName: "STL Containers",
    subtopic: "unordered_map & heap",
    difficulty: "Medium",
    desc: "Return top `k` most frequent values ordered by descending frequency then ascending integer key.",
    inFmt: "n, n integers, k.",
    outFmt: "k integers.",
    cons: "1 <= k <= unique values",
    fn: "vector<int> topKFrequent(const vector<int>& arr, int k)",
    kind: "arr_k",
    outType: "vec",
    starter: `vector<int> topKFrequent(const vector<int>& arr, int k) {\n    return {};\n}`,
    pub: [
      { stdin: "6\n1 1 1 2 2 3\n2", displayInput: "[1,1,1,2,2,3], k=2", expectedOutput: "1 2", explanation: "1(3), 2(2)." },
      { stdin: "4\n5 4 5 4\n2", displayInput: "[5,4,5,4], k=2", expectedOutput: "4 5", explanation: "Tie broken ascending." }
    ]
  }),
  cppQ({
    id: "cpp-stl-subarray-sum-k",
    title: "Subarray Sum Equals K",
    topicId: "cpp-stl-containers",
    topicName: "STL Containers",
    subtopic: "unordered_map",
    difficulty: "Medium",
    desc: "Count contiguous subarrays summing to `k`.",
    inFmt: "n, n integers, k.",
    outFmt: "Subarray count.",
    cons: "0 <= n <= 10^5",
    fn: "long long subarraySum(const vector<int>& arr, int k)",
    kind: "arr_k",
    starter: `long long subarraySum(const vector<int>& arr, int k) {\n    return 0;\n}`,
    pub: [
      { stdin: "3\n1 1 1\n2", displayInput: "[1,1,1], k=2", expectedOutput: "2", explanation: "Two subarrays." },
      { stdin: "3\n1 2 3\n3", displayInput: "[1,2,3], k=3", expectedOutput: "2", explanation: "[1,2], [3]." }
    ]
  }),
  cppQ({
    id: "cpp-stl-group-anagrams",
    title: "Canonical Group Anagrams",
    topicId: "cpp-stl-containers",
    topicName: "STL Containers",
    subtopic: "map & vector",
    difficulty: "Medium",
    desc: "Group anagrams together, sort words inside each group, and sort groups by first word.",
    inFmt: "n followed by n words.",
    outFmt: "Sorted groups per line or EMPTY.",
    cons: "0 <= n <= 5000",
    fn: "vector<vector<string>> groupAnagrams(const vector<string>& words)",
    kind: "str_arr",
    outType: "mat_str",
    starter: `vector<vector<string>> groupAnagrams(const vector<string>& words) {\n    return {};\n}`,
    pub: [
      { stdin: "6\neat tea tan ate nat bat", expectedOutput: "ate eat tea\nbat\nnat tan", explanation: "Sorted groups." },
      { stdin: "0", expectedOutput: "EMPTY", explanation: "Empty input." }
    ]
  }),
  cppQ({
    id: "cpp-stl-sliding-max",
    title: "Sliding Window Maximum via std::deque",
    topicId: "cpp-stl-containers",
    topicName: "STL Containers",
    subtopic: "std::deque",
    difficulty: "Hard",
    desc: "Find maximum element in every window of size `k` using a monotonic deque.",
    inFmt: "n, n integers, k.",
    outFmt: "Window maxima or EMPTY.",
    cons: "1 <= k <= 10^5, 0 <= n <= 10^5",
    fn: "vector<int> maxSlidingWindow(const vector<int>& arr, int k)",
    kind: "arr_k",
    outType: "vec",
    starter: `vector<int> maxSlidingWindow(const vector<int>& arr, int k) {\n    return {};\n}`,
    pub: [
      { stdin: "8\n1 3 -1 -3 5 3 6 7\n3", displayInput: "[1,3,-1,-3,5,3,6,7], k=3", expectedOutput: "3 3 5 5 6 7", explanation: "Monotonic deque maxima." },
      { stdin: "2\n1 2\n5", displayInput: "[1,2], k=5", expectedOutput: "EMPTY", explanation: "Window larger than vector." }
    ]
  }),
  cppQ({
    id: "cpp-stl-largest-rect",
    title: "Largest Rectangle in Histogram",
    topicId: "cpp-stl-containers",
    topicName: "STL Containers",
    subtopic: "std::stack",
    difficulty: "Hard",
    desc: "Find largest rectangular area under histogram bar heights `arr`.",
    inFmt: "n followed by n heights.",
    outFmt: "Long long max area.",
    cons: "0 <= n <= 10^5",
    fn: "long long largestRectangleArea(const vector<int>& arr)",
    kind: "arr",
    starter: `long long largestRectangleArea(const vector<int>& arr) {\n    return 0;\n}`,
    pub: [
      { stdin: "6\n2 1 5 6 2 3", displayInput: "[2,1,5,6,2,3]", expectedOutput: "10", explanation: "5 * 2 = 10." },
      { stdin: "2\n2 4", displayInput: "[2,4]", expectedOutput: "4", explanation: "Single tallest bar." }
    ]
  }),

  // --- 4. Searching & Sorting (11 Qs) ---
  cppQ({
    id: "cpp-ss-binary-search",
    title: "Standard Binary Search",
    topicId: "cpp-search-sort",
    topicName: "Searching & Sorting",
    subtopic: "Binary Search",
    difficulty: "Easy",
    desc: "Return 0-based index of `target` in sorted `arr`, or `-1`.",
    inFmt: "n, n sorted ints, target.",
    outFmt: "Index or -1.",
    cons: "0 <= n <= 10^5",
    fn: "int binarySearch(const vector<int>& arr, int target)",
    kind: "arr_k",
    starter: `int binarySearch(const vector<int>& arr, int target) {\n    return -1;\n}`,
    pub: [
      { stdin: "5\n1 3 5 7 9\n7", displayInput: "[1,3,5,7,9], target=7", expectedOutput: "3", explanation: "Found at index 3." },
      { stdin: "4\n2 4 6 8\n5", displayInput: "[2,4,6,8], target=5", expectedOutput: "-1", explanation: "Absent." }
    ]
  }),
  cppQ({
    id: "cpp-ss-first-last",
    title: "First and Last Occurrence",
    topicId: "cpp-search-sort",
    topicName: "Searching & Sorting",
    subtopic: "lower_bound / upper_bound",
    difficulty: "Easy",
    desc: "Find `[first, last]` 0-based indices of `target` in sorted `arr`, or `[-1, -1]`.",
    inFmt: "n, n sorted ints, target.",
    outFmt: "Two indices.",
    cons: "0 <= n <= 10^5",
    fn: "vector<int> searchRange(const vector<int>& arr, int target)",
    kind: "arr_k",
    outType: "vec",
    starter: `vector<int> searchRange(const vector<int>& arr, int target) {\n    return {-1, -1};\n}`,
    pub: [
      { stdin: "6\n5 7 7 8 8 10\n8", displayInput: "[5,7,7,8,8,10], target=8", expectedOutput: "3 4", explanation: "Indices 3 and 4." },
      { stdin: "3\n1 2 3\n4", displayInput: "[1,2,3], target=4", expectedOutput: "-1 -1", explanation: "Not present." }
    ]
  }),
  cppQ({
    id: "cpp-ss-rotated-search",
    title: "Search in Rotated Sorted Array",
    topicId: "cpp-search-sort",
    topicName: "Searching & Sorting",
    subtopic: "Binary Search",
    difficulty: "Medium",
    desc: "Find index of `target` in rotated sorted distinct array (`-1` if missing).",
    inFmt: "n, n integers, target.",
    outFmt: "Index or -1.",
    cons: "0 <= n <= 10^5",
    fn: "int searchRotated(const vector<int>& arr, int target)",
    kind: "arr_k",
    starter: `int searchRotated(const vector<int>& arr, int target) {\n    return -1;\n}`,
    pub: [
      { stdin: "7\n4 5 6 7 0 1 2\n0", displayInput: "[4,5,6,7,0,1,2], target=0", expectedOutput: "4", explanation: "Index 4." },
      { stdin: "7\n4 5 6 7 0 1 2\n3", displayInput: "[4,5,6,7,0,1,2], target=3", expectedOutput: "-1", explanation: "Absent." }
    ]
  }),
  cppQ({
    id: "cpp-ss-rotated-min",
    title: "Minimum in Rotated Sorted Array",
    topicId: "cpp-search-sort",
    topicName: "Searching & Sorting",
    subtopic: "Binary Search",
    difficulty: "Medium",
    desc: "Return the smallest integer in rotated sorted unique `arr`.",
    inFmt: "n followed by n integers.",
    outFmt: "Minimum integer.",
    cons: "1 <= n <= 10^5",
    fn: "int findMinRotated(const vector<int>& arr)",
    kind: "arr",
    starter: `int findMinRotated(const vector<int>& arr) {\n    return arr[0];\n}`,
    pub: [
      { stdin: "5\n3 4 5 1 2", displayInput: "[3,4,5,1,2]", expectedOutput: "1", explanation: "Minimum 1." },
      { stdin: "4\n11 13 15 17", displayInput: "[11,13,15,17]", expectedOutput: "11", explanation: "Unrotated." }
    ]
  }),
  cppQ({
    id: "cpp-ss-dutch-flag",
    title: "Sort Colors 0, 1, 2",
    topicId: "cpp-search-sort",
    topicName: "Searching & Sorting",
    subtopic: "3-Way Partition",
    difficulty: "Medium",
    desc: "Sort values in `{0, 1, 2}` in a single linear pass.",
    inFmt: "n followed by n ints in {0,1,2}.",
    outFmt: "Sorted ints or EMPTY.",
    cons: "0 <= n <= 10^5",
    fn: "vector<int> sortColors(vector<int> arr)",
    kind: "arr",
    outType: "vec",
    starter: `vector<int> sortColors(vector<int> arr) {\n    return arr;\n}`,
    pub: [
      { stdin: "6\n2 0 2 1 1 0", displayInput: "[2,0,2,1,1,0]", expectedOutput: "0 0 1 1 2 2", explanation: "3-way partition." },
      { stdin: "3\n2 0 1", displayInput: "[2,0,1]", expectedOutput: "0 1 2", explanation: "Sorted." }
    ]
  }),
  cppQ({
    id: "cpp-ss-merge-intervals",
    title: "Merge Overlapping Intervals",
    topicId: "cpp-search-sort",
    topicName: "Searching & Sorting",
    subtopic: "std::sort & Intervals",
    difficulty: "Medium",
    desc: "Merge all overlapping `[start, end]` intervals in an `r x 2` matrix.",
    inFmt: "r 2 followed by rows.",
    outFmt: "Merged intervals or EMPTY.",
    cons: "0 <= r <= 10^4",
    fn: "vector<vector<int>> mergeIntervals(vector<vector<int>> grid)",
    kind: "mat",
    outType: "mat",
    starter: `vector<vector<int>> mergeIntervals(vector<vector<int>> grid) {\n    return grid;\n}`,
    pub: [
      { stdin: "4 2\n1 3\n2 6\n8 10\n15 18", displayInput: "[[1,3],[2,6],[8,10],[15,18]]", expectedOutput: "1 6\n8 10\n15 18", explanation: "Merged overlap." },
      { stdin: "2 2\n1 4\n4 5", displayInput: "[[1,4],[4,5]]", expectedOutput: "1 5", explanation: "Touching." }
    ]
  }),
  cppQ({
    id: "cpp-ss-koko-bananas",
    title: "Minimum Eating Rate Within H Hours",
    topicId: "cpp-search-sort",
    topicName: "Searching & Sorting",
    subtopic: "Binary Search on Answer",
    difficulty: "Medium",
    desc: "Find smallest eating speed `k` per hour so all `piles` finish in `<= h` hours.",
    inFmt: "n, n piles, h.",
    outFmt: "Minimum rate k.",
    cons: "1 <= n <= 10^4",
    fn: "int minEatingSpeed(const vector<int>& piles, int h)",
    kind: "arr_k",
    starter: `int minEatingSpeed(const vector<int>& piles, int h) {\n    return 1;\n}`,
    pub: [
      { stdin: "4\n3 6 7 11\n8", displayInput: "[3,6,7,11], h=8", expectedOutput: "4", explanation: "k=4." },
      { stdin: "5\n30 11 23 4 20\n5", displayInput: "[30,11,23,4,20], h=5", expectedOutput: "30", explanation: "Max pile." }
    ]
  }),
  cppQ({
    id: "cpp-ss-custom-sort",
    title: "Sort Leaderboard Rows",
    topicId: "cpp-search-sort",
    topicName: "Searching & Sorting",
    subtopic: "Custom Comparator",
    difficulty: "Easy",
    desc: "Sort `r x 2` rows of `[id, score]` by `score` descending, breaking ties by smaller `id` ascending.",
    inFmt: "r 2 followed by [id, score] pairs.",
    outFmt: "Sorted pairs or EMPTY.",
    cons: "0 <= r <= 10^4",
    fn: "vector<vector<int>> sortLeaderboard(vector<vector<int>> rows)",
    kind: "mat",
    outType: "mat",
    starter: `vector<vector<int>> sortLeaderboard(vector<vector<int>> rows) {\n    return rows;\n}`,
    pub: [
      { stdin: "3 2\n103 90\n101 90\n102 95", displayInput: "[[103,90],[101,90],[102,95]]", expectedOutput: "102 95\n101 90\n103 90", explanation: "Score desc then id asc." },
      { stdin: "1 2\n5 88", displayInput: "[[5,88]]", expectedOutput: "5 88", explanation: "Single row." }
    ]
  }),
  cppQ({
    id: "cpp-ss-aggressive-cows",
    title: "Aggressive Cows Max Minimum Distance",
    topicId: "cpp-search-sort",
    topicName: "Searching & Sorting",
    subtopic: "Binary Search on Answer",
    difficulty: "Hard",
    desc: "Place `k` cows in stall coordinates `stalls` maximizing minimum distance between any two cows.",
    inFmt: "n, n stall coordinates, k.",
    outFmt: "Maximum minimum gap.",
    cons: "2 <= k <= n <= 10^5",
    fn: "int maxMinDist(vector<int> stalls, int k)",
    kind: "arr_k",
    starter: `int maxMinDist(vector<int> stalls, int k) {\n    return 0;\n}`,
    pub: [
      { stdin: "5\n1 2 8 4 9\n3", displayInput: "[1,2,8,4,9], k=3", expectedOutput: "3", explanation: "Place at 1, 4, 8." },
      { stdin: "4\n1 2 4 8\n2", displayInput: "[1,2,4,8], k=2", expectedOutput: "7", explanation: "Place at 1 and 8." }
    ]
  }),
  cppQ({
    id: "cpp-ss-count-inversions",
    title: "Count Inversions via Merge Sort",
    topicId: "cpp-search-sort",
    topicName: "Searching & Sorting",
    subtopic: "Merge Sort",
    difficulty: "Hard",
    desc: "Count pairs `i < j` with `arr[i] > arr[j]` as a `long long` in `O(n log n)` time.",
    inFmt: "n followed by n integers.",
    outFmt: "Long long inversion count.",
    cons: "0 <= n <= 10^5",
    fn: "long long countInversions(vector<int> arr)",
    kind: "arr",
    starter: `long long countInversions(vector<int> arr) {\n    return 0;\n}`,
    pub: [
      { stdin: "5\n2 4 1 3 5", displayInput: "[2,4,1,3,5]", expectedOutput: "3", explanation: "3 inversions." },
      { stdin: "4\n4 3 2 1", displayInput: "[4,3,2,1]", expectedOutput: "6", explanation: "Reverse sorted = 6." }
    ]
  }),
  cppQ({
    id: "cpp-ss-median-sorted",
    title: "Median of Two Sorted Arrays",
    topicId: "cpp-search-sort",
    topicName: "Searching & Sorting",
    subtopic: "Binary Search",
    difficulty: "Hard",
    desc: "Return the median of two sorted arrays `a` and `b` (`a.size() + b.size() >= 1`) formatted to 2 decimal places.",
    inFmt: "n1, n1 ints, n2, n2 ints.",
    outFmt: "Median formatted to 2 decimal places.",
    cons: "0 <= n1, n2 <= 10^4; n1+n2 >= 1",
    fn: "double findMedianSorted(const vector<int>& a, const vector<int>& b)",
    kind: "arr_arr",
    outType: "double2",
    starter: `double findMedianSorted(const vector<int>& a, const vector<int>& b) {\n    return 0.0;\n}`,
    pub: [
      { stdin: "2\n1 3\n1\n2", displayInput: "[1,3], [2]", expectedOutput: "2.00", explanation: "Median is 2.00." },
      { stdin: "2\n1 2\n2\n3 4", displayInput: "[1,2], [3,4]", expectedOutput: "2.50", explanation: "(2+3)/2 = 2.50." }
    ]
  }),

  // --- 5. Problem-Solving Patterns (11 Qs) ---
  cppQ({
    id: "cpp-pat-two-sum-sorted",
    title: "Sorted Array Two Sum",
    topicId: "cpp-patterns",
    topicName: "Problem-Solving Patterns",
    subtopic: "Two Pointers",
    difficulty: "Easy",
    desc: "Return 0-based `[i, j]` (`i < j`) summing to `target` in sorted `arr`, or `[-1, -1]`.",
    inFmt: "n, n sorted ints, target.",
    outFmt: "Two indices.",
    cons: "0 <= n <= 10^5",
    fn: "vector<int> twoSumSorted(const vector<int>& arr, int target)",
    kind: "arr_k",
    outType: "vec",
    starter: `vector<int> twoSumSorted(const vector<int>& arr, int target) {\n    return {-1, -1};\n}`,
    pub: [
      { stdin: "4\n2 7 11 15\n9", displayInput: "[2,7,11,15], target=9", expectedOutput: "0 1", explanation: "Indices 0 and 1." },
      { stdin: "2\n1 2\n10", displayInput: "[1,2], target=10", expectedOutput: "-1 -1", explanation: "Absent." }
    ]
  }),
  cppQ({
    id: "cpp-pat-container-water",
    title: "Container With Most Water",
    topicId: "cpp-patterns",
    topicName: "Problem-Solving Patterns",
    subtopic: "Two Pointers",
    difficulty: "Medium",
    desc: "Maximize `(j - i) * min(h[i], h[j])`.",
    inFmt: "n followed by n heights.",
    outFmt: "Max area integer.",
    cons: "0 <= n <= 10^5",
    fn: "int maxArea(const vector<int>& arr)",
    kind: "arr",
    starter: `int maxArea(const vector<int>& arr) {\n    return 0;\n}`,
    pub: [
      { stdin: "9\n1 8 6 2 5 4 8 3 7", displayInput: "[1,8,6,2,5,4,8,3,7]", expectedOutput: "49", explanation: "7*7=49." },
      { stdin: "2\n1 1", displayInput: "[1,1]", expectedOutput: "1", explanation: "1*1=1." }
    ]
  }),
  cppQ({
    id: "cpp-pat-three-sum-count",
    title: "Unique Zero-Sum Triplet Count",
    topicId: "cpp-patterns",
    topicName: "Problem-Solving Patterns",
    subtopic: "Two Pointers",
    difficulty: "Medium",
    desc: "Count distinct value triplets `(a <= b <= c)` in `arr` summing to zero.",
    inFmt: "n followed by n integers.",
    outFmt: "Triplet count.",
    cons: "0 <= n <= 3000",
    fn: "int countZeroTriplets(vector<int> arr)",
    kind: "arr",
    starter: `int countZeroTriplets(vector<int> arr) {\n    return 0;\n}`,
    pub: [
      { stdin: "6\n-1 0 1 2 -1 -4", displayInput: "[-1,0,1,2,-1,-4]", expectedOutput: "2", explanation: "Two distinct triplets." },
      { stdin: "3\n0 0 0", displayInput: "[0,0,0]", expectedOutput: "1", explanation: "One triplet." }
    ]
  }),
  cppQ({
    id: "cpp-pat-min-size-sub",
    title: "Minimum Length Subarray >= Target",
    topicId: "cpp-patterns",
    topicName: "Problem-Solving Patterns",
    subtopic: "Sliding Window",
    difficulty: "Medium",
    desc: "Return shortest contiguous positive-integer subarray summing to `>= target`, or `0`.",
    inFmt: "n, n positive ints, target.",
    outFmt: "Min length or 0.",
    cons: "0 <= n <= 10^5",
    fn: "int minSubArrayLen(const vector<int>& arr, int target)",
    kind: "arr_k",
    starter: `int minSubArrayLen(const vector<int>& arr, int target) {\n    return 0;\n}`,
    pub: [
      { stdin: "6\n2 3 1 2 4 3\n7", displayInput: "[2,3,1,2,4,3], target=7", expectedOutput: "2", explanation: "[4,3]." },
      { stdin: "3\n1 1 1\n10", displayInput: "[1,1,1], target=10", expectedOutput: "0", explanation: "Impossible." }
    ]
  }),
  cppQ({
    id: "cpp-pat-longest-consecutive",
    title: "Longest Consecutive Sequence",
    topicId: "cpp-patterns",
    topicName: "Problem-Solving Patterns",
    subtopic: "Hash Set",
    difficulty: "Medium",
    desc: "Find length of longest consecutive integer run in unsorted `arr` in `O(n)` average time.",
    inFmt: "n followed by n integers.",
    outFmt: "Longest length.",
    cons: "0 <= n <= 10^5",
    fn: "int longestConsecutive(const vector<int>& arr)",
    kind: "arr",
    starter: `int longestConsecutive(const vector<int>& arr) {\n    return 0;\n}`,
    pub: [
      { stdin: "6\n100 4 200 1 3 2", displayInput: "[100,4,200,1,3,2]", expectedOutput: "4", explanation: "1..4." },
      { stdin: "0", displayInput: "[]", expectedOutput: "0", explanation: "Empty." }
    ]
  }),
  cppQ({
    id: "cpp-pat-subarray-div-k",
    title: "Count Subarrays Divisible by K",
    topicId: "cpp-patterns",
    topicName: "Problem-Solving Patterns",
    subtopic: "Prefix Remainders",
    difficulty: "Medium",
    desc: "Return count of non-empty subarrays whose sum is divisible by `k`.",
    inFmt: "n, n integers, k.",
    outFmt: "Subarray count.",
    cons: "0 <= n <= 10^5, 1 <= k <= 10^4",
    fn: "int subarraysDivByK(const vector<int>& arr, int k)",
    kind: "arr_k",
    starter: `int subarraysDivByK(const vector<int>& arr, int k) {\n    return 0;\n}`,
    pub: [
      { stdin: "6\n4 5 0 -2 -3 1\n5", displayInput: "[4,5,0,-2,-3,1], k=5", expectedOutput: "7", explanation: "7 subarrays." },
      { stdin: "1\n5\n9", displayInput: "[5], k=9", expectedOutput: "0", explanation: "0 subarrays." }
    ]
  }),
  cppQ({
    id: "cpp-pat-house-robber",
    title: "Maximum Non-Adjacent Sum",
    topicId: "cpp-patterns",
    topicName: "Problem-Solving Patterns",
    subtopic: "Dynamic Programming",
    difficulty: "Medium",
    desc: "Maximize sum of non-adjacent elements chosen from non-negative `arr`.",
    inFmt: "n followed by n integers.",
    outFmt: "Long long max sum.",
    cons: "0 <= n <= 10^5",
    fn: "long long robMax(const vector<int>& arr)",
    kind: "arr",
    starter: `long long robMax(const vector<int>& arr) {\n    return 0;\n}`,
    pub: [
      { stdin: "4\n1 2 3 1", displayInput: "[1,2,3,1]", expectedOutput: "4", explanation: "1 + 3 = 4." },
      { stdin: "5\n2 7 9 3 1", displayInput: "[2,7,9,3,1]", expectedOutput: "12", explanation: "2 + 9 + 1 = 12." }
    ]
  }),
  cppQ({
    id: "cpp-pat-coin-change",
    title: "Coin Change Minimum Coins",
    topicId: "cpp-patterns",
    topicName: "Problem-Solving Patterns",
    subtopic: "Dynamic Programming",
    difficulty: "Medium",
    desc: "Fewest coins from `arr` summing to `amount`, or `-1`.",
    inFmt: "n, n coins, amount.",
    outFmt: "Fewest coins or -1.",
    cons: "1 <= n <= 50, 0 <= amount <= 10^4",
    fn: "int coinChange(const vector<int>& coins, int amount)",
    kind: "arr_k",
    starter: `int coinChange(const vector<int>& coins, int amount) {\n    return -1;\n}`,
    pub: [
      { stdin: "3\n1 2 5\n11", displayInput: "[1,2,5], amount=11", expectedOutput: "3", explanation: "5+5+1." },
      { stdin: "1\n2\n3", displayInput: "[2], amount=3", expectedOutput: "-1", explanation: "Impossible." }
    ]
  }),
  cppQ({
    id: "cpp-pat-trap-water",
    title: "Trapping Rain Water",
    topicId: "cpp-patterns",
    topicName: "Problem-Solving Patterns",
    subtopic: "Two Pointers",
    difficulty: "Hard",
    desc: "Compute trapped rainwater between bar heights `arr`.",
    inFmt: "n followed by n non-negative heights.",
    outFmt: "Water volume.",
    cons: "0 <= n <= 10^5",
    fn: "long long trapWater(const vector<int>& arr)",
    kind: "arr",
    starter: `long long trapWater(const vector<int>& arr) {\n    return 0;\n}`,
    pub: [
      { stdin: "12\n0 1 0 2 1 0 1 3 2 1 2 1", displayInput: "[0,1,0,2,1,0,1,3,2,1,2,1]", expectedOutput: "6", explanation: "6 trapped units." },
      { stdin: "6\n4 2 0 3 2 5", displayInput: "[4,2,0,3,2,5]", expectedOutput: "9", explanation: "9 trapped units." }
    ]
  }),
  cppQ({
    id: "cpp-pat-min-window",
    title: "Minimum Window Substring",
    topicId: "cpp-patterns",
    topicName: "Problem-Solving Patterns",
    subtopic: "Sliding Window",
    difficulty: "Hard",
    desc: "Find shortest substring of `a` covering all chars of `b`, or `\"NONE\"`.",
    inFmt: "Two strings a b.",
    outFmt: "Minimum substring or NONE.",
    cons: "1 <= a.size(), b.size() <= 10^5",
    fn: "string minWindow(const string& a, const string& b)",
    kind: "two_str",
    starter: `string minWindow(const string& a, const string& b) {\n    return "NONE";\n}`,
    pub: [
      { stdin: "ADOBECODEBANC ABC", expectedOutput: "BANC", explanation: "BANC covers A, B, C." },
      { stdin: "a aa", expectedOutput: "NONE", explanation: "Insufficient frequency." }
    ]
  }),
  cppQ({
    id: "cpp-pat-lis-nlogn",
    title: "Longest Strictly Increasing Subsequence",
    topicId: "cpp-patterns",
    topicName: "Problem-Solving Patterns",
    subtopic: "Patience Sorting / Binary Search",
    difficulty: "Hard",
    desc: "Return length of longest strictly increasing subsequence in `O(n log n)` time.",
    inFmt: "n followed by n integers.",
    outFmt: "LIS length.",
    cons: "0 <= n <= 10^5",
    fn: "int lengthOfLIS(const vector<int>& arr)",
    kind: "arr",
    starter: `int lengthOfLIS(const vector<int>& arr) {\n    return 0;\n}`,
    pub: [
      { stdin: "8\n10 9 2 5 3 7 101 18", displayInput: "[10,9,2,5,3,7,101,18]", expectedOutput: "4", explanation: "[2,3,7,101]." },
      { stdin: "4\n7 7 7 7", displayInput: "[7,7,7,7]", expectedOutput: "1", explanation: "Strictly increasing." }
    ]
  })
];
