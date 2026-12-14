// ==============================================================================
// Verified Chitkara-Style Java Collections Framework & Data Structure Questions
// (19 function-based questions covering ArrayList, LinkedList, List, HashSet,
//  TreeSet, HashMap, TreeMap, Stack, Queue, PriorityQueue, Deque, Collections)
// ==============================================================================

export const JAVA_COLLECTIONS_QUESTIONS = [
  {
    id: "java-second-largest-arraylist",
    title: "Find Second Largest in ArrayList",
    language: "Java",
    languageId: "java",
    topicId: "java-arraylist",
    topicName: "ArrayList",
    difficulty: "Easy",
    marks: 5,
    driverMode: "function",
    description:
      "Given an `ArrayList<Integer> list`, return the second largest distinct integer in the list. If there are fewer than 2 distinct elements, return `-1`.",
    inputFormat: "Line 1: n\nLine 2: n integers (if n > 0)",
    outputFormat: "Second largest distinct integer, or -1.",
    constraints: "0 <= n <= 10^4, -10^6 <= list[i] <= 10^6",
    sampleInput: "5\n12 35 1 10 34",
    expectedOutput: "34",
    sampleOutput: "34",
    sampleExplanation: "Largest is 35, second largest distinct element is 34.",
    functionSignature: "public static int secondLargest(ArrayList<Integer> list)",
    lockedHeader: "import java.util.*;\n\nclass Solution {",
    lockedFooter: "}\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        int n = sc.hasNextInt() ? sc.nextInt() : 0;\n        ArrayList<Integer> list = new ArrayList<>();\n        for (int i = 0; i < n; i++) list.add(sc.nextInt());\n        System.out.println(Solution.secondLargest(list));\n    }\n}",
    hints: ["Track max1 and max2 as Long.MIN_VALUE so negative numbers work properly, skipping values equal to max1."],
    publicTestCases: [
      { id: "j-sl-pub-1", stdin: "5\n12 35 1 10 34", displayInput: "[12, 35, 1, 10, 34]", expectedOutput: "34", explanation: "34 is second largest." },
      { id: "j-sl-pub-2", stdin: "3\n10 10 10", displayInput: "[10, 10, 10]", expectedOutput: "-1", explanation: "Only one distinct element." }
    ],
    starterCode: `    public static int secondLargest(ArrayList<Integer> list) {
        // Write your code here
        return -1;
    }`
  },
  {
    id: "java-rotate-arraylist",
    title: "Rotate ArrayList by K Positions",
    language: "Java",
    languageId: "java",
    topicId: "java-arraylist",
    topicName: "ArrayList",
    difficulty: "Medium",
    marks: 5,
    driverMode: "function",
    description:
      "Given an `ArrayList<Integer> list` and non-negative integer `k`, rotate the list to the right by `k` positions and return the rotated `ArrayList<Integer>`.",
    inputFormat: "Line 1: n k\nLine 2: n integers",
    outputFormat: "Space-separated rotated elements, or EMPTY if list is empty.",
    constraints: "0 <= n <= 10^4, 0 <= k <= 10^9",
    sampleInput: "5 2\n1 2 3 4 5",
    expectedOutput: "4 5 1 2 3",
    sampleOutput: "4 5 1 2 3",
    sampleExplanation: "Rotating right by 2 places [4, 5] in front of [1, 2, 3].",
    functionSignature: "public static ArrayList<Integer> rotateArrayList(ArrayList<Integer> list, int k)",
    lockedHeader: "import java.util.*;\n\nclass Solution {",
    lockedFooter: "}\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        int n = sc.nextInt();\n        int k = sc.nextInt();\n        ArrayList<Integer> list = new ArrayList<>();\n        for (int i = 0; i < n; i++) list.add(sc.nextInt());\n        ArrayList<Integer> res = Solution.rotateArrayList(list, k);\n        if (res.isEmpty()) System.out.println(\"EMPTY\");\n        else {\n            StringBuilder sb = new StringBuilder();\n            for (int i = 0; i < res.size(); i++) sb.append(i > 0 ? \" \" : \"\").append(res.get(i));\n            System.out.println(sb.toString());\n        }\n    }\n}",
    hints: ["Normalize k = k % n when n > 0; Collections.rotate(list, k) or three-reversal works cleanly."],
    publicTestCases: [
      { id: "j-rot-pub-1", stdin: "5 2\n1 2 3 4 5", displayInput: "list=[1,2,3,4,5], k=2", expectedOutput: "4 5 1 2 3", explanation: "Shifted right by 2." },
      { id: "j-rot-pub-2", stdin: "3 7\n10 20 30", displayInput: "list=[10,20,30], k=7", expectedOutput: "30 10 20", explanation: "7 % 3 = 1 right rotation." }
    ],
    starterCode: `    public static ArrayList<Integer> rotateArrayList(ArrayList<Integer> list, int k) {
        // Write your code here
        return list;
    }`
  },
  {
    id: "java-pair-sum-arraylist",
    title: "Pair Sum in ArrayList",
    language: "Java",
    languageId: "java",
    topicId: "java-arraylist",
    topicName: "ArrayList",
    difficulty: "Medium",
    marks: 5,
    driverMode: "function",
    description:
      "Given an `ArrayList<Integer> list` and integer `target`, return `true` if any two elements at distinct indices sum up to `target`, otherwise `false`.",
    inputFormat: "Line 1: n target\nLine 2: n integers",
    outputFormat: "true or false",
    constraints: "0 <= n <= 10^4",
    sampleInput: "5 9\n2 7 11 15 3",
    expectedOutput: "true",
    sampleOutput: "true",
    sampleExplanation: "2 + 7 = 9.",
    functionSignature: "public static boolean hasPairSum(ArrayList<Integer> list, int target)",
    lockedHeader: "import java.util.*;\n\nclass Solution {",
    lockedFooter: "}\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        int n = sc.nextInt();\n        int target = sc.nextInt();\n        ArrayList<Integer> list = new ArrayList<>();\n        for (int i = 0; i < n; i++) list.add(sc.nextInt());\n        System.out.println(Solution.hasPairSum(list, target));\n    }\n}",
    hints: ["Keep a HashSet<Integer> seen; check seen.contains(target - x) before adding x."],
    publicTestCases: [
      { id: "j-ps-pub-1", stdin: "5 9\n2 7 11 15 3", displayInput: "list=[2,7,11,15,3], target=9", expectedOutput: "true", explanation: "2 + 7 = 9." },
      { id: "j-ps-pub-2", stdin: "3 8\n4 1 2", displayInput: "list=[4,1,2], target=8", expectedOutput: "false", explanation: "Cannot pair 4 with itself." }
    ],
    starterCode: `    public static boolean hasPairSum(ArrayList<Integer> list, int target) {
        // Write your code here
        return false;
    }`
  },
  {
    id: "java-intersection-arraylists",
    title: "Intersection of Two ArrayLists",
    language: "Java",
    languageId: "java",
    topicId: "java-arraylist",
    topicName: "ArrayList",
    difficulty: "Medium",
    marks: 5,
    driverMode: "function",
    description:
      "Given two `ArrayList<Integer>` instances `a` and `b`, return a sorted `ArrayList<Integer>` containing all unique elements that appear in both lists.",
    inputFormat: "Line 1: n\nLine 2: n integers\nLine 3: m\nLine 4: m integers",
    outputFormat: "Space-separated sorted unique intersection, or EMPTY.",
    constraints: "0 <= n, m <= 10^4",
    sampleInput: "4\n4 9 5 9\n5\n9 4 9 8 4",
    expectedOutput: "4 9",
    sampleOutput: "4 9",
    sampleExplanation: "Both lists contain 4 and 9.",
    functionSignature: "public static ArrayList<Integer> intersectLists(ArrayList<Integer> a, ArrayList<Integer> b)",
    lockedHeader: "import java.util.*;\n\nclass Solution {",
    lockedFooter: "}\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        int n = sc.hasNextInt() ? sc.nextInt() : 0;\n        ArrayList<Integer> a = new ArrayList<>();\n        for (int i = 0; i < n; i++) a.add(sc.nextInt());\n        int m = sc.hasNextInt() ? sc.nextInt() : 0;\n        ArrayList<Integer> b = new ArrayList<>();\n        for (int i = 0; i < m; i++) b.add(sc.nextInt());\n        ArrayList<Integer> res = Solution.intersectLists(a, b);\n        if (res.isEmpty()) System.out.println(\"EMPTY\");\n        else {\n            StringBuilder sb = new StringBuilder();\n            for (int i = 0; i < res.size(); i++) sb.append(i > 0 ? \" \" : \"\").append(res.get(i));\n            System.out.println(sb.toString());\n        }\n    }\n}",
    hints: ["Put elements of a into a HashSet, match elements from b into a TreeSet, then return new ArrayList<>(treeSet)."],
    publicTestCases: [
      { id: "j-ia-pub-1", stdin: "4\n4 9 5 9\n5\n9 4 9 8 4", displayInput: "a=[4,9,5,9], b=[9,4,9,8,4]", expectedOutput: "4 9", explanation: "Sorted unique common integers." },
      { id: "j-ia-pub-2", stdin: "3\n1 2 3\n3\n4 5 6", displayInput: "a=[1,2,3], b=[4,5,6]", expectedOutput: "EMPTY", explanation: "Disjoint lists." }
    ],
    starterCode: `    public static ArrayList<Integer> intersectLists(ArrayList<Integer> a, ArrayList<Integer> b) {
        // Write your code here
        return new ArrayList<>();
    }`
  },
  {
    id: "java-linkedlist-middle",
    title: "Middle Element of LinkedList",
    language: "Java",
    languageId: "java",
    topicId: "java-linkedlist",
    topicName: "LinkedList",
    difficulty: "Easy",
    marks: 5,
    driverMode: "function",
    description:
      "Given a `LinkedList<Integer> list`, return its middle element (if the size is even, return the element at index `size / 2`). Return `-1` if the list is empty.",
    inputFormat: "Line 1: n\nLine 2: n integers",
    outputFormat: "Middle integer or -1.",
    constraints: "0 <= n <= 10^4",
    sampleInput: "5\n10 20 30 40 50",
    expectedOutput: "30",
    sampleOutput: "30",
    sampleExplanation: "Index 5 / 2 = 2, element is 30.",
    functionSignature: "public static int middleElement(LinkedList<Integer> list)",
    lockedHeader: "import java.util.*;\n\nclass Solution {",
    lockedFooter: "}\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        int n = sc.hasNextInt() ? sc.nextInt() : 0;\n        LinkedList<Integer> list = new LinkedList<>();\n        for (int i = 0; i < n; i++) list.add(sc.nextInt());\n        System.out.println(Solution.middleElement(list));\n    }\n}",
    hints: ["Either use fast/slow ListIterator or list.get(list.size() / 2) after checking list.isEmpty()."],
    publicTestCases: [
      { id: "j-llm-pub-1", stdin: "5\n10 20 30 40 50", displayInput: "[10, 20, 30, 40, 50]", expectedOutput: "30", explanation: "Middle of 5 elements is 30." },
      { id: "j-llm-pub-2", stdin: "4\n10 20 30 40", displayInput: "[10, 20, 30, 40]", expectedOutput: "30", explanation: "For even length 4, index 2 is 30." }
    ],
    starterCode: `    public static int middleElement(LinkedList<Integer> list) {
        // Write your code here
        return -1;
    }`
  },
  {
    id: "java-remove-duplicates-list",
    title: "Remove Duplicate Elements",
    language: "Java",
    languageId: "java",
    topicId: "java-list",
    topicName: "List",
    difficulty: "Easy",
    marks: 5,
    driverMode: "function",
    description:
      "Given a `List<Integer> list`, remove all duplicate integers while preserving the original order of first appearance, and return the deduplicated `List<Integer>`.",
    inputFormat: "Line 1: n\nLine 2: n integers",
    outputFormat: "Space-separated deduplicated elements, or EMPTY.",
    constraints: "0 <= n <= 10^4",
    sampleInput: "7\n4 2 4 1 2 9 1",
    expectedOutput: "4 2 1 9",
    sampleOutput: "4 2 1 9",
    sampleExplanation: "First occurrences appear in order: 4, 2, 1, 9.",
    functionSignature: "public static List<Integer> removeDuplicates(List<Integer> list)",
    lockedHeader: "import java.util.*;\n\nclass Solution {",
    lockedFooter: "}\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        int n = sc.hasNextInt() ? sc.nextInt() : 0;\n        List<Integer> list = new ArrayList<>();\n        for (int i = 0; i < n; i++) list.add(sc.nextInt());\n        List<Integer> res = Solution.removeDuplicates(list);\n        if (res.isEmpty()) System.out.println(\"EMPTY\");\n        else {\n            StringBuilder sb = new StringBuilder();\n            for (int i = 0; i < res.size(); i++) sb.append(i > 0 ? \" \" : \"\").append(res.get(i));\n            System.out.println(sb.toString());\n        }\n    }\n}",
    hints: ["Pass list to new LinkedHashSet<>(list) and return new ArrayList<>(set)."],
    publicTestCases: [
      { id: "j-rd-pub-1", stdin: "7\n4 2 4 1 2 9 1", displayInput: "[4, 2, 4, 1, 2, 9, 1]", expectedOutput: "4 2 1 9", explanation: "Preserves first appearance order." },
      { id: "j-rd-pub-2", stdin: "3\n-5 -5 0", displayInput: "[-5, -5, 0]", expectedOutput: "-5 0", explanation: "Handles negative duplicates." }
    ],
    starterCode: `    public static List<Integer> removeDuplicates(List<Integer> list) {
        // Write your code here
        return new ArrayList<>();
    }`
  },
  {
    id: "java-happy-number",
    title: "Happy Number",
    language: "Java",
    languageId: "java",
    topicId: "java-hashset",
    topicName: "HashSet",
    difficulty: "Easy",
    marks: 5,
    driverMode: "function",
    description:
      "A number is happy if replacing it repeatedly by the sum of the squares of its digits eventually reaches `1`. Use a `HashSet<Integer>` to detect cycles and return `true` if `n` is a happy number, else `false`.",
    inputFormat: "Single positive integer n.",
    outputFormat: "true or false",
    constraints: "1 <= n <= 10^6",
    sampleInput: "19",
    expectedOutput: "true",
    sampleOutput: "true",
    sampleExplanation: "1^2 + 9^2 = 82 -> 68 -> 100 -> 1.",
    functionSignature: "public static boolean isHappy(int n)",
    lockedHeader: "import java.util.*;\n\nclass Solution {",
    lockedFooter: "}\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        int n = sc.nextInt();\n        System.out.println(Solution.isHappy(n));\n    }\n}",
    hints: ["While n != 1 and seen.add(n) is true, update n to sum of squared digits."],
    publicTestCases: [
      { id: "j-hap-pub-1", stdin: "19", displayInput: "n = 19", expectedOutput: "true", explanation: "Reaches 1." },
      { id: "j-hap-pub-2", stdin: "2", displayInput: "n = 2", expectedOutput: "false", explanation: "Enters cycle 4->16->37->58->89->145->42->20->4." }
    ],
    starterCode: `    public static boolean isHappy(int n) {
        // Write your code here
        return false;
    }`
  },
  {
    id: "java-find-duplicates-set",
    title: "Find Duplicate Elements Using Set",
    language: "Java",
    languageId: "java",
    topicId: "java-hashset",
    topicName: "HashSet",
    difficulty: "Easy",
    marks: 5,
    driverMode: "function",
    description:
      "Given an integer array `nums`, use a `Set` to identify every element that appears two or more times, and return them sorted in ascending order as an `ArrayList<Integer>`.",
    inputFormat: "Line 1: n\nLine 2: n integers",
    outputFormat: "Sorted duplicate integers separated by spaces, or NONE if no duplicates.",
    constraints: "0 <= n <= 10^4",
    sampleInput: "6\n4 3 2 7 8 2 3".replace("6\n4 3 2 7 8 2 3", "7\n4 3 2 7 8 2 3"),
    expectedOutput: "2 3",
    sampleOutput: "2 3",
    sampleExplanation: "2 and 3 appear more than once.",
    functionSignature: "public static ArrayList<Integer> findDuplicates(int[] nums)",
    lockedHeader: "import java.util.*;\n\nclass Solution {",
    lockedFooter: "}\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        int n = sc.hasNextInt() ? sc.nextInt() : 0;\n        int[] nums = new int[n];\n        for (int i = 0; i < n; i++) nums[i] = sc.nextInt();\n        ArrayList<Integer> res = Solution.findDuplicates(nums);\n        if (res.isEmpty()) System.out.println(\"NONE\");\n        else {\n            StringBuilder sb = new StringBuilder();\n            for (int i = 0; i < res.size(); i++) sb.append(i > 0 ? \" \" : \"\").append(res.get(i));\n            System.out.println(sb.toString());\n        }\n    }\n}",
    hints: ["Keep HashSet<Integer> seen and TreeSet<Integer> duplicates; when !seen.add(x), add x to duplicates."],
    publicTestCases: [
      { id: "j-fds-pub-1", stdin: "7\n4 3 2 7 8 2 3", displayInput: "[4, 3, 2, 7, 8, 2, 3]", expectedOutput: "2 3", explanation: "2 and 3 are duplicates." },
      { id: "j-fds-pub-2", stdin: "4\n1 2 3 4", displayInput: "[1, 2, 3, 4]", expectedOutput: "NONE", explanation: "All elements distinct." }
    ],
    starterCode: `    public static ArrayList<Integer> findDuplicates(int[] nums) {
        // Write your code here
        return new ArrayList<>();
    }`
  },
  {
    id: "java-union-intersection-sets",
    title: "Union and Intersection of Sets",
    language: "Java",
    languageId: "java",
    topicId: "java-treeset",
    topicName: "TreeSet",
    difficulty: "Medium",
    marks: 5,
    driverMode: "function",
    description:
      "Given two `Set<Integer>` sets `a` and `b`, return a formatted two-line String: Line 1 `\"UNION: <sorted elements or EMPTY>\"` and Line 2 `\"INTERSECTION: <sorted elements or EMPTY>\"`.",
    inputFormat: "Line 1: n\nLine 2: n integers\nLine 3: m\nLine 4: m integers",
    outputFormat: "Two lines: UNION and INTERSECTION.",
    constraints: "0 <= n, m <= 10^3",
    sampleInput: "3\n5 1 3\n3\n3 7 1",
    expectedOutput: "UNION: 1 3 5 7\nINTERSECTION: 1 3",
    sampleOutput: "UNION: 1 3 5 7\nINTERSECTION: 1 3",
    sampleExplanation: "TreeSet maintains sorted ascending order for union and intersection.",
    functionSignature: "public static String unionAndIntersection(Set<Integer> a, Set<Integer> b)",
    lockedHeader: "import java.util.*;\n\nclass Solution {",
    lockedFooter: "}\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        int n = sc.hasNextInt() ? sc.nextInt() : 0;\n        Set<Integer> a = new HashSet<>();\n        for (int i = 0; i < n; i++) a.add(sc.nextInt());\n        int m = sc.hasNextInt() ? sc.nextInt() : 0;\n        Set<Integer> b = new HashSet<>();\n        for (int i = 0; i < m; i++) b.add(sc.nextInt());\n        System.out.println(Solution.unionAndIntersection(a, b));\n    }\n}",
    hints: ["Create TreeSet<Integer> union = new TreeSet<>(a); union.addAll(b); and intersection using retainAll(b)."],
    publicTestCases: [
      { id: "j-uis-pub-1", stdin: "3\n5 1 3\n3\n3 7 1", displayInput: "A={5,1,3}, B={3,7,1}", expectedOutput: "UNION: 1 3 5 7\nINTERSECTION: 1 3", explanation: "Sorted union and intersection." },
      { id: "j-uis-pub-2", stdin: "2\n1 2\n2\n3 4", displayInput: "A={1,2}, B={3,4}", expectedOutput: "UNION: 1 2 3 4\nINTERSECTION: EMPTY", explanation: "Empty intersection." }
    ],
    starterCode: `    public static String unionAndIntersection(Set<Integer> a, Set<Integer> b) {
        // Write your code here
        return "UNION: EMPTY\\nINTERSECTION: EMPTY";
    }`
  },
  {
    id: "java-character-frequency",
    title: "Character Frequency",
    language: "Java",
    languageId: "java",
    topicId: "java-hashmap",
    topicName: "HashMap",
    difficulty: "Easy",
    marks: 5,
    driverMode: "function",
    description:
      "Given a string `s` (ignore spaces), count the frequency of each character using a `Map<Character, Integer>` and return the populated map. The driver prints entries sorted by character key.",
    inputFormat: "A single line string s.",
    outputFormat: "Space-separated char:count pairs sorted by ASCII order, or EMPTY.",
    constraints: "0 <= s.length() <= 10^4",
    sampleInput: "banana",
    expectedOutput: "a:3 b:1 n:2",
    sampleOutput: "a:3 b:1 n:2",
    sampleExplanation: "'a' occurs 3 times, 'b' 1 time, 'n' 2 times.",
    functionSignature: "public static Map<Character, Integer> charFrequency(String s)",
    lockedHeader: "import java.util.*;\n\nclass Solution {",
    lockedFooter: "}\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        String s = sc.hasNextLine() ? sc.nextLine() : \"\";\n        Map<Character, Integer> map = new TreeMap<>(Solution.charFrequency(s));\n        if (map.isEmpty()) System.out.println(\"EMPTY\");\n        else {\n            StringBuilder sb = new StringBuilder();\n            for (Map.Entry<Character, Integer> e : map.entrySet()) {\n                if (sb.length() > 0) sb.append(\" \");\n                sb.append(e.getKey()).append(\":\").append(e.getValue());\n            }\n            System.out.println(sb.toString());\n        }\n    }\n}",
    hints: ["Skip space characters (if (c == ' ') continue;) and use map.put(c, map.getOrDefault(c, 0) + 1)."],
    publicTestCases: [
      { id: "j-cf-pub-1", stdin: "banana", displayInput: "\"banana\"", expectedOutput: "a:3 b:1 n:2", explanation: "Sorted character counts." },
      { id: "j-cf-pub-2", stdin: "hi hi", displayInput: "\"hi hi\"", expectedOutput: "h:2 i:2", explanation: "Spaces are ignored." }
    ],
    starterCode: `    public static Map<Character, Integer> charFrequency(String s) {
        // Write your code here (skip space ' ' characters)
        return new HashMap<>();
    }`
  },
  {
    id: "java-frequency-count-hashmap",
    title: "Frequency Count Using HashMap",
    language: "Java",
    languageId: "java",
    topicId: "java-hashmap",
    topicName: "HashMap",
    difficulty: "Easy",
    marks: 5,
    driverMode: "function",
    description:
      "Given an integer array `nums`, compute the frequency of each distinct number using `HashMap<Integer, Integer>` and return a `Map<Integer, Integer>` containing the counts.",
    inputFormat: "Line 1: n\nLine 2: n integers",
    outputFormat: "Sorted key:count pairs separated by spaces, or EMPTY.",
    constraints: "0 <= n <= 10^4",
    sampleInput: "6\n5 2 5 1 2 5",
    expectedOutput: "1:1 2:2 5:3",
    sampleOutput: "1:1 2:2 5:3",
    sampleExplanation: "1 occurs once, 2 twice, 5 thrice.",
    functionSignature: "public static Map<Integer, Integer> countFrequencies(int[] nums)",
    lockedHeader: "import java.util.*;\n\nclass Solution {",
    lockedFooter: "}\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        int n = sc.hasNextInt() ? sc.nextInt() : 0;\n        int[] nums = new int[n];\n        for (int i = 0; i < n; i++) nums[i] = sc.nextInt();\n        Map<Integer, Integer> map = new TreeMap<>(Solution.countFrequencies(nums));\n        if (map.isEmpty()) System.out.println(\"EMPTY\");\n        else {\n            StringBuilder sb = new StringBuilder();\n            for (Map.Entry<Integer, Integer> e : map.entrySet()) {\n                if (sb.length() > 0) sb.append(\" \");\n                sb.append(e.getKey()).append(\":\").append(e.getValue());\n            }\n            System.out.println(sb.toString());\n        }\n    }\n}",
    hints: ["Use map.merge(x, 1, Integer::sum) or getOrDefault."],
    publicTestCases: [
      { id: "j-fch-pub-1", stdin: "6\n5 2 5 1 2 5", displayInput: "[5, 2, 5, 1, 2, 5]", expectedOutput: "1:1 2:2 5:3", explanation: "Frequency of each distinct number." },
      { id: "j-fch-pub-2", stdin: "3\n-1 -1 0", displayInput: "[-1, -1, 0]", expectedOutput: "-1:2 0:1", explanation: "Negative key supported." }
    ],
    starterCode: `    public static Map<Integer, Integer> countFrequencies(int[] nums) {
        // Write your code here
        return new HashMap<>();
    }`
  },
  {
    id: "java-treemap-word-order",
    title: "Sorted Word Directory Using TreeMap",
    language: "Java",
    languageId: "java",
    topicId: "java-treemap",
    topicName: "TreeMap",
    difficulty: "Medium",
    marks: 5,
    driverMode: "function",
    description:
      "Given an array of words `String[] words`, normalize each word to lowercase and return a `TreeMap<String, Integer>` storing each word and its occurrence count in alphabetical order.",
    inputFormat: "Line 1: n\nLine 2: n space-separated words",
    outputFormat: "Alphabetical word=count pairs separated by spaces, or EMPTY.",
    constraints: "0 <= n <= 10^3",
    sampleInput: "5\nJava TreeMap java Map map",
    expectedOutput: "java=2 map=2 treemap=1",
    sampleOutput: "java=2 map=2 treemap=1",
    sampleExplanation: "Lowercased and ordered alphabetically via TreeMap.",
    functionSignature: "public static TreeMap<String, Integer> buildWordDirectory(String[] words)",
    lockedHeader: "import java.util.*;\n\nclass Solution {",
    lockedFooter: "}\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        int n = sc.hasNextInt() ? sc.nextInt() : 0;\n        String[] words = new String[n];\n        for (int i = 0; i < n; i++) words[i] = sc.next();\n        TreeMap<String, Integer> tm = Solution.buildWordDirectory(words);\n        if (tm.isEmpty()) System.out.println(\"EMPTY\");\n        else {\n            StringBuilder sb = new StringBuilder();\n            for (Map.Entry<String, Integer> e : tm.entrySet()) {\n                if (sb.length() > 0) sb.append(\" \");\n                sb.append(e.getKey()).append(\"=\").append(e.getValue());\n            }\n            System.out.println(sb.toString());\n        }\n    }\n}",
    hints: ["Convert w.toLowerCase() before inserting into TreeMap<String, Integer>."],
    publicTestCases: [
      { id: "j-tm-pub-1", stdin: "5\nJava TreeMap java Map map", displayInput: "[\"Java\", \"TreeMap\", \"java\", \"Map\", \"map\"]", expectedOutput: "java=2 map=2 treemap=1", explanation: "Sorted alphabetically." },
      { id: "j-tm-pub-2", stdin: "0", displayInput: "[]", expectedOutput: "EMPTY", explanation: "Empty input." }
    ],
    starterCode: `    public static TreeMap<String, Integer> buildWordDirectory(String[] words) {
        // Write your code here
        return new TreeMap<>();
    }`
  },
  {
    id: "java-valid-parentheses",
    title: "Valid Parentheses",
    language: "Java",
    languageId: "java",
    topicId: "java-stack",
    topicName: "Stack",
    difficulty: "Medium",
    marks: 5,
    driverMode: "function",
    description:
      "Given a string `s` containing only `'('`, `')'`, `'{'`, `'}'`, `'['`, and `']'`, return `true` if the brackets are balanced and properly nested, else `false`.",
    inputFormat: "Single line string s.",
    outputFormat: "true or false",
    constraints: "0 <= s.length() <= 10^4",
    sampleInput: "{[()]}",
    expectedOutput: "true",
    sampleOutput: "true",
    sampleExplanation: "Every opening bracket closes in correct LIFO order.",
    functionSignature: "public static boolean isValidParentheses(String s)",
    lockedHeader: "import java.util.*;\n\nclass Solution {",
    lockedFooter: "}\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        String s = sc.hasNextLine() ? sc.nextLine().trim() : \"\";\n        System.out.println(Solution.isValidParentheses(s));\n    }\n}",
    hints: ["Push expected closing bracket onto Stack<Character>, and verify stack.pop() matches closing characters."],
    publicTestCases: [
      { id: "j-vp-pub-1", stdin: "{[()]}", displayInput: "\"{[()]}\"", expectedOutput: "true", explanation: "Balanced brackets." },
      { id: "j-vp-pub-2", stdin: "([)]", displayInput: "\"([)]\"", expectedOutput: "false", explanation: "Wrong nesting order." }
    ],
    starterCode: `    public static boolean isValidParentheses(String s) {
        // Write your code here
        return false;
    }`
  },
  {
    id: "java-implement-stack-ops",
    title: "Implement Stack Operations",
    language: "Java",
    languageId: "java",
    topicId: "java-stack",
    topicName: "Stack",
    difficulty: "Medium",
    marks: 5,
    driverMode: "function",
    description:
      "Process a sequence of stack commands (`PUSH x`, `POP`, `PEEK`, `SIZE`) using a Stack. For `POP` and `PEEK`, record the popped/top integer or `\"EMPTY\"` if empty; for `SIZE`, record the stack size. Return all recorded outputs joined by spaces (or `\"NONE\"` if no query commands).",
    inputFormat: "Line 1: q (number of operations)\nNext q lines: command string",
    outputFormat: "Space-separated outputs of POP/PEEK/SIZE.",
    constraints: "1 <= q <= 1000",
    sampleInput: "6\nPUSH 10\nPUSH 20\nPEEK\nPOP\nSIZE\nPOP",
    expectedOutput: "20 20 1 10",
    sampleOutput: "20 20 1 10",
    sampleExplanation: "PEEK->20, POP->20, SIZE->1, POP->10.",
    functionSignature: "public static String processStackOps(String[] ops)",
    lockedHeader: "import java.util.*;\n\nclass Solution {",
    lockedFooter: "}\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        int q = Integer.parseInt(sc.nextLine().trim());\n        String[] ops = new String[q];\n        for (int i = 0; i < q; i++) ops[i] = sc.nextLine().trim();\n        System.out.println(Solution.processStackOps(ops));\n    }\n}",
    hints: ["Use ArrayDeque<Integer> or Stack<Integer> and split each op by whitespace."],
    publicTestCases: [
      { id: "j-so-pub-1", stdin: "6\nPUSH 10\nPUSH 20\nPEEK\nPOP\nSIZE\nPOP", displayInput: "PUSH 10, PUSH 20, PEEK, POP, SIZE, POP", expectedOutput: "20 20 1 10", explanation: "LIFO order verified." },
      { id: "j-so-pub-2", stdin: "3\nPOP\nPEEK\nSIZE", displayInput: "POP, PEEK, SIZE on empty stack", expectedOutput: "EMPTY EMPTY 0", explanation: "Safe empty handling." }
    ],
    starterCode: `    public static String processStackOps(String[] ops) {
        // Write your code here
        return "NONE";
    }`
  },
  {
    id: "java-reverse-queue",
    title: "Reverse a Queue",
    language: "Java",
    languageId: "java",
    topicId: "java-queue",
    topicName: "Queue",
    difficulty: "Easy",
    marks: 5,
    driverMode: "function",
    description:
      "Given a `Queue<Integer> q`, reverse all elements in the queue (using a Stack or recursion) and return the reversed queue.",
    inputFormat: "Line 1: n\nLine 2: n integers",
    outputFormat: "Space-separated elements of reversed queue, or EMPTY.",
    constraints: "0 <= n <= 10^4",
    sampleInput: "5\n1 2 3 4 5",
    expectedOutput: "5 4 3 2 1",
    sampleOutput: "5 4 3 2 1",
    sampleExplanation: "Dequeue into a Stack, then pop back into the Queue.",
    functionSignature: "public static Queue<Integer> reverseQueue(Queue<Integer> q)",
    lockedHeader: "import java.util.*;\n\nclass Solution {",
    lockedFooter: "}\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        int n = sc.hasNextInt() ? sc.nextInt() : 0;\n        Queue<Integer> q = new LinkedList<>();\n        for (int i = 0; i < n; i++) q.offer(sc.nextInt());\n        Queue<Integer> res = Solution.reverseQueue(q);\n        if (res.isEmpty()) System.out.println(\"EMPTY\");\n        else {\n            StringBuilder sb = new StringBuilder();\n            while (!res.isEmpty()) {\n                if (sb.length() > 0) sb.append(\" \");\n                sb.append(res.poll());\n            }\n            System.out.println(sb.toString());\n        }\n    }\n}",
    hints: ["Poll everything from q onto a Stack<Integer>, then pop from Stack back into q."],
    publicTestCases: [
      { id: "j-rq-pub-1", stdin: "5\n1 2 3 4 5", displayInput: "Queue [1, 2, 3, 4, 5]", expectedOutput: "5 4 3 2 1", explanation: "Queue reversed." },
      { id: "j-rq-pub-2", stdin: "0", displayInput: "Queue []", expectedOutput: "EMPTY", explanation: "Empty queue." }
    ],
    starterCode: `    public static Queue<Integer> reverseQueue(Queue<Integer> q) {
        // Write your code here
        return q;
    }`
  },
  {
    id: "java-implement-queue-ops",
    title: "Implement Queue Operations",
    language: "Java",
    languageId: "java",
    topicId: "java-queue",
    topicName: "Queue",
    difficulty: "Medium",
    marks: 5,
    driverMode: "function",
    description:
      "Process a sequence of queue commands (`ENQUEUE x`, `DEQUEUE`, `FRONT`, `SIZE`) in FIFO order. Record the dequeued/front integer or `\"EMPTY\"` on empty queue, and integer size for `SIZE`. Return space-separated outputs (or `\"NONE\"`).",
    inputFormat: "Line 1: q\nNext q lines: command string",
    outputFormat: "Space-separated results of DEQUEUE/FRONT/SIZE.",
    constraints: "1 <= q <= 1000",
    sampleInput: "6\nENQUEUE 5\nENQUEUE 9\nFRONT\nDEQUEUE\nSIZE\nDEQUEUE",
    expectedOutput: "5 5 1 9",
    sampleOutput: "5 5 1 9",
    sampleExplanation: "FIFO: 5 enters first so FRONT=5 and first DEQUEUE=5.",
    functionSignature: "public static String processQueueOps(String[] ops)",
    lockedHeader: "import java.util.*;\n\nclass Solution {",
    lockedFooter: "}\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        int q = Integer.parseInt(sc.nextLine().trim());\n        String[] ops = new String[q];\n        for (int i = 0; i < q; i++) ops[i] = sc.nextLine().trim();\n        System.out.println(Solution.processQueueOps(ops));\n    }\n}",
    hints: ["Use Queue<Integer> queue = new LinkedList<>(); with offer, poll, peek, and size."],
    publicTestCases: [
      { id: "j-qo-pub-1", stdin: "6\nENQUEUE 5\nENQUEUE 9\nFRONT\nDEQUEUE\nSIZE\nDEQUEUE", displayInput: "ENQUEUE 5, ENQUEUE 9, FRONT, DEQUEUE, SIZE, DEQUEUE", expectedOutput: "5 5 1 9", explanation: "FIFO behavior." },
      { id: "j-qo-pub-2", stdin: "2\nDEQUEUE\nFRONT", displayInput: "DEQUEUE, FRONT on empty queue", expectedOutput: "EMPTY EMPTY", explanation: "Underflow handled cleanly." }
    ],
    starterCode: `    public static String processQueueOps(String[] ops) {
        // Write your code here
        return "NONE";
    }`
  },
  {
    id: "java-kth-largest-pq",
    title: "Kth Largest Element Using PriorityQueue",
    language: "Java",
    languageId: "java",
    topicId: "java-priorityqueue",
    topicName: "PriorityQueue",
    difficulty: "Medium",
    marks: 10,
    driverMode: "function",
    description:
      "Given an integer array `nums` and integer `k`, use a `PriorityQueue<Integer>` (min-heap of size k) to find and return the kth largest element (1-indexed, including duplicates).",
    inputFormat: "Line 1: n k\nLine 2: n integers",
    outputFormat: "The kth largest integer.",
    constraints: "1 <= k <= n <= 10^4",
    sampleInput: "6 2\n3 2 1 5 6 4",
    expectedOutput: "5",
    sampleOutput: "5",
    sampleExplanation: "Sorted descending: 6, 5, 4, 3, 2, 1 -> 2nd largest is 5.",
    functionSignature: "public static int kthLargest(int[] nums, int k)",
    lockedHeader: "import java.util.*;\n\nclass Solution {",
    lockedFooter: "}\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        int n = sc.nextInt();\n        int k = sc.nextInt();\n        int[] nums = new int[n];\n        for (int i = 0; i < n; i++) nums[i] = sc.nextInt();\n        System.out.println(Solution.kthLargest(nums, k));\n    }\n}",
    hints: ["Keep a min-heap PriorityQueue<Integer> pq; whenever pq.size() > k, call pq.poll(). Answer is pq.peek()."],
    publicTestCases: [
      { id: "j-kl-pub-1", stdin: "6 2\n3 2 1 5 6 4", displayInput: "nums=[3,2,1,5,6,4], k=2", expectedOutput: "5", explanation: "2nd largest is 5." },
      { id: "j-kl-pub-2", stdin: "5 3\n4 4 2 9 1", displayInput: "nums=[4,4,2,9,1], k=3", expectedOutput: "4", explanation: "Sorted desc: [9,4,4,2,1], 3rd is 4." }
    ],
    starterCode: `    public static int kthLargest(int[] nums, int k) {
        // Write your code here
        return 0;
    }`
  },
  {
    id: "java-sliding-window-max-deque",
    title: "Maximum in Every Window of Size K",
    language: "Java",
    languageId: "java",
    topicId: "java-deque",
    topicName: "Deque",
    difficulty: "Hard",
    marks: 10,
    driverMode: "function",
    description:
      "Given an integer array `nums` and window size `k`, use a monotonic `Deque<Integer>` (storing indices) to return an `int[]` containing the maximum element of every contiguous subarray of size `k` in O(n) time.",
    inputFormat: "Line 1: n k\nLine 2: n integers",
    outputFormat: "Space-separated window maximums, or EMPTY if n == 0.",
    constraints: "1 <= k <= n <= 10^4 (or n == 0)",
    sampleInput: "8 3\n1 3 -1 -3 5 3 6 7",
    expectedOutput: "3 3 5 5 6 7",
    sampleOutput: "3 3 5 5 6 7",
    sampleExplanation: "Windows: [1,3,-1]->3, [3,-1,-3]->3, [-1,-3,5]->5, [-3,5,3]->5, [5,3,6]->6, [3,6,7]->7.",
    functionSignature: "public static int[] maxSlidingWindow(int[] nums, int k)",
    lockedHeader: "import java.util.*;\n\nclass Solution {",
    lockedFooter: "}\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        int n = sc.hasNextInt() ? sc.nextInt() : 0;\n        int k = sc.hasNextInt() ? sc.nextInt() : 0;\n        int[] nums = new int[n];\n        for (int i = 0; i < n; i++) nums[i] = sc.nextInt();\n        int[] res = Solution.maxSlidingWindow(nums, k);\n        if (res.length == 0) System.out.println(\"EMPTY\");\n        else {\n            StringBuilder sb = new StringBuilder();\n            for (int i = 0; i < res.length; i++) sb.append(i > 0 ? \" \" : \"\").append(res[i]);\n            System.out.println(sb.toString());\n        }\n    }\n}",
    hints: ["Remove out-of-window indices from front, pop smaller values from back, front index gives current window max."],
    publicTestCases: [
      { id: "j-swm-pub-1", stdin: "8 3\n1 3 -1 -3 5 3 6 7", displayInput: "nums=[1,3,-1,-3,5,3,6,7], k=3", expectedOutput: "3 3 5 5 6 7", explanation: "All 6 windows evaluated." },
      { id: "j-swm-pub-2", stdin: "3 1\n-5 2 -1", displayInput: "nums=[-5,2,-1], k=1", expectedOutput: "-5 2 -1", explanation: "Window size 1 returns elements." }
    ],
    starterCode: `    public static int[] maxSlidingWindow(int[] nums, int k) {
        // Write your code here
        return new int[0];
    }`
  },
  {
    id: "java-sort-words-frequency",
    title: "Sort Words by Frequency",
    language: "Java",
    languageId: "java",
    topicId: "java-collections-framework",
    topicName: "Collections Framework",
    difficulty: "Medium",
    marks: 10,
    driverMode: "function",
    description:
      "Given a `List<String> words`, return a `List<String>` of unique words sorted by descending frequency. If two words have the same frequency, sort them in ascending alphabetical order.",
    inputFormat: "Line 1: n\nLine 2: n lowercase words",
    outputFormat: "Sorted unique words separated by spaces, or EMPTY.",
    constraints: "0 <= n <= 10^4",
    sampleInput: "6\ni love coding i love java",
    expectedOutput: "i love coding java",
    sampleOutput: "i love coding java",
    sampleExplanation: "i(2) and love(2) come first alphabetically, then coding(1) and java(1).",
    functionSignature: "public static List<String> sortWordsByFrequency(List<String> words)",
    lockedHeader: "import java.util.*;\n\nclass Solution {",
    lockedFooter: "}\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        int n = sc.hasNextInt() ? sc.nextInt() : 0;\n        List<String> words = new ArrayList<>();\n        for (int i = 0; i < n; i++) words.add(sc.next());\n        List<String> res = Solution.sortWordsByFrequency(words);\n        if (res.isEmpty()) System.out.println(\"EMPTY\");\n        else System.out.println(String.join(\" \", res));\n    }\n}",
    hints: ["Count with HashMap<String, Integer>, sort keys using Collections.sort with a Comparator comparing freq desc then String.compareTo."],
    publicTestCases: [
      { id: "j-swf-pub-1", stdin: "6\ni love coding i love java", displayInput: "[\"i\",\"love\",\"coding\",\"i\",\"love\",\"java\"]", expectedOutput: "i love coding java", explanation: "Sorted by freq desc then lexicographical." },
      { id: "j-swf-pub-2", stdin: "4\nzebra apple apple banana", displayInput: "[\"zebra\",\"apple\",\"apple\",\"banana\"]", expectedOutput: "apple banana zebra", explanation: "apple(2), banana(1), zebra(1)." }
    ],
    starterCode: `    public static List<String> sortWordsByFrequency(List<String> words) {
        // Write your code here
        return new ArrayList<>();
    }`
  }
];
