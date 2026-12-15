// ==============================================================================
// Python Question Pack: 64 Questions across all 5 Major Python Categories (+1 existing = 65)
// ==============================================================================

import { buildMultiLangQuestion } from "./driverBuilders.js";

function pyParser(kind, fnCall) {
  switch (kind) {
    case "ints_a_b":
      return `    data = sys.stdin.read().split()\n    a = int(data[0]) if len(data) > 0 else 0\n    b = int(data[1]) if len(data) > 1 else 0\n    _res = ${fnCall}(a, b)`;
    case "int1":
      return `    data = sys.stdin.read().split()\n    n = int(data[0]) if data else 0\n    _res = ${fnCall}(n)`;
    case "arr":
      return `    data = sys.stdin.read().split()\n    n = int(data[0]) if data else 0\n    arr = [int(x) for x in data[1:1 + n]]\n    _res = ${fnCall}(arr)`;
    case "arr_k":
      return `    data = sys.stdin.read().split()\n    n = int(data[0]) if data else 0\n    arr = [int(x) for x in data[1:1 + n]]\n    k = int(data[1 + n]) if len(data) > 1 + n else 0\n    _res = ${fnCall}(arr, k)`;
    case "arr_arr":
      return `    data = sys.stdin.read().split()\n    idx = 0\n    n1 = int(data[idx]) if idx < len(data) else 0; idx += 1\n    a = [int(x) for x in data[idx:idx + n1]]; idx += n1\n    n2 = int(data[idx]) if idx < len(data) else 0; idx += 1\n    b = [int(x) for x in data[idx:idx + n2]]\n    _res = ${fnCall}(a, b)`;
    case "str":
      return `    data = sys.stdin.read().splitlines()\n    s = data[0] if data else ""\n    _res = ${fnCall}(s)`;
    case "str_tok":
      return `    data = sys.stdin.read().split()\n    s = data[0] if data else ""\n    _res = ${fnCall}(s)`;
    case "two_str":
      return `    data = sys.stdin.read().split()\n    a = data[0] if len(data) > 0 else ""\n    b = data[1] if len(data) > 1 else ""\n    _res = ${fnCall}(a, b)`;
    case "str_k":
      return `    data = sys.stdin.read().split()\n    s = data[0] if len(data) > 0 else ""\n    k = int(data[1]) if len(data) > 1 else 0\n    _res = ${fnCall}(s, k)`;
    case "str_arr":
      return `    data = sys.stdin.read().split()\n    n = int(data[0]) if data else 0\n    words = data[1:1 + n]\n    _res = ${fnCall}(words)`;
    case "mat":
      return `    data = sys.stdin.read().split()\n    r = int(data[0]) if len(data) > 0 else 0\n    c = int(data[1]) if len(data) > 1 else 0\n    vals = [int(x) for x in data[2:2 + r * c]]\n    grid = [vals[i * c:(i + 1) * c] for i in range(r)] if c > 0 else [[] for _ in range(r)]\n    _res = ${fnCall}(grid)`;
    case "edges_int_k":
      return `    data = sys.stdin.read().split()\n    idx = 0\n    r = int(data[idx]) if idx < len(data) else 0; idx += 1\n    c = int(data[idx]) if idx < len(data) else 0; idx += 1\n    mat = [[int(data[idx + i * c + j]) for j in range(c)] for i in range(r)]\n    _res = ${fnCall}(mat)`;
    default:
      return `    _res = None`;
  }
}

function pyPrinter(outType) {
  switch (outType) {
    case "bool":
      return `    print("true" if _res else "false")`;
    case "list":
      return `    print("EMPTY" if not _res else " ".join(str(x) for x in _res))`;
    case "list_lines":
      return `    if not _res:\n        print("EMPTY")\n    else:\n        for row in _res:\n            print(" ".join(str(x) for x in row))`;
    case "float2":
      return `    print(f"{_res:.2f}")`;
    default:
      return `    print(_res)`;
  }
}

function pyQ({ id, title, topicId, topicName, subtopic, difficulty, marks, desc, inFmt, outFmt, cons, fn, kind, outType = "scalar", starter, hints = [], pub = [] }) {
  const fnName = fn.match(/def\s+([a-zA-Z0-9_]+)/)?.[1] || "solve";
  const lockedHeader = `import sys\nfrom collections import Counter, defaultdict, deque\nimport heapq\nimport math`;
  const lockedFooter = `if __name__ == "__main__":\n${pyParser(kind, fnName)}\n${pyPrinter(outType)}`;
  return buildMultiLangQuestion({
    id,
    title,
    language: "Python",
    languageId: "python",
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

export const PYTHON_PACK = [
  // --- 1. Python Fundamentals (13 Qs) ---
  pyQ({
    id: "py-fun-digital-root",
    title: "Repeated Digit Reduction",
    topicId: "python-fundamentals",
    topicName: "Python Fundamentals",
    subtopic: "Loops & Math",
    difficulty: "Easy",
    desc: "Repeatedly sum all digits of non-negative integer `n` until a single-digit value remains and return it.",
    inFmt: "Single non-negative integer n.",
    outFmt: "Single-digit integer.",
    cons: "0 <= n <= 10^18",
    fn: "def digital_root(n: int) -> int",
    kind: "int1",
    starter: `def digital_root(n):\n    # Reduce digits until < 10\n    return 0`,
    pub: [
      { stdin: "38", expectedOutput: "2", explanation: "3 + 8 = 11 -> 1 + 1 = 2." },
      { stdin: "0", expectedOutput: "0", explanation: "Single digit returns immediately." }
    ]
  }),
  pyQ({
    id: "py-fun-collatz-steps",
    title: "Collatz Sequence Step Count",
    topicId: "python-fundamentals",
    topicName: "Python Fundamentals",
    subtopic: "Conditionals & Loops",
    difficulty: "Easy",
    desc: "Starting from positive integer `n`, if even divide by `2`, else replace with `3*n + 1`. Count steps needed to reach `1`.",
    inFmt: "Positive integer n.",
    outFmt: "Step count.",
    cons: "1 <= n <= 10^5",
    fn: "def collatz_steps(n: int) -> int",
    kind: "int1",
    starter: `def collatz_steps(n):\n    return 0`,
    pub: [
      { stdin: "6", expectedOutput: "8", explanation: "6->3->10->5->16->8->4->2->1." },
      { stdin: "1", expectedOutput: "0", explanation: "Already at 1." }
    ]
  }),
  pyQ({
    id: "py-fun-gcd-lcm",
    title: "GCD and LCM Pair",
    topicId: "python-fundamentals",
    topicName: "Python Fundamentals",
    subtopic: "Euclidean Math",
    difficulty: "Easy",
    desc: "Given two positive integers `a` and `b`, return `[gcd, lcm]`.",
    inFmt: "Two space-separated integers a b.",
    outFmt: "Two integers: gcd lcm.",
    cons: "1 <= a, b <= 10^6",
    fn: "def gcd_lcm(a: int, b: int) -> list[int]",
    kind: "ints_a_b",
    outType: "list",
    starter: `def gcd_lcm(a, b):\n    return [1, a * b]`,
    pub: [
      { stdin: "12 18", expectedOutput: "6 36", explanation: "GCD is 6, LCM is 36." },
      { stdin: "7 5", expectedOutput: "1 35", explanation: "Coprime numbers." }
    ]
  }),
  pyQ({
    id: "py-fun-is-prime",
    title: "Prime Number Checker",
    topicId: "python-fundamentals",
    topicName: "Python Fundamentals",
    subtopic: "Number Theory",
    difficulty: "Easy",
    desc: "Determine whether integer `n` is a prime number (`true` or `false`).",
    inFmt: "Integer n.",
    outFmt: "true or false.",
    cons: "-10^9 <= n <= 10^9",
    fn: "def is_prime(n: int) -> bool",
    kind: "int1",
    outType: "bool",
    starter: `def is_prime(n):\n    return False`,
    pub: [
      { stdin: "29", expectedOutput: "true", explanation: "29 has only 1 and 29 as divisors." },
      { stdin: "1", expectedOutput: "false", explanation: "1 is not prime." }
    ]
  }),
  pyQ({
    id: "py-fun-power-mod",
    title: "Modular Exponentiation",
    topicId: "python-fundamentals",
    topicName: "Python Fundamentals",
    subtopic: "Recursion & Math",
    difficulty: "Medium",
    desc: "Compute `(base ** exp) % 1000000007` efficiently without computing huge intermediate results when `exp` is up to `10^9`.",
    inFmt: "base and exp.",
    outFmt: "Modulo 10^9 + 7 integer.",
    cons: "0 <= base, exp <= 10^9",
    fn: "def mod_pow(base: int, exp: int) -> int",
    kind: "ints_a_b",
    starter: `def mod_pow(base, exp):\n    MOD = 1000000007\n    return 0`,
    pub: [
      { stdin: "2 10", expectedOutput: "1024", explanation: "2^10 = 1024." },
      { stdin: "3 0", expectedOutput: "1", explanation: "Anything to power 0 is 1." }
    ]
  }),
  pyQ({
    id: "py-fun-count-set-bits",
    title: "Hamming Weight of Integer",
    topicId: "python-fundamentals",
    topicName: "Python Fundamentals",
    subtopic: "Bitwise Operations",
    difficulty: "Easy",
    desc: "Return the number of `1` bits in the binary representation of non-negative integer `n`.",
    inFmt: "Non-negative integer n.",
    outFmt: "Count of set bits.",
    cons: "0 <= n <= 2^31 - 1",
    fn: "def count_bits(n: int) -> int",
    kind: "int1",
    starter: `def count_bits(n):\n    return 0`,
    pub: [
      { stdin: "11", expectedOutput: "3", explanation: "11 in binary is 1011." },
      { stdin: "0", expectedOutput: "0", explanation: "0 has no set bits." }
    ]
  }),
  pyQ({
    id: "py-fun-armstrong",
    title: "Narcissistic Number Check",
    topicId: "python-fundamentals",
    topicName: "Python Fundamentals",
    subtopic: "Loops & Math",
    difficulty: "Easy",
    desc: "Return true if `n >= 0` equals the sum of its digits each raised to the power of the total digit count.",
    inFmt: "Integer n.",
    outFmt: "true or false.",
    cons: "-10^6 <= n <= 10^7",
    fn: "def is_narcissistic(n: int) -> bool",
    kind: "int1",
    outType: "bool",
    starter: `def is_narcissistic(n):\n    return False`,
    pub: [
      { stdin: "153", expectedOutput: "true", explanation: "1^3 + 5^3 + 3^3 = 153." },
      { stdin: "120", expectedOutput: "false", explanation: "1 + 8 + 0 = 9 != 120." }
    ]
  }),
  pyQ({
    id: "py-fun-fibonacci",
    title: "Nth Fibonacci Modulo 10^9+7",
    topicId: "python-fundamentals",
    topicName: "Python Fundamentals",
    subtopic: "Iteration & DP",
    difficulty: "Easy",
    desc: "With `F(0) = 0, F(1) = 1`, compute `F(n) % 1000000007` iteratively.",
    inFmt: "Non-negative integer n.",
    outFmt: "F(n) % 1000000007.",
    cons: "0 <= n <= 10^5",
    fn: "def fib_mod(n: int) -> int",
    kind: "int1",
    starter: `def fib_mod(n):\n    return 0`,
    pub: [
      { stdin: "10", expectedOutput: "55", explanation: "10th Fibonacci number is 55." },
      { stdin: "0", expectedOutput: "0", explanation: "Base case F(0)=0." }
    ]
  }),
  pyQ({
    id: "py-fun-climbing-stairs",
    title: "Distinct Ways to Climb N Steps",
    topicId: "python-fundamentals",
    topicName: "Python Fundamentals",
    subtopic: "Dynamic Programming",
    difficulty: "Easy",
    desc: "You climb `n` steps taking either `1` or `2` steps at a time. Return the total distinct ways.",
    inFmt: "Integer n.",
    outFmt: "Total distinct ways.",
    cons: "0 <= n <= 45",
    fn: "def climb_ways(n: int) -> int",
    kind: "int1",
    starter: `def climb_ways(n):\n    return 1`,
    pub: [
      { stdin: "3", expectedOutput: "3", explanation: "1+1+1, 1+2, 2+1." },
      { stdin: "5", expectedOutput: "8", explanation: "8 combinations." }
    ]
  }),
  pyQ({
    id: "py-fun-trailing-zeros",
    title: "Factorial Trailing Zeros",
    topicId: "python-fundamentals",
    topicName: "Python Fundamentals",
    subtopic: "Number Theory",
    difficulty: "Medium",
    desc: "Return the number of trailing zeros in `n!` without computing `n!` directly.",
    inFmt: "Non-negative integer n.",
    outFmt: "Count of trailing zeros.",
    cons: "0 <= n <= 10^9",
    fn: "def trailing_zeros(n: int) -> int",
    kind: "int1",
    starter: `def trailing_zeros(n):\n    return 0`,
    pub: [
      { stdin: "25", expectedOutput: "6", explanation: "25/5 + 25/25 = 6." },
      { stdin: "4", expectedOutput: "0", explanation: "24 ends in no zero." }
    ]
  }),
  pyQ({
    id: "py-fun-reverse-int-32",
    title: "Reverse Digits Within 32-Bit Signed Range",
    topicId: "python-fundamentals",
    topicName: "Python Fundamentals",
    subtopic: "Control Flow",
    difficulty: "Medium",
    desc: "Reverse the digits of signed integer `x`. If reversing causes it to fall outside `[-2^31, 2^31 - 1]`, return `0`.",
    inFmt: "Signed integer x.",
    outFmt: "Reversed integer or 0.",
    cons: "-2^31 <= x <= 2^31 - 1",
    fn: "def reverse_signed(x: int) -> int",
    kind: "int1",
    starter: `def reverse_signed(x):\n    return 0`,
    pub: [
      { stdin: "-120", expectedOutput: "-21", explanation: "Leading zero drops after sign." },
      { stdin: "1534236469", expectedOutput: "0", explanation: "Overflow returns 0." }
    ]
  }),
  pyQ({
    id: "py-fun-sieve-count",
    title: "Count Primes Strictly Less Than N",
    topicId: "python-fundamentals",
    topicName: "Python Fundamentals",
    subtopic: "Sieve of Eratosthenes",
    difficulty: "Medium",
    desc: "Given integer `n`, return the count of prime numbers strictly less than `n`.",
    inFmt: "Integer n.",
    outFmt: "Count of primes < n.",
    cons: "0 <= n <= 5*10^5",
    fn: "def count_primes(n: int) -> int",
    kind: "int1",
    starter: `def count_primes(n):\n    return 0`,
    pub: [
      { stdin: "10", expectedOutput: "4", explanation: "Primes < 10: 2, 3, 5, 7." },
      { stdin: "2", expectedOutput: "0", explanation: "No prime strictly less than 2." }
    ]
  }),
  pyQ({
    id: "py-fun-josephus",
    title: "Josephus Last Survivor Position",
    topicId: "python-fundamentals",
    topicName: "Python Fundamentals",
    subtopic: "Recursion",
    difficulty: "Hard",
    desc: "People numbered `1..n` stand in a circle. Every `k`-th remaining person is eliminated until one remains. Return the 1-based label of the winner.",
    inFmt: "Two integers n and k.",
    outFmt: "1-based winner index.",
    cons: "1 <= n <= 10^5, 1 <= k <= 10^5",
    fn: "def josephus_winner(n: int, k: int) -> int",
    kind: "ints_a_b",
    starter: `def josephus_winner(n, k):\n    return 1`,
    pub: [
      { stdin: "5 2", expectedOutput: "3", explanation: "Standard n=5, k=2 survivor is 3." },
      { stdin: "6 5", expectedOutput: "1", explanation: "Winner is person 1." }
    ]
  }),

  // --- 2. Lists & Matrices (13 Qs) ---
  pyQ({
    id: "py-lst-second-largest",
    title: "Second Largest Distinct Value",
    topicId: "python-lists-tuples",
    topicName: "Lists & Matrices",
    subtopic: "Lists",
    difficulty: "Easy",
    desc: "Find the second largest distinct integer in list `arr`, or `-1` if fewer than 2 distinct values exist.",
    inFmt: "n followed by n integers.",
    outFmt: "Second largest distinct or -1.",
    cons: "0 <= n <= 10^5",
    fn: "def second_largest(arr: list[int]) -> int",
    kind: "arr",
    starter: `def second_largest(arr):\n    return -1`,
    pub: [
      { stdin: "5\n10 5 20 20 8", displayInput: "[10,5,20,20,8]", expectedOutput: "10", explanation: "Distinct values max=20, second=10." },
      { stdin: "3\n7 7 7", displayInput: "[7,7,7]", expectedOutput: "-1", explanation: "Only one distinct value." }
    ]
  }),
  pyQ({
    id: "py-lst-rotate-right",
    title: "Rotate List Right by K",
    topicId: "python-lists-tuples",
    topicName: "Lists & Matrices",
    subtopic: "List Slicing",
    difficulty: "Easy",
    desc: "Rotate list `arr` to the right by `k` steps (`k >= 0`).",
    inFmt: "n, n integers, k.",
    outFmt: "Rotated elements or EMPTY.",
    cons: "0 <= n <= 10^5",
    fn: "def rotate_right(arr: list[int], k: int) -> list[int]",
    kind: "arr_k",
    outType: "list",
    starter: `def rotate_right(arr, k):\n    return arr`,
    pub: [
      { stdin: "5\n1 2 3 4 5\n2", displayInput: "[1,2,3,4,5], k=2", expectedOutput: "4 5 1 2 3", explanation: "Wrap last 2 to front." },
      { stdin: "3\n1 2 3\n6", displayInput: "[1,2,3], k=6", expectedOutput: "1 2 3", explanation: "k % 3 == 0." }
    ]
  }),
  pyQ({
    id: "py-lst-move-zeros",
    title: "Move Zeros Preserving Order",
    topicId: "python-lists-tuples",
    topicName: "Lists & Matrices",
    subtopic: "List Comprehension",
    difficulty: "Easy",
    desc: "Move all `0` values to the end of `arr` while maintaining relative order of non-zero elements.",
    inFmt: "n followed by n integers.",
    outFmt: "Space-separated result or EMPTY.",
    cons: "0 <= n <= 10^5",
    fn: "def move_zeros(arr: list[int]) -> list[int]",
    kind: "arr",
    outType: "list",
    starter: `def move_zeros(arr):\n    return arr`,
    pub: [
      { stdin: "5\n0 1 0 3 12", displayInput: "[0,1,0,3,12]", expectedOutput: "1 3 12 0 0", explanation: "Zeros shifted right." },
      { stdin: "2\n0 0", displayInput: "[0,0]", expectedOutput: "0 0", explanation: "All zeros." }
    ]
  }),
  pyQ({
    id: "py-lst-missing-num",
    title: "Find Missing Number in 0..N",
    topicId: "python-lists-tuples",
    topicName: "Lists & Matrices",
    subtopic: "Math & Lists",
    difficulty: "Easy",
    desc: "Array `arr` holds `n` distinct numbers taken from `[0, n]`. Return the single missing integer.",
    inFmt: "n followed by n integers.",
    outFmt: "Missing integer.",
    cons: "1 <= n <= 10^5",
    fn: "def missing_number(arr: list[int]) -> int",
    kind: "arr",
    starter: `def missing_number(arr):\n    return 0`,
    pub: [
      { stdin: "3\n3 0 1", displayInput: "[3,0,1]", expectedOutput: "2", explanation: "Sum formula gives 2." },
      { stdin: "2\n0 1", displayInput: "[0,1]", expectedOutput: "2", explanation: "Missing boundary n=2." }
    ]
  }),
  pyQ({
    id: "py-lst-max-subarray",
    title: "Maximum Subarray Sum",
    topicId: "python-lists-tuples",
    topicName: "Lists & Matrices",
    subtopic: "Kadane Algorithm",
    difficulty: "Medium",
    desc: "Find the largest sum among all contiguous non-empty subarrays of `arr` (`arr` is non-empty).",
    inFmt: "n followed by n integers.",
    outFmt: "Maximum subarray sum.",
    cons: "1 <= n <= 10^5",
    fn: "def max_subarray(arr: list[int]) -> int",
    kind: "arr",
    starter: `def max_subarray(arr):\n    return 0`,
    pub: [
      { stdin: "9\n-2 1 -3 4 -1 2 1 -5 4", displayInput: "[-2,1,-3,4,-1,2,1,-5,4]", expectedOutput: "6", explanation: "[4,-1,2,1] = 6." },
      { stdin: "3\n-5 -2 -9", displayInput: "[-5,-2,-9]", expectedOutput: "-2", explanation: "All negatives handled." }
    ]
  }),
  pyQ({
    id: "py-lst-product-except-self",
    title: "Product of List Except Self",
    topicId: "python-lists-tuples",
    topicName: "Lists & Matrices",
    subtopic: "Prefix & Suffix",
    difficulty: "Medium",
    desc: "Return a list where `res[i]` equals the product of all elements of `arr` except `arr[i]`, without using division.",
    inFmt: "n followed by n integers.",
    outFmt: "Space-separated products or EMPTY.",
    cons: "0 <= n <= 10^4",
    fn: "def product_except_self(arr: list[int]) -> list[int]",
    kind: "arr",
    outType: "list",
    starter: `def product_except_self(arr):\n    return []`,
    pub: [
      { stdin: "4\n1 2 3 4", displayInput: "[1,2,3,4]", expectedOutput: "24 12 8 6", explanation: "Prefix and suffix pass." },
      { stdin: "5\n-1 1 0 -3 3", displayInput: "[-1,1,0,-3,3]", expectedOutput: "0 0 9 0 0", explanation: "Single zero produces non-zero only at index 2." }
    ]
  }),
  pyQ({
    id: "py-lst-majority-element",
    title: "Majority Element (> n/2)",
    topicId: "python-lists-tuples",
    topicName: "Lists & Matrices",
    subtopic: "Boyer-Moore Voting",
    difficulty: "Easy",
    desc: "Return the element appearing strictly more than `len(arr) // 2` times (guaranteed to exist).",
    inFmt: "n followed by n integers.",
    outFmt: "Majority value.",
    cons: "1 <= n <= 10^5",
    fn: "def majority_element(arr: list[int]) -> int",
    kind: "arr",
    starter: `def majority_element(arr):\n    return arr[0]`,
    pub: [
      { stdin: "7\n2 2 1 1 1 2 2", displayInput: "[2,2,1,1,1,2,2]", expectedOutput: "2", explanation: "2 appears 4 times." },
      { stdin: "3\n3 2 3", displayInput: "[3,2,3]", expectedOutput: "3", explanation: "3 appears 2 times." }
    ]
  }),
  pyQ({
    id: "py-lst-spiral-matrix",
    title: "Spiral Matrix Traversal",
    topicId: "python-lists-tuples",
    topicName: "Lists & Matrices",
    subtopic: "2D Matrix",
    difficulty: "Medium",
    desc: "Return all elements of an `r x c` matrix in clockwise spiral order.",
    inFmt: "r c followed by r rows of c integers.",
    outFmt: "Space-separated elements or EMPTY.",
    cons: "0 <= r, c <= 100",
    fn: "def spiral_order(grid: list[list[int]]) -> list[int]",
    kind: "mat",
    outType: "list",
    starter: `def spiral_order(grid):\n    return []`,
    pub: [
      { stdin: "3 3\n1 2 3\n4 5 6\n7 8 9", displayInput: "3x3 grid 1..9", expectedOutput: "1 2 3 6 9 8 7 4 5", explanation: "Outer border then center." },
      { stdin: "2 3\n1 2 3\n4 5 6", displayInput: "2x3 grid", expectedOutput: "1 2 3 6 5 4", explanation: "Rectangular spiral." }
    ]
  }),
  pyQ({
    id: "py-lst-rotate-matrix-90",
    title: "Rotate Square Matrix 90 Degrees Clockwise",
    topicId: "python-lists-tuples",
    topicName: "Lists & Matrices",
    subtopic: "2D Matrix",
    difficulty: "Medium",
    desc: "Given an `n x n` matrix, rotate it 90 degrees clockwise and return the transformed matrix.",
    inFmt: "r c followed by rows.",
    outFmt: "Rotated rows (one per line) or EMPTY.",
    cons: "0 <= r == c <= 50",
    fn: "def rotate_matrix(grid: list[list[int]]) -> list[list[int]]",
    kind: "mat",
    outType: "list_lines",
    starter: `def rotate_matrix(grid):\n    return grid`,
    pub: [
      { stdin: "2 2\n1 2\n3 4", displayInput: "[[1,2],[3,4]]", expectedOutput: "3 1\n4 2", explanation: "90 deg clockwise." },
      { stdin: "1 1\n9", displayInput: "[[9]]", expectedOutput: "9", explanation: "1x1 unchanged." }
    ]
  }),
  pyQ({
    id: "py-lst-kth-largest",
    title: "Kth Largest Element via Min-Heap",
    topicId: "python-lists-tuples",
    topicName: "Lists & Matrices",
    subtopic: "Heaps (heapq)",
    difficulty: "Medium",
    desc: "Given list `arr` and integer `k` (`1 <= k <= len(arr)`), return the `k`-th largest element (counting duplicates).",
    inFmt: "n, n integers, k.",
    outFmt: "Kth largest integer.",
    cons: "1 <= k <= n <= 10^5",
    fn: "def kth_largest(arr: list[int], k: int) -> int",
    kind: "arr_k",
    starter: `def kth_largest(arr, k):\n    # Keep size-k min-heap\n    return 0`,
    pub: [
      { stdin: "6\n3 2 1 5 6 4\n2", displayInput: "[3,2,1,5,6,4], k=2", expectedOutput: "5", explanation: "2nd largest is 5." },
      { stdin: "9\n3 2 3 1 2 4 5 5 6\n4", displayInput: "[3,2,3,1,2,4,5,5,6], k=4", expectedOutput: "4", explanation: "6,5,5,4 -> 4." }
    ]
  }),
  pyQ({
    id: "py-lst-merge-intervals",
    title: "Merge Overlapping Intervals",
    topicId: "python-lists-tuples",
    topicName: "Lists & Matrices",
    subtopic: "Intervals",
    difficulty: "Medium",
    desc: "Given an `r x 2` list of `[start, end]` intervals, merge all overlapping intervals and return sorted disjoint intervals.",
    inFmt: "r 2 followed by pairs.",
    outFmt: "Merged rows or EMPTY.",
    cons: "0 <= r <= 10^4",
    fn: "def merge_intervals(intervals: list[list[int]]) -> list[list[int]]",
    kind: "mat",
    outType: "list_lines",
    starter: `def merge_intervals(intervals):\n    return []`,
    pub: [
      { stdin: "4 2\n1 3\n2 6\n8 10\n15 18", displayInput: "[[1,3],[2,6],[8,10],[15,18]]", expectedOutput: "1 6\n8 10\n15 18", explanation: "[1,3] & [2,6] merge." },
      { stdin: "2 2\n1 4\n0 4", displayInput: "[[1,4],[0,4]]", expectedOutput: "0 4", explanation: "Sort before merging." }
    ]
  }),
  pyQ({
    id: "py-lst-first-missing-pos",
    title: "Smallest Missing Positive Integer",
    topicId: "python-lists-tuples",
    topicName: "Lists & Matrices",
    subtopic: "Cyclic Placement",
    difficulty: "Hard",
    desc: "Given unsorted integers `arr`, return the smallest missing positive integer (`>= 1`). Aim for `O(n)` time and `O(1)` extra space.",
    inFmt: "n followed by n integers.",
    outFmt: "Smallest missing positive >= 1.",
    cons: "0 <= n <= 10^5",
    fn: "def first_missing_positive(arr: list[int]) -> int",
    kind: "arr",
    starter: `def first_missing_positive(arr):\n    return 1`,
    pub: [
      { stdin: "4\n3 4 -1 1", displayInput: "[3,4,-1,1]", expectedOutput: "2", explanation: "1 is present; 2 is missing." },
      { stdin: "3\n7 8 9", displayInput: "[7,8,9]", expectedOutput: "1", explanation: "1 is missing." }
    ]
  }),
  pyQ({
    id: "py-lst-lis-length",
    title: "Longest Strictly Increasing Subsequence",
    topicId: "python-lists-tuples",
    topicName: "Lists & Matrices",
    subtopic: "Binary Search & DP",
    difficulty: "Hard",
    desc: "Return the length of the longest strictly increasing subsequence in `arr` in `O(n log n)` time.",
    inFmt: "n followed by n integers.",
    outFmt: "Integer length.",
    cons: "0 <= n <= 10^4",
    fn: "def lis_length(arr: list[int]) -> int",
    kind: "arr",
    starter: `def lis_length(arr):\n    return 0`,
    pub: [
      { stdin: "8\n10 9 2 5 3 7 101 18", displayInput: "[10,9,2,5,3,7,101,18]", expectedOutput: "4", explanation: "[2,3,7,101] has length 4." },
      { stdin: "5\n4 4 4 4 4", displayInput: "[4,4,4,4,4]", expectedOutput: "1", explanation: "Strictly increasing requires strict <." }
    ]
  }),

  // --- 3. Strings & Parsing (13 Qs) ---
  pyQ({
    id: "py-str-valid-palindrome",
    title: "Alphanumeric Palindrome Check",
    topicId: "python-strings",
    topicName: "Strings & Parsing",
    subtopic: "Two Pointers",
    difficulty: "Easy",
    desc: "Ignoring non-alphanumeric characters and case differences, determine if line `s` reads identically forward and backward.",
    inFmt: "Single text line.",
    outFmt: "true or false.",
    cons: "0 <= len(s) <= 10^5",
    fn: "def is_alpha_palindrome(s: str) -> bool",
    kind: "str",
    outType: "bool",
    starter: `def is_alpha_palindrome(s):\n    return True`,
    pub: [
      { stdin: "A man, a plan, a canal: Panama", expectedOutput: "true", explanation: "amanaplanacanalpanama is palindromic." },
      { stdin: "race a car", expectedOutput: "false", explanation: "raceacar != racaecar." }
    ]
  }),
  pyQ({
    id: "py-str-reverse-words",
    title: "Reverse Word Order With Single Spaces",
    topicId: "python-strings",
    topicName: "Strings & Parsing",
    subtopic: "String Splitting",
    difficulty: "Easy",
    desc: "Reverse the order of words in line `s`, trimming leading/trailing spaces and collapsing multiple internal spaces into one space (return empty string if blank).",
    inFmt: "Single text line.",
    outFmt: "Reversed words joined by single space.",
    cons: "0 <= len(s) <= 10^5",
    fn: "def reverse_words(s: str) -> str",
    kind: "str",
    starter: `def reverse_words(s):\n    return ""`,
    pub: [
      { stdin: "  the sky   is blue  ", expectedOutput: "blue is sky the", explanation: "Trimmed and single-spaced." },
      { stdin: "hello world", expectedOutput: "world hello", explanation: "Swapped word order." }
    ]
  }),
  pyQ({
    id: "py-str-valid-anagram",
    title: "Exact Anagram Check",
    topicId: "python-strings",
    topicName: "Strings & Parsing",
    subtopic: "Character Counts",
    difficulty: "Easy",
    desc: "Determine whether tokens `a` and `b` are exact anagrams of each other.",
    inFmt: "Two whitespace-separated tokens a b.",
    outFmt: "true or false.",
    cons: "1 <= len(a), len(b) <= 10^5",
    fn: "def is_anagram(a: str, b: str) -> bool",
    kind: "two_str",
    outType: "bool",
    starter: `def is_anagram(a, b):\n    return False`,
    pub: [
      { stdin: "anagram nagaram", expectedOutput: "true", explanation: "Identical frequencies." },
      { stdin: "rat car", expectedOutput: "false", explanation: "Different characters." }
    ]
  }),
  pyQ({
    id: "py-str-longest-prefix",
    title: "Longest Common Prefix of Words",
    topicId: "python-strings",
    topicName: "Strings & Parsing",
    subtopic: "Prefix Scanning",
    difficulty: "Easy",
    desc: "Find the longest common prefix shared among `n` words, or `\"NONE\"` if no common prefix exists.",
    inFmt: "n followed by n words.",
    outFmt: "Longest common prefix or NONE.",
    cons: "0 <= n <= 5000",
    fn: "def longest_common_prefix(words: list[str]) -> str",
    kind: "str_arr",
    starter: `def longest_common_prefix(words):\n    return "NONE"`,
    pub: [
      { stdin: "3\nflower flow flight", expectedOutput: "fl", explanation: "fl prefixes all three." },
      { stdin: "3\ndog racecar car", expectedOutput: "NONE", explanation: "Empty prefix returns NONE." }
    ]
  }),
  pyQ({
    id: "py-str-run-length",
    title: "Run-Length String Compression",
    topicId: "python-strings",
    topicName: "Strings & Parsing",
    subtopic: "Compression",
    difficulty: "Easy",
    desc: "Compress consecutive repeated characters into `<char><count>` (even if count is 1). Return `\"\"` for empty string.",
    inFmt: "Line string s.",
    outFmt: "Run-length encoded string.",
    cons: "0 <= len(s) <= 10^5",
    fn: "def compress_rle(s: str) -> str",
    kind: "str",
    starter: `def compress_rle(s):\n    return ""`,
    pub: [
      { stdin: "aaabbc", expectedOutput: "a3b2c1", explanation: "Each run followed by length." },
      { stdin: "abcd", expectedOutput: "a1b1c1d1", explanation: "Runs of length 1." }
    ]
  }),
  pyQ({
    id: "py-str-roman-to-int",
    title: "Roman Numeral Decoder",
    topicId: "python-strings",
    topicName: "Strings & Parsing",
    subtopic: "Parsing",
    difficulty: "Easy",
    desc: "Convert a valid Roman numeral string (up to 3999) into its integer value.",
    inFmt: "Roman numeral token.",
    outFmt: "Integer value.",
    cons: "1 <= len(s) <= 20",
    fn: "def roman_to_int(s: str) -> int",
    kind: "str_tok",
    starter: `def roman_to_int(s):\n    return 0`,
    pub: [
      { stdin: "MCMXCIV", expectedOutput: "1994", explanation: "1000 + 900 + 90 + 4." },
      { stdin: "LVIII", expectedOutput: "58", explanation: "50 + 5 + 3." }
    ]
  }),
  pyQ({
    id: "py-str-longest-unique-sub",
    title: "Longest Substring Without Repeating Characters",
    topicId: "python-strings",
    topicName: "Strings & Parsing",
    subtopic: "Sliding Window",
    difficulty: "Medium",
    desc: "Return the maximum length of a substring containing all unique characters.",
    inFmt: "Single string line.",
    outFmt: "Integer max length.",
    cons: "0 <= len(s) <= 10^5",
    fn: "def longest_unique_substring(s: str) -> int",
    kind: "str",
    starter: `def longest_unique_substring(s):\n    return 0`,
    pub: [
      { stdin: "abcabcbb", expectedOutput: "3", explanation: "abc has length 3." },
      { stdin: "bbbbb", expectedOutput: "1", explanation: "Single distinct character." }
    ]
  }),
  pyQ({
    id: "py-str-longest-palindrome-sub",
    title: "Longest Palindromic Substring",
    topicId: "python-strings",
    topicName: "Strings & Parsing",
    subtopic: "Center Expansion",
    difficulty: "Medium",
    desc: "Return the longest palindromic substring in `s`. If ties exist, return the earliest occurring one.",
    inFmt: "Token string s.",
    outFmt: "Longest palindromic substring.",
    cons: "1 <= len(s) <= 2000",
    fn: "def longest_palindrome(s: str) -> str",
    kind: "str_tok",
    starter: `def longest_palindrome(s):\n    return s[0] if s else ""`,
    pub: [
      { stdin: "babad", expectedOutput: "bab", explanation: "Earliest length-3 palindrome is bab." },
      { stdin: "cbbd", expectedOutput: "bb", explanation: "Even-length palindrome bb." }
    ]
  }),
  pyQ({
    id: "py-str-is-rotation",
    title: "Check Circular String Rotation",
    topicId: "python-strings",
    topicName: "Strings & Parsing",
    subtopic: "Substrings",
    difficulty: "Easy",
    desc: "Determine if token `b` can be formed by shifting `a` circularly.",
    inFmt: "Two strings a b.",
    outFmt: "true or false.",
    cons: "1 <= len(a), len(b) <= 10^4",
    fn: "def is_rotation(a: str, b: str) -> bool",
    kind: "two_str",
    outType: "bool",
    starter: `def is_rotation(a, b):\n    return False`,
    pub: [
      { stdin: "abcde cdeab", expectedOutput: "true", explanation: "cdeab is inside abcdeabcde." },
      { stdin: "abc acb", expectedOutput: "false", explanation: "Not a cyclic shift." }
    ]
  }),
  pyQ({
    id: "py-str-decode-nested",
    title: "Decode Nested Multiplier String",
    topicId: "python-strings",
    topicName: "Strings & Parsing",
    subtopic: "Stack Parsing",
    difficulty: "Medium",
    desc: "Decode strings encoded as `k[sub]` supporting arbitrary nesting.",
    inFmt: "Encoded token.",
    outFmt: "Decoded string.",
    cons: "1 <= len(s) <= 500",
    fn: "def decode_string(s: str) -> str",
    kind: "str_tok",
    starter: `def decode_string(s):\n    return s`,
    pub: [
      { stdin: "3[a2[c]]", expectedOutput: "accaccacc", explanation: "Inner 2[c] expands then x3." },
      { stdin: "2[ab]c", expectedOutput: "ababc", explanation: "Repeats ab twice then c." }
    ]
  }),
  pyQ({
    id: "py-str-min-anagram-steps",
    title: "Minimum Changes to Make Two Strings Anagrams",
    topicId: "python-strings",
    topicName: "Strings & Parsing",
    subtopic: "Frequency Diff",
    difficulty: "Medium",
    desc: "Given equal-length lowercase strings `a` and `b`, return the minimum single-character replacements needed in `b` to make `b` an anagram of `a`.",
    inFmt: "Two equal-length strings a b.",
    outFmt: "Minimum replacements.",
    cons: "1 <= len(a) == len(b) <= 10^5",
    fn: "def min_steps_anagram(a: str, b: str) -> int",
    kind: "two_str",
    starter: `def min_steps_anagram(a, b):\n    return 0`,
    pub: [
      { stdin: "bab aba", expectedOutput: "1", explanation: "Replace one a with b." },
      { stdin: "leetcode practice", expectedOutput: "5", explanation: "5 character deficits." }
    ]
  }),
  pyQ({
    id: "py-str-min-window",
    title: "Minimum Window Covering Pattern",
    topicId: "python-strings",
    topicName: "Strings & Parsing",
    subtopic: "Sliding Window",
    difficulty: "Hard",
    desc: "Return the shortest contiguous substring of `a` containing all characters of `b` with multiplicity, or `\"NONE\"` if impossible.",
    inFmt: "Two strings a and b.",
    outFmt: "Shortest covering substring or NONE.",
    cons: "1 <= len(a), len(b) <= 10^5",
    fn: "def min_window(a: str, b: str) -> str",
    kind: "two_str",
    starter: `def min_window(a, b):\n    return "NONE"`,
    pub: [
      { stdin: "ADOBECODEBANC ABC", expectedOutput: "BANC", explanation: "Minimum covering window." },
      { stdin: "a aa", expectedOutput: "NONE", explanation: "Not enough a's." }
    ]
  }),
  pyQ({
    id: "py-str-edit-distance",
    title: "Levenshtein Edit Distance",
    topicId: "python-strings",
    topicName: "Strings & Parsing",
    subtopic: "2D Dynamic Programming",
    difficulty: "Hard",
    desc: "Compute the minimum number of insertions, deletions, or character substitutions to transform token `a` into token `b`.",
    inFmt: "Two strings a b.",
    outFmt: "Minimum edit operations.",
    cons: "1 <= len(a), len(b) <= 1000",
    fn: "def edit_distance(a: str, b: str) -> int",
    kind: "two_str",
    starter: `def edit_distance(a, b):\n    return 0`,
    pub: [
      { stdin: "horse ros", expectedOutput: "3", explanation: "horse -> rorse -> rose -> ros." },
      { stdin: "intention execution", expectedOutput: "5", explanation: "5 classic edits." }
    ]
  }),

  // --- 4. Dictionaries & Sets (12 new + 1 existing = 13 Qs) ---
  pyQ({
    id: "py-dct-first-unique",
    title: "First Unique Character Index",
    topicId: "python-dicts-sets",
    topicName: "Dictionaries & Sets",
    subtopic: "Dictionary Frequency",
    difficulty: "Easy",
    desc: "Return the 0-based index of the first non-repeating character in token `s`, or `-1` if none exists.",
    inFmt: "String s.",
    outFmt: "0-based index or -1.",
    cons: "1 <= len(s) <= 10^5",
    fn: "def first_unique_char(s: str) -> int",
    kind: "str_tok",
    starter: `def first_unique_char(s):\n    return -1`,
    pub: [
      { stdin: "leetcode", expectedOutput: "0", explanation: "l has count 1." },
      { stdin: "aabb", expectedOutput: "-1", explanation: "All characters repeat." }
    ]
  }),
  pyQ({
    id: "py-dct-two-sum",
    title: "Two Sum Index Pair",
    topicId: "python-dicts-sets",
    topicName: "Dictionaries & Sets",
    subtopic: "Hash Lookup",
    difficulty: "Easy",
    desc: "Return 0-based `[i, j]` (`i < j`) such that `arr[i] + arr[j] == target` (earliest completing pair), or `[-1, -1]`.",
    inFmt: "n, n integers, target.",
    outFmt: "Two indices i j.",
    cons: "0 <= n <= 10^5",
    fn: "def two_sum(arr: list[int], target: int) -> list[int]",
    kind: "arr_k",
    outType: "list",
    starter: `def two_sum(arr, target):\n    return [-1, -1]`,
    pub: [
      { stdin: "4\n2 7 11 15\n9", displayInput: "[2,7,11,15], target=9", expectedOutput: "0 1", explanation: "2 + 7 = 9." },
      { stdin: "3\n1 2 3\n10", displayInput: "[1,2,3], target=10", expectedOutput: "-1 -1", explanation: "No pair." }
    ]
  }),
  pyQ({
    id: "py-dct-happy-number",
    title: "Happy Number Cycle Detection",
    topicId: "python-dicts-sets",
    topicName: "Dictionaries & Sets",
    subtopic: "Set Cycle Detection",
    difficulty: "Easy",
    desc: "Repeatedly replace `n` with the sum of squares of its digits. Return true if it reaches `1`, false if it loops forever.",
    inFmt: "Positive integer n.",
    outFmt: "true or false.",
    cons: "1 <= n <= 10^9",
    fn: "def is_happy(n: int) -> bool",
    kind: "int1",
    outType: "bool",
    starter: `def is_happy(n):\n    return False`,
    pub: [
      { stdin: "19", expectedOutput: "true", explanation: "19 -> 82 -> 68 -> 100 -> 1." },
      { stdin: "2", expectedOutput: "false", explanation: "Enters cycle avoiding 1." }
    ]
  }),
  pyQ({
    id: "py-dct-intersection",
    title: "Sorted Set Intersection of Two Lists",
    topicId: "python-dicts-sets",
    topicName: "Dictionaries & Sets",
    subtopic: "Set Operations",
    difficulty: "Easy",
    desc: "Return sorted unique integers common to both lists `a` and `b`.",
    inFmt: "n1, n1 integers, n2, n2 integers.",
    outFmt: "Sorted unique common integers or EMPTY.",
    cons: "0 <= n1, n2 <= 10^4",
    fn: "def sorted_intersection(a: list[int], b: list[int]) -> list[int]",
    kind: "arr_arr",
    outType: "list",
    starter: `def sorted_intersection(a, b):\n    return []`,
    pub: [
      { stdin: "4\n1 2 2 1\n2\n2 2", displayInput: "[1,2,2,1] & [2,2]", expectedOutput: "2", explanation: "Unique intersection is [2]." },
      { stdin: "3\n4 9 5\n5\n9 4 9 8 4", displayInput: "[4,9,5] & [9,4,9,8,4]", expectedOutput: "4 9", explanation: "Sorted unique common items." }
    ]
  }),
  pyQ({
    id: "py-dct-symmetric-diff",
    title: "Sorted Symmetric Difference",
    topicId: "python-dicts-sets",
    topicName: "Dictionaries & Sets",
    subtopic: "Set Operations",
    difficulty: "Easy",
    desc: "Return sorted unique elements present in either `a` or `b`, but NOT in both.",
    inFmt: "n1, n1 integers, n2, n2 integers.",
    outFmt: "Sorted unique items or EMPTY.",
    cons: "0 <= n1, n2 <= 10^4",
    fn: "def symmetric_diff(a: list[int], b: list[int]) -> list[int]",
    kind: "arr_arr",
    outType: "list",
    starter: `def symmetric_diff(a, b):\n    return []`,
    pub: [
      { stdin: "3\n1 2 3\n3\n2 3 4", displayInput: "[1,2,3], [2,3,4]", expectedOutput: "1 4", explanation: "1 only in a, 4 only in b." },
      { stdin: "2\n5 5\n1\n5", displayInput: "[5,5], [5]", expectedOutput: "EMPTY", explanation: "Identical sets." }
    ]
  }),
  pyQ({
    id: "py-dct-isomorphic",
    title: "Isomorphic Strings Check",
    topicId: "python-dicts-sets",
    topicName: "Dictionaries & Sets",
    subtopic: "Bijective Map",
    difficulty: "Easy",
    desc: "Return true if characters of `a` can be bijectively mapped (one-to-one, onto) to characters of `b`.",
    inFmt: "Two strings a b.",
    outFmt: "true or false.",
    cons: "1 <= len(a), len(b) <= 10^5",
    fn: "def is_isomorphic(a: str, b: str) -> bool",
    kind: "two_str",
    outType: "bool",
    starter: `def is_isomorphic(a, b):\n    return False`,
    pub: [
      { stdin: "egg add", expectedOutput: "true", explanation: "e->a, g->d." },
      { stdin: "foo bar", expectedOutput: "false", explanation: "o cannot map to both a and r." }
    ]
  }),
  pyQ({
    id: "py-dct-subarray-sum-k",
    title: "Count Subarrays Summing to K",
    topicId: "python-dicts-sets",
    topicName: "Dictionaries & Sets",
    subtopic: "Prefix Sum Map",
    difficulty: "Medium",
    desc: "Return the count of non-empty contiguous subarrays whose elements sum to `k`.",
    inFmt: "n, n integers, k.",
    outFmt: "Count of subarrays.",
    cons: "0 <= n <= 10^5",
    fn: "def subarray_sum(arr: list[int], k: int) -> int",
    kind: "arr_k",
    starter: `def subarray_sum(arr, k):\n    return 0`,
    pub: [
      { stdin: "3\n1 1 1\n2", displayInput: "[1,1,1], k=2", expectedOutput: "2", explanation: "Two subarrays sum to 2." },
      { stdin: "3\n1 2 3\n3", displayInput: "[1,2,3], k=3", expectedOutput: "2", explanation: "[1,2] and [3]." }
    ]
  }),
  pyQ({
    id: "py-dct-top-k-freq",
    title: "Top K Most Frequent Numbers",
    topicId: "python-dicts-sets",
    topicName: "Dictionaries & Sets",
    subtopic: "Counter & Sorting",
    difficulty: "Medium",
    desc: "Return the `k` most frequent elements sorted by descending frequency, breaking ties by smaller numeric value.",
    inFmt: "n, n integers, k.",
    outFmt: "Top k integers.",
    cons: "1 <= k <= unique elements, n <= 10^5",
    fn: "def top_k_frequent(arr: list[int], k: int) -> list[int]",
    kind: "arr_k",
    outType: "list",
    starter: `def top_k_frequent(arr, k):\n    return []`,
    pub: [
      { stdin: "6\n1 1 1 2 2 3\n2", displayInput: "[1,1,1,2,2,3], k=2", expectedOutput: "1 2", explanation: "1 appears 3x, 2 appears 2x." },
      { stdin: "4\n5 4 5 4\n2", displayInput: "[5,4,5,4], k=2", expectedOutput: "4 5", explanation: "Tie at 2 -> smaller key 4 first." }
    ]
  }),
  pyQ({
    id: "py-dct-longest-consecutive",
    title: "Longest Consecutive Integer Run",
    topicId: "python-dicts-sets",
    topicName: "Dictionaries & Sets",
    subtopic: "Hash Set",
    difficulty: "Medium",
    desc: "Return the length of the longest consecutive sequence of integer values present in unsorted list `arr` in `O(n)` average time.",
    inFmt: "n followed by n integers.",
    outFmt: "Longest run length.",
    cons: "0 <= n <= 10^5",
    fn: "def longest_consecutive(arr: list[int]) -> int",
    kind: "arr",
    starter: `def longest_consecutive(arr):\n    return 0`,
    pub: [
      { stdin: "6\n100 4 200 1 3 2", displayInput: "[100,4,200,1,3,2]", expectedOutput: "4", explanation: "1, 2, 3, 4." },
      { stdin: "0", displayInput: "[]", expectedOutput: "0", explanation: "Empty list." }
    ]
  }),
  pyQ({
    id: "py-dct-group-anagrams",
    title: "Canonical Group Anagrams",
    topicId: "python-dicts-sets",
    topicName: "Dictionaries & Sets",
    subtopic: "Grouping Maps",
    difficulty: "Medium",
    desc: "Group anagrams together. Sort strings inside each group lexicographically, and sort groups by their first word.",
    inFmt: "n followed by n words.",
    outFmt: "One sorted group per line (or EMPTY).",
    cons: "0 <= n <= 5000",
    fn: "def group_anagrams(words: list[str]) -> list[list[str]]",
    kind: "str_arr",
    outType: "list_lines",
    starter: `def group_anagrams(words):\n    return []`,
    pub: [
      { stdin: "6\neat tea tan ate nat bat", expectedOutput: "ate eat tea\nbat\nnat tan", explanation: "Three anagram buckets sorted lexicographically." },
      { stdin: "2\nab ba", expectedOutput: "ab ba", explanation: "Single bucket." }
    ]
  }),
  pyQ({
    id: "py-dct-distinct-window",
    title: "Distinct Elements in Every K-Window",
    topicId: "python-dicts-sets",
    topicName: "Dictionaries & Sets",
    subtopic: "Sliding Window & Dict",
    difficulty: "Medium",
    desc: "Return the count of distinct elements inside every contiguous subarray of length `k`.",
    inFmt: "n, n integers, k.",
    outFmt: "Counts per window or EMPTY.",
    cons: "1 <= k <= 10^5, 0 <= n <= 10^5",
    fn: "def distinct_in_windows(arr: list[int], k: int) -> list[int]",
    kind: "arr_k",
    outType: "list",
    starter: `def distinct_in_windows(arr, k):\n    return []`,
    pub: [
      { stdin: "7\n1 2 1 3 4 2 3\n4", displayInput: "[1,2,1,3,4,2,3], k=4", expectedOutput: "3 4 4 3", explanation: "Distinct counts per 4-window." },
      { stdin: "4\n5 5 5 5\n2", displayInput: "[5,5,5,5], k=2", expectedOutput: "1 1 1", explanation: "Every window has 1 distinct value." }
    ]
  }),
  pyQ({
    id: "py-dct-equal-0-1",
    title: "Longest Contiguous Binary Balanced Subarray",
    topicId: "python-dicts-sets",
    topicName: "Dictionaries & Sets",
    subtopic: "Prefix State Map",
    difficulty: "Hard",
    desc: "Given a binary array containing only `0` and `1`, return the maximum length of a contiguous subarray with an equal count of `0` and `1`.",
    inFmt: "n followed by n values in {0,1}.",
    outFmt: "Maximum balanced subarray length.",
    cons: "0 <= n <= 10^5",
    fn: "def find_max_balanced(arr: list[int]) -> int",
    kind: "arr",
    starter: `def find_max_balanced(arr):\n    return 0`,
    pub: [
      { stdin: "3\n0 1 0", displayInput: "[0,1,0]", expectedOutput: "2", explanation: "[0,1] or [1,0]." },
      { stdin: "6\n0 0 1 0 0 1", displayInput: "[0,0,1,0,0,1]", expectedOutput: "4", explanation: "[1,0,0,1] has two 0s and two 1s." }
    ]
  }),

  // --- 5. Algorithms & Patterns (14 Qs) ---
  pyQ({
    id: "py-alg-valid-parens",
    title: "Balanced Parentheses Stack",
    topicId: "python-algorithms",
    topicName: "Algorithms & Patterns",
    subtopic: "Stack",
    difficulty: "Easy",
    desc: "Verify if bracket string `s` (`()[]{}`) is completely balanced.",
    inFmt: "Bracket string line.",
    outFmt: "true or false.",
    cons: "0 <= len(s) <= 10^5",
    fn: "def is_valid_brackets(s: str) -> bool",
    kind: "str",
    outType: "bool",
    starter: `def is_valid_brackets(s):\n    return False`,
    pub: [
      { stdin: "{[()]}", expectedOutput: "true", explanation: "Valid nesting." },
      { stdin: "(]", expectedOutput: "false", explanation: "Mismatched closing." }
    ]
  }),
  pyQ({
    id: "py-alg-binary-search",
    title: "Sorted Array Binary Search",
    topicId: "python-algorithms",
    topicName: "Algorithms & Patterns",
    subtopic: "Binary Search",
    difficulty: "Easy",
    desc: "Find the 0-based index of `target` in sorted array `arr`, or `-1` if missing.",
    inFmt: "n, n sorted integers, target.",
    outFmt: "Index or -1.",
    cons: "0 <= n <= 10^5",
    fn: "def binary_search(arr: list[int], target: int) -> int",
    kind: "arr_k",
    starter: `def binary_search(arr, target):\n    return -1`,
    pub: [
      { stdin: "5\n1 3 5 7 9\n7", displayInput: "[1,3,5,7,9], target=7", expectedOutput: "3", explanation: "7 is at index 3." },
      { stdin: "4\n2 4 6 8\n5", displayInput: "[2,4,6,8], target=5", expectedOutput: "-1", explanation: "Absent." }
    ]
  }),
  pyQ({
    id: "py-alg-next-greater",
    title: "Next Greater Element",
    topicId: "python-algorithms",
    topicName: "Algorithms & Patterns",
    subtopic: "Monotonic Stack",
    difficulty: "Medium",
    desc: "For every item in `arr`, return the first strictly greater integer to its right, or `-1`.",
    inFmt: "n followed by n integers.",
    outFmt: "Space-separated results or EMPTY.",
    cons: "0 <= n <= 10^5",
    fn: "def next_greater(arr: list[int]) -> list[int]",
    kind: "arr",
    outType: "list",
    starter: `def next_greater(arr):\n    return []`,
    pub: [
      { stdin: "4\n4 5 2 25", displayInput: "[4,5,2,25]", expectedOutput: "5 25 25 -1", explanation: "Monotonic decreasing stack." },
      { stdin: "3\n9 7 3", displayInput: "[9,7,3]", expectedOutput: "-1 -1 -1", explanation: "Decreasing order." }
    ]
  }),
  pyQ({
    id: "py-alg-daily-temps",
    title: "Daily Temperatures Wait Days",
    topicId: "python-algorithms",
    topicName: "Algorithms & Patterns",
    subtopic: "Monotonic Stack",
    difficulty: "Medium",
    desc: "Return for each day how many days ahead the next warmer temperature arrives (`0` if never).",
    inFmt: "n followed by n temperatures.",
    outFmt: "Days until warmer or EMPTY.",
    cons: "0 <= n <= 10^5",
    fn: "def daily_temperatures(arr: list[int]) -> list[int]",
    kind: "arr",
    outType: "list",
    starter: `def daily_temperatures(arr):\n    return []`,
    pub: [
      { stdin: "5\n70 72 68 69 75", displayInput: "[70,72,68,69,75]", expectedOutput: "1 3 1 1 0", explanation: "Day 1 (72) waits 3 days for 75." },
      { stdin: "3\n80 70 60", displayInput: "[80,70,60]", expectedOutput: "0 0 0", explanation: "Never warms." }
    ]
  }),
  pyQ({
    id: "py-alg-container-water",
    title: "Container With Most Water",
    topicId: "python-algorithms",
    topicName: "Algorithms & Patterns",
    subtopic: "Two Pointers",
    difficulty: "Medium",
    desc: "Maximize `(j - i) * min(h[i], h[j])` across all pairs `i < j`.",
    inFmt: "n followed by n heights.",
    outFmt: "Maximum area integer.",
    cons: "0 <= n <= 10^5",
    fn: "def max_water_area(arr: list[int]) -> int",
    kind: "arr",
    starter: `def max_water_area(arr):\n    return 0`,
    pub: [
      { stdin: "9\n1 8 6 2 5 4 8 3 7", displayInput: "[1,8,6,2,5,4,8,3,7]", expectedOutput: "49", explanation: "7 * 7 = 49." },
      { stdin: "3\n1 2 1", displayInput: "[1,2,1]", expectedOutput: "2", explanation: "Width 2 * min(1,1) = 2." }
    ]
  }),
  pyQ({
    id: "py-alg-rotated-search",
    title: "Search Rotated Sorted List",
    topicId: "python-algorithms",
    topicName: "Algorithms & Patterns",
    subtopic: "Binary Search",
    difficulty: "Medium",
    desc: "Search for `target` in a rotated sorted list of distinct elements in `O(log n)` time (`-1` if absent).",
    inFmt: "n, n integers, target.",
    outFmt: "Index or -1.",
    cons: "0 <= n <= 10^5",
    fn: "def search_rotated(arr: list[int], target: int) -> int",
    kind: "arr_k",
    starter: `def search_rotated(arr, target):\n    return -1`,
    pub: [
      { stdin: "7\n4 5 6 7 0 1 2\n0", displayInput: "[4,5,6,7,0,1,2], target=0", expectedOutput: "4", explanation: "Index 4." },
      { stdin: "5\n5 6 7 1 2\n4", displayInput: "[5,6,7,1,2], target=4", expectedOutput: "-1", explanation: "Missing." }
    ]
  }),
  pyQ({
    id: "py-alg-koko-bananas",
    title: "Minimum Eating Speed",
    topicId: "python-algorithms",
    topicName: "Algorithms & Patterns",
    subtopic: "Binary Search on Answer",
    difficulty: "Medium",
    desc: "Find minimum positive integer eating rate `k` to finish all piles within `h` hours (`h >= len(piles)`).",
    inFmt: "n, n piles, h.",
    outFmt: "Minimum speed k.",
    cons: "1 <= n <= 10^4",
    fn: "def min_eating_speed(arr: list[int], k: int) -> int",
    kind: "arr_k",
    starter: `def min_eating_speed(piles, h):\n    return 1`,
    pub: [
      { stdin: "4\n3 6 7 11\n8", displayInput: "[3,6,7,11], h=8", expectedOutput: "4", explanation: "k=4 takes 8 hours." },
      { stdin: "3\n10 20 30\n3", displayInput: "[10,20,30], h=3", expectedOutput: "30", explanation: "Must finish 1 pile per hour." }
    ]
  }),
  pyQ({
    id: "py-alg-min-size-sub",
    title: "Minimal Length Subarray >= Target",
    topicId: "python-algorithms",
    topicName: "Algorithms & Patterns",
    subtopic: "Sliding Window",
    difficulty: "Medium",
    desc: "Find shortest contiguous positive-integer subarray summing to `>= target`, or `0` if none.",
    inFmt: "n, n positive integers, target.",
    outFmt: "Minimal length or 0.",
    cons: "0 <= n <= 10^5",
    fn: "def min_subarray_len(arr: list[int], target: int) -> int",
    kind: "arr_k",
    starter: `def min_subarray_len(arr, target):\n    return 0`,
    pub: [
      { stdin: "6\n2 3 1 2 4 3\n7", displayInput: "[2,3,1,2,4,3], target=7", expectedOutput: "2", explanation: "[4,3] has length 2." },
      { stdin: "3\n1 1 1\n9", displayInput: "[1,1,1], target=9", expectedOutput: "0", explanation: "Total sum < 9." }
    ]
  }),
  pyQ({
    id: "py-alg-house-robber",
    title: "Maximum Non-Adjacent Subsequence Sum",
    topicId: "python-algorithms",
    topicName: "Algorithms & Patterns",
    subtopic: "Dynamic Programming",
    difficulty: "Medium",
    desc: "Pick non-adjacent non-negative values from `arr` to maximize total sum.",
    inFmt: "n followed by n non-negative integers.",
    outFmt: "Maximum sum.",
    cons: "0 <= n <= 10^5",
    fn: "def rob_max(arr: list[int]) -> int",
    kind: "arr",
    starter: `def rob_max(arr):\n    return 0`,
    pub: [
      { stdin: "4\n1 2 3 1", displayInput: "[1,2,3,1]", expectedOutput: "4", explanation: "Pick 1 + 3 = 4." },
      { stdin: "5\n2 7 9 3 1", displayInput: "[2,7,9,3,1]", expectedOutput: "12", explanation: "2 + 9 + 1 = 12." }
    ]
  }),
  pyQ({
    id: "py-alg-coin-change",
    title: "Minimum Coins to Make Amount",
    topicId: "python-algorithms",
    topicName: "Algorithms & Patterns",
    subtopic: "Dynamic Programming",
    difficulty: "Medium",
    desc: "Using unlimited coins of denominations in `arr`, return the fewest coins needed to make `amount`, or `-1` if impossible.",
    inFmt: "n, n coin denominations, amount.",
    outFmt: "Fewest coins or -1.",
    cons: "1 <= n <= 50, 0 <= amount <= 10^4",
    fn: "def coin_change(coins: list[int], amount: int) -> int",
    kind: "arr_k",
    starter: `def coin_change(coins, amount):\n    return -1`,
    pub: [
      { stdin: "3\n1 2 5\n11", displayInput: "coins=[1,2,5], amount=11", expectedOutput: "3", explanation: "5 + 5 + 1 = 11." },
      { stdin: "1\n2\n3", displayInput: "coins=[2], amount=3", expectedOutput: "-1", explanation: "Odd amount impossible." }
    ]
  }),
  pyQ({
    id: "py-alg-num-islands",
    title: "Count Connected Land Islands",
    topicId: "python-algorithms",
    topicName: "Algorithms & Patterns",
    subtopic: "Graph BFS / DFS",
    difficulty: "Medium",
    desc: "Given an `r x c` grid of `1`s (land) and `0`s (water), count 4-directionally connected islands.",
    inFmt: "r c followed by r*c binary values.",
    outFmt: "Number of islands.",
    cons: "0 <= r, c <= 200",
    fn: "def count_islands(grid: list[list[int]]) -> int",
    kind: "mat",
    starter: `def count_islands(grid):\n    return 0`,
    pub: [
      { stdin: "3 4\n1 1 0 0\n1 0 0 1\n0 0 1 1", displayInput: "3x4 island grid", expectedOutput: "2", explanation: "Two 4-connected land components." },
      { stdin: "2 2\n0 0\n0 0", displayInput: "2x2 water grid", expectedOutput: "0", explanation: "No land." }
    ]
  }),
  pyQ({
    id: "py-alg-sliding-win-max",
    title: "Sliding Window Maximums",
    topicId: "python-algorithms",
    topicName: "Algorithms & Patterns",
    subtopic: "Monotonic Deque",
    difficulty: "Hard",
    desc: "Compute the maximum inside every contiguous window of length `k` as it slides across `arr`.",
    inFmt: "n, n integers, k.",
    outFmt: "Window maximums or EMPTY.",
    cons: "1 <= k <= 10^5, 0 <= n <= 10^5",
    fn: "def sliding_window_max(arr: list[int], k: int) -> list[int]",
    kind: "arr_k",
    outType: "list",
    starter: `def sliding_window_max(arr, k):\n    return []`,
    pub: [
      { stdin: "8\n1 3 -1 -3 5 3 6 7\n3", displayInput: "[1,3,-1,-3,5,3,6,7], k=3", expectedOutput: "3 3 5 5 6 7", explanation: "Monotonic deque sliding maxima." },
      { stdin: "2\n9 4\n5", displayInput: "[9,4], k=5", expectedOutput: "EMPTY", explanation: "k > n yields EMPTY." }
    ]
  }),
  pyQ({
    id: "py-alg-trap-water",
    title: "Trapping Rain Water",
    topicId: "python-algorithms",
    topicName: "Algorithms & Patterns",
    subtopic: "Two Pointers",
    difficulty: "Hard",
    desc: "Compute how many units of rainwater can accumulate between elevation bars `arr`.",
    inFmt: "n followed by n non-negative integers.",
    outFmt: "Total water units.",
    cons: "0 <= n <= 10^5",
    fn: "def trap_water(arr: list[int]) -> int",
    kind: "arr",
    starter: `def trap_water(arr):\n    return 0`,
    pub: [
      { stdin: "12\n0 1 0 2 1 0 1 3 2 1 2 1", displayInput: "[0,1,0,2,1,0,1,3,2,1,2,1]", expectedOutput: "6", explanation: "6 trapped units." },
      { stdin: "6\n4 2 0 3 2 5", displayInput: "[4,2,0,3,2,5]", expectedOutput: "9", explanation: "9 trapped units." }
    ]
  }),
  pyQ({
    id: "py-alg-largest-rect",
    title: "Largest Rectangle in Histogram",
    topicId: "python-algorithms",
    topicName: "Algorithms & Patterns",
    subtopic: "Monotonic Stack",
    difficulty: "Hard",
    desc: "Find the maximum rectangular area formed under unit-width bars of heights `arr`.",
    inFmt: "n followed by n heights.",
    outFmt: "Maximum area.",
    cons: "0 <= n <= 10^5",
    fn: "def largest_rectangle(arr: list[int]) -> int",
    kind: "arr",
    starter: `def largest_rectangle(arr):\n    return 0`,
    pub: [
      { stdin: "6\n2 1 5 6 2 3", displayInput: "[2,1,5,6,2,3]", expectedOutput: "10", explanation: "Height 5 * width 2." },
      { stdin: "2\n2 4", displayInput: "[2,4]", expectedOutput: "4", explanation: "Max bar 4." }
    ]
  })
];
