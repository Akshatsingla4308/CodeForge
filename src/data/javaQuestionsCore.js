// ==============================================================================
// Verified Chitkara-Style Java Core, OOP, Searching/Sorting & Algorithmic Questions
// (20 function-based & OOP questions, public metadata + public test cases only)
// ==============================================================================

export const JAVA_CORE_QUESTIONS = [
  {
    id: "java-loop-digit-sum",
    title: "Digital Root (Repeated Digit Sum)",
    language: "Java",
    languageId: "java",
    topicId: "java-loops",
    topicName: "Loops",
    difficulty: "Easy",
    marks: 5,
    driverMode: "function",
    description:
      "Given a non-negative integer n, repeatedly sum its digits until the result has only one digit, and return that single-digit result.",
    inputFormat: "Single integer n.",
    outputFormat: "Single integer representing the digital root.",
    constraints: "0 <= n <= 10^9",
    sampleInput: "9875",
    expectedOutput: "2",
    sampleOutput: "2",
    sampleExplanation: "9+8+7+5 = 29 -> 2+9 = 11 -> 1+1 = 2.",
    functionSignature: "public static int digitalRoot(int n)",
    lockedHeader: "import java.util.*;\n\nclass Solution {",
    lockedFooter: "}\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        int n = sc.hasNextInt() ? sc.nextInt() : 0;\n        System.out.println(Solution.digitalRoot(n));\n    }\n}",
    hints: ["Use nested while loops: outer loop while n >= 10, inner loop extracts digits with n % 10."],
    publicTestCases: [
      { id: "j-ds-pub-1", stdin: "9875", displayInput: "n = 9875", expectedOutput: "2", explanation: "9+8+7+5=29 -> 2+9=11 -> 1+1=2" },
      { id: "j-ds-pub-2", stdin: "0", displayInput: "n = 0", expectedOutput: "0", explanation: "0 already has one digit." }
    ],
    starterCode: `    public static int digitalRoot(int n) {
        // Write your code here
        return 0;
    }`
  },
  {
    id: "java-gcd-lcm-methods",
    title: "GCD and LCM Using Methods",
    language: "Java",
    languageId: "java",
    topicId: "java-functions",
    topicName: "Functions and Methods",
    difficulty: "Easy",
    marks: 5,
    driverMode: "function",
    description:
      "Implement `gcdAndLcm(int a, int b)` returning a 2-element `int[]` where index 0 is the Greatest Common Divisor (GCD) and index 1 is the Least Common Multiple (LCM) of two positive integers a and b.",
    inputFormat: "Two positive integers a and b separated by space.",
    outputFormat: "Two integers: GCD LCM.",
    constraints: "1 <= a, b <= 10^4",
    sampleInput: "12 18",
    expectedOutput: "6 36",
    sampleOutput: "6 36",
    sampleExplanation: "GCD(12, 18) = 6 and LCM(12, 18) = (12 * 18) / 6 = 36.",
    functionSignature: "public static int[] gcdAndLcm(int a, int b)",
    lockedHeader: "import java.util.*;\n\nclass Solution {",
    lockedFooter: "}\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        int a = sc.nextInt();\n        int b = sc.nextInt();\n        int[] ans = Solution.gcdAndLcm(a, b);\n        System.out.println(ans[0] + \" \" + ans[1]);\n    }\n}",
    hints: ["Compute GCD with Euclidean algorithm: while (b != 0) { int t = a % b; a = b; b = t; }", "Compute LCM safely as (a / gcd) * b."],
    publicTestCases: [
      { id: "j-gcd-pub-1", stdin: "12 18", displayInput: "a = 12, b = 18", expectedOutput: "6 36", explanation: "GCD=6, LCM=36" },
      { id: "j-gcd-pub-2", stdin: "7 13", displayInput: "a = 7, b = 13", expectedOutput: "1 91", explanation: "Coprime numbers have GCD 1." }
    ],
    starterCode: `    public static int[] gcdAndLcm(int a, int b) {
        // Write your code here
        return new int[]{0, 0};
    }`
  },
  {
    id: "java-merge-sorted-arrays",
    title: "Merge Two Sorted Arrays",
    language: "Java",
    languageId: "java",
    topicId: "java-arrays",
    topicName: "Arrays",
    difficulty: "Easy",
    marks: 5,
    driverMode: "function",
    description:
      "Given two non-decreasing sorted integer arrays `a` and `b`, return a single sorted `int[]` containing all elements from both arrays (preserving duplicates).",
    inputFormat: "Line 1: n (size of a)\nLine 2: n integers (if n > 0)\nLine 3: m (size of b)\nLine 4: m integers (if m > 0)",
    outputFormat: "Merged sorted elements separated by spaces, or EMPTY if both arrays are empty.",
    constraints: "0 <= n, m <= 10^4, -10^5 <= values <= 10^5",
    sampleInput: "3\n1 3 5\n3\n2 4 6",
    expectedOutput: "1 2 3 4 5 6",
    sampleOutput: "1 2 3 4 5 6",
    sampleExplanation: "Interleave elements using two index pointers i and j.",
    functionSignature: "public static int[] mergeSortedArrays(int[] a, int[] b)",
    lockedHeader: "import java.util.*;\n\nclass Solution {",
    lockedFooter: "}\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        int n = sc.hasNextInt() ? sc.nextInt() : 0;\n        int[] a = new int[n];\n        for (int i = 0; i < n; i++) a[i] = sc.nextInt();\n        int m = sc.hasNextInt() ? sc.nextInt() : 0;\n        int[] b = new int[m];\n        for (int i = 0; i < m; i++) b[i] = sc.nextInt();\n        int[] res = Solution.mergeSortedArrays(a, b);\n        if (res.length == 0) System.out.println(\"EMPTY\");\n        else {\n            StringBuilder sb = new StringBuilder();\n            for (int i = 0; i < res.length; i++) sb.append(i > 0 ? \" \" : \"\").append(res[i]);\n            System.out.println(sb.toString());\n        }\n    }\n}",
    hints: ["Compare a[i] and b[j] while both pointers are within bounds, then copy remaining elements."],
    publicTestCases: [
      { id: "j-msa-pub-1", stdin: "3\n1 3 5\n3\n2 4 6", displayInput: "a=[1,3,5], b=[2,4,6]", expectedOutput: "1 2 3 4 5 6", explanation: "Sorted merge." },
      { id: "j-msa-pub-2", stdin: "2\n-5 2\n3\n-3 0 2", displayInput: "a=[-5,2], b=[-3,0,2]", expectedOutput: "-5 -3 0 2 2", explanation: "Handles negatives and duplicates." }
    ],
    starterCode: `    public static int[] mergeSortedArrays(int[] a, int[] b) {
        // Write your code here
        return new int[0];
    }`
  },
  {
    id: "java-reverse-string-fn",
    title: "Reverse a String",
    language: "Java",
    languageId: "java",
    topicId: "java-strings",
    topicName: "Strings",
    difficulty: "Easy",
    marks: 5,
    driverMode: "function",
    description:
      "Implement `reverseString(String s)` to return the reversed version of the given string without printing directly inside the method.",
    inputFormat: "A single line string s (possibly empty).",
    outputFormat: "Reversed string (or EMPTY if length is 0).",
    constraints: "0 <= s.length() <= 10^4",
    sampleInput: "Chitkara",
    expectedOutput: "araktihC",
    sampleOutput: "araktihC",
    sampleExplanation: "Reverse characters from right to left.",
    functionSignature: "public static String reverseString(String s)",
    lockedHeader: "import java.util.*;\n\nclass Solution {",
    lockedFooter: "}\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        String s = sc.hasNextLine() ? sc.nextLine() : \"\";\n        String res = Solution.reverseString(s);\n        System.out.println(res.isEmpty() ? \"EMPTY\" : res);\n    }\n}",
    hints: ["Convert to char[] and swap with two pointers, or use StringBuilder."],
    publicTestCases: [
      { id: "j-rs-pub-1", stdin: "Chitkara", displayInput: "\"Chitkara\"", expectedOutput: "araktihC", explanation: "Reverses all characters." },
      { id: "j-rs-pub-2", stdin: "Java 17", displayInput: "\"Java 17\"", expectedOutput: "71 avaJ", explanation: "Spaces and digits are preserved in reverse order." }
    ],
    starterCode: `    public static String reverseString(String s) {
        // Write your code here
        return "";
    }`
  },
  {
    id: "java-check-palindrome",
    title: "Check Palindrome",
    language: "Java",
    languageId: "java",
    topicId: "java-strings",
    topicName: "Strings",
    difficulty: "Easy",
    marks: 5,
    driverMode: "function",
    description:
      "Implement `isPalindrome(String s)` to determine whether string `s` is a palindrome after converting uppercase letters to lowercase and ignoring all non-alphanumeric characters.",
    inputFormat: "A single line string s.",
    outputFormat: "true or false",
    constraints: "0 <= s.length() <= 10^4",
    sampleInput: "A man, a plan, a canal: Panama",
    expectedOutput: "true",
    sampleOutput: "true",
    sampleExplanation: "Cleaned string is 'amanaplanacanalpanama', which reads identically forward and backward.",
    functionSignature: "public static boolean isPalindrome(String s)",
    lockedHeader: "import java.util.*;\n\nclass Solution {",
    lockedFooter: "}\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        String s = sc.hasNextLine() ? sc.nextLine() : \"\";\n        System.out.println(Solution.isPalindrome(s));\n    }\n}",
    hints: ["Use two pointers left and right with Character.isLetterOrDigit() and Character.toLowerCase()."],
    publicTestCases: [
      { id: "j-pal-pub-1", stdin: "A man, a plan, a canal: Panama", displayInput: "\"A man, a plan, a canal: Panama\"", expectedOutput: "true", explanation: "Ignores punctuation and case." },
      { id: "j-pal-pub-2", stdin: "CodeForge", displayInput: "\"CodeForge\"", expectedOutput: "false", explanation: "Not a palindrome." }
    ],
    starterCode: `    public static boolean isPalindrome(String s) {
        // Write your code here
        return false;
    }`
  },
  {
    id: "java-first-non-repeating-char",
    title: "First Non-Repeating Character",
    language: "Java",
    languageId: "java",
    topicId: "java-strings",
    topicName: "Strings",
    difficulty: "Medium",
    marks: 5,
    driverMode: "function",
    description:
      "Given a string `s`, return the first character that appears exactly once in `s`. If every character repeats or the string is empty, return `'_'`.",
    inputFormat: "A single line string s.",
    outputFormat: "A single character (or _ if none exists).",
    constraints: "0 <= s.length() <= 10^5",
    sampleInput: "swiss",
    expectedOutput: "w",
    sampleOutput: "w",
    sampleExplanation: "'s' repeats 3 times; 'w' appears once and comes before 'i'.",
    functionSignature: "public static char firstNonRepeatingChar(String s)",
    lockedHeader: "import java.util.*;\n\nclass Solution {",
    lockedFooter: "}\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        String s = sc.hasNextLine() ? sc.nextLine() : \"\";\n        System.out.println(Solution.firstNonRepeatingChar(s));\n    }\n}",
    hints: ["Count frequencies in a LinkedHashMap<Character, Integer> or int[256] array, then scan s from index 0."],
    publicTestCases: [
      { id: "j-fnr-pub-1", stdin: "swiss", displayInput: "\"swiss\"", expectedOutput: "w", explanation: "'w' is the first unique character." },
      { id: "j-fnr-pub-2", stdin: "aabbcc", displayInput: "\"aabbcc\"", expectedOutput: "_", explanation: "No non-repeating character exists." }
    ],
    starterCode: `    public static char firstNonRepeatingChar(String s) {
        // Write your code here
        return '_';
    }`
  },
  {
    id: "java-binary-search",
    title: "Binary Search in Sorted Array",
    language: "Java",
    languageId: "java",
    topicId: "java-searching",
    topicName: "Searching",
    difficulty: "Easy",
    marks: 5,
    driverMode: "function",
    description:
      "Given a strictly ascending sorted array `arr` and an integer `target`, implement binary search to return the 0-based index of `target`, or `-1` if not found.",
    inputFormat: "Line 1: n target\nLine 2: n sorted integers",
    outputFormat: "0-based index or -1.",
    constraints: "0 <= n <= 10^5, O(log n) expected.",
    sampleInput: "6 15\n2 5 8 15 23 40",
    expectedOutput: "3",
    sampleOutput: "3",
    sampleExplanation: "15 is located at index 3.",
    functionSignature: "public static int binarySearch(int[] arr, int target)",
    lockedHeader: "import java.util.*;\n\nclass Solution {",
    lockedFooter: "}\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        int n = sc.nextInt();\n        int target = sc.nextInt();\n        int[] arr = new int[n];\n        for (int i = 0; i < n; i++) arr[i] = sc.nextInt();\n        System.out.println(Solution.binarySearch(arr, target));\n    }\n}",
    hints: ["Use mid = low + (high - low) / 2 to avoid integer overflow."],
    publicTestCases: [
      { id: "j-bs-pub-1", stdin: "6 15\n2 5 8 15 23 40", displayInput: "arr=[2,5,8,15,23,40], target=15", expectedOutput: "3", explanation: "Found at index 3." },
      { id: "j-bs-pub-2", stdin: "4 10\n1 3 5 7", displayInput: "arr=[1,3,5,7], target=10", expectedOutput: "-1", explanation: "Target absent." }
    ],
    starterCode: `    public static int binarySearch(int[] arr, int target) {
        // Write your code here
        return -1;
    }`
  },
  {
    id: "java-bubble-sort-swaps",
    title: "Sort Array and Count Swaps",
    language: "Java",
    languageId: "java",
    topicId: "java-sorting",
    topicName: "Sorting",
    difficulty: "Easy",
    marks: 5,
    driverMode: "function",
    description:
      "Sort the array `arr` in ascending order using Bubble Sort and return the total number of adjacent swaps performed.",
    inputFormat: "Line 1: n\nLine 2: n integers",
    outputFormat: "Total swap count.",
    constraints: "0 <= n <= 1000",
    sampleInput: "4\n4 3 1 2",
    expectedOutput: "5",
    sampleOutput: "5",
    sampleExplanation: "Inversions (4,3), (4,1), (4,2), (3,1), (3,2) result in 5 swaps.",
    functionSignature: "public static int countBubbleSwaps(int[] arr)",
    lockedHeader: "import java.util.*;\n\nclass Solution {",
    lockedFooter: "}\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        int n = sc.hasNextInt() ? sc.nextInt() : 0;\n        int[] arr = new int[n];\n        for (int i = 0; i < n; i++) arr[i] = sc.nextInt();\n        System.out.println(Solution.countBubbleSwaps(arr));\n    }\n}",
    hints: ["Increment swap counter whenever arr[j] > arr[j + 1] and swap them."],
    publicTestCases: [
      { id: "j-bsw-pub-1", stdin: "4\n4 3 1 2", displayInput: "arr=[4,3,1,2]", expectedOutput: "5", explanation: "5 swaps needed." },
      { id: "j-bsw-pub-2", stdin: "4\n1 2 3 4", displayInput: "arr=[1,2,3,4]", expectedOutput: "0", explanation: "Already sorted." }
    ],
    starterCode: `    public static int countBubbleSwaps(int[] arr) {
        // Write your code here
        return 0;
    }`
  },
  {
    id: "java-recursive-fibonacci",
    title: "Nth Fibonacci Number Using Recursion",
    language: "Java",
    languageId: "java",
    topicId: "java-recursion",
    topicName: "Recursion",
    difficulty: "Easy",
    marks: 5,
    driverMode: "function",
    description:
      "Implement `fibonacci(int n)` where F(0) = 0, F(1) = 1, and F(n) = F(n - 1) + F(n - 2) for n >= 2. Use recursion (with memoization for larger n).",
    inputFormat: "Single integer n.",
    outputFormat: "Long value of F(n).",
    constraints: "0 <= n <= 40",
    sampleInput: "7",
    expectedOutput: "13",
    sampleOutput: "13",
    sampleExplanation: "Sequence: 0, 1, 1, 2, 3, 5, 8, 13.",
    functionSignature: "public static long fibonacci(int n)",
    lockedHeader: "import java.util.*;\n\nclass Solution {",
    lockedFooter: "}\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        int n = sc.nextInt();\n        System.out.println(Solution.fibonacci(n));\n    }\n}",
    hints: ["Base cases: if (n <= 1) return n; use a memo array long[] to avoid exponential TLE for n up to 40."],
    publicTestCases: [
      { id: "j-fib-pub-1", stdin: "7", displayInput: "n = 7", expectedOutput: "13", explanation: "7th Fibonacci number is 13." },
      { id: "j-fib-pub-2", stdin: "0", displayInput: "n = 0", expectedOutput: "0", explanation: "Base case F(0) = 0." }
    ],
    starterCode: `    public static long fibonacci(int n) {
        // Write your code here
        return 0;
    }`
  },
  {
    id: "java-move-zeroes",
    title: "Move Zeroes",
    language: "Java",
    languageId: "java",
    topicId: "java-two-pointers",
    topicName: "Two Pointers",
    difficulty: "Easy",
    marks: 5,
    driverMode: "function",
    description:
      "Given an integer array `nums`, move all `0`s to the end while maintaining the relative order of all non-zero elements, and return the resulting array.",
    inputFormat: "Line 1: n\nLine 2: n integers",
    outputFormat: "Space-separated elements (or EMPTY if n == 0).",
    constraints: "0 <= n <= 10^4",
    sampleInput: "5\n0 1 0 3 12",
    expectedOutput: "1 3 12 0 0",
    sampleOutput: "1 3 12 0 0",
    sampleExplanation: "Non-zero order [1, 3, 12] preserved, zeroes moved to the end.",
    functionSignature: "public static int[] moveZeroes(int[] nums)",
    lockedHeader: "import java.util.*;\n\nclass Solution {",
    lockedFooter: "}\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        int n = sc.hasNextInt() ? sc.nextInt() : 0;\n        int[] nums = new int[n];\n        for (int i = 0; i < n; i++) nums[i] = sc.nextInt();\n        int[] res = Solution.moveZeroes(nums);\n        if (res.length == 0) System.out.println(\"EMPTY\");\n        else {\n            StringBuilder sb = new StringBuilder();\n            for (int i = 0; i < res.length; i++) sb.append(i > 0 ? \" \" : \"\").append(res[i]);\n            System.out.println(sb.toString());\n        }\n    }\n}",
    hints: ["Keep a writeIdx pointer at 0; copy non-zero elements forward, then fill remaining positions with 0."],
    publicTestCases: [
      { id: "j-mz-pub-1", stdin: "5\n0 1 0 3 12", displayInput: "nums = [0, 1, 0, 3, 12]", expectedOutput: "1 3 12 0 0", explanation: "All zeroes shifted right." },
      { id: "j-mz-pub-2", stdin: "4\n0 -2 0 5", displayInput: "nums = [0, -2, 0, 5]", expectedOutput: "-2 5 0 0", explanation: "Negative values stay in relative order." }
    ],
    starterCode: `    public static int[] moveZeroes(int[] nums) {
        // Write your code here
        return nums;
    }`
  },
  {
    id: "java-intersection-three-sorted",
    title: "Intersection of Three Sorted Arrays",
    language: "Java",
    languageId: "java",
    topicId: "java-two-pointers",
    topicName: "Two Pointers",
    difficulty: "Medium",
    marks: 10,
    driverMode: "function",
    description:
      "Given three sorted integer arrays `a`, `b`, and `c` (may contain duplicates), return a sorted `ArrayList<Integer>` of unique elements present in all three arrays using three pointers.",
    inputFormat: "Three pairs of (size, elements) lines.",
    outputFormat: "Common unique sorted elements separated by space, or EMPTY.",
    constraints: "0 <= lengths <= 10^4",
    sampleInput: "5\n1 5 10 20 40\n5\n6 7 20 80 100\n6\n3 4 15 20 30 70",
    expectedOutput: "20",
    sampleOutput: "20",
    sampleExplanation: "Only 20 appears in all three arrays.",
    functionSignature: "public static ArrayList<Integer> commonInThreeSorted(int[] a, int[] b, int[] c)",
    lockedHeader: "import java.util.*;\n\nclass Solution {",
    lockedFooter: "}\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        int n1 = sc.nextInt(); int[] a = new int[n1]; for (int i = 0; i < n1; i++) a[i] = sc.nextInt();\n        int n2 = sc.nextInt(); int[] b = new int[n2]; for (int i = 0; i < n2; i++) b[i] = sc.nextInt();\n        int n3 = sc.nextInt(); int[] c = new int[n3]; for (int i = 0; i < n3; i++) c[i] = sc.nextInt();\n        ArrayList<Integer> res = Solution.commonInThreeSorted(a, b, c);\n        if (res.isEmpty()) System.out.println(\"EMPTY\");\n        else {\n            StringBuilder sb = new StringBuilder();\n            for (int i = 0; i < res.size(); i++) sb.append(i > 0 ? \" \" : \"\").append(res.get(i));\n            System.out.println(sb.toString());\n        }\n    }\n}",
    hints: ["Advance whichever pointer points to the smallest of a[i], b[j], c[k]. Avoid adding duplicates when res.isEmpty() || res.get(res.size()-1) != a[i]."],
    publicTestCases: [
      { id: "j-i3-pub-1", stdin: "5\n1 5 10 20 40\n5\n6 7 20 80 100\n6\n3 4 15 20 30 70", displayInput: "[1,5,10,20,40], [6,7,20,80,100], [3,4,15,20,30,70]", expectedOutput: "20", explanation: "20 is common to all three." },
      { id: "j-i3-pub-2", stdin: "4\n1 2 2 3\n4\n2 2 3 4\n3\n2 2 5", displayInput: "[1,2,2,3], [2,2,3,4], [2,2,5]", expectedOutput: "2", explanation: "Returns unique common element 2." }
    ],
    starterCode: `    public static ArrayList<Integer> commonInThreeSorted(int[] a, int[] b, int[] c) {
        // Write your code here
        return new ArrayList<>();
    }`
  },
  {
    id: "java-longest-substring-unique",
    title: "Longest Substring Without Repeating Characters",
    language: "Java",
    languageId: "java",
    topicId: "java-sliding-window",
    topicName: "Sliding Window",
    difficulty: "Medium",
    marks: 10,
    driverMode: "function",
    description:
      "Given a string `s`, find and return the length of the longest contiguous substring without any repeating characters.",
    inputFormat: "A single line string s.",
    outputFormat: "Integer representing maximum unique-character window length.",
    constraints: "0 <= s.length() <= 5 * 10^4",
    sampleInput: "abcabcbb",
    expectedOutput: "3",
    sampleOutput: "3",
    sampleExplanation: "The answer is 'abc', with length 3.",
    functionSignature: "public static int lengthOfLongestSubstring(String s)",
    lockedHeader: "import java.util.*;\n\nclass Solution {",
    lockedFooter: "}\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        String s = sc.hasNextLine() ? sc.nextLine() : \"\";\n        System.out.println(Solution.lengthOfLongestSubstring(s));\n    }\n}",
    hints: ["Maintain a sliding window [left..right] with a HashMap<Character, Integer> storing each character's last seen index."],
    publicTestCases: [
      { id: "j-lsw-pub-1", stdin: "abcabcbb", displayInput: "\"abcabcbb\"", expectedOutput: "3", explanation: "'abc' has length 3." },
      { id: "j-lsw-pub-2", stdin: "pwwkew", displayInput: "\"pwwkew\"", expectedOutput: "3", explanation: "'wke' has length 3." }
    ],
    starterCode: `    public static int lengthOfLongestSubstring(String s) {
        // Write your code here
        return 0;
    }`
  },
  {
    id: "java-student-class-objects",
    title: "Student Class and Objects",
    language: "Java",
    languageId: "java",
    topicId: "java-classes-objects",
    topicName: "Classes and Objects",
    difficulty: "Easy",
    marks: 5,
    driverMode: "oop",
    description:
      "Design a `Student` class with fields `name` (String), `rollNo` (int), and `marks` (int). Implement `setDetails(String name, int rollNo, int marks)`, `getGrade()` returning `'A'` (>=90), `'B'` (>=75), `'C'` (>=50), else `'F'`, and `getSummary()` returning `\"Name (RollNo): Marks - Grade\"`.",
    inputFormat: "Name (single token), rollNo (int), marks (int).",
    outputFormat: "Formatted summary string from student.getSummary().",
    constraints: "0 <= marks <= 100",
    sampleInput: "Aarav 101 88",
    expectedOutput: "Aarav (101): 88 - B",
    sampleOutput: "Aarav (101): 88 - B",
    sampleExplanation: "88 falls in [75, 89], so grade is B.",
    functionSignature: "class Student { void setDetails(...); char getGrade(); String getSummary(); }",
    lockedHeader: "import java.util.*;\n",
    lockedFooter: "\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        String name = sc.next();\n        int roll = sc.nextInt();\n        int marks = sc.nextInt();\n        Student s = new Student();\n        s.setDetails(name, roll, marks);\n        System.out.println(s.getSummary());\n    }\n}",
    hints: ["Assign instance fields using this.name = name; etc. Return formatted String in getSummary()."],
    publicTestCases: [
      { id: "j-stu-pub-1", stdin: "Aarav 101 88", displayInput: "name=Aarav, roll=101, marks=88", expectedOutput: "Aarav (101): 88 - B", explanation: "Grade B for 88 marks." },
      { id: "j-stu-pub-2", stdin: "Diya 205 94", displayInput: "name=Diya, roll=205, marks=94", expectedOutput: "Diya (205): 94 - A", explanation: "Grade A for 94 marks." }
    ],
    starterCode: `class Student {
    private String name;
    private int rollNo;
    private int marks;

    public void setDetails(String name, int rollNo, int marks) {
        // Write your code here
    }

    public char getGrade() {
        // Write your code here
        return 'F';
    }

    public String getSummary() {
        // Format: "Name (RollNo): Marks - Grade"
        return "";
    }
}`
  },
  {
    id: "java-constructor-bank-account",
    title: "Constructor-Based Bank Account",
    language: "Java",
    languageId: "java",
    topicId: "java-constructors",
    topicName: "Constructors",
    difficulty: "Easy",
    marks: 5,
    driverMode: "oop",
    description:
      "Implement a `BankAccount` class with constructor `BankAccount(String holder, int initialBalance)` (if initialBalance < 0, clamp to 0), `deposit(int amount)` (adds only if amount > 0), `withdraw(int amount)` (deducts only if amount > 0 && amount <= balance), and `getBalance()`.",
    inputFormat: "Line 1: holder initialBalance\nLine 2: depositAmount withdrawAmount",
    outputFormat: "holder:finalBalance",
    constraints: "Amounts fit in int.",
    sampleInput: "Rohan 1000\n500 300",
    expectedOutput: "Rohan:1200",
    sampleOutput: "Rohan:1200",
    sampleExplanation: "Start 1000 -> +500 = 1500 -> -300 = 1200.",
    functionSignature: "class BankAccount { BankAccount(String holder, int initialBalance); ... }",
    lockedHeader: "import java.util.*;\n",
    lockedFooter: "\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        String holder = sc.next();\n        int init = sc.nextInt();\n        int dep = sc.nextInt();\n        int wd = sc.nextInt();\n        BankAccount acc = new BankAccount(holder, init);\n        acc.deposit(dep);\n        acc.withdraw(wd);\n        System.out.println(acc.getHolder() + \":\" + acc.getBalance());\n    }\n}",
    hints: ["Validate negative initial balance in constructor and overdraft in withdraw()."],
    publicTestCases: [
      { id: "j-ba-pub-1", stdin: "Rohan 1000\n500 300", displayInput: "holder=Rohan, init=1000, dep=500, wd=300", expectedOutput: "Rohan:1200", explanation: "1000 + 500 - 300 = 1200" },
      { id: "j-ba-pub-2", stdin: "Meera 500\n100 900", displayInput: "holder=Meera, init=500, dep=100, wd=900", expectedOutput: "Meera:600", explanation: "Overdraft withdraw 900 rejected, balance remains 600." }
    ],
    starterCode: `class BankAccount {
    private String holder;
    private int balance;

    public BankAccount(String holder, int initialBalance) {
        // Write your code here
    }

    public void deposit(int amount) {
        // Write your code here
    }

    public void withdraw(int amount) {
        // Write your code here
    }

    public String getHolder() {
        return holder;
    }

    public int getBalance() {
        return balance;
    }
}`
  },
  {
    id: "java-encapsulation-temperature",
    title: "Encapsulation: Validated Thermostat",
    language: "Java",
    languageId: "java",
    topicId: "java-encapsulation",
    topicName: "Encapsulation",
    difficulty: "Easy",
    marks: 5,
    driverMode: "oop",
    description:
      "Create an encapsulated `Thermostat` class with a private field `temperature` (default 22). `setTemperature(int t)` must accept values only in `[16, 30]`; out-of-range values are ignored and keep the previous valid temperature. Implement `getTemperature()`.",
    inputFormat: "Line 1: k (number of updates)\nLine 2: k integers",
    outputFormat: "Final valid temperature.",
    constraints: "0 <= k <= 50",
    sampleInput: "3\n25 40 18",
    expectedOutput: "18",
    sampleOutput: "18",
    sampleExplanation: "25 accepted -> 40 ignored (stays 25) -> 18 accepted.",
    functionSignature: "class Thermostat { public void setTemperature(int t); public int getTemperature(); }",
    lockedHeader: "import java.util.*;\n",
    lockedFooter: "\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        int k = sc.nextInt();\n        Thermostat th = new Thermostat();\n        for (int i = 0; i < k; i++) th.setTemperature(sc.nextInt());\n        System.out.println(th.getTemperature());\n    }\n}",
    hints: ["Keep temperature private and enforce 16 <= t && t <= 30 inside setTemperature."],
    publicTestCases: [
      { id: "j-enc-pub-1", stdin: "3\n25 40 18", displayInput: "updates=[25, 40, 18]", expectedOutput: "18", explanation: "40 rejected; final is 18." },
      { id: "j-enc-pub-2", stdin: "2\n10 35", displayInput: "updates=[10, 35]", expectedOutput: "22", explanation: "Both invalid; retains default 22." }
    ],
    starterCode: `class Thermostat {
    private int temperature = 22;

    public void setTemperature(int t) {
        // Write your code here
    }

    public int getTemperature() {
        return temperature;
    }
}`
  },
  {
    id: "java-inheritance-employee",
    title: "Inheritance: Employee and Manager",
    language: "Java",
    languageId: "java",
    topicId: "java-inheritance",
    topicName: "Inheritance",
    difficulty: "Medium",
    marks: 5,
    driverMode: "oop",
    description:
      "Given base class `Employee` with `name` and `baseSalary`, create subclass `Manager extends Employee` that adds `bonus` (int), invokes `super(name, baseSalary)`, and overrides `getTotalSalary()` to return `baseSalary + bonus`.",
    inputFormat: "name baseSalary bonus",
    outputFormat: "name:totalSalary",
    constraints: "baseSalary, bonus >= 0",
    sampleInput: "Kabir 50000 12000",
    expectedOutput: "Kabir:62000",
    sampleOutput: "Kabir:62000",
    sampleExplanation: "50000 + 12000 = 62000.",
    functionSignature: "class Manager extends Employee",
    lockedHeader: "import java.util.*;\n\nclass Employee {\n    protected String name;\n    protected int baseSalary;\n    public Employee(String name, int baseSalary) {\n        this.name = name;\n        this.baseSalary = baseSalary;\n    }\n    public String getName() { return name; }\n    public int getTotalSalary() { return baseSalary; }\n}\n",
    lockedFooter: "\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        String name = sc.next();\n        int base = sc.nextInt();\n        int bonus = sc.nextInt();\n        Employee emp = new Manager(name, base, bonus);\n        System.out.println(emp.getName() + \":\" + emp.getTotalSalary());\n    }\n}",
    hints: ["Call super(name, baseSalary) as the first statement in Manager's constructor and override getTotalSalary()."],
    publicTestCases: [
      { id: "j-inh-pub-1", stdin: "Kabir 50000 12000", displayInput: "Kabir, base=50000, bonus=12000", expectedOutput: "Kabir:62000", explanation: "Inherited name and overridden salary." },
      { id: "j-inh-pub-2", stdin: "Ananya 45000 0", displayInput: "Ananya, base=45000, bonus=0", expectedOutput: "Ananya:45000", explanation: "Zero bonus returns base salary." }
    ],
    starterCode: `class Manager extends Employee {
    private int bonus;

    public Manager(String name, int baseSalary, int bonus) {
        super(name, baseSalary);
        // Write your code here
    }

    @Override
    public int getTotalSalary() {
        // Write your code here
        return 0;
    }
}`
  },
  {
    id: "java-polymorphism-discount",
    title: "Polymorphism: Method Overriding Discount",
    language: "Java",
    languageId: "java",
    topicId: "java-polymorphism",
    topicName: "Polymorphism",
    difficulty: "Medium",
    marks: 5,
    driverMode: "oop",
    description:
      "Given base class `PricingPlan` with `applyDiscount(int price)` (returns original price), implement `StudentPlan extends PricingPlan` (20% off using integer arithmetic: `price * 80 / 100`) and `FestivalPlan extends PricingPlan` (flat 150 off, minimum 0).",
    inputFormat: "planType (STUDENT or FESTIVAL) and integer price.",
    outputFormat: "Discounted integer price via polymorphic PricingPlan reference.",
    constraints: "0 <= price <= 10^6",
    sampleInput: "STUDENT 1000",
    expectedOutput: "800",
    sampleOutput: "800",
    sampleExplanation: "1000 * 80 / 100 = 800.",
    functionSignature: "class StudentPlan extends PricingPlan / class FestivalPlan extends PricingPlan",
    lockedHeader: "import java.util.*;\n\nclass PricingPlan {\n    public int applyDiscount(int price) { return price; }\n}\n",
    lockedFooter: "\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        String type = sc.next();\n        int price = sc.nextInt();\n        PricingPlan plan = type.equals(\"STUDENT\") ? new StudentPlan() : new FestivalPlan();\n        System.out.println(plan.applyDiscount(price));\n    }\n}",
    hints: ["Override applyDiscount(int price) in both subclasses and clamp FestivalPlan at Math.max(0, price - 150)."],
    publicTestCases: [
      { id: "j-poly-pub-1", stdin: "STUDENT 1000", displayInput: "plan=STUDENT, price=1000", expectedOutput: "800", explanation: "20% student discount." },
      { id: "j-poly-pub-2", stdin: "FESTIVAL 100", displayInput: "plan=FESTIVAL, price=100", expectedOutput: "0", explanation: "Flat 150 off clamped to 0." }
    ],
    starterCode: `class StudentPlan extends PricingPlan {
    @Override
    public int applyDiscount(int price) {
        // Write your code here
        return price;
    }
}

class FestivalPlan extends PricingPlan {
    @Override
    public int applyDiscount(int price) {
        // Write your code here
        return price;
    }
}`
  },
  {
    id: "java-abstract-class-shape",
    title: "Abstract Class: Shape Area Calculator",
    language: "Java",
    languageId: "java",
    topicId: "java-abstract-classes",
    topicName: "Abstract Classes",
    difficulty: "Medium",
    marks: 5,
    driverMode: "oop",
    description:
      "Given abstract class `Shape` with abstract method `int area()`, implement concrete subclasses `RectangleShape(int width, int height)` and `SquareShape(int side)` extending `Shape`.",
    inputFormat: "shapeType (RECT or SQUARE) followed by dimensions.",
    outputFormat: "Calculated integer area.",
    constraints: "0 <= dimensions <= 10^4",
    sampleInput: "RECT 7 9",
    expectedOutput: "63",
    sampleOutput: "63",
    sampleExplanation: "7 * 9 = 63.",
    functionSignature: "class RectangleShape extends Shape / class SquareShape extends Shape",
    lockedHeader: "import java.util.*;\n\nabstract class Shape {\n    public abstract int area();\n}\n",
    lockedFooter: "\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        String type = sc.next();\n        Shape s = type.equals(\"RECT\") ? new RectangleShape(sc.nextInt(), sc.nextInt()) : new SquareShape(sc.nextInt());\n        System.out.println(s.area());\n    }\n}",
    hints: ["Provide constructors storing dimensions and override public int area()."],
    publicTestCases: [
      { id: "j-abs-pub-1", stdin: "RECT 7 9", displayInput: "RECT width=7, height=9", expectedOutput: "63", explanation: "Rectangle area = 63." },
      { id: "j-abs-pub-2", stdin: "SQUARE 11", displayInput: "SQUARE side=11", expectedOutput: "121", explanation: "Square area = 121." }
    ],
    starterCode: `class RectangleShape extends Shape {
    private int width;
    private int height;

    public RectangleShape(int width, int height) {
        // Write your code here
    }

    @Override
    public int area() {
        return 0;
    }
}

class SquareShape extends Shape {
    private int side;

    public SquareShape(int side) {
        // Write your code here
    }

    @Override
    public int area() {
        return 0;
    }
}`
  },
  {
    id: "java-interface-payable",
    title: "Interface Implementation: Payable Invoice",
    language: "Java",
    languageId: "java",
    topicId: "java-interfaces",
    topicName: "Interfaces",
    difficulty: "Medium",
    marks: 5,
    driverMode: "oop",
    description:
      "Given interface `Payable` with `int getPayableAmount()`, implement `Invoice(int quantity, int unitPrice)` and `SalariedWorker(int monthlyPay)` both implementing `Payable`.",
    inputFormat: "Line 1: qty unitPrice\nLine 2: monthlyPay",
    outputFormat: "Sum of both Payable amounts.",
    constraints: "Non-negative integers.",
    sampleInput: "4 250\n15000",
    expectedOutput: "16000",
    sampleOutput: "16000",
    sampleExplanation: "(4 * 250) + 15000 = 16000.",
    functionSignature: "class Invoice implements Payable / class SalariedWorker implements Payable",
    lockedHeader: "import java.util.*;\n\ninterface Payable {\n    int getPayableAmount();\n}\n",
    lockedFooter: "\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        Payable p1 = new Invoice(sc.nextInt(), sc.nextInt());\n        Payable p2 = new SalariedWorker(sc.nextInt());\n        System.out.println(p1.getPayableAmount() + p2.getPayableAmount());\n    }\n}",
    hints: ["Implement getPayableAmount() in both classes as public int getPayableAmount()."],
    publicTestCases: [
      { id: "j-int-pub-1", stdin: "4 250\n15000", displayInput: "Invoice(4,250) + SalariedWorker(15000)", expectedOutput: "16000", explanation: "1000 + 15000 = 16000." },
      { id: "j-int-pub-2", stdin: "0 500\n12000", displayInput: "Invoice(0,500) + SalariedWorker(12000)", expectedOutput: "12000", explanation: "0 + 12000 = 12000." }
    ],
    starterCode: `class Invoice implements Payable {
    private int quantity;
    private int unitPrice;

    public Invoice(int quantity, int unitPrice) {
        // Write your code here
    }

    @Override
    public int getPayableAmount() {
        return 0;
    }
}

class SalariedWorker implements Payable {
    private int monthlyPay;

    public SalariedWorker(int monthlyPay) {
        // Write your code here
    }

    @Override
    public int getPayableAmount() {
        return 0;
    }
}`
  },
  {
    id: "java-exception-safe-divide",
    title: "Exception Handling: Safe Array Division",
    language: "Java",
    languageId: "java",
    topicId: "java-exception-handling",
    topicName: "Exception Handling",
    difficulty: "Medium",
    marks: 5,
    driverMode: "function",
    description:
      "Implement `safeDivide(int[] arr, int index, int divisor)` using `try-catch`: return `String.valueOf(arr[index] / divisor)` when valid, `\"INVALID_INDEX\"` on `ArrayIndexOutOfBoundsException`, and `\"DIVIDE_BY_ZERO\"` on `ArithmeticException`.",
    inputFormat: "Line 1: n index divisor\nLine 2: n integers",
    outputFormat: "Division result string or exact exception code.",
    constraints: "0 <= n <= 100",
    sampleInput: "3 1 5\n10 35 50",
    expectedOutput: "7",
    sampleOutput: "7",
    sampleExplanation: "arr[1] = 35, 35 / 5 = 7.",
    functionSignature: "public static String safeDivide(int[] arr, int index, int divisor)",
    lockedHeader: "import java.util.*;\n\nclass Solution {",
    lockedFooter: "}\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        int n = sc.nextInt();\n        int idx = sc.nextInt();\n        int div = sc.nextInt();\n        int[] arr = new int[n];\n        for (int i = 0; i < n; i++) arr[i] = sc.nextInt();\n        System.out.println(Solution.safeDivide(arr, idx, div));\n    }\n}",
    hints: ["Wrap arr[index] / divisor inside a try block with two catch clauses."],
    publicTestCases: [
      { id: "j-exc-pub-1", stdin: "3 1 5\n10 35 50", displayInput: "arr=[10,35,50], idx=1, div=5", expectedOutput: "7", explanation: "35 / 5 = 7." },
      { id: "j-exc-pub-2", stdin: "3 5 2\n10 20 30", displayInput: "arr=[10,20,30], idx=5, div=2", expectedOutput: "INVALID_INDEX", explanation: "Out-of-bounds index caught." }
    ],
    starterCode: `    public static String safeDivide(int[] arr, int index, int divisor) {
        // Write your code here using try-catch
        return "";
    }`
  }
];
