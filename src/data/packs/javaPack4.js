// ==============================================================================
// Java Pack 4: Lists (+13), Sets (+13) & Maps (+14) = 40 Java Collections Qs
// ==============================================================================

import { buildJavaFnQuestion } from "./driverBuilders.js";

export const JAVA_PACK_4 = [
  // ---------------- 6. Lists (+13) ----------------
  buildJavaFnQuestion({
    id: "java-list-filter-odds",
    title: "Keep Odd Numbers in ArrayList Order",
    topicId: "java-lists",
    topicName: "Lists",
    subtopic: "ArrayList",
    difficulty: "Easy",
    marks: 5,
    description: "Given an ArrayList<Integer>, remove all even integers and return a new ArrayList preserving the relative order of odd values.",
    inputFormat: "Line 1: n\nLine 2: n integers",
    outputFormat: "Space-separated odd elements, or EMPTY.",
    constraints: "0 <= n <= 10^4",
    functionSignature: "public static ArrayList<Integer> filterOddNumbers(ArrayList<Integer> list)",
    starterCode: `    public static ArrayList<Integer> filterOddNumbers(ArrayList<Integer> list) {
        // Write your code here
        return new ArrayList<>();
    }`,
    params: [{ kind: "list<int>", var: "list" }],
    callExpr: "filterOddNumbers(list)",
    returnKind: "list<int>",
    hints: ["Check Math.abs(x % 2) == 1 (or (x & 1) != 0) so negative odds like -3 are kept."],
    publicTestCases: [
      { stdin: "6\n1 2 -3 4 5 0", displayInput: "[1, 2, -3, 4, 5, 0]", expectedOutput: "1 -3 5", explanation: "Even values including 0 and negatives are filtered." },
      { stdin: "3\n2 4 6", displayInput: "[2, 4, 6]", expectedOutput: "EMPTY", explanation: "All elements even." }
    ]
  }),
  buildJavaFnQuestion({
    id: "java-list-merge-sorted",
    title: "Merge Two Sorted Lists",
    topicId: "java-lists",
    topicName: "Lists",
    subtopic: "List Interface",
    difficulty: "Easy",
    marks: 5,
    description: "Merge two non-decreasing sorted ArrayLists `a` and `b` into one sorted ArrayList<Integer>.",
    inputFormat: "Line 1: n1 + n1 sorted ints\nLine 2: n2 + n2 sorted ints",
    outputFormat: "Space-separated merged list, or EMPTY.",
    constraints: "0 <= n1, n2 <= 10^4",
    functionSignature: "public static ArrayList<Integer> mergeSortedLists(ArrayList<Integer> a, ArrayList<Integer> b)",
    starterCode: `    public static ArrayList<Integer> mergeSortedLists(ArrayList<Integer> a, ArrayList<Integer> b) {
        // Write your code here
        return new ArrayList<>();
    }`,
    params: [{ kind: "list<int>", var: "a" }, { kind: "list<int>", var: "b" }],
    callExpr: "mergeSortedLists(a, b)",
    returnKind: "list<int>",
    hints: ["Two-pointer merge in O(n1 + n2)."],
    publicTestCases: [
      { stdin: "3\n1 4 7\n3\n2 3 8", displayInput: "[1,4,7] + [2,3,8]", expectedOutput: "1 2 3 4 7 8", explanation: "Merged keeping duplicates." },
      { stdin: "0\n2\n5 9", displayInput: "[] + [5,9]", expectedOutput: "5 9", explanation: "Empty first list." }
    ]
  }),
  buildJavaFnQuestion({
    id: "java-list-remove-consec-dups",
    title: "Collapse Consecutive Duplicate List Elements",
    topicId: "java-lists",
    topicName: "Lists",
    subtopic: "LinkedList",
    difficulty: "Easy",
    marks: 5,
    description: "Remove consecutive adjacent duplicate integers from list, keeping one copy per run.",
    inputFormat: "Line 1: n\nLine 2: n integers",
    outputFormat: "Space-separated compressed list, or EMPTY.",
    constraints: "0 <= n <= 10^4",
    functionSignature: "public static ArrayList<Integer> compressConsecutive(ArrayList<Integer> list)",
    starterCode: `    public static ArrayList<Integer> compressConsecutive(ArrayList<Integer> list) {
        // Write your code here
        return new ArrayList<>();
    }`,
    params: [{ kind: "list<int>", var: "list" }],
    callExpr: "compressConsecutive(list)",
    returnKind: "list<int>",
    hints: ["Use Objects.equals(out.get(out.size() - 1), cur) rather than == for boxed Integers."],
    publicTestCases: [
      { stdin: "7\n1 1 2 3 3 3 1", displayInput: "[1,1,2,3,3,3,1]", expectedOutput: "1 2 3 1", explanation: "Non-adjacent 1 remains." },
      { stdin: "3\n5 5 5", displayInput: "[5,5,5]", expectedOutput: "5", explanation: "All equal collapse to one 5." }
    ]
  }),
  buildJavaFnQuestion({
    id: "java-list-palindrome-check",
    title: "Check If Integer List Is Palindrome",
    topicId: "java-lists",
    topicName: "Lists",
    subtopic: "LinkedList",
    difficulty: "Easy",
    marks: 5,
    description: "Return true if list reads identically forwards and backwards, using safe boxed Integer comparison `.equals()`.",
    inputFormat: "Line 1: n\nLine 2: n integers",
    outputFormat: "true or false.",
    constraints: "0 <= n <= 10^4",
    functionSignature: "public static boolean isPalindromeList(ArrayList<Integer> list)",
    starterCode: `    public static boolean isPalindromeList(ArrayList<Integer> list) {
        // Write your code here
        return false;
    }`,
    params: [{ kind: "list<int>", var: "list" }],
    callExpr: "isPalindromeList(list)",
    returnKind: "bool",
    hints: ["Never compare Integer objects > 127 with ==; always use Objects.equals(a, b)."],
    publicTestCases: [
      { stdin: "5\n1000 200 300 200 1000", displayInput: "[1000,200,300,200,1000]", expectedOutput: "true", explanation: "Mirrors around 300 (note values > 127)." },
      { stdin: "2\n1 2", displayInput: "[1, 2]", expectedOutput: "false", explanation: "Not symmetric." }
    ]
  }),
  buildJavaFnQuestion({
    id: "java-list-partition-pivot",
    title: "Stable Partition List Around Target Pivot",
    topicId: "java-lists",
    topicName: "Lists",
    subtopic: "List Interface",
    difficulty: "Medium",
    marks: 5,
    description: "Partition list so elements strictly < pivot appear first, then elements == pivot, then elements > pivot, preserving relative order inside each group.",
    inputFormat: "Line 1: n\nLine 2: n integers\nLine 3: pivot",
    outputFormat: "Space-separated partitioned list, or EMPTY.",
    constraints: "0 <= n <= 10^4",
    functionSignature: "public static ArrayList<Integer> partitionPivot(ArrayList<Integer> list, int pivot)",
    starterCode: `    public static ArrayList<Integer> partitionPivot(ArrayList<Integer> list, int pivot) {
        // Write your code here
        return new ArrayList<>();
    }`,
    params: [{ kind: "list<int>", var: "list" }, { kind: "int", var: "pivot" }],
    callExpr: "partitionPivot(list, pivot)",
    returnKind: "list<int>",
    hints: ["Collect into three ArrayLists (less, equal, greater) and concatenate."],
    publicTestCases: [
      { stdin: "6\n9 12 3 5 14 10\n10", displayInput: "list=[9,12,3,5,14,10], pivot=10", expectedOutput: "9 3 5 10 12 14", explanation: "3-way stable partition." },
      { stdin: "3\n-5 -2 0\n-3", displayInput: "list=[-5,-2,0], pivot=-3", expectedOutput: "-5 -2 0", explanation: "-5 < -3." }
    ]
  }),
  buildJavaFnQuestion({
    id: "java-list-zigzag-merge",
    title: "Alternating Zigzag Merge of Two Lists",
    topicId: "java-lists",
    topicName: "Lists",
    subtopic: "ArrayList",
    difficulty: "Easy",
    marks: 5,
    description: "Combine two ArrayLists by alternating `[a0, b0, a1, b1, ...]` and appending leftover elements from whichever list is longer.",
    inputFormat: "Two lists (n + elements each)",
    outputFormat: "Space-separated interleaved integers, or EMPTY.",
    constraints: "0 <= n <= 10^4",
    functionSignature: "public static ArrayList<Integer> zigzagMerge(ArrayList<Integer> a, ArrayList<Integer> b)",
    starterCode: `    public static ArrayList<Integer> zigzagMerge(ArrayList<Integer> a, ArrayList<Integer> b) {
        // Write your code here
        return new ArrayList<>();
    }`,
    params: [{ kind: "list<int>", var: "a" }, { kind: "list<int>", var: "b" }],
    callExpr: "zigzagMerge(a, b)",
    returnKind: "list<int>",
    hints: ["Loop i up to Math.max(a.size(), b.size())."],
    publicTestCases: [
      { stdin: "2\n1 3\n4\n2 4 6 8", displayInput: "[1,3] & [2,4,6,8]", expectedOutput: "1 2 3 4 6 8", explanation: "Alternates then trails [6, 8]." },
      { stdin: "0\n0", expectedOutput: "EMPTY", displayInput: "both empty", explanation: "Empty result." }
    ]
  }),
  buildJavaFnQuestion({
    id: "java-list-majority-n3",
    title: "Elements Appearing More Than N/3 Times",
    topicId: "java-lists",
    topicName: "Lists",
    subtopic: "ArrayList",
    difficulty: "Medium",
    marks: 5,
    description: "Given ArrayList<Integer> list, return all distinct elements appearing strictly more than floor(n / 3) times, sorted ascending.",
    inputFormat: "Line 1: n\nLine 2: n integers",
    outputFormat: "Space-separated sorted winners, or EMPTY.",
    constraints: "0 <= n <= 10^4",
    functionSignature: "public static ArrayList<Integer> majorityElementsN3(ArrayList<Integer> list)",
    starterCode: `    public static ArrayList<Integer> majorityElementsN3(ArrayList<Integer> list) {
        // Write your code here
        return new ArrayList<>();
    }`,
    params: [{ kind: "list<int>", var: "list" }],
    callExpr: "majorityElementsN3(list)",
    returnKind: "list<int>",
    hints: ["Extended Boyer-Moore tracks at most 2 candidates, verified in pass 2 and sorted."],
    publicTestCases: [
      { stdin: "8\n1 1 1 3 3 2 2 2", displayInput: "[1,1,1,3,3,2,2,2]", expectedOutput: "1 2", explanation: "Both 1 and 2 appear 3 times > 8/3." },
      { stdin: "3\n1 2 3", displayInput: "[1,2,3]", expectedOutput: "EMPTY", explanation: "Threshold > 1." }
    ]
  }),
  buildJavaFnQuestion({
    id: "java-list-all-disappeared-1n",
    title: "Find All Missing Numbers in 1..N",
    topicId: "java-lists",
    topicName: "Lists",
    subtopic: "ArrayList",
    difficulty: "Easy",
    marks: 5,
    description: "Given list of length n with integers in [1, n] (some repeated, some absent), return all integers in [1, n] absent from list, sorted ascending.",
    inputFormat: "Line 1: n\nLine 2: n integers in [1, n]",
    outputFormat: "Missing integers ascending, or EMPTY.",
    constraints: "0 <= n <= 10^4",
    functionSignature: "public static ArrayList<Integer> findMissingNumbers(ArrayList<Integer> list)",
    starterCode: `    public static ArrayList<Integer> findMissingNumbers(ArrayList<Integer> list) {
        // Write your code here
        return new ArrayList<>();
    }`,
    params: [{ kind: "list<int>", var: "list" }],
    callExpr: "findMissingNumbers(list)",
    returnKind: "list<int>",
    hints: ["Mark index Math.abs(x) - 1 negative in-place (or boolean[] seen) then collect missing i + 1."],
    publicTestCases: [
      { stdin: "8\n4 3 2 7 8 2 3 1", displayInput: "[4,3,2,7,8,2,3,1]", expectedOutput: "5 6", explanation: "5 and 6 never appear." },
      { stdin: "2\n1 2", displayInput: "[1,2]", expectedOutput: "EMPTY", explanation: "No missing values." }
    ]
  }),
  buildJavaFnQuestion({
    id: "java-list-pascal-row",
    title: "Pascal's Triangle K-th Row",
    topicId: "java-lists",
    topicName: "Lists",
    subtopic: "ArrayList",
    difficulty: "Easy",
    marks: 5,
    description: "Return the 0-indexed k-th row of Pascal's triangle as an ArrayList<Integer> (0 <= k <= 30).",
    inputFormat: "Integer rowIndex k.",
    outputFormat: "Space-separated row elements.",
    constraints: "0 <= k <= 30",
    functionSignature: "public static ArrayList<Integer> getPascalRow(int k)",
    starterCode: `    public static ArrayList<Integer> getPascalRow(int k) {
        // Write your code here
        return new ArrayList<>();
    }`,
    params: [{ kind: "int", var: "k" }],
    callExpr: "getPascalRow(k)",
    returnKind: "list<int>",
    hints: ["Update row backwards: row.set(j, row.get(j) + row.get(j - 1)) in each step."],
    publicTestCases: [
      { stdin: "4", displayInput: "k = 4", expectedOutput: "1 4 6 4 1", explanation: "Row 4 binomial coefficients." },
      { stdin: "0", displayInput: "k = 0", expectedOutput: "1", explanation: "Apex row." }
    ]
  }),
  buildJavaFnQuestion({
    id: "java-list-kth-largest-distinct",
    title: "K-th Largest Distinct Value in List",
    topicId: "java-lists",
    topicName: "Lists",
    subtopic: "List Interface",
    difficulty: "Medium",
    marks: 5,
    description: "Return the k-th largest distinct integer in list (1-indexed), or -1 if fewer than k distinct values exist.",
    inputFormat: "Line 1: n\nLine 2: n integers\nLine 3: k",
    outputFormat: "K-th largest distinct integer or -1.",
    constraints: "0 <= n <= 10^4, 1 <= k <= 10^4",
    functionSignature: "public static int kthLargestDistinct(ArrayList<Integer> list, int k)",
    starterCode: `    public static int kthLargestDistinct(ArrayList<Integer> list, int k) {
        // Write your code here
        return -1;
    }`,
    params: [{ kind: "list<int>", var: "list" }, { kind: "int", var: "k" }],
    callExpr: "kthLargestDistinct(list, k)",
    returnKind: "int",
    hints: ["Deduplicate using TreeSet or min-heap of distinct elements."],
    publicTestCases: [
      { stdin: "6\n3 2 1 5 6 6\n2", displayInput: "[3,2,1,5,6,6], k=2", expectedOutput: "5", explanation: "Distinct sorted desc: 6, 5, 3, 2, 1." },
      { stdin: "3\n2 2 2\n2", displayInput: "[2,2,2], k=2", expectedOutput: "-1", explanation: "Only 1 distinct value." }
    ]
  }),
  buildJavaFnQuestion({
    id: "java-list-sublist-max-avg",
    title: "Maximum Average Sublist of Length K",
    topicId: "java-lists",
    topicName: "Lists",
    subtopic: "ArrayList",
    difficulty: "Easy",
    marks: 5,
    description: "Given ArrayList<Integer> list and integer k (1 <= k <= list.size()), find a contiguous sublist of length k with maximum average and return that average formatted to 2 decimal places.",
    inputFormat: "Line 1: n\nLine 2: n integers\nLine 3: k",
    outputFormat: "Average rounded to 2 decimal places.",
    constraints: "1 <= k <= n <= 10^5",
    functionSignature: "public static double maxAverageSublist(ArrayList<Integer> list, int k)",
    starterCode: `    public static double maxAverageSublist(ArrayList<Integer> list, int k) {
        // Write your code here
        return 0.0;
    }`,
    params: [{ kind: "list<int>", var: "list" }, { kind: "int", var: "k" }],
    callExpr: "maxAverageSublist(list, k)",
    returnKind: "double2",
    hints: ["Fixed-size sliding sum with long, divide maxSum * 1.0 / k."],
    publicTestCases: [
      { stdin: "6\n1 12 -5 -6 50 3\n4", displayInput: "[1,12,-5,-6,50,3], k=4", expectedOutput: "12.75", explanation: "(12-5-6+50)/4 = 12.75." },
      { stdin: "1\n5\n1", displayInput: "[5], k=1", expectedOutput: "5.00", explanation: "Single element." }
    ]
  }),
  buildJavaFnQuestion({
    id: "java-list-lis-length",
    title: "Longest Strictly Increasing Subsequence Length",
    topicId: "java-lists",
    topicName: "Lists",
    subtopic: "ArrayList",
    difficulty: "Hard",
    marks: 10,
    description: "Given ArrayList<Integer> nums, return the length of the longest strictly increasing subsequence in O(n log n) time using tails + binary search.",
    inputFormat: "Line 1: n\nLine 2: n integers",
    outputFormat: "Length of longest strictly increasing subsequence.",
    constraints: "0 <= n <= 10^4",
    functionSignature: "public static int lengthOfLIS(ArrayList<Integer> nums)",
    starterCode: `    public static int lengthOfLIS(ArrayList<Integer> nums) {
        // Write your code here
        return 0;
    }`,
    params: [{ kind: "list<int>", var: "nums" }],
    callExpr: "lengthOfLIS(nums)",
    returnKind: "int",
    hints: ["Maintain sorted `tails` list; replace first element >= x via binary search or append."],
    publicTestCases: [
      { stdin: "8\n10 9 2 5 3 7 101 18", displayInput: "[10,9,2,5,3,7,101,18]", expectedOutput: "4", explanation: "[2, 3, 7, 101] has length 4." },
      { stdin: "4\n7 7 7 7", displayInput: "[7,7,7,7]", expectedOutput: "1", explanation: "Must be strictly increasing." }
    ]
  }),
  buildJavaFnQuestion({
    id: "java-list-product-window-queries",
    title: "Reverse Nodes in Sublist Ranges [L, R]",
    topicId: "java-lists",
    topicName: "Lists",
    subtopic: "LinkedList",
    difficulty: "Medium",
    marks: 5,
    description: "Given ArrayList<Integer> list and 0-based inclusive bounds L <= R (clamped cleanly inside list bounds), reverse only elements between index L and R in-place.",
    inputFormat: "Line 1: n\nLine 2: n integers\nLine 3: L R",
    outputFormat: "Space-separated updated list, or EMPTY.",
    constraints: "0 <= n <= 10^4",
    functionSignature: "public static void reverseSublist(ArrayList<Integer> list, int L, int R)",
    starterCode: `    public static void reverseSublist(ArrayList<Integer> list, int L, int R) {
        // Write your code here
    }`,
    params: [{ kind: "list<int>", var: "list" }, { kind: "int", var: "L" }, { kind: "int", var: "R" }],
    callExpr: "reverseSublist(list, L, R)",
    returnKind: "void_list",
    voidTarget: "list",
    hints: ["Use Collections.reverse(list.subList(l, r + 1)) after clamping bounds."],
    publicTestCases: [
      { stdin: "5\n10 20 30 40 50\n1 3", displayInput: "[10,20,30,40,50], L=1, R=3", expectedOutput: "10 40 30 20 50", explanation: "Sublist [20,30,40] reverses cleanly." },
      { stdin: "3\n1 2 3\n2 2", displayInput: "L=2, R=2", expectedOutput: "1 2 3", explanation: "Single-element range stays unchanged." }
    ]
  }),

  // ---------------- 7. Sets (+13) ----------------
  buildJavaFnQuestion({
    id: "java-set-longest-consecutive",
    title: "Longest Consecutive Integer Sequence",
    topicId: "java-sets",
    topicName: "Sets",
    subtopic: "HashSet",
    difficulty: "Medium",
    marks: 10,
    description: "Given unsorted integer array nums, return the length of the longest consecutive elements sequence in O(n) average time using a HashSet.",
    inputFormat: "Line 1: n\nLine 2: n integers",
    outputFormat: "Maximum consecutive length.",
    constraints: "0 <= n <= 10^5",
    functionSignature: "public static int longestConsecutive(int[] nums)",
    starterCode: `    public static int longestConsecutive(int[] nums) {
        // Write your code here
        return 0;
    }`,
    params: [{ kind: "int[]", var: "nums" }],
    callExpr: "longestConsecutive(nums)",
    returnKind: "int",
    hints: ["Put all numbers in HashSet; start counting streaks only from numbers where (num - 1) is absent."],
    publicTestCases: [
      { stdin: "6\n100 4 200 1 3 2", displayInput: "[100,4,200,1,3,2]", expectedOutput: "4", explanation: "Sequence [1, 2, 3, 4] has length 4." },
      { stdin: "0", displayInput: "[]", expectedOutput: "0", explanation: "Empty input." }
    ]
  }),
  buildJavaFnQuestion({
    id: "java-set-symmetric-diff",
    title: "Symmetric Difference of Two Arrays Sorted",
    topicId: "java-sets",
    topicName: "Sets",
    subtopic: "TreeSet",
    difficulty: "Easy",
    marks: 5,
    description: "Using TreeSet, return sorted distinct elements present in exactly ONE of array `a` or array `b` (XOR of unique element sets).",
    inputFormat: "Two arrays a and b",
    outputFormat: "Sorted symmetric difference, or EMPTY.",
    constraints: "0 <= sizes <= 10^4",
    functionSignature: "public static List<Integer> symmetricDifference(int[] a, int[] b)",
    starterCode: `    public static List<Integer> symmetricDifference(int[] a, int[] b) {
        // Write your code here
        return new ArrayList<>();
    }`,
    params: [{ kind: "int[]", var: "a" }, { kind: "int[]", var: "b" }],
    callExpr: "symmetricDifference(a, b)",
    returnKind: "list<int>",
    hints: ["Build TreeSets sA and sB; keep elements not in the intersection."],
    publicTestCases: [
      { stdin: "4\n1 2 3 4\n4\n3 4 5 6", displayInput: "[1,2,3,4] vs [3,4,5,6]", expectedOutput: "1 2 5 6", explanation: "3 and 4 appear in both." },
      { stdin: "2\n5 5\n1\n5", displayInput: "[5,5] vs [5]", expectedOutput: "EMPTY", explanation: "Both contain only 5." }
    ]
  }),
  buildJavaFnQuestion({
    id: "java-set-first-repeating-index",
    title: "First Repeating Element (Smallest First Index)",
    topicId: "java-sets",
    topicName: "Sets",
    subtopic: "HashSet",
    difficulty: "Easy",
    marks: 5,
    description: "Return the element that repeats and whose FIRST occurrence has the smallest index in nums. Return -1 if all elements are unique.",
    inputFormat: "Line 1: n\nLine 2: n integers",
    outputFormat: "Repeating integer or -1.",
    constraints: "0 <= n <= 10^4, non-negative integers >= 0",
    functionSignature: "public static int firstRepeatingByEarliestStart(int[] nums)",
    starterCode: `    public static int firstRepeatingByEarliestStart(int[] nums) {
        // Write your code here
        return -1;
    }`,
    params: [{ kind: "int[]", var: "nums" }],
    callExpr: "firstRepeatingByEarliestStart(nums)",
    returnKind: "int",
    hints: ["Iterate backwards right-to-left inserting into HashSet; the last seen duplicate has the earliest first index!"],
    publicTestCases: [
      { stdin: "7\n10 5 3 4 3 5 6", displayInput: "[10,5,3,4,3,5,6]", expectedOutput: "5", explanation: "5 starts at idx 1, earlier than 3 at idx 2." },
      { stdin: "4\n1 2 3 4", displayInput: "[1,2,3,4]", expectedOutput: "-1", explanation: "All unique." }
    ]
  }),
  buildJavaFnQuestion({
    id: "java-set-first-missing-positive",
    title: "Smallest Missing Positive Integer",
    topicId: "java-sets",
    topicName: "Sets",
    subtopic: "HashSet",
    difficulty: "Hard",
    marks: 10,
    description: "Given unsorted integer array nums (with negatives, zeroes, duplicates), return the smallest positive integer >= 1 missing from nums.",
    inputFormat: "Line 1: n\nLine 2: n integers",
    outputFormat: "Smallest missing positive integer.",
    constraints: "0 <= n <= 10^5",
    functionSignature: "public static int firstMissingPositive(int[] nums)",
    starterCode: `    public static int firstMissingPositive(int[] nums) {
        // Write your code here
        return 1;
    }`,
    params: [{ kind: "int[]", var: "nums" }],
    callExpr: "firstMissingPositive(nums)",
    returnKind: "int",
    hints: ["Answer always lies in [1..n+1]; check with cyclic placement or HashSet."],
    publicTestCases: [
      { stdin: "4\n3 4 -1 1", displayInput: "[3,4,-1,1]", expectedOutput: "2", explanation: "1 exists, 2 is missing." },
      { stdin: "3\n7 8 9", displayInput: "[7,8,9]", expectedOutput: "1", explanation: "1 is missing." }
    ]
  }),
  buildJavaFnQuestion({
    id: "java-set-subarray-zero-exists",
    title: "Zero-Sum Contiguous Subarray Exists",
    topicId: "java-sets",
    topicName: "Sets",
    subtopic: "HashSet",
    difficulty: "Easy",
    marks: 5,
    description: "Determine whether nums contains any non-empty contiguous subarray summing to 0 using a prefix-sum HashSet.",
    inputFormat: "Line 1: n\nLine 2: n integers",
    outputFormat: "true or false.",
    constraints: "0 <= n <= 10^5",
    functionSignature: "public static boolean hasZeroSumSubarray(int[] nums)",
    starterCode: `    public static boolean hasZeroSumSubarray(int[] nums) {
        // Write your code here
        return false;
    }`,
    params: [{ kind: "int[]", var: "nums" }],
    callExpr: "hasZeroSumSubarray(nums)",
    returnKind: "bool",
    hints: ["Seed HashSet<Long> with 0L; return true if cur prefix sum repeats."],
    publicTestCases: [
      { stdin: "5\n4 2 -3 1 6", displayInput: "[4, 2, -3, 1, 6]", expectedOutput: "true", explanation: "2 + (-3) + 1 = 0." },
      { stdin: "3\n1 2 3", displayInput: "[1, 2, 3]", expectedOutput: "false", explanation: "No zero-sum segment." }
    ]
  }),
  buildJavaFnQuestion({
    id: "java-set-pair-diff-k",
    title: "Pair With Absolute Difference K Exists",
    topicId: "java-sets",
    topicName: "Sets",
    subtopic: "HashSet",
    difficulty: "Easy",
    marks: 5,
    description: "Return true if two distinct indices i != j exist such that |nums[i] - nums[j]| == k (k >= 0).",
    inputFormat: "Line 1: n\nLine 2: n integers\nLine 3: k",
    outputFormat: "true or false.",
    constraints: "0 <= n <= 10^5, 0 <= k <= 10^9",
    functionSignature: "public static boolean hasPairWithDiff(int[] nums, long k)",
    starterCode: `    public static boolean hasPairWithDiff(int[] nums, long k) {
        // Write your code here
        return false;
    }`,
    params: [{ kind: "int[]", var: "nums" }, { kind: "long", var: "k" }],
    callExpr: "hasPairWithDiff(nums, k)",
    returnKind: "bool",
    hints: ["Before inserting x into HashSet<Long>, test contains(x - k) || contains(x + k)."],
    publicTestCases: [
      { stdin: "5\n5 20 3 2 50\n17", displayInput: "[5,20,3,2,50], k=17", expectedOutput: "true", explanation: "|20 - 3| = 17." },
      { stdin: "4\n1 2 3 4\n0", displayInput: "[1,2,3,4], k=0", expectedOutput: "false", explanation: "No duplicates for difference 0." }
    ]
  }),
  buildJavaFnQuestion({
    id: "java-set-is-subset",
    title: "Check Array B Is Subset of Array A",
    topicId: "java-sets",
    topicName: "Sets",
    subtopic: "Set Operations",
    difficulty: "Easy",
    marks: 5,
    description: "Return true if every unique value in array b also exists in array a.",
    inputFormat: "Array a followed by Array b",
    outputFormat: "true or false.",
    constraints: "0 <= sizes <= 10^4",
    functionSignature: "public static boolean isSubset(int[] a, int[] b)",
    starterCode: `    public static boolean isSubset(int[] a, int[] b) {
        // Write your code here
        return false;
    }`,
    params: [{ kind: "int[]", var: "a" }, { kind: "int[]", var: "b" }],
    callExpr: "isSubset(a, b)",
    returnKind: "bool",
    hints: ["Load a into HashSet and check every element of b."],
    publicTestCases: [
      { stdin: "5\n1 2 3 4 5\n3\n2 4 2", displayInput: "a=[1..5], b=[2,4,2]", expectedOutput: "true", explanation: "All elements of b exist in a." },
      { stdin: "3\n1 2 3\n2\n3 4", displayInput: "a=[1,2,3], b=[3,4]", expectedOutput: "false", explanation: "4 is not in a." }
    ]
  }),
  buildJavaFnQuestion({
    id: "java-set-distinct-pairs-sum-k",
    title: "Count Unique Value Pairs Summing to Target",
    topicId: "java-sets",
    topicName: "Sets",
    subtopic: "HashSet",
    difficulty: "Medium",
    marks: 5,
    description: "Return the count of unordered unique value pairs {u, v} present at distinct indices such that u + v == target.",
    inputFormat: "Line 1: n\nLine 2: n integers\nLine 3: target",
    outputFormat: "Number of distinct pairs.",
    constraints: "0 <= n <= 10^5",
    functionSignature: "public static int countUniquePairsWithSum(int[] nums, long target)",
    starterCode: `    public static int countUniquePairsWithSum(int[] nums, long target) {
        // Write your code here
        return 0;
    }`,
    params: [{ kind: "int[]", var: "nums" }, { kind: "long", var: "target" }],
    callExpr: "countUniquePairsWithSum(nums, target)",
    returnKind: "int",
    hints: ["Track seen HashSet and formed low-value canonical pairs HashSet<Long> so {3,3} only counts if 3 appears twice."],
    publicTestCases: [
      { stdin: "6\n1 5 1 5 3 3\n6", displayInput: "[1,5,1,5,3,3], target=6", expectedOutput: "2", explanation: "Unique value pairs are {1,5} and {3,3}." },
      { stdin: "4\n3 1 2 4\n6", displayInput: "[3,1,2,4], target=6", expectedOutput: "1", explanation: "Only {2,4}; single 3 cannot pair with itself." }
    ]
  }),
  buildJavaFnQuestion({
    id: "java-set-treeset-ceiling-queries",
    title: "TreeSet Next Greater or Equal (Ceiling) Lookup",
    topicId: "java-sets",
    topicName: "Sets",
    subtopic: "TreeSet",
    difficulty: "Medium",
    marks: 5,
    description: "Insert nums into a TreeSet, then for each query value in queries return TreeSet.ceiling(q), or -1 if no element >= q exists.",
    inputFormat: "Array nums followed by array queries",
    outputFormat: "Space-separated ceiling answers, or EMPTY if no queries.",
    constraints: "0 <= sizes <= 10^4",
    functionSignature: "public static List<Integer> queryCeilings(int[] nums, int[] queries)",
    starterCode: `    public static List<Integer> queryCeilings(int[] nums, int[] queries) {
        // Write your code here
        return new ArrayList<>();
    }`,
    params: [{ kind: "int[]", var: "nums" }, { kind: "int[]", var: "queries" }],
    callExpr: "queryCeilings(nums, queries)",
    returnKind: "list<int>",
    hints: ["TreeSet.ceiling(q) returns null when every element is < q."],
    publicTestCases: [
      { stdin: "4\n10 20 30 40\n3\n15 40 50", displayInput: "nums=[10..40], q=[15,40,50]", expectedOutput: "20 40 -1", explanation: "Smallest >= q." },
      { stdin: "0\n2\n1 2", displayInput: "nums=[], q=[1,2]", expectedOutput: "-1 -1", explanation: "Empty set returns -1." }
    ]
  }),
  buildJavaFnQuestion({
    id: "java-set-unique-morse-words",
    title: "Unique Vowel Signatures Among Words",
    topicId: "java-sets",
    topicName: "Sets",
    subtopic: "HashSet",
    difficulty: "Easy",
    marks: 5,
    description: "Extract the ordered sequence of lowercase vowels (a,e,i,o,u) from each word (case-insensitive) and return how many distinct vowel patterns appear across words.",
    inputFormat: "Line 1: n\nLine 2: n words",
    outputFormat: "Distinct vowel pattern count.",
    constraints: "0 <= n <= 10^4",
    functionSignature: "public static int countUniqueVowelSignatures(String[] words)",
    starterCode: `    public static int countUniqueVowelSignatures(String[] words) {
        // Write your code here
        return 0;
    }`,
    params: [{ kind: "str[]", var: "words" }],
    callExpr: "countUniqueVowelSignatures(words)",
    returnKind: "int",
    hints: ["Build vowel signature string per word and insert into HashSet<String>."],
    publicTestCases: [
      { stdin: "4\nhello yellow tree free", displayInput: "[hello, yellow, tree, free]", expectedOutput: "2", explanation: "\"eo\" (hello/yellow) and \"ee\" (tree/free)." },
      { stdin: "2\nsky dry", displayInput: "[sky, dry]", expectedOutput: "1", explanation: "Both share empty vowel pattern \"\"." }
    ]
  }),
  buildJavaFnQuestion({
    id: "java-set-disjoint-check",
    title: "Verify Arrays Are Completely Disjoint",
    topicId: "java-sets",
    topicName: "Sets",
    subtopic: "Set Operations",
    difficulty: "Easy",
    marks: 5,
    description: "Return true if arrays a and b share zero elements in common.",
    inputFormat: "Array a followed by array b",
    outputFormat: "true or false.",
    constraints: "0 <= sizes <= 10^4",
    functionSignature: "public static boolean areDisjoint(int[] a, int[] b)",
    starterCode: `    public static boolean areDisjoint(int[] a, int[] b) {
        // Write your code here
        return false;
    }`,
    params: [{ kind: "int[]", var: "a" }, { kind: "int[]", var: "b" }],
    callExpr: "areDisjoint(a, b)",
    returnKind: "bool",
    hints: ["Store smaller array in HashSet, test other array."],
    publicTestCases: [
      { stdin: "3\n1 2 3\n3\n4 5 6", displayInput: "[1,2,3] & [4,5,6]", expectedOutput: "true", explanation: "No overlap." },
      { stdin: "3\n1 2 3\n2\n3 9", displayInput: "[1,2,3] & [3,9]", expectedOutput: "false", explanation: "Share 3." }
    ]
  }),
  buildJavaFnQuestion({
    id: "java-set-min-window-k-unique",
    title: "Smallest Subarray With At Least K Distinct Elements",
    topicId: "java-sets",
    topicName: "Sets",
    subtopic: "Set Operations",
    difficulty: "Hard",
    marks: 10,
    description: "Return the minimum length of a contiguous subarray containing at least k distinct integers, or -1 if fewer than k distinct elements exist.",
    inputFormat: "Line 1: n\nLine 2: n integers\nLine 3: k",
    outputFormat: "Minimum subarray length or -1.",
    constraints: "1 <= k <= 10^4, 0 <= n <= 10^5",
    functionSignature: "public static int shortestSubarrayKDistinct(int[] nums, int k)",
    starterCode: `    public static int shortestSubarrayKDistinct(int[] nums, int k) {
        // Write your code here
        return -1;
    }`,
    params: [{ kind: "int[]", var: "nums" }, { kind: "int", var: "k" }],
    callExpr: "shortestSubarrayKDistinct(nums, k)",
    returnKind: "int",
    hints: ["Maintain sliding window frequency map so map.size() represents unique set size."],
    publicTestCases: [
      { stdin: "6\n1 2 2 3 1 4\n3", displayInput: "[1,2,2,3,1,4], k=3", expectedOutput: "3", explanation: "[2,3,1] or [3,1,4] has length 3." },
      { stdin: "4\n1 1 2 2\n3", displayInput: "[1,1,2,2], k=3", expectedOutput: "-1", explanation: "Only 2 unique integers exist." }
    ]
  }),
  buildJavaFnQuestion({
    id: "java-set-contains-nearby-duplicate",
    title: "Duplicate Value Within Index Distance K",
    topicId: "java-sets",
    topicName: "Sets",
    subtopic: "HashSet",
    difficulty: "Medium",
    marks: 5,
    description: "Return true if there exist two distinct indices i, j with nums[i] == nums[j] and |i - j| <= k.",
    inputFormat: "Line 1: n\nLine 2: n integers\nLine 3: k",
    outputFormat: "true or false.",
    constraints: "0 <= n <= 10^5, 0 <= k <= 10^5",
    functionSignature: "public static boolean containsNearbyDuplicate(int[] nums, int k)",
    starterCode: `    public static boolean containsNearbyDuplicate(int[] nums, int k) {
        // Write your code here
        return false;
    }`,
    params: [{ kind: "int[]", var: "nums" }, { kind: "int", var: "k" }],
    callExpr: "containsNearbyDuplicate(nums, k)",
    returnKind: "bool",
    hints: ["Keep HashSet sliding window of at most k previous elements."],
    publicTestCases: [
      { stdin: "4\n1 2 3 1\n3", displayInput: "[1,2,3,1], k=3", expectedOutput: "true", explanation: "Indices 0 and 3 are distance 3 <= 3." },
      { stdin: "6\n1 2 3 1 2 3\n2", displayInput: "[1,2,3,1,2,3], k=2", expectedOutput: "false", explanation: "Nearest duplicates are distance 3." }
    ]
  }),

  // ---------------- 8. Maps (+14) ----------------
  buildJavaFnQuestion({
    id: "java-map-two-sum-indices",
    title: "Two Sum Returning Ordered Indices",
    topicId: "java-maps",
    topicName: "Maps",
    subtopic: "HashMap",
    difficulty: "Easy",
    marks: 5,
    description: "Return the 0-based index pair `[i, j]` (`i < j`) of the first match (earliest j, then earliest i) such that nums[i] + nums[j] == target, or EMPTY if none.",
    inputFormat: "Line 1: n\nLine 2: n integers\nLine 3: target",
    outputFormat: "Two indices `i j` or EMPTY.",
    constraints: "0 <= n <= 10^5",
    functionSignature: "public static int[] twoSum(int[] nums, int target)",
    starterCode: `    public static int[] twoSum(int[] nums, int target) {
        // Write your code here
        return new int[0];
    }`,
    params: [{ kind: "int[]", var: "nums" }, { kind: "int", var: "target" }],
    callExpr: "twoSum(nums, target)",
    returnKind: "int[]",
    hints: ["Use HashMap<Integer, Integer> mapping value -> earliest index seen."],
    publicTestCases: [
      { stdin: "4\n2 7 11 15\n9", displayInput: "[2,7,11,15], target=9", expectedOutput: "0 1", explanation: "nums[0] + nums[1] = 9." },
      { stdin: "3\n3 2 4\n10", displayInput: "[3,2,4], target=10", expectedOutput: "EMPTY", explanation: "No pair sums to 10." }
    ]
  }),
  buildJavaFnQuestion({
    id: "java-map-subarray-sum-k",
    title: "Subarray Sum Equals K Count",
    topicId: "java-maps",
    topicName: "Maps",
    subtopic: "HashMap",
    difficulty: "Medium",
    marks: 10,
    description: "Given array nums (including negatives and zeros) and integer k, return the total count of contiguous subarrays summing exactly to k.",
    inputFormat: "Line 1: n\nLine 2: n integers\nLine 3: k",
    outputFormat: "Count of subarrays with sum k.",
    constraints: "0 <= n <= 10^5",
    functionSignature: "public static long subarraySumEqualsK(int[] nums, long k)",
    starterCode: `    public static long subarraySumEqualsK(int[] nums, long k) {
        // Write your code here
        return 0;
    }`,
    params: [{ kind: "int[]", var: "nums" }, { kind: "long", var: "k" }],
    callExpr: "subarraySumEqualsK(nums, k)",
    returnKind: "long",
    hints: ["Count occurrences of (prefixSum - k) in a HashMap<Long, Long> seeded with (0L -> 1L)."],
    publicTestCases: [
      { stdin: "3\n1 1 1\n2", displayInput: "[1,1,1], k=2", expectedOutput: "2", explanation: "[1,1] at [0..1] and [1..2]." },
      { stdin: "3\n1 2 3\n3", displayInput: "[1,2,3], k=3", expectedOutput: "2", explanation: "[1,2] and [3]." }
    ]
  }),
  buildJavaFnQuestion({
    id: "java-map-group-anagrams",
    title: "Group Anagrams Lexicographically",
    topicId: "java-maps",
    topicName: "Maps",
    subtopic: "HashMap",
    difficulty: "Medium",
    marks: 10,
    description: "Group strings that are anagrams together. Sort words inside each group alphabetically, and sort groups by their first word alphabetically.",
    inputFormat: "Line 1: n\nLine 2: n lowercase words",
    outputFormat: "Groups separated by ` | ` with space-separated words inside each group.",
    constraints: "0 <= n <= 10^4",
    functionSignature: "public static List<List<String>> groupAnagrams(String[] strs)",
    starterCode: `    public static List<List<String>> groupAnagrams(String[] strs) {
        // Write your code here
        return new ArrayList<>();
    }`,
    params: [{ kind: "str[]", var: "strs" }],
    callExpr: "groupAnagrams(strs)",
    returnKind: "list<list<str>>",
    hints: ["Sort each string's chars as canonical key in HashMap<String, List<String>>."],
    publicTestCases: [
      { stdin: "6\neat tea tan ate nat bat", displayInput: "[eat, tea, tan, ate, nat, bat]", expectedOutput: "ate eat tea | bat | nat tan", explanation: "Sorted within and across groups." },
      { stdin: "1\nhello", displayInput: "[hello]", expectedOutput: "hello", explanation: "Single word group." }
    ]
  }),
  buildJavaFnQuestion({
    id: "java-map-top-k-frequent",
    title: "Top K Most Frequent Integers",
    topicId: "java-maps",
    topicName: "Maps",
    subtopic: "HashMap",
    difficulty: "Medium",
    marks: 5,
    description: "Return the k most frequent elements from nums, ordered by highest frequency first (smaller integer breaks frequency ties).",
    inputFormat: "Line 1: n\nLine 2: n integers\nLine 3: k",
    outputFormat: "Space-separated top k elements.",
    constraints: "1 <= k <= unique values <= 10^4",
    functionSignature: "public static List<Integer> topKFrequent(int[] nums, int k)",
    starterCode: `    public static List<Integer> topKFrequent(int[] nums, int k) {
        // Write your code here
        return new ArrayList<>();
    }`,
    params: [{ kind: "int[]", var: "nums" }, { kind: "int", var: "k" }],
    callExpr: "topKFrequent(nums, k)",
    returnKind: "list<int>",
    hints: ["Build frequency map and sort distinct keys by freq desc, then key asc."],
    publicTestCases: [
      { stdin: "6\n1 1 1 2 2 3\n2", displayInput: "[1,1,1,2,2,3], k=2", expectedOutput: "1 2", explanation: "1 appears 3x, 2 appears 2x." },
      { stdin: "1\n42\n1", displayInput: "[42], k=1", expectedOutput: "42", explanation: "Single element." }
    ]
  }),
  buildJavaFnQuestion({
    id: "java-map-word-pattern",
    title: "Word Pattern Bijection",
    topicId: "java-maps",
    topicName: "Maps",
    subtopic: "HashMap",
    difficulty: "Easy",
    marks: 5,
    description: "Determine whether string `pattern` follows a strict 1-to-1 bijection with the array of space-separated `words`.",
    inputFormat: "Line 1: pattern\nLine 2: n words count\nLine 3: n words",
    outputFormat: "true or false.",
    constraints: "1 <= pattern.length(), words.length <= 1000",
    functionSignature: "public static boolean wordPattern(String pattern, String[] words)",
    starterCode: `    public static boolean wordPattern(String pattern, String[] words) {
        // Write your code here
        return false;
    }`,
    params: [{ kind: "str", var: "pattern" }, { kind: "str[]", var: "words" }],
    callExpr: "wordPattern(pattern, words)",
    returnKind: "bool",
    hints: ["Check lengths match, then maintain two maps char->word and word->char."],
    publicTestCases: [
      { stdin: "abba 4\ndog cat cat dog", displayInput: "abba / [dog,cat,cat,dog]", expectedOutput: "true", explanation: "a->dog, b->cat bijection." },
      { stdin: "abba 4\ndog dog dog dog", displayInput: "abba / [dog,dog,dog,dog]", expectedOutput: "false", explanation: "a and b cannot both map to dog." }
    ]
  }),
  buildJavaFnQuestion({
    id: "java-map-distinct-in-window",
    title: "Distinct Elements in Every Window of Size K",
    topicId: "java-maps",
    topicName: "Maps",
    subtopic: "HashMap",
    difficulty: "Medium",
    marks: 5,
    description: "Given array nums and window size k (1 <= k <= nums.length), return the count of distinct integers inside each contiguous window of size k.",
    inputFormat: "Line 1: n\nLine 2: n integers\nLine 3: k",
    outputFormat: "Space-separated distinct counts per window, or EMPTY.",
    constraints: "0 <= n <= 10^5",
    functionSignature: "public static List<Integer> distinctInWindows(int[] nums, int k)",
    starterCode: `    public static List<Integer> distinctInWindows(int[] nums, int k) {
        // Write your code here
        return new ArrayList<>();
    }`,
    params: [{ kind: "int[]", var: "nums" }, { kind: "int", var: "k" }],
    callExpr: "distinctInWindows(nums, k)",
    returnKind: "list<int>",
    hints: ["Use HashMap sliding window, removing keys whose frequency drops to 0."],
    publicTestCases: [
      { stdin: "7\n1 2 1 3 4 2 3\n4", displayInput: "[1,2,1,3,4,2,3], k=4", expectedOutput: "3 4 4 3", explanation: "Window unique counts." },
      { stdin: "3\n5 5 5\n2", displayInput: "[5,5,5], k=2", expectedOutput: "1 1", explanation: "Every window has only 5." }
    ]
  }),
  buildJavaFnQuestion({
    id: "java-map-find-all-anagrams",
    title: "Find All Anagram Start Indices in String",
    topicId: "java-maps",
    topicName: "Maps",
    subtopic: "HashMap",
    difficulty: "Medium",
    marks: 5,
    description: "Return all 0-based start indices in lowercase string `s` where an anagram of lowercase string `p` starts.",
    inputFormat: "Two lowercase strings s p",
    outputFormat: "Space-separated start indices, or EMPTY.",
    constraints: "1 <= s.length(), p.length() <= 10^5",
    functionSignature: "public static List<Integer> findAnagramIndices(String s, String p)",
    starterCode: `    public static List<Integer> findAnagramIndices(String s, String p) {
        // Write your code here
        return new ArrayList<>();
    }`,
    params: [{ kind: "str", var: "s" }, { kind: "str", var: "p" }],
    callExpr: "findAnagramIndices(s, p)",
    returnKind: "list<int>",
    hints: ["Compare fixed 26-letter frequency signatures in a sliding window of length p.length()."],
    publicTestCases: [
      { stdin: "cbaebabacd abc", displayInput: "s=\"cbaebabacd\", p=\"abc\"", expectedOutput: "0 6", explanation: "\"cba\" at 0 and \"bac\" at 6." },
      { stdin: "abcd xyz", displayInput: "s=\"abcd\", p=\"xyz\"", expectedOutput: "EMPTY", explanation: "No matching windows." }
    ]
  }),
  buildJavaFnQuestion({
    id: "java-map-contiguous-01",
    title: "Longest Contiguous Array With Equal 0s and 1s",
    topicId: "java-maps",
    topicName: "Maps",
    subtopic: "HashMap",
    difficulty: "Medium",
    marks: 5,
    description: "Given a binary array nums (containing 0 and 1), find the maximum length of a contiguous subarray having equal counts of 0 and 1.",
    inputFormat: "Line 1: n\nLine 2: n integers (0 or 1)",
    outputFormat: "Maximum length.",
    constraints: "0 <= n <= 10^5",
    functionSignature: "public static int findMaxEqual01Length(int[] nums)",
    starterCode: `    public static int findMaxEqual01Length(int[] nums) {
        // Write your code here
        return 0;
    }`,
    params: [{ kind: "int[]", var: "nums" }],
    callExpr: "findMaxEqual01Length(nums)",
    returnKind: "int",
    hints: ["Treat 0 as -1 and store first-seen prefix sum index in HashMap(0 -> -1)."],
    publicTestCases: [
      { stdin: "6\n0 1 0 0 1 1", displayInput: "[0,1,0,0,1,1]", expectedOutput: "6", explanation: "Entire array has three 0s and three 1s." },
      { stdin: "3\n1 1 1", displayInput: "[1,1,1]", expectedOutput: "0", explanation: "No zeroes available." }
    ]
  }),
  buildJavaFnQuestion({
    id: "java-map-longest-subarray-sum-k",
    title: "Longest Subarray With Sum K (Includes Negatives)",
    topicId: "java-maps",
    topicName: "Maps",
    subtopic: "HashMap",
    difficulty: "Medium",
    marks: 5,
    description: "Find the maximum length of any contiguous subarray whose elements sum exactly to k (nums may contain negative and zero elements).",
    inputFormat: "Line 1: n\nLine 2: n integers\nLine 3: k",
    outputFormat: "Maximum subarray length (0 if none exists).",
    constraints: "0 <= n <= 10^5",
    functionSignature: "public static int longestSubarrayWithSumK(int[] nums, long k)",
    starterCode: `    public static int longestSubarrayWithSumK(int[] nums, long k) {
        // Write your code here
        return 0;
    }`,
    params: [{ kind: "int[]", var: "nums" }, { kind: "long", var: "k" }],
    callExpr: "longestSubarrayWithSumK(nums, k)",
    returnKind: "int",
    hints: ["Record ONLY the earliest index where each prefixSum occurs inside HashMap<Long, Integer>."],
    publicTestCases: [
      { stdin: "6\n10 5 2 7 1 9\n15", displayInput: "[10,5,2,7,1,9], k=15", expectedOutput: "4", explanation: "[5, 2, 7, 1] sums to 15 with length 4." },
      { stdin: "3\n-1 1 1\n1", displayInput: "[-1, 1, 1], k=1", expectedOutput: "3", explanation: "All elements sum to 1." }
    ]
  }),
  buildJavaFnQuestion({
    id: "java-map-treemap-floor-range",
    title: "TreeMap Range Keys Sorted Report",
    topicId: "java-maps",
    topicName: "Maps",
    subtopic: "TreeMap",
    difficulty: "Easy",
    marks: 5,
    description: "Given pairs (key, value) summing duplicate keys into a TreeMap<String, Integer>, return entries `key:sum` whose key falls lexicographically in [low, high].",
    inputFormat: "n followed by n key tokens, then n followed by n integer values, then low and high.",
    outputFormat: "Space-separated `key:sum` entries sorted by key, or EMPTY.",
    constraints: "0 <= n <= 1000",
    functionSignature: "public static List<String> aggregateInRange(String[] keys, int[] vals, String low, String high)",
    starterCode: `    public static List<String> aggregateInRange(String[] keys, int[] vals, String low, String high) {
        // Write your code here
        return new ArrayList<>();
    }`,
    params: [{ kind: "str[]", var: "keys" }, { kind: "int[]", var: "vals" }, { kind: "str", var: "low" }, { kind: "str", var: "high" }],
    callExpr: "aggregateInRange(keys, vals, low, high)",
    returnKind: "list<str>",
    hints: ["Accumulate sums into TreeMap<String, Integer> and query subMap(low, true, high, true)."],
    publicTestCases: [
      { stdin: "4\ncar apple banana apple\n4\n3 5 2 4\nap c", displayInput: "keys=[car,apple,banana,apple], vals=[3,5,2,4], [ap,c]", expectedOutput: "apple:9 banana:2", explanation: "\"car\" > \"c\", so excluded." },
      { stdin: "1\nzebra\n1\n10\na b", displayInput: "keys=[zebra], vals=[10], [a,b]", expectedOutput: "EMPTY", explanation: "Nothing in [a, b]." }
    ]
  }),
  buildJavaFnQuestion({
    id: "java-map-sort-chars-freq",
    title: "Sort String Characters by Frequency",
    topicId: "java-maps",
    topicName: "Maps",
    subtopic: "Frequency Counting",
    difficulty: "Medium",
    marks: 5,
    description: "Rebuild string s sorted by decreasing character frequency; break ties by ascending character ASCII value.",
    inputFormat: "Single string s.",
    outputFormat: "Frequency-sorted string.",
    constraints: "1 <= s.length() <= 10^4",
    functionSignature: "public static String frequencySortString(String s)",
    starterCode: `    public static String frequencySortString(String s) {
        // Write your code here
        return s;
    }`,
    params: [{ kind: "str", var: "s" }],
    callExpr: "frequencySortString(s)",
    returnKind: "str",
    hints: ["Sort unique characters by frequency desc then char value asc, appending each `freq` times."],
    publicTestCases: [
      { stdin: "tree", displayInput: "\"tree\"", expectedOutput: "eert", explanation: "'e' occurs twice, 'r' < 't' tie break." },
      { stdin: "cccaaa", displayInput: "\"cccaaa\"", expectedOutput: "aaaccc", explanation: "Tie broken alphabetically: 'a' before 'c'." }
    ]
  }),
  buildJavaFnQuestion({
    id: "java-map-min-index-sum",
    title: "Minimum Index Sum of Common Strings",
    topicId: "java-maps",
    topicName: "Maps",
    subtopic: "HashMap",
    difficulty: "Easy",
    marks: 5,
    description: "Given two lists of unique strings `list1` and `list2`, return all common strings that achieve the minimum possible sum `i + j` of their 0-based indices, sorted alphabetically.",
    inputFormat: "String array list1 followed by list2",
    outputFormat: "Space-separated winners sorted alphabetically, or EMPTY.",
    constraints: "0 <= sizes <= 10^4",
    functionSignature: "public static List<String> minIndexSumCommon(String[] list1, String[] list2)",
    starterCode: `    public static List<String> minIndexSumCommon(String[] list1, String[] list2) {
        // Write your code here
        return new ArrayList<>();
    }`,
    params: [{ kind: "str[]", var: "list1" }, { kind: "str[]", var: "list2" }],
    callExpr: "minIndexSumCommon(list1, list2)",
    returnKind: "list<str>",
    hints: ["Index list1 in HashMap<String, Integer>, scan list2 keeping minSum and result list."],
    publicTestCases: [
      { stdin: "3\nKFC Pizza Burger\n3\nBurger Pizza KFC", displayInput: "Pizza (1+1=2) vs Burger (2+0=2) vs KFC (0+2=2)", expectedOutput: "Burger KFC Pizza", explanation: "All three tie at sum 2." },
      { stdin: "2\na b\n2\nc d", displayInput: "no common", expectedOutput: "EMPTY", explanation: "No common strings." }
    ]
  }),
  buildJavaFnQuestion({
    id: "java-map-subarrays-divisible-k",
    title: "Count Subarrays Whose Sum Is Divisible by K",
    topicId: "java-maps",
    topicName: "Maps",
    subtopic: "HashMap",
    difficulty: "Hard",
    marks: 10,
    description: "Given integer array nums (including negatives) and positive divisor k, return the number of non-empty contiguous subarrays whose sum is divisible by k.",
    inputFormat: "Line 1: n\nLine 2: n integers\nLine 3: k",
    outputFormat: "Divisible subarray count.",
    constraints: "0 <= n <= 10^5, 1 <= k <= 10^4",
    functionSignature: "public static long subarraysDivByK(int[] nums, int k)",
    starterCode: `    public static long subarraysDivByK(int[] nums, int k) {
        // Write your code here
        return 0;
    }`,
    params: [{ kind: "int[]", var: "nums" }, { kind: "int", var: "k" }],
    callExpr: "subarraysDivByK(nums, k)",
    returnKind: "long",
    hints: ["Normalize negative remainders via `int rem = (int)(((sum % k) + k) % k)`."],
    publicTestCases: [
      { stdin: "6\n4 5 0 -2 -3 1\n5", displayInput: "[4,5,0,-2,-3,1], k=5", expectedOutput: "7", explanation: "7 subarrays divisible by 5." },
      { stdin: "1\n-5\n5", displayInput: "[-5], k=5", expectedOutput: "1", explanation: "-5 is divisible by 5." }
    ]
  }),
  buildJavaFnQuestion({
    id: "java-map-rabbits-forest",
    title: "Minimum Total Elements From Frequency Replies",
    topicId: "java-maps",
    topicName: "Maps",
    subtopic: "Frequency Counting",
    difficulty: "Medium",
    marks: 5,
    description: "Each answered respondent reports `ans[i]` saying how many OTHER elements share their exact same group. Given `answers`, compute the minimum total population size possible.",
    inputFormat: "Line 1: n\nLine 2: n non-negative integers",
    outputFormat: "Minimum total count.",
    constraints: "0 <= n <= 1000",
    functionSignature: "public static int minTotalGroups(int[] answers)",
    starterCode: `    public static int minTotalGroups(int[] answers) {
        // Write your code here
        return 0;
    }`,
    params: [{ kind: "int[]", var: "answers" }],
    callExpr: "minTotalGroups(answers)",
    returnKind: "int",
    hints: ["At most (val + 1) items can claim `val` per distinct group; take ceil(freq / (val + 1)) * (val + 1)."],
    publicTestCases: [
      { stdin: "3\n1 1 2", displayInput: "[1, 1, 2]", expectedOutput: "5", explanation: "Pair of size 2 + group of size 3 = 5." },
      { stdin: "3\n10 10 10", displayInput: "[10, 10, 10]", expectedOutput: "11", explanation: "All 3 fit in one group of 11." }
    ]
  })
];
