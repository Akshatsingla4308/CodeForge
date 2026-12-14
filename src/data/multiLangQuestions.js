// ==============================================================================
// Verified Multi-Language Topic Questions (Python, C++, C, JavaScript)
// ==============================================================================

export const MULTI_LANG_QUESTIONS = [
  {
    id: "py-word-freq",
    title: "Word Frequency Counter (Python)",
    language: "Python",
    languageId: "python",
    topicId: "python-dicts-sets",
    topicName: "Dictionaries & Sets",
    difficulty: "Easy",
    marks: 5,
    driverMode: "function",
    description:
      "Implement count_words(sentence) that returns a dictionary mapping each lowercase word to its count, printed sorted alphabetically by word as `word:count` pairs separated by spaces.",
    inputFormat: "A single line containing space-separated words.",
    outputFormat: "Sorted word:count pairs separated by single spaces, or EMPTY if blank.",
    constraints: "1 <= length of sentence <= 1000",
    sampleInput: "Java Python java code python",
    expectedOutput: "code:1 java:2 python:2",
    sampleOutput: "code:1 java:2 python:2",
    sampleExplanation: "Words are lowercased and counted: code(1), java(2), python(2).",
    functionSignature: "def count_words(sentence: str) -> dict:",
    lockedHeader: "# Locked driver imports\nimport sys\n",
    lockedFooter: "\n# Locked driver main\ns = sys.stdin.read().strip()\nres = count_words(s)\nif not res:\n    print('EMPTY')\nelse:\n    print(' '.join(f'{k}:{res[k]}' for k in sorted(res)))",
    hints: ["Use sentence.lower().split() and iterate into a dict."],
    publicTestCases: [
      { id: "py-wf-pub-1", stdin: "Java Python java code python", displayInput: "\"Java Python java code python\"", expectedOutput: "code:1 java:2 python:2", explanation: "Case-insensitive counting sorted by key." },
      { id: "py-wf-pub-2", stdin: "hello", displayInput: "\"hello\"", expectedOutput: "hello:1", explanation: "Single word input." }
    ],
    starterCode: `def count_words(sentence: str) -> dict:
    # Write your code here
    return {}`
  },
  {
    id: "cpp-two-sum-sorted",
    title: "Pair Sum Count (C++ STL)",
    language: "C++",
    languageId: "cpp",
    topicId: "cpp-stl-vectors",
    topicName: "STL Vectors & Maps",
    difficulty: "Medium",
    marks: 5,
    driverMode: "function",
    description:
      "Implement `bool hasPairWithSum(const vector<int>& nums, int target)` to determine whether two distinct indices i != j exist such that nums[i] + nums[j] == target.",
    inputFormat: "Line 1: n target\nLine 2: n space-separated integers",
    outputFormat: "YES or NO",
    constraints: "0 <= n <= 10000, -10^6 <= nums[i], target <= 10^6",
    sampleInput: "5 9\n2 7 11 15 1",
    expectedOutput: "YES",
    sampleOutput: "YES",
    sampleExplanation: "2 + 7 = 9.",
    functionSignature: "bool hasPairWithSum(const vector<int>& nums, int target)",
    lockedHeader: "#include <iostream>\n#include <vector>\n#include <unordered_set>\nusing namespace std;\n",
    lockedFooter: "\nint main() {\n    int n, target;\n    if (!(cin >> n >> target)) return 0;\n    vector<int> nums(n);\n    for (int i = 0; i < n; i++) cin >> nums[i];\n    cout << (hasPairWithSum(nums, target) ? \"YES\" : \"NO\") << endl;\n    return 0;\n}",
    hints: ["Store previously seen elements in an unordered_set<int> and check if (target - x) exists."],
    publicTestCases: [
      { id: "cpp-ps-pub-1", stdin: "5 9\n2 7 11 15 1", displayInput: "nums=[2,7,11,15,1], target=9", expectedOutput: "YES", explanation: "2 + 7 = 9." },
      { id: "cpp-ps-pub-2", stdin: "3 10\n5 1 2", displayInput: "nums=[5,1,2], target=10", expectedOutput: "NO", explanation: "Cannot reuse index 0 twice." }
    ],
    starterCode: `bool hasPairWithSum(const vector<int>& nums, int target) {
    // Write your code here
    return false;
}`
  },
  {
    id: "c-array-reverse",
    title: "Reverse Array In-Place (C)",
    language: "C",
    languageId: "c",
    topicId: "c-arrays-strings",
    topicName: "Arrays & Strings",
    difficulty: "Easy",
    marks: 5,
    driverMode: "function",
    description:
      "Write a C function `void reverseArray(int arr[], int n)` that reverses the elements of array `arr` in-place using pointers or two indices.",
    inputFormat: "Line 1: n\nLine 2: n integers",
    outputFormat: "Reversed array elements separated by spaces",
    constraints: "1 <= n <= 1000",
    sampleInput: "5\n10 20 30 40 50",
    expectedOutput: "50 40 30 20 10",
    sampleOutput: "50 40 30 20 10",
    sampleExplanation: "Swap symmetric elements from ends toward center.",
    functionSignature: "void reverseArray(int arr[], int n)",
    lockedHeader: "#include <stdio.h>\n",
    lockedFooter: "\nint main() {\n    int n;\n    if (scanf(\"%d\", &n) != 1) return 0;\n    int arr[1005];\n    for (int i = 0; i < n; i++) scanf(\"%d\", &arr[i]);\n    reverseArray(arr, n);\n    for (int i = 0; i < n; i++) printf(\"%s%d\", i ? \" \" : \"\", arr[i]);\n    printf(\"\\n\");\n    return 0;\n}",
    hints: ["Use left = 0 and right = n - 1, swap while left < right."],
    publicTestCases: [
      { id: "c-rev-pub-1", stdin: "5\n10 20 30 40 50", displayInput: "arr = [10, 20, 30, 40, 50]", expectedOutput: "50 40 30 20 10", explanation: "Array reversed." },
      { id: "c-rev-pub-2", stdin: "1\n99", displayInput: "arr = [99]", expectedOutput: "99", explanation: "Single element stays unchanged." }
    ],
    starterCode: `void reverseArray(int arr[], int n) {
    // Write your code here
}`
  },
  {
    id: "js-chunk-array",
    title: "Array Deduplicate & Sort (JavaScript)",
    language: "JavaScript",
    languageId: "javascript",
    topicId: "js-algorithms",
    topicName: "Arrays & Objects",
    difficulty: "Easy",
    marks: 5,
    driverMode: "function",
    description:
      "Implement `uniqueSorted(nums)` in JavaScript (ES6+) that returns a new array containing only unique numbers sorted in ascending numerical order.",
    inputFormat: "JSON array of integers on one line",
    outputFormat: "Space-separated sorted unique numbers, or EMPTY",
    constraints: "0 <= nums.length <= 1000",
    sampleInput: "[10, 2, 10, -5, 2, 1]",
    expectedOutput: "-5 1 2 10",
    sampleOutput: "-5 1 2 10",
    sampleExplanation: "Deduplicated and numerically sorted (remember JS Array.sort needs a numeric comparator!).",
    functionSignature: "function uniqueSorted(nums)",
    lockedHeader: "// Locked Node.js driver reads stdin JSON\n",
    lockedFooter: "\nconst fs = require('fs');\nconst input = JSON.parse(fs.readFileSync(0, 'utf8').trim() || '[]');\nconst out = uniqueSorted(input);\nconsole.log(out.length ? out.join(' ') : 'EMPTY');",
    hints: ["Use [...new Set(nums)].sort((a, b) => a - b)."],
    publicTestCases: [
      { id: "js-us-pub-1", stdin: "[10, 2, 10, -5, 2, 1]", displayInput: "[10, 2, 10, -5, 2, 1]", expectedOutput: "-5 1 2 10", explanation: "Sorts numerically including negatives." },
      { id: "js-us-pub-2", stdin: "[]", displayInput: "[]", expectedOutput: "EMPTY", explanation: "Empty input array." }
    ],
    starterCode: `function uniqueSorted(nums) {
  // Write your code here
  return [];
}`
  }
];
