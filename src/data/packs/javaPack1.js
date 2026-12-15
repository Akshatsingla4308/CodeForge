// ==============================================================================
// Java Pack 1: Java Fundamentals (+10) & Functions and Recursion (+16) = 26 Qs
// Public metadata & client-safe test cases only.
// ==============================================================================

import { buildJavaFnQuestion } from "./driverBuilders.js";

export const JAVA_PACK_1 = [
  // ---------------- 1. Java Fundamentals ----------------
  buildJavaFnQuestion({
    id: "java-fund-leap-year-days",
    title: "Days in Month with Leap Year Check",
    topicId: "java-fundamentals",
    topicName: "Java Fundamentals",
    subtopic: "Conditional Statements",
    difficulty: "Easy",
    marks: 5,
    description: "Given a year y and month m (1..12), return the exact number of days in that month accounting for Gregorian leap years.",
    inputFormat: "Two integers: year month",
    outputFormat: "Single integer days, or -1 if month is outside 1..12.",
    constraints: "1 <= year <= 9999",
    functionSignature: "public static int daysInMonth(int year, int month)",
    starterCode: `    public static int daysInMonth(int year, int month) {
        // Write your code here
        return 0;
    }`,
    params: [{ kind: "int", var: "year" }, { kind: "int", var: "month" }],
    callExpr: "daysInMonth(year, month)",
    returnKind: "int",
    hints: ["A year is leap if (year % 400 == 0) || (year % 4 == 0 && year % 100 != 0)."],
    publicTestCases: [
      { stdin: "2024 2", displayInput: "year = 2024, month = 2", expectedOutput: "29", explanation: "2024 is divisible by 4 and not 100." },
      { stdin: "1900 2", displayInput: "year = 1900, month = 2", expectedOutput: "28", explanation: "Century year 1900 is not divisible by 400." }
    ]
  }),
  buildJavaFnQuestion({
    id: "java-fund-armstrong",
    title: "Armstrong Number Verification",
    topicId: "java-fundamentals",
    topicName: "Java Fundamentals",
    subtopic: "Loops",
    difficulty: "Easy",
    marks: 5,
    description: "Determine whether non-negative integer n equals the sum of its digits each raised to the total digit count d.",
    inputFormat: "Single non-negative integer n.",
    outputFormat: "true if Armstrong number, else false.",
    constraints: "0 <= n <= 10^9",
    functionSignature: "public static boolean isArmstrong(int n)",
    starterCode: `    public static boolean isArmstrong(int n) {
        // Write your code here
        return false;
    }`,
    params: [{ kind: "int", var: "n" }],
    callExpr: "isArmstrong(n)",
    returnKind: "bool",
    hints: ["Count digits first, then accumulate integer powers using long."],
    publicTestCases: [
      { stdin: "153", displayInput: "n = 153", expectedOutput: "true", explanation: "1^3 + 5^3 + 3^3 = 153." },
      { stdin: "123", displayInput: "n = 123", expectedOutput: "false", explanation: "1^3 + 2^3 + 3^3 = 36 != 123." }
    ]
  }),
  buildJavaFnQuestion({
    id: "java-fund-reverse-int-safe",
    title: "Reverse Signed 32-Bit Integer",
    topicId: "java-fundamentals",
    topicName: "Java Fundamentals",
    subtopic: "Operators",
    difficulty: "Medium",
    marks: 5,
    description: "Given a signed 32-bit integer x, return x with its digits reversed. If reversing causes x to fall outside [-2^31, 2^31 - 1], return 0.",
    inputFormat: "Single integer x.",
    outputFormat: "Reversed integer or 0 on overflow.",
    constraints: "-2^31 <= x <= 2^31 - 1",
    functionSignature: "public static int reverseSafe(int x)",
    starterCode: `    public static int reverseSafe(int x) {
        // Write your code here
        return 0;
    }`,
    params: [{ kind: "int", var: "x" }],
    callExpr: "reverseSafe(x)",
    returnKind: "int",
    hints: ["Accumulate in long or check against Integer.MAX_VALUE / 10 before multiplying by 10."],
    publicTestCases: [
      { stdin: "-1204", displayInput: "x = -1204", expectedOutput: "-4021", explanation: "Sign is preserved and leading zeroes are dropped." },
      { stdin: "1534236469", displayInput: "x = 1534236469", expectedOutput: "0", explanation: "Reversed value exceeds 32-bit signed max." }
    ]
  }),
  buildJavaFnQuestion({
    id: "java-fund-trailing-zeroes",
    title: "Factorial Trailing Zeroes",
    topicId: "java-fundamentals",
    topicName: "Java Fundamentals",
    subtopic: "Loops",
    difficulty: "Medium",
    marks: 5,
    description: "Return the count of trailing zeroes in n factorial (n!) without computing n! explicitly.",
    inputFormat: "Non-negative integer n.",
    outputFormat: "Integer trailing zero count.",
    constraints: "0 <= n <= 10^9",
    functionSignature: "public static long trailingZeroes(long n)",
    starterCode: `    public static long trailingZeroes(long n) {
        // Write your code here
        return 0;
    }`,
    params: [{ kind: "long", var: "n" }],
    callExpr: "trailingZeroes(n)",
    returnKind: "long",
    hints: ["Count factors of 5 by summing floor(n / 5), floor(n / 25), ..."],
    publicTestCases: [
      { stdin: "25", displayInput: "n = 25", expectedOutput: "6", explanation: "25/5 + 25/25 = 5 + 1 = 6." },
      { stdin: "4", displayInput: "n = 4", expectedOutput: "0", explanation: "4! = 24 has zero trailing zeroes." }
    ]
  }),
  buildJavaFnQuestion({
    id: "java-fund-count-set-bits",
    title: "Hamming Weight (Set Bits Count)",
    topicId: "java-fundamentals",
    topicName: "Java Fundamentals",
    subtopic: "Operators",
    difficulty: "Easy",
    marks: 5,
    description: "Return the number of 1-bits in the binary representation of integer n (treating negative values as unsigned 32-bit or counting positive bits via Brian Kernighan's trick for n >= 0).",
    inputFormat: "Non-negative integer n.",
    outputFormat: "Number of 1 bits.",
    constraints: "0 <= n <= 2^31 - 1",
    functionSignature: "public static int countSetBits(int n)",
    starterCode: `    public static int countSetBits(int n) {
        // Write your code here
        return 0;
    }`,
    params: [{ kind: "int", var: "n" }],
    callExpr: "countSetBits(n)",
    returnKind: "int",
    hints: ["Repeatedly clear lowest set bit with n &= (n - 1)."],
    publicTestCases: [
      { stdin: "13", displayInput: "n = 13 (1101)", expectedOutput: "3", explanation: "13 in binary is 1101." },
      { stdin: "0", displayInput: "n = 0", expectedOutput: "0", explanation: "Zero has no set bits." }
    ]
  }),
  buildJavaFnQuestion({
    id: "java-fund-decimal-to-binary",
    title: "Convert Integer to Binary String",
    topicId: "java-fundamentals",
    topicName: "Java Fundamentals",
    subtopic: "Loops",
    difficulty: "Easy",
    marks: 5,
    description: "Convert a non-negative integer n into its binary representation string using loops rather than built-in radix conversion.",
    inputFormat: "Non-negative integer n.",
    outputFormat: "Binary string without leading zeroes (\"0\" for n = 0).",
    constraints: "0 <= n <= 10^9",
    functionSignature: "public static String toBinary(int n)",
    starterCode: `    public static String toBinary(int n) {
        // Write your code here
        return "";
    }`,
    params: [{ kind: "int", var: "n" }],
    callExpr: "toBinary(n)",
    returnKind: "str",
    hints: ["Handle n == 0 first, otherwise prepend n % 2 and divide by 2."],
    publicTestCases: [
      { stdin: "10", displayInput: "n = 10", expectedOutput: "1010", explanation: "8 + 2 = 10." },
      { stdin: "0", displayInput: "n = 0", expectedOutput: "0", explanation: "Special case zero." }
    ]
  }),
  buildJavaFnQuestion({
    id: "java-fund-prime-factors-sum",
    title: "Sum of Distinct Prime Factors",
    topicId: "java-fundamentals",
    topicName: "Java Fundamentals",
    subtopic: "Loops",
    difficulty: "Medium",
    marks: 5,
    description: "Given integer n >= 1, return the sum of its distinct prime factors. Return 0 if n <= 1.",
    inputFormat: "Integer n.",
    outputFormat: "Sum of distinct prime factors.",
    constraints: "1 <= n <= 10^9",
    functionSignature: "public static long sumDistinctPrimeFactors(long n)",
    starterCode: `    public static long sumDistinctPrimeFactors(long n) {
        // Write your code here
        return 0;
    }`,
    params: [{ kind: "long", var: "n" }],
    callExpr: "sumDistinctPrimeFactors(n)",
    returnKind: "long",
    hints: ["Trial-divide up to sqrt(n), adding factor once and dividing out completely."],
    publicTestCases: [
      { stdin: "60", displayInput: "n = 60", expectedOutput: "10", explanation: "Distinct prime factors: 2, 3, 5 -> 10." },
      { stdin: "1", displayInput: "n = 1", expectedOutput: "0", explanation: "1 has no prime factors." }
    ]
  }),
  buildJavaFnQuestion({
    id: "java-fund-count-primes-upto",
    title: "Count Primes Strictly Less Than N",
    topicId: "java-fundamentals",
    topicName: "Java Fundamentals",
    subtopic: "Loops",
    difficulty: "Medium",
    marks: 5,
    description: "Given integer n, return the count of prime numbers strictly less than n.",
    inputFormat: "Non-negative integer n.",
    outputFormat: "Prime count strictly below n.",
    constraints: "0 <= n <= 5 * 10^5",
    functionSignature: "public static int countPrimesBelow(int n)",
    starterCode: `    public static int countPrimesBelow(int n) {
        // Write your code here
        return 0;
    }`,
    params: [{ kind: "int", var: "n" }],
    callExpr: "countPrimesBelow(n)",
    returnKind: "int",
    hints: ["Use Sieve of Eratosthenes with a boolean[] composite array."],
    publicTestCases: [
      { stdin: "10", displayInput: "n = 10", expectedOutput: "4", explanation: "Primes below 10 are 2, 3, 5, 7." },
      { stdin: "2", displayInput: "n = 2", expectedOutput: "0", explanation: "No primes strictly less than 2." }
    ]
  }),
  buildJavaFnQuestion({
    id: "java-fund-collatz-steps",
    title: "Collatz Sequence Step Count",
    topicId: "java-fundamentals",
    topicName: "Java Fundamentals",
    subtopic: "Conditional Statements",
    difficulty: "Easy",
    marks: 5,
    description: "Starting from positive integer n, repeatedly divide by 2 if even or replace with 3n + 1 if odd until reaching 1. Return total steps taken.",
    inputFormat: "Positive integer n.",
    outputFormat: "Steps needed to reach 1.",
    constraints: "1 <= n <= 10^5",
    functionSignature: "public static int collatzSteps(long n)",
    starterCode: `    public static int collatzSteps(long n) {
        // Write your code here
        return 0;
    }`,
    params: [{ kind: "long", var: "n" }],
    callExpr: "collatzSteps(n)",
    returnKind: "int",
    hints: ["Use long for intermediate 3n+1 values so nothing overflows 32-bit int."],
    publicTestCases: [
      { stdin: "6", displayInput: "n = 6", expectedOutput: "8", explanation: "6->3->10->5->16->8->4->2->1 takes 8 steps." },
      { stdin: "1", displayInput: "n = 1", expectedOutput: "0", explanation: "Already at 1." }
    ]
  }),
  buildJavaFnQuestion({
    id: "java-fund-power-of-three",
    title: "Exact Power of Three Check",
    topicId: "java-fundamentals",
    topicName: "Java Fundamentals",
    subtopic: "Operators",
    difficulty: "Easy",
    marks: 5,
    description: "Return true if integer n is an exact power of 3 (n = 3^k for k >= 0), otherwise false.",
    inputFormat: "Integer n.",
    outputFormat: "true or false.",
    constraints: "-2^31 <= n <= 2^31 - 1",
    functionSignature: "public static boolean isPowerOfThree(int n)",
    starterCode: `    public static boolean isPowerOfThree(int n) {
        // Write your code here
        return false;
    }`,
    params: [{ kind: "int", var: "n" }],
    callExpr: "isPowerOfThree(n)",
    returnKind: "bool",
    hints: ["Divide while n > 1 && n % 3 == 0, then verify n == 1."],
    publicTestCases: [
      { stdin: "27", displayInput: "n = 27", expectedOutput: "true", explanation: "3^3 = 27." },
      { stdin: "0", displayInput: "n = 0", expectedOutput: "false", explanation: "Non-positive values cannot be powers of 3." }
    ]
  }),

  // ---------------- 2. Functions and Recursion ----------------
  buildJavaFnQuestion({
    id: "java-func-fast-mod-pow",
    title: "Fast Modular Exponentiation",
    topicId: "java-functions-recursion",
    topicName: "Functions and Recursion",
    subtopic: "Recursion",
    difficulty: "Medium",
    marks: 5,
    description: "Compute (base^exp) % mod in O(log exp) time using binary exponentiation (recursive or iterative).",
    inputFormat: "Three integers: base exp mod",
    outputFormat: "Single integer result in [0, mod - 1].",
    constraints: "0 <= base <= 10^9, 0 <= exp <= 10^9, 1 <= mod <= 10^9",
    functionSignature: "public static long modPow(long base, long exp, long mod)",
    starterCode: `    public static long modPow(long base, long exp, long mod) {
        // Write your code here
        return 0;
    }`,
    params: [{ kind: "long", var: "base" }, { kind: "long", var: "exp" }, { kind: "long", var: "mod" }],
    callExpr: "modPow(base, exp, mod)",
    returnKind: "long",
    hints: ["Reduce base %= mod first; if exp == 0 return 1 % mod."],
    publicTestCases: [
      { stdin: "2 10 1000", displayInput: "2^10 mod 1000", expectedOutput: "24", explanation: "1024 % 1000 = 24." },
      { stdin: "5 0 13", displayInput: "5^0 mod 13", expectedOutput: "1", explanation: "Any nonzero base^0 is 1." }
    ]
  }),
  buildJavaFnQuestion({
    id: "java-func-josephus-winner",
    title: "Josephus Safe Circle Position",
    topicId: "java-functions-recursion",
    topicName: "Functions and Recursion",
    subtopic: "Recursion",
    difficulty: "Medium",
    marks: 5,
    description: "n friends numbered 1..n stand in a circle; every k-th friend is eliminated clockwise until 1 remains. Return the winner's 1-indexed number.",
    inputFormat: "Two integers: n k",
    outputFormat: "1-indexed surviving position.",
    constraints: "1 <= n, k <= 5000",
    functionSignature: "public static int findWinner(int n, int k)",
    starterCode: `    public static int findWinner(int n, int k) {
        // Write your code here
        return 1;
    }`,
    params: [{ kind: "int", var: "n" }, { kind: "int", var: "k" }],
    callExpr: "findWinner(n, k)",
    returnKind: "int",
    hints: ["0-based recurrence: J(1,k)=0, J(n,k)=(J(n-1,k)+k)%n."],
    publicTestCases: [
      { stdin: "5 2", displayInput: "n = 5, k = 2", expectedOutput: "3", explanation: "Survivors reduce until 3 stays last." },
      { stdin: "1 5", displayInput: "n = 1, k = 5", expectedOutput: "1", explanation: "Single person always wins." }
    ]
  }),
  buildJavaFnQuestion({
    id: "java-func-hanoi-moves",
    title: "Tower of Hanoi Move Count",
    topicId: "java-functions-recursion",
    topicName: "Functions and Recursion",
    subtopic: "Recursion",
    difficulty: "Easy",
    marks: 5,
    description: "Compute the minimum number of disk moves required to transfer n disks between pegs following Tower of Hanoi rules.",
    inputFormat: "Non-negative integer n.",
    outputFormat: "Minimum number of moves (modulo 1000000007 if large, exact for n <= 60).",
    constraints: "0 <= n <= 50",
    functionSignature: "public static long hanoiMoves(int n)",
    starterCode: `    public static long hanoiMoves(int n) {
        // Write your code here
        return 0;
    }`,
    params: [{ kind: "int", var: "n" }],
    callExpr: "hanoiMoves(n)",
    returnKind: "long",
    hints: ["Recurrence: M(0)=0, M(n) = 2 * M(n-1) + 1."],
    publicTestCases: [
      { stdin: "3", displayInput: "n = 3", expectedOutput: "7", explanation: "2^3 - 1 = 7 moves." },
      { stdin: "0", displayInput: "n = 0", expectedOutput: "0", explanation: "0 disks require 0 moves." }
    ]
  }),
  buildJavaFnQuestion({
    id: "java-func-staircase-ways",
    title: "Climbing Stairs Ways Count",
    topicId: "java-functions-recursion",
    topicName: "Functions and Recursion",
    subtopic: "Recursion",
    difficulty: "Easy",
    marks: 5,
    description: "Each step lets you climb 1 or 2 stairs. Return the number of distinct ways to reach the top of n stairs modulo 1000000007.",
    inputFormat: "Non-negative integer n.",
    outputFormat: "Distinct ways mod 1000000007.",
    constraints: "0 <= n <= 10^5",
    functionSignature: "public static long climbStairs(int n)",
    starterCode: `    public static long climbStairs(int n) {
        // Write your code here
        return 0;
    }`,
    params: [{ kind: "int", var: "n" }],
    callExpr: "climbStairs(n)",
    returnKind: "long",
    hints: ["Memoize or roll two variables iteratively modulo 1_000_000_007."],
    publicTestCases: [
      { stdin: "4", displayInput: "n = 4", expectedOutput: "5", explanation: "1+1+1+1, 2+1+1, 1+2+1, 1+1+2, 2+2." },
      { stdin: "0", displayInput: "n = 0", expectedOutput: "1", explanation: "One base way for 0 steps." }
    ]
  }),
  buildJavaFnQuestion({
    id: "java-func-tribonacci",
    title: "Nth Tribonacci Number",
    topicId: "java-functions-recursion",
    topicName: "Functions and Recursion",
    subtopic: "Recursion",
    difficulty: "Easy",
    marks: 5,
    description: "Given T(0)=0, T(1)=1, T(2)=1, and T(n)=T(n-1)+T(n-2)+T(n-3), return T(n) modulo 1000000007.",
    inputFormat: "Integer n.",
    outputFormat: "T(n) mod 1000000007.",
    constraints: "0 <= n <= 10^5",
    functionSignature: "public static long tribonacci(int n)",
    starterCode: `    public static long tribonacci(int n) {
        // Write your code here
        return 0;
    }`,
    params: [{ kind: "int", var: "n" }],
    callExpr: "tribonacci(n)",
    returnKind: "long",
    hints: ["Bottom-up memoization avoids exponential recursion."],
    publicTestCases: [
      { stdin: "4", displayInput: "n = 4", expectedOutput: "4", explanation: "0, 1, 1, 2, 4." },
      { stdin: "0", displayInput: "n = 0", expectedOutput: "0", explanation: "Base case T(0) = 0." }
    ]
  }),
  buildJavaFnQuestion({
    id: "java-func-array-is-sorted",
    title: "Check Sorted Array Recursively",
    topicId: "java-functions-recursion",
    topicName: "Functions and Recursion",
    subtopic: "Methods",
    difficulty: "Easy",
    marks: 5,
    description: "Implement a recursive method `isSorted(int[] arr)` returning true if arr is sorted in non-decreasing order.",
    inputFormat: "Line 1: n\nLine 2: n integers",
    outputFormat: "true or false.",
    constraints: "0 <= n <= 10^4",
    functionSignature: "public static boolean isSorted(int[] arr)",
    starterCode: `    public static boolean isSorted(int[] arr) {
        // Write your code here
        return false;
    }`,
    params: [{ kind: "int[]", var: "arr" }],
    callExpr: "isSorted(arr)",
    returnKind: "bool",
    hints: ["Pass an index idx to a private helper: base case idx >= arr.length - 1 returns true."],
    publicTestCases: [
      { stdin: "5\n1 2 2 5 9", displayInput: "[1, 2, 2, 5, 9]", expectedOutput: "true", explanation: "Non-decreasing order." },
      { stdin: "4\n3 1 4 5", displayInput: "[3, 1, 4, 5]", expectedOutput: "false", explanation: "3 > 1 violates sorted order." }
    ]
  }),
  buildJavaFnQuestion({
    id: "java-func-binary-no-consec-ones",
    title: "Binary Strings Without Adjacent Ones",
    topicId: "java-functions-recursion",
    topicName: "Functions and Recursion",
    subtopic: "Recursion",
    difficulty: "Medium",
    marks: 5,
    description: "Return the count of binary strings of length n that do not contain consecutive '1' bits modulo 1000000007.",
    inputFormat: "Integer n.",
    outputFormat: "Count mod 1000000007.",
    constraints: "0 <= n <= 10^5",
    functionSignature: "public static long countValidBinaryStrings(int n)",
    starterCode: `    public static long countValidBinaryStrings(int n) {
        // Write your code here
        return 0;
    }`,
    params: [{ kind: "int", var: "n" }],
    callExpr: "countValidBinaryStrings(n)",
    returnKind: "long",
    hints: ["Strings ending in 0 can append 0 or 1; ending in 1 can only append 0."],
    publicTestCases: [
      { stdin: "3", displayInput: "n = 3", expectedOutput: "5", explanation: "000, 001, 010, 100, 101." },
      { stdin: "1", displayInput: "n = 1", expectedOutput: "2", explanation: "0 and 1." }
    ]
  }),
  buildJavaFnQuestion({
    id: "java-func-subset-sum-exists",
    title: "Subset Sum Target Check",
    topicId: "java-functions-recursion",
    topicName: "Functions and Recursion",
    subtopic: "Recursion",
    difficulty: "Medium",
    marks: 5,
    description: "Given non-negative array nums and integer target, determine whether a subset of elements sums exactly to target.",
    inputFormat: "Line 1: n target\nLine 2: n non-negative integers",
    outputFormat: "true or false.",
    constraints: "0 <= n <= 100, 0 <= target <= 5000",
    functionSignature: "public static boolean hasSubsetSum(int[] nums, int target)",
    starterCode: `    public static boolean hasSubsetSum(int[] nums, int target) {
        // Write your code here
        return false;
    }`,
    params: [{ kind: "int[]", var: "nums" }, { kind: "int", var: "target" }],
    callExpr: "hasSubsetSum(nums, target)",
    returnKind: "bool",
    hints: ["Take/skip recursion with memoization on (index, remaining) or 1D boolean DP."],
    publicTestCases: [
      { stdin: "5\n3 34 4 12 5\n9", displayInput: "nums=[3,34,4,12,5], target=9", expectedOutput: "true", explanation: "4 + 5 = 9." },
      { stdin: "3\n2 4 6\n5", displayInput: "nums=[2,4,6], target=5", expectedOutput: "false", explanation: "Even numbers cannot sum to odd 5." }
    ]
  }),
  buildJavaFnQuestion({
    id: "java-func-catalan-brackets",
    title: "Balanced Parentheses Combinations Count",
    topicId: "java-functions-recursion",
    topicName: "Functions and Recursion",
    subtopic: "Recursion",
    difficulty: "Medium",
    marks: 5,
    description: "Return how many valid strings of n pairs of parentheses can be formed modulo 1000000007.",
    inputFormat: "Non-negative integer n pairs.",
    outputFormat: "Count mod 1000000007.",
    constraints: "0 <= n <= 500",
    functionSignature: "public static long countParenthesesWays(int n)",
    starterCode: `    public static long countParenthesesWays(int n) {
        // Write your code here
        return 0;
    }`,
    params: [{ kind: "int", var: "n" }],
    callExpr: "countParenthesesWays(n)",
    returnKind: "long",
    hints: ["C(0)=1, C(n) = sum_{i=0..n-1} C(i) * C(n-1-i)."],
    publicTestCases: [
      { stdin: "3", displayInput: "n = 3", expectedOutput: "5", explanation: "((())), (()()), (())(), ()(()), ()()()." },
      { stdin: "0", displayInput: "n = 0", expectedOutput: "1", explanation: "Empty string is 1 valid arrangement." }
    ]
  }),
  buildJavaFnQuestion({
    id: "java-func-coin-change-ways",
    title: "Coin Change Combinations Count",
    topicId: "java-functions-recursion",
    topicName: "Functions and Recursion",
    subtopic: "Recursion",
    difficulty: "Hard",
    marks: 10,
    description: "Given unlimited coins of distinct denominations and target sum amount, return the number of combinations that make up amount (mod 1000000007).",
    inputFormat: "Line 1: n amount\nLine 2: n coin values",
    outputFormat: "Number of combinations mod 1000000007.",
    constraints: "1 <= n <= 100, 0 <= amount <= 5000",
    functionSignature: "public static long coinCombinations(int[] coins, int amount)",
    starterCode: `    public static long coinCombinations(int[] coins, int amount) {
        // Write your code here
        return 0;
    }`,
    params: [{ kind: "int", var: "_n", lenVar: "_unused" }].slice(0, 0).concat([
      { kind: "int[]", var: "coins" },
      { kind: "int", var: "amount" }
    ]),
    callExpr: "coinCombinations(coins, amount)",
    returnKind: "long",
    hints: ["Iterate outer loop over coins and inner loop from coin..amount to count order-independent combinations."],
    publicTestCases: [
      { stdin: "3\n1 2 5\n5", displayInput: "coins=[1,2,5], amount=5", expectedOutput: "4", explanation: "5, 2+2+1, 2+1+1+1, 1+1+1+1+1." },
      { stdin: "1\n2\n3", displayInput: "coins=[2], amount=3", expectedOutput: "0", explanation: "Cannot make odd amount with 2." }
    ]
  }),
  buildJavaFnQuestion({
    id: "java-func-generate-valid-parens",
    title: "Generate All Balanced Parentheses",
    topicId: "java-functions-recursion",
    topicName: "Functions and Recursion",
    subtopic: "Recursion",
    difficulty: "Medium",
    marks: 5,
    description: "Given n pairs of parentheses, return all well-formed parentheses combinations in lexicographical order (`(` before `)`).",
    inputFormat: "Integer n (1 <= n <= 7).",
    outputFormat: "Space-separated valid parentheses strings, or EMPTY if n == 0.",
    constraints: "0 <= n <= 7",
    functionSignature: "public static List<String> generateParentheses(int n)",
    starterCode: `    public static List<String> generateParentheses(int n) {
        // Write your code here
        return new ArrayList<>();
    }`,
    params: [{ kind: "int", var: "n" }],
    callExpr: "generateParentheses(n)",
    returnKind: "list<str>",
    hints: ["Recurse adding '(' before ')' when open < n and close < open to preserve lexicographical order."],
    publicTestCases: [
      { stdin: "2", displayInput: "n = 2", expectedOutput: "(()) ()()", explanation: "Sorted lexicographically." },
      { stdin: "1", displayInput: "n = 1", expectedOutput: "()", explanation: "Single pair." }
    ]
  }),
  buildJavaFnQuestion({
    id: "java-func-generate-subsets-sum",
    title: "Count Subsequences With Given Sum",
    topicId: "java-functions-recursion",
    topicName: "Functions and Recursion",
    subtopic: "Recursion",
    difficulty: "Hard",
    marks: 10,
    description: "Given an integer array nums (including zeros or positives) and target, return how many subsequences sum to exactly target modulo 1000000007.",
    inputFormat: "Line 1: n\nLine 2: n integers\nLine 3: target",
    outputFormat: "Count of subsequences mod 1000000007.",
    constraints: "0 <= n <= 100, 0 <= target <= 2000",
    functionSignature: "public static long countSubseqWithSum(int[] nums, int target)",
    starterCode: `    public static long countSubseqWithSum(int[] nums, int target) {
        // Write your code here
        return 0;
    }`,
    params: [{ kind: "int[]", var: "nums" }, { kind: "int", var: "target" }],
    callExpr: "countSubseqWithSum(nums, target)",
    returnKind: "long",
    hints: ["DP array dp[0]=1; iterate backwards from target down to num for each element (zeros double counts cleanly)."],
    publicTestCases: [
      { stdin: "4\n1 2 3 3\n6", displayInput: "nums=[1,2,3,3], target=6", expectedOutput: "3", explanation: "[1,2,3], [1,2,3], [3,3]." },
      { stdin: "2\n0 0\n0", displayInput: "nums=[0,0], target=0", expectedOutput: "4", explanation: "All 4 subsets sum to 0." }
    ]
  }),
  buildJavaFnQuestion({
    id: "java-func-edit-distance",
    title: "Minimum Edit Distance",
    topicId: "java-functions-recursion",
    topicName: "Functions and Recursion",
    subtopic: "Recursion",
    difficulty: "Hard",
    marks: 10,
    description: "Return the minimum number of single-character insertions, deletions, or replacements to convert word1 into word2.",
    inputFormat: "Line 1: word1\nLine 2: word2",
    outputFormat: "Minimum integer operations.",
    constraints: "0 <= lengths <= 500",
    functionSignature: "public static int editDistance(String w1, String w2)",
    starterCode: `    public static int editDistance(String w1, String w2) {
        // Write your code here
        return 0;
    }`,
    params: [{ kind: "line", var: "w1" }, { kind: "line", var: "w2" }],
    callExpr: "editDistance(w1, w2)",
    returnKind: "int",
    hints: ["2D DP table over prefixes (i, j); if chars match take dp[i-1][j-1], else 1 + min of 3 neighbors."],
    publicTestCases: [
      { stdin: "horse\nros", displayInput: "\"horse\" -> \"ros\"", expectedOutput: "3", explanation: "horse -> rorse -> rose -> ros." },
      { stdin: "abc\nabc", displayInput: "\"abc\" -> \"abc\"", expectedOutput: "0", explanation: "Identical strings require 0 edits." }
    ]
  }),
  buildJavaFnQuestion({
    id: "java-func-decode-ways",
    title: "Digit String Decode Ways",
    topicId: "java-functions-recursion",
    topicName: "Functions and Recursion",
    subtopic: "Recursion",
    difficulty: "Medium",
    marks: 5,
    description: "Digits map 1->A .. 26->Z. Given a digit string s, return the total number of ways to decode s modulo 1000000007.",
    inputFormat: "Single string of digits s.",
    outputFormat: "Valid decodings mod 1000000007.",
    constraints: "1 <= s.length() <= 10^4",
    functionSignature: "public static long decodeWays(String s)",
    starterCode: `    public static long decodeWays(String s) {
        // Write your code here
        return 0;
    }`,
    params: [{ kind: "str", var: "s" }],
    callExpr: "decodeWays(s)",
    returnKind: "long",
    hints: ["'0' cannot stand alone; a two-digit number is valid only between 10 and 26."],
    publicTestCases: [
      { stdin: "226", displayInput: "s = \"226\"", expectedOutput: "3", explanation: "BZ (2 26), VF (22 6), BBF (2 2 6)." },
      { stdin: "06", displayInput: "s = \"06\"", expectedOutput: "0", explanation: "Leading 0 cannot be decoded." }
    ]
  }),
  buildJavaFnQuestion({
    id: "java-func-unique-grid-paths",
    title: "Grid Unique Paths Count",
    topicId: "java-functions-recursion",
    topicName: "Functions and Recursion",
    subtopic: "Recursion",
    difficulty: "Easy",
    marks: 5,
    description: "Moving only right or down from top-left (0,0) to bottom-right (m-1,n-1) on an m x n grid, return the total unique paths modulo 1000000007.",
    inputFormat: "Two integers: m n",
    outputFormat: "Unique paths mod 1000000007.",
    constraints: "1 <= m, n <= 500",
    functionSignature: "public static long uniquePaths(int m, int n)",
    starterCode: `    public static long uniquePaths(int m, int n) {
        // Write your code here
        return 0;
    }`,
    params: [{ kind: "int", var: "m" }, { kind: "int", var: "n" }],
    callExpr: "uniquePaths(m, n)",
    returnKind: "long",
    hints: ["dp[j] += dp[j-1] across each row."],
    publicTestCases: [
      { stdin: "3 7", displayInput: "3 x 7 grid", expectedOutput: "28", explanation: "C(8, 2) = 28." },
      { stdin: "1 5", displayInput: "1 x 5 grid", expectedOutput: "1", explanation: "Only one straight path." }
    ]
  }),
  buildJavaFnQuestion({
    id: "java-func-house-robber",
    title: "Maximum Non-Adjacent House Sum",
    topicId: "java-functions-recursion",
    topicName: "Functions and Recursion",
    subtopic: "Methods",
    difficulty: "Medium",
    marks: 5,
    description: "Return the maximum sum obtainable from non-negative integers in nums without selecting two adjacent elements.",
    inputFormat: "Line 1: n\nLine 2: n integers",
    outputFormat: "Maximum non-adjacent sum.",
    constraints: "0 <= n <= 10^4",
    functionSignature: "public static long maxNonAdjacentSum(int[] nums)",
    starterCode: `    public static long maxNonAdjacentSum(int[] nums) {
        // Write your code here
        return 0;
    }`,
    params: [{ kind: "int[]", var: "nums" }],
    callExpr: "maxNonAdjacentSum(nums)",
    returnKind: "long",
    hints: ["Track prev2 and prev1: cur = Math.max(prev1, prev2 + x)."],
    publicTestCases: [
      { stdin: "5\n2 7 9 3 1", displayInput: "[2, 7, 9, 3, 1]", expectedOutput: "12", explanation: "2 + 9 + 1 = 12." },
      { stdin: "1\n10", displayInput: "[10]", expectedOutput: "10", explanation: "Single element." }
    ]
  })
];
