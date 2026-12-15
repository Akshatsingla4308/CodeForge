// ==============================================================================
// Java Pack 2: Arrays (+19) & Strings (+16) = 35 Questions
// ==============================================================================

import { buildJavaFnQuestion } from "./driverBuilders.js";

export const JAVA_PACK_2 = [
  // ---------------- 3. Arrays ----------------
  buildJavaFnQuestion({
    id: "java-arr-kadane-max",
    title: "Maximum Subarray Sum (Kadane)",
    topicId: "java-arrays",
    topicName: "Arrays",
    subtopic: "Subarrays",
    difficulty: "Medium",
    marks: 5,
    description: "Given a non-empty integer array nums (possibly containing negative values), return the maximum sum of any non-empty contiguous subarray.",
    inputFormat: "Line 1: n\nLine 2: n integers",
    outputFormat: "Maximum contiguous subarray sum.",
    constraints: "1 <= n <= 10^5, -10^5 <= nums[i] <= 10^5",
    functionSignature: "public static long maxSubarraySum(int[] nums)",
    starterCode: `    public static long maxSubarraySum(int[] nums) {
        // Write your code here
        return 0;
    }`,
    params: [{ kind: "int[]", var: "nums" }],
    callExpr: "maxSubarraySum(nums)",
    returnKind: "long",
    hints: ["Reset running sum if cur + nums[i] < nums[i], tracking global max with long."],
    publicTestCases: [
      { stdin: "9\n-2 1 -3 4 -1 2 1 -5 4", displayInput: "[-2,1,-3,4,-1,2,1,-5,4]", expectedOutput: "6", explanation: "Subarray [4,-1,2,1] sums to 6." },
      { stdin: "3\n-5 -2 -9", displayInput: "[-5,-2,-9]", expectedOutput: "-2", explanation: "All negatives: pick the largest single element." }
    ]
  }),
  buildJavaFnQuestion({
    id: "java-arr-product-except-self",
    title: "Product of Array Except Self",
    topicId: "java-arrays",
    topicName: "Arrays",
    subtopic: "Prefix Sums",
    difficulty: "Medium",
    marks: 5,
    description: "Given integer array nums, return an array answer where answer[i] equals the product of all elements of nums except nums[i], without using division.",
    inputFormat: "Line 1: n\nLine 2: n integers",
    outputFormat: "Space-separated product array.",
    constraints: "1 <= n <= 10^4, products fit inside signed 64-bit long (returned as long[]).",
    functionSignature: "public static long[] productExceptSelf(int[] nums)",
    starterCode: `    public static long[] productExceptSelf(int[] nums) {
        // Write your code here
        return new long[nums.length];
    }`,
    params: [{ kind: "int[]", var: "nums" }],
    callExpr: "productExceptSelf(nums)",
    returnKind: "long[]",
    hints: ["Compute prefix products left-to-right, then multiply by suffix products right-to-left."],
    publicTestCases: [
      { stdin: "4\n1 2 3 4", displayInput: "[1, 2, 3, 4]", expectedOutput: "24 12 8 6", explanation: "Standard prefix * suffix product." },
      { stdin: "5\n-1 1 0 -3 3", displayInput: "[-1, 1, 0, -3, 3]", expectedOutput: "0 0 9 0 0", explanation: "Single zero makes all other products 0." }
    ]
  }),
  buildJavaFnQuestion({
    id: "java-arr-rotate-right-k",
    title: "Rotate Integer Array Right by K",
    topicId: "java-arrays",
    topicName: "Arrays",
    subtopic: "Array Manipulation",
    difficulty: "Easy",
    marks: 5,
    description: "Rotate the integer array nums in-place to the right by k steps in O(1) extra space.",
    inputFormat: "Line 1: n\nLine 2: n integers\nLine 3: k",
    outputFormat: "Space-separated rotated array, or EMPTY if empty.",
    constraints: "0 <= n <= 10^4, 0 <= k <= 10^9",
    functionSignature: "public static void rotateArray(int[] nums, int k)",
    starterCode: `    public static void rotateArray(int[] nums, int k) {
        // Write your code here
    }`,
    params: [{ kind: "int[]", var: "nums" }, { kind: "int", var: "k" }],
    callExpr: "rotateArray(nums, k)",
    returnKind: "void_arr",
    voidTarget: "nums",
    hints: ["Reverse full array, then reverse [0..k-1], then [k..n-1] after k %= n."],
    publicTestCases: [
      { stdin: "5\n1 2 3 4 5\n2", displayInput: "nums=[1,2,3,4,5], k=2", expectedOutput: "4 5 1 2 3", explanation: "Shifted right by 2." },
      { stdin: "3\n10 20 30\n4", displayInput: "nums=[10,20,30], k=4", expectedOutput: "30 10 20", explanation: "4 % 3 = 1." }
    ]
  }),
  buildJavaFnQuestion({
    id: "java-arr-equilibrium-pivot",
    title: "Find Pivot (Equilibrium) Index",
    topicId: "java-arrays",
    topicName: "Arrays",
    subtopic: "Prefix Sums",
    difficulty: "Easy",
    marks: 5,
    description: "Return the leftmost index i where the sum of elements strictly to the left equals the sum strictly to the right. Return -1 if no such index exists.",
    inputFormat: "Line 1: n\nLine 2: n integers",
    outputFormat: "Leftmost pivot index or -1.",
    constraints: "0 <= n <= 10^5",
    functionSignature: "public static int pivotIndex(int[] nums)",
    starterCode: `    public static int pivotIndex(int[] nums) {
        // Write your code here
        return -1;
    }`,
    params: [{ kind: "int[]", var: "nums" }],
    callExpr: "pivotIndex(nums)",
    returnKind: "int",
    hints: ["Compute totalSum first; at index i check leftSum == totalSum - leftSum - nums[i]."],
    publicTestCases: [
      { stdin: "6\n1 7 3 6 5 6", displayInput: "[1, 7, 3, 6, 5, 6]", expectedOutput: "3", explanation: "Left 1+7+3 = 11 == Right 5+6 = 11." },
      { stdin: "3\n1 2 3", displayInput: "[1, 2, 3]", expectedOutput: "-1", explanation: "No equilibrium index exists." }
    ]
  }),
  buildJavaFnQuestion({
    id: "java-arr-leaders",
    title: "Leaders in an Array",
    topicId: "java-arrays",
    topicName: "Arrays",
    subtopic: "Array Manipulation",
    difficulty: "Easy",
    marks: 5,
    description: "An element is a leader if it is greater than or equal to every element strictly to its right. Return all leaders preserving original left-to-right order.",
    inputFormat: "Line 1: n\nLine 2: n integers",
    outputFormat: "Space-separated leaders in order, or EMPTY if empty.",
    constraints: "0 <= n <= 10^4",
    functionSignature: "public static List<Integer> findLeaders(int[] nums)",
    starterCode: `    public static List<Integer> findLeaders(int[] nums) {
        // Write your code here
        return new ArrayList<>();
    }`,
    params: [{ kind: "int[]", var: "nums" }],
    callExpr: "findLeaders(nums)",
    returnKind: "list<int>",
    hints: ["Scan right-to-left keeping running max, then reverse the collected list."],
    publicTestCases: [
      { stdin: "6\n16 17 4 3 5 2", displayInput: "[16, 17, 4, 3, 5, 2]", expectedOutput: "17 5 2", explanation: "17 >= max right, 5 >= 2, 2 >= none." },
      { stdin: "3\n5 5 5", displayInput: "[5, 5, 5]", expectedOutput: "5 5 5", explanation: "Equal elements count as leaders." }
    ]
  }),
  buildJavaFnQuestion({
    id: "java-arr-majority-moore",
    title: "Majority Element (> N/2 Times)",
    topicId: "java-arrays",
    topicName: "Arrays",
    subtopic: "Boyer-Moore",
    difficulty: "Easy",
    marks: 5,
    description: "Return the element appearing strictly more than floor(n / 2) times in nums, or Integer.MIN_VALUE if none exists.",
    inputFormat: "Line 1: n\nLine 2: n integers",
    outputFormat: "Majority integer or -2147483648 if none.",
    constraints: "1 <= n <= 10^5",
    functionSignature: "public static int majorityElement(int[] nums)",
    starterCode: `    public static int majorityElement(int[] nums) {
        // Write your code here
        return Integer.MIN_VALUE;
    }`,
    params: [{ kind: "int[]", var: "nums" }],
    callExpr: "majorityElement(nums)",
    returnKind: "int",
    hints: ["Use Boyer-Moore voting in pass 1 and count frequency in pass 2 to confirm."],
    publicTestCases: [
      { stdin: "7\n2 2 1 1 1 2 2", displayInput: "[2,2,1,1,1,2,2]", expectedOutput: "2", explanation: "2 appears 4/7 times (> 3)." },
      { stdin: "4\n1 2 3 4", displayInput: "[1,2,3,4]", expectedOutput: "-2147483648", explanation: "No element appears more than twice." }
    ]
  }),
  buildJavaFnQuestion({
    id: "java-arr-missing-number",
    title: "Missing Number from 0 to N",
    topicId: "java-arrays",
    topicName: "Arrays",
    subtopic: "Array Manipulation",
    difficulty: "Easy",
    marks: 5,
    description: "Given array nums of length n containing n distinct integers from [0, n], return the single missing number.",
    inputFormat: "Line 1: n\nLine 2: n distinct integers",
    outputFormat: "Missing integer in [0, n].",
    constraints: "1 <= n <= 10^5",
    functionSignature: "public static int missingNumber(int[] nums)",
    starterCode: `    public static int missingNumber(int[] nums) {
        // Write your code here
        return 0;
    }`,
    params: [{ kind: "int[]", var: "nums" }],
    callExpr: "missingNumber(nums)",
    returnKind: "int",
    hints: ["XOR every index 0..n with every nums[i], avoiding arithmetic overflow."],
    publicTestCases: [
      { stdin: "3\n3 0 1", displayInput: "[3, 0, 1]", expectedOutput: "2", explanation: "Range [0..3] misses 2." },
      { stdin: "2\n0 1", displayInput: "[0, 1]", expectedOutput: "2", explanation: "Range [0..2] misses 2." }
    ]
  }),
  buildJavaFnQuestion({
    id: "java-arr-buy-sell-stock",
    title: "Best Time to Buy and Sell Stock",
    topicId: "java-arrays",
    topicName: "Arrays",
    subtopic: "Prefix Min",
    difficulty: "Easy",
    marks: 5,
    description: "Given daily stock prices, compute the maximum profit from at most one buy followed by one future sell. Return 0 if no profit is possible.",
    inputFormat: "Line 1: n\nLine 2: n prices",
    outputFormat: "Maximum single-transaction profit.",
    constraints: "0 <= n <= 10^5, 0 <= prices[i] <= 10^6",
    functionSignature: "public static int maxProfit(int[] prices)",
    starterCode: `    public static int maxProfit(int[] prices) {
        // Write your code here
        return 0;
    }`,
    params: [{ kind: "int[]", var: "prices" }],
    callExpr: "maxProfit(prices)",
    returnKind: "int",
    hints: ["Track minimum price seen so far and update max(profit, price - minSoFar)."],
    publicTestCases: [
      { stdin: "6\n7 1 5 3 6 4", displayInput: "[7, 1, 5, 3, 6, 4]", expectedOutput: "5", explanation: "Buy at 1, sell at 6 -> profit 5." },
      { stdin: "4\n9 7 4 1", displayInput: "[9, 7, 4, 1]", expectedOutput: "0", explanation: "Prices only decline -> profit 0." }
    ]
  }),
  buildJavaFnQuestion({
    id: "java-arr-buy-sell-multiple",
    title: "Stock Trading Multi-Transaction Profit",
    topicId: "java-arrays",
    topicName: "Arrays",
    subtopic: "Greedy",
    difficulty: "Medium",
    marks: 5,
    description: "With prices[i] per day, you may buy and sell any number of times (holding at most one share at a time). Return total maximum profit.",
    inputFormat: "Line 1: n\nLine 2: n prices",
    outputFormat: "Maximum total profit.",
    constraints: "0 <= n <= 10^5",
    functionSignature: "public static long maxTotalProfit(int[] prices)",
    starterCode: `    public static long maxTotalProfit(int[] prices) {
        // Write your code here
        return 0;
    }`,
    params: [{ kind: "int[]", var: "prices" }],
    callExpr: "maxTotalProfit(prices)",
    returnKind: "long",
    hints: ["Accumulate every positive consecutive rise prices[i] - prices[i - 1]."],
    publicTestCases: [
      { stdin: "6\n7 1 5 3 6 4", displayInput: "[7, 1, 5, 3, 6, 4]", expectedOutput: "7", explanation: "(5-1) + (6-3) = 7." },
      { stdin: "5\n1 2 3 4 5", displayInput: "[1, 2, 3, 4, 5]", expectedOutput: "4", explanation: "Sum of positive increments = 4." }
    ]
  }),
  buildJavaFnQuestion({
    id: "java-arr-max-product-subarray",
    title: "Maximum Product Subarray",
    topicId: "java-arrays",
    topicName: "Arrays",
    subtopic: "Subarrays",
    difficulty: "Medium",
    marks: 5,
    description: "Given a non-empty integer array nums, find the contiguous subarray with the largest product and return that product.",
    inputFormat: "Line 1: n\nLine 2: n integers",
    outputFormat: "Maximum subarray product (64-bit long).",
    constraints: "1 <= n <= 10^4, products fit within signed 64-bit long",
    functionSignature: "public static long maxProductSubarray(int[] nums)",
    starterCode: `    public static long maxProductSubarray(int[] nums) {
        // Write your code here
        return 0;
    }`,
    params: [{ kind: "int[]", var: "nums" }],
    callExpr: "maxProductSubarray(nums)",
    returnKind: "long",
    hints: ["Track both curMax and curMin because multiplying by a negative swaps max and min."],
    publicTestCases: [
      { stdin: "4\n2 3 -2 4", displayInput: "[2, 3, -2, 4]", expectedOutput: "6", explanation: "[2, 3] has product 6." },
      { stdin: "3\n-2 0 -1", displayInput: "[-2, 0, -1]", expectedOutput: "0", explanation: "0 beats negative single elements." }
    ]
  }),
  buildJavaFnQuestion({
    id: "java-arr-diagonal-sum",
    title: "Matrix Primary & Secondary Diagonal Sum",
    topicId: "java-arrays",
    topicName: "Arrays",
    subtopic: "Multidimensional Arrays",
    difficulty: "Easy",
    marks: 5,
    description: "Given an n x n square integer matrix, return the sum of its main diagonal and anti-diagonal without double-counting the center cell.",
    inputFormat: "Line 1: n n\nNext n lines: n integers",
    outputFormat: "Single integer diagonal sum.",
    constraints: "0 <= n <= 200",
    functionSignature: "public static long diagonalSum(int[][] mat)",
    starterCode: `    public static long diagonalSum(int[][] mat) {
        // Write your code here
        return 0;
    }`,
    params: [{ kind: "int[][]", var: "mat" }],
    callExpr: "diagonalSum(mat)",
    returnKind: "long",
    hints: ["Add mat[i][i] and (if n - 1 - i != i) mat[i][n - 1 - i]."],
    publicTestCases: [
      { stdin: "3 3\n1 2 3\n4 5 6\n7 8 9", displayInput: "3x3 1..9", expectedOutput: "25", explanation: "1+5+9 + 3+7 = 25." },
      { stdin: "2 2\n1 1\n1 1", displayInput: "2x2 ones", expectedOutput: "4", explanation: "Even n has no shared center cell." }
    ]
  }),
  buildJavaFnQuestion({
    id: "java-arr-transpose-matrix",
    title: "Transpose 2D Matrix",
    topicId: "java-arrays",
    topicName: "Arrays",
    subtopic: "Multidimensional Arrays",
    difficulty: "Easy",
    marks: 5,
    description: "Return the transpose of an R x C integer matrix as a C x R matrix.",
    inputFormat: "Line 1: R C\nNext R lines: C integers",
    outputFormat: "C lines of R space-separated integers.",
    constraints: "1 <= R, C <= 100",
    functionSignature: "public static int[][] transposeMatrix(int[][] mat)",
    starterCode: `    public static int[][] transposeMatrix(int[][] mat) {
        // Write your code here
        return new int[0][0];
    }`,
    params: [{ kind: "int[][]", var: "mat" }],
    callExpr: "transposeMatrix(mat)",
    returnKind: "int[][]",
    hints: ["Allocate res[cols][rows] and set res[j][i] = mat[i][j]."],
    publicTestCases: [
      { stdin: "2 3\n1 2 3\n4 5 6", displayInput: "[[1,2,3],[4,5,6]]", expectedOutput: "1 4\n2 5\n3 6", explanation: "Rows become columns." },
      { stdin: "1 1\n7", displayInput: "[[7]]", expectedOutput: "7", explanation: "1x1 transpose equals itself." }
    ]
  }),
  buildJavaFnQuestion({
    id: "java-arr-rotate-matrix-90",
    title: "Rotate Square Matrix 90 Degrees Clockwise",
    topicId: "java-arrays",
    topicName: "Arrays",
    subtopic: "Multidimensional Arrays",
    difficulty: "Medium",
    marks: 5,
    description: "Rotate an n x n square matrix 90 degrees clockwise in-place and return it.",
    inputFormat: "Line 1: n n\nNext n lines: n integers",
    outputFormat: "n rows of rotated matrix.",
    constraints: "1 <= n <= 100",
    functionSignature: "public static int[][] rotateMatrix90(int[][] mat)",
    starterCode: `    public static int[][] rotateMatrix90(int[][] mat) {
        // Write your code here
        return mat;
    }`,
    params: [{ kind: "int[][]", var: "mat" }],
    callExpr: "rotateMatrix90(mat)",
    returnKind: "int[][]",
    hints: ["Transpose mat across main diagonal, then reverse every row."],
    publicTestCases: [
      { stdin: "3 3\n1 2 3\n4 5 6\n7 8 9", displayInput: "3x3 1..9", expectedOutput: "7 4 1\n8 5 2\n9 6 3", explanation: "Standard clockwise rotation." },
      { stdin: "2 2\n1 2\n3 4", displayInput: "2x2 [[1,2],[3,4]]", expectedOutput: "3 1\n4 2", explanation: "2x2 clockwise rotation." }
    ]
  }),
  buildJavaFnQuestion({
    id: "java-arr-spiral-order",
    title: "Spiral Matrix Traversal",
    topicId: "java-arrays",
    topicName: "Arrays",
    subtopic: "Multidimensional Arrays",
    difficulty: "Medium",
    marks: 5,
    description: "Return all elements of an m x n matrix in clockwise spiral order starting from top-left.",
    inputFormat: "Line 1: m n\nNext m lines: n integers",
    outputFormat: "Space-separated elements in spiral order.",
    constraints: "0 <= m, n <= 100",
    functionSignature: "public static List<Integer> spiralOrder(int[][] mat)",
    starterCode: `    public static List<Integer> spiralOrder(int[][] mat) {
        // Write your code here
        return new ArrayList<>();
    }`,
    params: [{ kind: "int[][]", var: "mat" }],
    callExpr: "spiralOrder(mat)",
    returnKind: "list<int>",
    hints: ["Maintain top, bottom, left, right bounds and shrink them after each edge traversal."],
    publicTestCases: [
      { stdin: "3 3\n1 2 3\n4 5 6\n7 8 9", displayInput: "3x3 matrix", expectedOutput: "1 2 3 6 9 8 7 4 5", explanation: "Clockwise outer ring then center." },
      { stdin: "1 4\n10 20 30 40", displayInput: "1x4 row", expectedOutput: "10 20 30 40", explanation: "Single row finishes in 1 pass." }
    ]
  }),
  buildJavaFnQuestion({
    id: "java-arr-merge-intervals",
    title: "Merge Overlapping Intervals",
    topicId: "java-arrays",
    topicName: "Arrays",
    subtopic: "Sorting & Arrays",
    difficulty: "Medium",
    marks: 10,
    description: "Given intervals[i] = [start, end] as an n x 2 matrix, merge all overlapping intervals and return the sorted merged rows.",
    inputFormat: "Line 1: n 2\nNext n lines: start end",
    outputFormat: "Each merged interval as `start end` on separate lines, or EMPTY.",
    constraints: "0 <= n <= 10^4",
    functionSignature: "public static int[][] mergeIntervals(int[][] intervals)",
    starterCode: `    public static int[][] mergeIntervals(int[][] intervals) {
        // Write your code here
        return new int[0][0];
    }`,
    params: [{ kind: "int[][]", var: "intervals" }],
    callExpr: "mergeIntervals(intervals)",
    returnKind: "int[][]",
    hints: ["Sort by start ascending, then extend last.end = max(last.end, cur.end) when overlapping."],
    publicTestCases: [
      { stdin: "4 2\n1 3\n2 6\n8 10\n15 18", displayInput: "[[1,3],[2,6],[8,10],[15,18]]", expectedOutput: "1 6\n8 10\n15 18", explanation: "[1,3] merges with [2,6]." },
      { stdin: "2 2\n1 4\n4 5", displayInput: "[[1,4],[4,5]]", expectedOutput: "1 5", explanation: "Touching endpoints overlap and merge." }
    ]
  }),
  buildJavaFnQuestion({
    id: "java-arr-next-permutation",
    title: "Next Lexicographical Permutation",
    topicId: "java-arrays",
    topicName: "Arrays",
    subtopic: "Array Manipulation",
    difficulty: "Hard",
    marks: 10,
    description: "Rearrange array nums in-place into its lexicographically next greater permutation, or sort ascending if already at the largest permutation.",
    inputFormat: "Line 1: n\nLine 2: n integers",
    outputFormat: "Space-separated next permutation.",
    constraints: "1 <= n <= 10^4",
    functionSignature: "public static void nextPermutation(int[] nums)",
    starterCode: `    public static void nextPermutation(int[] nums) {
        // Write your code here
    }`,
    params: [{ kind: "int[]", var: "nums" }],
    callExpr: "nextPermutation(nums)",
    returnKind: "void_arr",
    voidTarget: "nums",
    hints: ["Find rightmost nums[i] < nums[i+1], swap with smallest larger value on right, reverse suffix [i+1..end]."],
    publicTestCases: [
      { stdin: "3\n1 2 3", displayInput: "[1, 2, 3]", expectedOutput: "1 3 2", explanation: "Next lexicographical arrangement." },
      { stdin: "3\n3 2 1", displayInput: "[3, 2, 1]", expectedOutput: "1 2 3", explanation: "Wraps around to smallest." }
    ]
  }),
  buildJavaFnQuestion({
    id: "java-arr-circular-kadane",
    title: "Maximum Circular Subarray Sum",
    topicId: "java-arrays",
    topicName: "Arrays",
    subtopic: "Subarrays",
    difficulty: "Hard",
    marks: 10,
    description: "Given a circular integer array nums (where end connects back to start), return the maximum possible sum of a non-empty contiguous subarray.",
    inputFormat: "Line 1: n\nLine 2: n integers",
    outputFormat: "Maximum circular subarray sum.",
    constraints: "1 <= n <= 10^5",
    functionSignature: "public static long maxCircularSum(int[] nums)",
    starterCode: `    public static long maxCircularSum(int[] nums) {
        // Write your code here
        return 0;
    }`,
    params: [{ kind: "int[]", var: "nums" }],
    callExpr: "maxCircularSum(nums)",
    returnKind: "long",
    hints: ["Result is max(maxKadane, totalSum - minKadane) unless maxKadane < 0."],
    publicTestCases: [
      { stdin: "3\n5 -3 5", displayInput: "[5, -3, 5]", expectedOutput: "10", explanation: "Wrapping [5, 5] sums to 10." },
      { stdin: "3\n-3 -2 -3", displayInput: "[-3, -2, -3]", expectedOutput: "-2", explanation: "All negative: cannot wrap to empty array." }
    ]
  }),
  buildJavaFnQuestion({
    id: "java-arr-zero-sum-count",
    title: "Count Subarrays With Zero Sum",
    topicId: "java-arrays",
    topicName: "Arrays",
    subtopic: "Prefix Sums",
    difficulty: "Medium",
    marks: 5,
    description: "Given an integer array nums, count the total number of contiguous subarrays whose sum equals 0.",
    inputFormat: "Line 1: n\nLine 2: n integers",
    outputFormat: "Total zero-sum subarrays.",
    constraints: "0 <= n <= 10^5",
    functionSignature: "public static long countZeroSumSubarrays(int[] nums)",
    starterCode: `    public static long countZeroSumSubarrays(int[] nums) {
        // Write your code here
        return 0;
    }`,
    params: [{ kind: "int[]", var: "nums" }],
    callExpr: "countZeroSumSubarrays(nums)",
    returnKind: "long",
    hints: ["Store prefixSum -> frequency in a HashMap initialized with (0L -> 1)."],
    publicTestCases: [
      { stdin: "6\n6 -1 -3 4 -2 2", displayInput: "[6,-1,-3,4,-2,2]", expectedOutput: "3", explanation: "[-1,-3,4], [-2,2], and [-1,-3,4,-2,2]." },
      { stdin: "3\n0 0 0", displayInput: "[0, 0, 0]", expectedOutput: "6", explanation: "All 3*(3+1)/2 = 6 subarrays sum to 0." }
    ]
  }),
  buildJavaFnQuestion({
    id: "java-arr-max-gap",
    title: "Maximum Gap Between Sorted Successive Elements",
    topicId: "java-arrays",
    topicName: "Arrays",
    subtopic: "Array Manipulation",
    difficulty: "Hard",
    marks: 10,
    description: "Return the maximum difference between two successive elements if nums were sorted. Return 0 if nums contains fewer than 2 elements.",
    inputFormat: "Line 1: n\nLine 2: n integers",
    outputFormat: "Maximum successive sorted gap.",
    constraints: "0 <= n <= 10^5",
    functionSignature: "public static int maximumGap(int[] nums)",
    starterCode: `    public static int maximumGap(int[] nums) {
        // Write your code here
        return 0;
    }`,
    params: [{ kind: "int[]", var: "nums" }],
    callExpr: "maximumGap(nums)",
    returnKind: "int",
    hints: ["Sort copy or apply pigeonhole bucket sort to compute neighbor deltas."],
    publicTestCases: [
      { stdin: "4\n3 6 9 1", displayInput: "[3, 6, 9, 1]", expectedOutput: "3", explanation: "Sorted [1,3,6,9] has max step 3." },
      { stdin: "1\n10", displayInput: "[10]", expectedOutput: "0", explanation: "Fewer than 2 elements -> 0." }
    ]
  }),

  // ---------------- 4. Strings ----------------
  buildJavaFnQuestion({
    id: "java-str-valid-anagram",
    title: "Valid Anagram Check",
    topicId: "java-strings",
    topicName: "Strings",
    subtopic: "Character Frequency",
    difficulty: "Easy",
    marks: 5,
    description: "Given two lowercase strings s and t, return true if t is an anagram of s (uses the exact same character multiset), else false.",
    inputFormat: "Two strings s t",
    outputFormat: "true or false.",
    constraints: "1 <= s.length(), t.length() <= 10^5",
    functionSignature: "public static boolean isAnagram(String s, String t)",
    starterCode: `    public static boolean isAnagram(String s, String t) {
        // Write your code here
        return false;
    }`,
    params: [{ kind: "str", var: "s" }, { kind: "str", var: "t" }],
    callExpr: "isAnagram(s, t)",
    returnKind: "bool",
    hints: ["Check lengths first, then track int[26] delta counts."],
    publicTestCases: [
      { stdin: "listen silent", displayInput: "\"listen\", \"silent\"", expectedOutput: "true", explanation: "Both contain identical letters." },
      { stdin: "rat car", displayInput: "\"rat\", \"car\"", expectedOutput: "false", explanation: "Mismatched characters." }
    ]
  }),
  buildJavaFnQuestion({
    id: "java-str-longest-common-prefix",
    title: "Longest Common Prefix",
    topicId: "java-strings",
    topicName: "Strings",
    subtopic: "Substrings",
    difficulty: "Easy",
    marks: 5,
    description: "Find the longest common prefix string shared by all strings in array strs. Return \"NONE\" if no common prefix exists.",
    inputFormat: "Line 1: n\nLine 2: n whitespace-separated strings",
    outputFormat: "Longest common prefix or NONE.",
    constraints: "1 <= n <= 500",
    functionSignature: "public static String longestCommonPrefix(String[] strs)",
    starterCode: `    public static String longestCommonPrefix(String[] strs) {
        // Write your code here
        return "";
    }`,
    params: [{ kind: "str[]", var: "strs" }],
    callExpr: "longestCommonPrefix(strs)",
    returnKind: "str",
    hints: ["Shorten candidate prefix until every string startsWith(prefix); return \"NONE\" if empty."],
    publicTestCases: [
      { stdin: "3\nflower flow flight", displayInput: "[\"flower\",\"flow\",\"flight\"]", expectedOutput: "fl", explanation: "All begin with \"fl\"." },
      { stdin: "3\ndog racecar car", displayInput: "[\"dog\",\"racecar\",\"car\"]", expectedOutput: "NONE", explanation: "No shared starting characters." }
    ]
  }),
  buildJavaFnQuestion({
    id: "java-str-compression",
    title: "Run-Length String Compression",
    topicId: "java-strings",
    topicName: "Strings",
    subtopic: "StringBuilder",
    difficulty: "Easy",
    marks: 5,
    description: "Compress consecutive repeating characters in string s into `char + count` (omit count if 1). Example: \"aaabb\" -> \"a3b2\", \"abc\" -> \"abc\".",
    inputFormat: "Single string s.",
    outputFormat: "Compressed string.",
    constraints: "1 <= s.length() <= 10^4",
    functionSignature: "public static String compressString(String s)",
    starterCode: `    public static String compressString(String s) {
        // Write your code here
        return s;
    }`,
    params: [{ kind: "str", var: "s" }],
    callExpr: "compressString(s)",
    returnKind: "str",
    hints: ["Count consecutive identical chars with two indices and append count only when count > 1."],
    publicTestCases: [
      { stdin: "aaabbc", displayInput: "\"aaabbc\"", expectedOutput: "a3b2c", explanation: "Single 'c' keeps no count." },
      { stdin: "abcd", displayInput: "\"abcd\"", expectedOutput: "abcd", explanation: "No runs > 1." }
    ]
  }),
  buildJavaFnQuestion({
    id: "java-str-reverse-words",
    title: "Reverse Words in a Sentence",
    topicId: "java-strings",
    topicName: "Strings",
    subtopic: "StringBuilder",
    difficulty: "Easy",
    marks: 5,
    description: "Given a line containing words separated by arbitrary spaces, reverse the order of words separated by single spaces with no leading or trailing whitespace.",
    inputFormat: "Single line sentence.",
    outputFormat: "Reversed words single-space separated, or EMPTY if blank.",
    constraints: "0 <= length <= 10^4",
    functionSignature: "public static String reverseWords(String s)",
    starterCode: `    public static String reverseWords(String s) {
        // Write your code here
        return "";
    }`,
    params: [{ kind: "line", var: "s" }],
    callExpr: "reverseWords(s)",
    returnKind: "str",
    hints: ["Trim, split on \\\\s+, and join backward with StringBuilder."],
    publicTestCases: [
      { stdin: "  the   sky  is blue ", displayInput: "\"  the   sky  is blue \"", expectedOutput: "blue is sky the", explanation: "Collapsed extra whitespace cleanly." },
      { stdin: "hello", displayInput: "\"hello\"", expectedOutput: "hello", explanation: "Single word." }
    ]
  }),
  buildJavaFnQuestion({
    id: "java-str-isomorphic",
    title: "Isomorphic Strings Check",
    topicId: "java-strings",
    topicName: "Strings",
    subtopic: "Character Frequency",
    difficulty: "Medium",
    marks: 5,
    description: "Two strings s and t are isomorphic if characters in s can be mapped 1-to-1 (bijection) to form t while preserving character order.",
    inputFormat: "Two strings s t",
    outputFormat: "true or false.",
    constraints: "1 <= s.length(), t.length() <= 10^4",
    functionSignature: "public static boolean isIsomorphic(String s, String t)",
    starterCode: `    public static boolean isIsomorphic(String s, String t) {
        // Write your code here
        return false;
    }`,
    params: [{ kind: "str", var: "s" }, { kind: "str", var: "t" }],
    callExpr: "isIsomorphic(s, t)",
    returnKind: "bool",
    hints: ["Track last-seen positions int[256] for both strings concurrently."],
    publicTestCases: [
      { stdin: "paper title", displayInput: "\"paper\", \"title\"", expectedOutput: "true", explanation: "p->t, a->i, e->l, r->e is 1-to-1." },
      { stdin: "foo bar", displayInput: "\"foo\", \"bar\"", expectedOutput: "false", explanation: "'o' cannot map to both 'a' and 'r'." }
    ]
  }),
  buildJavaFnQuestion({
    id: "java-str-rotation-check",
    title: "Check Cyclic String Rotation",
    topicId: "java-strings",
    topicName: "Strings",
    subtopic: "Substrings",
    difficulty: "Easy",
    marks: 5,
    description: "Return true if string goal can be formed by shifting string s cyclically any number of steps, else false.",
    inputFormat: "Two strings s goal",
    outputFormat: "true or false.",
    constraints: "1 <= s.length(), goal.length() <= 10^4",
    functionSignature: "public static boolean isRotation(String s, String goal)",
    starterCode: `    public static boolean isRotation(String s, String goal) {
        // Write your code here
        return false;
    }`,
    params: [{ kind: "str", var: "s" }, { kind: "str", var: "goal" }],
    callExpr: "isRotation(s, goal)",
    returnKind: "bool",
    hints: ["Check s.length() == goal.length() && (s + s).contains(goal)."],
    publicTestCases: [
      { stdin: "abcde cdeab", displayInput: "\"abcde\", \"cdeab\"", expectedOutput: "true", explanation: "abcdeabcde contains cdeab." },
      { stdin: "abc acb", displayInput: "\"abc\", \"acb\"", expectedOutput: "false", explanation: "Not a cyclic shift." }
    ]
  }),
  buildJavaFnQuestion({
    id: "java-str-roman-to-int",
    title: "Roman Numeral to Integer",
    topicId: "java-strings",
    topicName: "Strings",
    subtopic: "String Manipulation",
    difficulty: "Easy",
    marks: 5,
    description: "Convert a valid Roman numeral string (I..M, including subtractive pairs like IV, IX, XL, XC, CD, CM) into its integer value.",
    inputFormat: "Roman numeral string s.",
    outputFormat: "Converted integer.",
    constraints: "1 <= value <= 3999",
    functionSignature: "public static int romanToInt(String s)",
    starterCode: `    public static int romanToInt(String s) {
        // Write your code here
        return 0;
    }`,
    params: [{ kind: "str", var: "s" }],
    callExpr: "romanToInt(s)",
    returnKind: "int",
    hints: ["If current symbol value < next symbol value, subtract current; otherwise add."],
    publicTestCases: [
      { stdin: "MCMXCIV", displayInput: "\"MCMXCIV\"", expectedOutput: "1994", explanation: "1000 + 900 + 90 + 4 = 1994." },
      { stdin: "LVIII", displayInput: "\"LVIII\"", expectedOutput: "58", explanation: "50 + 5 + 3 = 58." }
    ]
  }),
  buildJavaFnQuestion({
    id: "java-str-int-to-roman",
    title: "Integer to Roman Numeral",
    topicId: "java-strings",
    topicName: "Strings",
    subtopic: "StringBuilder",
    difficulty: "Medium",
    marks: 5,
    description: "Convert an integer n in [1, 3999] into its standard Roman numeral string representation.",
    inputFormat: "Integer n.",
    outputFormat: "Roman numeral string.",
    constraints: "1 <= n <= 3999",
    functionSignature: "public static String intToRoman(int n)",
    starterCode: `    public static String intToRoman(int n) {
        // Write your code here
        return "";
    }`,
    params: [{ kind: "int", var: "n" }],
    callExpr: "intToRoman(n)",
    returnKind: "str",
    hints: ["Greedy table from 1000 down through 900, 500, 400 ... 4, 1."],
    publicTestCases: [
      { stdin: "1994", displayInput: "1994", expectedOutput: "MCMXCIV", explanation: "1000+900+90+4." },
      { stdin: "49", displayInput: "49", expectedOutput: "XLIX", explanation: "40 + 9." }
    ]
  }),
  buildJavaFnQuestion({
    id: "java-str-longest-palin-substr",
    title: "Longest Palindromic Substring",
    topicId: "java-strings",
    topicName: "Strings",
    subtopic: "Palindromes",
    difficulty: "Medium",
    marks: 10,
    description: "Return the longest palindromic substring inside s. If multiple share the same maximum length, return the earliest occurring one.",
    inputFormat: "String s.",
    outputFormat: "Longest palindromic substring.",
    constraints: "1 <= s.length() <= 1000",
    functionSignature: "public static String longestPalindrome(String s)",
    starterCode: `    public static String longestPalindrome(String s) {
        // Write your code here
        return "";
    }`,
    params: [{ kind: "str", var: "s" }],
    callExpr: "longestPalindrome(s)",
    returnKind: "str",
    hints: ["Expand around each center (both odd i,i and even i,i+1), updating best strictly on > length."],
    publicTestCases: [
      { stdin: "babad", displayInput: "\"babad\"", expectedOutput: "bab", explanation: "\"bab\" appears earlier than \"aba\"." },
      { stdin: "cbbd", displayInput: "\"cbbd\"", expectedOutput: "bb", explanation: "Even-length center palindrome." }
    ]
  }),
  buildJavaFnQuestion({
    id: "java-str-decode-nested",
    title: "Decode Nested K-Repeated String",
    topicId: "java-strings",
    topicName: "Strings",
    subtopic: "StringBuilder",
    difficulty: "Medium",
    marks: 10,
    description: "Given encoded string following k[encoded] rules (like \"3[a2[c]]\"), return the decoded string.",
    inputFormat: "Encoded string s.",
    outputFormat: "Decoded string.",
    constraints: "1 <= s.length() <= 1000, output length <= 10^5",
    functionSignature: "public static String decodeString(String s)",
    starterCode: `    public static String decodeString(String s) {
        // Write your code here
        return "";
    }`,
    params: [{ kind: "str", var: "s" }],
    callExpr: "decodeString(s)",
    returnKind: "str",
    hints: ["Use two stacks: countStack for repeat factors and builderStack for surrounding strings."],
    publicTestCases: [
      { stdin: "3[a2[c]]", displayInput: "\"3[a2[c]]\"", expectedOutput: "accaccacc", explanation: "Inner 2[c]=cc, outer 3[acc]." },
      { stdin: "2[abc]3[cd]ef", displayInput: "\"2[abc]3[cd]ef\"", expectedOutput: "abcabccdcdcdef", explanation: "Sequential groups concatenate." }
    ]
  }),
  buildJavaFnQuestion({
    id: "java-str-min-window-substr",
    title: "Minimum Window Substring",
    topicId: "java-strings",
    topicName: "Strings",
    subtopic: "Substrings",
    difficulty: "Hard",
    marks: 10,
    description: "Return the smallest substring of s that contains every character of t (with required multiplicities). Return \"NONE\" if no such window exists.",
    inputFormat: "Two strings s t",
    outputFormat: "Smallest valid substring or NONE.",
    constraints: "1 <= s.length(), t.length() <= 10^4",
    functionSignature: "public static String minWindowSubstring(String s, String t)",
    starterCode: `    public static String minWindowSubstring(String s, String t) {
        // Write your code here
        return "NONE";
    }`,
    params: [{ kind: "str", var: "s" }, { kind: "str", var: "t" }],
    callExpr: "minWindowSubstring(s, t)",
    returnKind: "str",
    hints: ["Expand right to cover needed chars, then shrink left greedily while maintaining validity."],
    publicTestCases: [
      { stdin: "ADOBECODEBANC ABC", displayInput: "s=\"ADOBECODEBANC\", t=\"ABC\"", expectedOutput: "BANC", explanation: "BANC is the shortest window covering A, B, C." },
      { stdin: "a aa", displayInput: "s=\"a\", t=\"aa\"", expectedOutput: "NONE", explanation: "Insufficient 'a' count." }
    ]
  }),
  buildJavaFnQuestion({
    id: "java-str-count-palindromic-substrings",
    title: "Count All Palindromic Substrings",
    topicId: "java-strings",
    topicName: "Strings",
    subtopic: "Palindromes",
    difficulty: "Medium",
    marks: 5,
    description: "Given string s, return the total number of non-empty palindromic substrings in s (distinct start/end indices count separately).",
    inputFormat: "String s.",
    outputFormat: "Total palindromic substring count.",
    constraints: "1 <= s.length() <= 1000",
    functionSignature: "public static int countPalindromicSubstrings(String s)",
    starterCode: `    public static int countPalindromicSubstrings(String s) {
        // Write your code here
        return 0;
    }`,
    params: [{ kind: "str", var: "s" }],
    callExpr: "countPalindromicSubstrings(s)",
    returnKind: "int",
    hints: ["Count outward expansions around all 2n - 1 centers."],
    publicTestCases: [
      { stdin: "aaa", displayInput: "\"aaa\"", expectedOutput: "6", explanation: "3 singles, 2 doubles, 1 triple." },
      { stdin: "abc", displayInput: "\"abc\"", expectedOutput: "3", explanation: "Only single characters are palindromes." }
    ]
  }),
  buildJavaFnQuestion({
    id: "java-str-multiply-strings",
    title: "Multiply Two Arbitrary-Length Numeric Strings",
    topicId: "java-strings",
    topicName: "Strings",
    subtopic: "StringBuilder",
    difficulty: "Medium",
    marks: 10,
    description: "Multiply two non-negative integers given as decimal strings num1 and num2 without using BigInteger.",
    inputFormat: "Two numeric strings num1 num2",
    outputFormat: "Product string without leading zeroes.",
    constraints: "1 <= digits <= 200",
    functionSignature: "public static String multiplyNumericStrings(String num1, String num2)",
    starterCode: `    public static String multiplyNumericStrings(String num1, String num2) {
        // Write your code here
        return "0";
    }`,
    params: [{ kind: "str", var: "num1" }, { kind: "str", var: "num2" }],
    callExpr: "multiplyNumericStrings(num1, num2)",
    returnKind: "str",
    hints: ["Product of digits at i, j contributes to result indices i+j and i+j+1."],
    publicTestCases: [
      { stdin: "123 456", displayInput: "\"123\" * \"456\"", expectedOutput: "56088", explanation: "Exact big multiplication." },
      { stdin: "0 99999", displayInput: "\"0\" * \"99999\"", expectedOutput: "0", explanation: "Zero product returns single \"0\"." }
    ]
  }),
  buildJavaFnQuestion({
    id: "java-str-compare-versions",
    title: "Compare Two Semantic Version Strings",
    topicId: "java-strings",
    topicName: "Strings",
    subtopic: "String Manipulation",
    difficulty: "Medium",
    marks: 5,
    description: "Compare dot-separated version strings v1 and v2 (e.g. \"1.01\" vs \"1.001\"). Return -1 if v1 < v2, 1 if v1 > v2, or 0 if equal.",
    inputFormat: "Two version strings v1 v2",
    outputFormat: "-1, 0, or 1.",
    constraints: "1 <= sections <= 100",
    functionSignature: "public static int compareVersion(String v1, String v2)",
    starterCode: `    public static int compareVersion(String v1, String v2) {
        // Write your code here
        return 0;
    }`,
    params: [{ kind: "str", var: "v1" }, { kind: "str", var: "v2" }],
    callExpr: "compareVersion(v1, v2)",
    returnKind: "int",
    hints: ["Split by \\\\. and compare integer values segment by segment, defaulting missing segments to 0."],
    publicTestCases: [
      { stdin: "1.01 1.001", displayInput: "\"1.01\" vs \"1.001\"", expectedOutput: "0", explanation: "Leading zeroes inside revisions are equal." },
      { stdin: "1.0.1 1.0", displayInput: "\"1.0.1\" vs \"1.0\"", expectedOutput: "1", explanation: "Third segment 1 > 0." }
    ]
  }),
  buildJavaFnQuestion({
    id: "java-str-validate-ipv4-count",
    title: "Valid IPv4 Segment Verification",
    topicId: "java-strings",
    topicName: "Strings",
    subtopic: "String Manipulation",
    difficulty: "Easy",
    marks: 5,
    description: "Determine whether string ip is a valid IPv4 address (exactly 4 dot-separated decimal parts from 0..255 with no leading zeroes).",
    inputFormat: "Single string ip.",
    outputFormat: "true or false.",
    constraints: "1 <= ip.length() <= 64",
    functionSignature: "public static boolean isValidIPv4(String ip)",
    starterCode: `    public static boolean isValidIPv4(String ip) {
        // Write your code here
        return false;
    }`,
    params: [{ kind: "str", var: "ip" }],
    callExpr: "isValidIPv4(ip)",
    returnKind: "bool",
    hints: ["Pass -1 limit to ip.split(\"\\\\.\", -1) so trailing dots aren't silently ignored."],
    publicTestCases: [
      { stdin: "192.168.1.0", displayInput: "\"192.168.1.0\"", expectedOutput: "true", explanation: "Valid 4 octets." },
      { stdin: "192.168.01.1", displayInput: "\"192.168.01.1\"", expectedOutput: "false", explanation: "Leading zero in 01 is invalid." }
    ]
  }),
  buildJavaFnQuestion({
    id: "java-str-atoi-safe",
    title: "String to Clamped 32-Bit Integer (myAtoi)",
    topicId: "java-strings",
    topicName: "Strings",
    subtopic: "String Manipulation",
    difficulty: "Medium",
    marks: 5,
    description: "Convert string s to a 32-bit signed integer: skip leading spaces, read optional '+' or '-', accumulate digits until non-digit, and clamp to [Integer.MIN_VALUE, Integer.MAX_VALUE].",
    inputFormat: "Single line string s.",
    outputFormat: "Parsed and clamped 32-bit integer.",
    constraints: "0 <= s.length() <= 200",
    functionSignature: "public static int myAtoi(String s)",
    starterCode: `    public static int myAtoi(String s) {
        // Write your code here
        return 0;
    }`,
    params: [{ kind: "line", var: "s" }],
    callExpr: "myAtoi(s)",
    returnKind: "int",
    hints: ["Track overflow carefully before multiplying ans * 10 + digit."],
    publicTestCases: [
      { stdin: "   -042abc", displayInput: "\"   -042abc\"", expectedOutput: "-42", explanation: "Skips leading spaces, reads -042, stops at 'a'." },
      { stdin: "99999999999", displayInput: "\"99999999999\"", expectedOutput: "2147483647", explanation: "Clamped to Integer.MAX_VALUE." }
    ]
  })
];
