// ==============================================================================
// Public Practice Tests & Chitkara-Style Assessment Definitions (Client-Safe)
// Answer keys for MCQs and hidden test cases remain strictly server-side.
// ==============================================================================

export const PRACTICE_TESTS = [
  {
    id: "ce-java-mock-1",
    title: "CE-Style Java Practice Test 01: Collections & Stack",
    description:
      "Independent practice assessment modeled after the 25-mark Chitkara Coding Evaluation pattern: 5 conceptual MCQs (1 mark each), 2 medium coding functions (5 marks each), and 1 comprehensive problem (10 marks).",
    mode: "ce_style",
    modeLabel: "CE-Style Practice Test",
    languageId: "java",
    language: "Java",
    durationMinutes: 45,
    totalMarks: 25,
    instructions: [
      "This independent practice test contains 8 questions totaling 25 marks (5 MCQs of 1 mark, 2 coding problems of 5 marks, and 1 coding problem of 10 marks).",
      "Coding questions use locked main methods: write your logic strictly inside the provided method signature.",
      "Click 'Run Code' to verify public sample cases and 'Save Answer' to store your code or MCQ choice before moving on.",
      "Final scores are computed server-side using 5 hidden test cases per coding question with proportional partial marking.",
      "The examination auto-submits automatically when the countdown timer reaches 00:00."
    ],
    questions: [
      {
        id: "ce1-mcq-1",
        questionType: "mcq",
        marks: 1,
        sortOrder: 1,
        mcqPrompt:
          "Which Java Collection preserves insertion order while automatically rejecting duplicate elements?",
        mcqOptions: [
          "HashSet",
          "TreeSet",
          "LinkedHashSet",
          "PriorityQueue"
        ]
      },
      {
        id: "ce1-mcq-2",
        questionType: "mcq",
        marks: 1,
        sortOrder: 2,
        mcqPrompt:
          "What is the average time complexity of HashMap.get(key) and HashMap.put(key, value) in Java?",
        mcqOptions: [
          "O(log n)",
          "O(1)",
          "O(n)",
          "O(n log n)"
        ]
      },
      {
        id: "ce1-mcq-3",
        questionType: "mcq",
        marks: 1,
        sortOrder: 3,
        mcqPrompt:
          "Which method of java.util.Queue removes and returns the head, returning null instead of throwing an exception when the queue is empty?",
        mcqOptions: [
          "remove()",
          "poll()",
          "element()",
          "pop()"
        ]
      },
      {
        id: "ce1-mcq-4",
        questionType: "mcq",
        marks: 1,
        sortOrder: 4,
        mcqPrompt:
          "In Java, what happens when you call Collections.rotate(list, 2) on [10, 20, 30, 40, 50]?",
        mcqOptions: [
          "[30, 40, 50, 10, 20]",
          "[40, 50, 10, 20, 30]",
          "[50, 40, 30, 20, 10]",
          "[20, 30, 40, 50, 10]"
        ]
      },
      {
        id: "ce1-mcq-5",
        questionType: "mcq",
        marks: 1,
        sortOrder: 5,
        mcqPrompt:
          "Which data structure backs java.util.PriorityQueue by default?",
        mcqOptions: [
          "Balanced Binary Search Tree (Red-Black Tree)",
          "Doubly Linked List",
          "Binary Min-Heap",
          "Hash Table"
        ]
      },
      {
        id: "ce1-code-1",
        questionType: "coding",
        questionId: "java-second-largest-arraylist",
        marks: 5,
        sortOrder: 6
      },
      {
        id: "ce1-code-2",
        questionType: "coding",
        questionId: "java-valid-parentheses",
        marks: 5,
        sortOrder: 7
      },
      {
        id: "ce1-code-3",
        questionType: "coding",
        questionId: "java-sort-words-frequency",
        marks: 10,
        sortOrder: 8
      }
    ]
  },
  {
    id: "ce-java-mock-2",
    title: "CE-Style Java Practice Test 02: Arrays, OOP & Sliding Window",
    description:
      "25-mark simulated practice test focusing on Java OOP design, Two Pointers, and Sliding Window problems.",
    mode: "ce_style",
    modeLabel: "CE-Style Practice Test",
    languageId: "java",
    language: "Java",
    durationMinutes: 45,
    totalMarks: 25,
    instructions: [
      "Format: 5 MCQs (1 mark each) + 2 Coding Questions (5 marks each) + 1 Coding Question (10 marks).",
      "For OOP coding questions, implement the required class methods without renaming the class or adding a main method.",
      "Partial credit is awarded proportionally for hidden test cases passed."
    ],
    questions: [
      {
        id: "ce2-mcq-1",
        questionType: "mcq",
        marks: 1,
        sortOrder: 1,
        mcqPrompt:
          "Which keyword is used inside a subclass constructor to invoke its parent class parameterized constructor?",
        mcqOptions: ["this()", "super()", "extends()", "parent()"]
      },
      {
        id: "ce2-mcq-2",
        questionType: "mcq",
        marks: 1,
        sortOrder: 2,
        mcqPrompt:
          "Which OOP principle is demonstrated when a base class reference calls an overridden method on a subclass object at runtime?",
        mcqOptions: [
          "Compile-time Encapsulation",
          "Runtime Polymorphism (Dynamic Dispatch)",
          "Static Binding",
          "Constructor Chaining"
        ]
      },
      {
        id: "ce2-mcq-3",
        questionType: "mcq",
        marks: 1,
        sortOrder: 3,
        mcqPrompt:
          "Which block in Java exception handling always executes regardless of whether an exception was thrown or caught?",
        mcqOptions: ["catch", "throws", "finally", "final"]
      },
      {
        id: "ce2-mcq-4",
        questionType: "mcq",
        marks: 1,
        sortOrder: 4,
        mcqPrompt:
          "What is the key advantage of using StringBuilder over String concatenation inside loops in Java?",
        mcqOptions: [
          "StringBuilder is immutable",
          "StringBuilder modifies an internal buffer in-place without allocating a new String object every iteration",
          "StringBuilder automatically synchronizes threads",
          "StringBuilder converts characters to Unicode integers"
        ]
      },
      {
        id: "ce2-mcq-5",
        questionType: "mcq",
        marks: 1,
        sortOrder: 5,
        mcqPrompt:
          "In Java, can an abstract class contain both concrete methods with bodies and abstract methods without bodies?",
        mcqOptions: [
          "No, only abstract methods are allowed",
          "Yes, abstract classes can contain both concrete and abstract methods",
          "Only if it implements an interface",
          "Only when all fields are static final"
        ]
      },
      {
        id: "ce2-code-1",
        questionType: "coding",
        questionId: "java-move-zeroes",
        marks: 5,
        sortOrder: 6
      },
      {
        id: "ce2-code-2",
        questionType: "coding",
        questionId: "java-student-class-objects",
        marks: 5,
        sortOrder: 7
      },
      {
        id: "ce2-code-3",
        questionType: "coding",
        questionId: "java-longest-substring-unique",
        marks: 10,
        sortOrder: 8
      }
    ]
  },
  {
    id: "mini-collections-1",
    title: "Topic Mini Test: Java Sets & Maps Sprint",
    description:
      "Focused 15-mark topic assessment on HashSet, TreeSet, and HashMap mastery.",
    mode: "topic_mini",
    modeLabel: "Topic Mini Test",
    languageId: "java",
    language: "Java",
    durationMinutes: 25,
    totalMarks: 15,
    instructions: [
      "5 rapid-fire MCQs (1 mark each) + 2 HashSet/HashMap coding problems (5 marks each).",
      "Designed for quick topic revision before lab evaluations."
    ],
    questions: [
      {
        id: "mini1-mcq-1",
        questionType: "mcq",
        marks: 1,
        sortOrder: 1,
        mcqPrompt: "Which Map implementation keeps keys sorted in natural ascending order?",
        mcqOptions: ["HashMap", "LinkedHashMap", "TreeMap", "WeakHashMap"]
      },
      {
        id: "mini1-mcq-2",
        questionType: "mcq",
        marks: 1,
        sortOrder: 2,
        mcqPrompt: "What does set.add(x) return when x is already present in a HashSet?",
        mcqOptions: ["true", "false", "null", "Throws IllegalArgumentException"]
      },
      {
        id: "mini1-mcq-3",
        questionType: "mcq",
        marks: 1,
        sortOrder: 3,
        mcqPrompt: "Which method safely returns a fallback value when a key is missing in HashMap?",
        mcqOptions: ["getOrDefault(key, defaultVal)", "getSafe(key)", "fetch(key)", "containsOr(key)"]
      },
      {
        id: "mini1-mcq-4",
        questionType: "mcq",
        marks: 1,
        sortOrder: 4,
        mcqPrompt: "How many null keys can a standard HashMap store in Java?",
        mcqOptions: ["0", "At most 1", "Unlimited", "2"]
      },
      {
        id: "mini1-mcq-5",
        questionType: "mcq",
        marks: 1,
        sortOrder: 5,
        mcqPrompt: "Which TreeSet method finds the intersection when called as setA.retainAll(setB)?",
        mcqOptions: [
          "Keeps only elements of setA that also exist in setB",
          "Adds all elements of setB into setA",
          "Removes all common elements from setA",
          "Clones setB into setA"
        ]
      },
      {
        id: "mini1-code-1",
        questionType: "coding",
        questionId: "java-happy-number",
        marks: 5,
        sortOrder: 6
      },
      {
        id: "mini1-code-2",
        questionType: "coding",
        questionId: "java-character-frequency",
        marks: 5,
        sortOrder: 7
      }
    ]
  },
  {
    id: "mixed-dsa-1",
    title: "Mixed-Topic Assessment: Two Pointers, Heap & Deque",
    description:
      "20-mark mixed practice test combining Two Pointers, PriorityQueue, and monotonic Deque patterns.",
    mode: "mixed",
    modeLabel: "Mixed-Topic Practice Test",
    languageId: "java",
    language: "Java",
    durationMinutes: 35,
    totalMarks: 20,
    instructions: [
      "5 MCQs (1 mark each) + 1 medium coding problem (5 marks) + 1 hard PriorityQueue/Deque problem (10 marks).",
      "Pay close attention to boundary cases like duplicate values and k = 1."
    ],
    questions: [
      {
        id: "mix1-mcq-1",
        questionType: "mcq",
        marks: 1,
        sortOrder: 1,
        mcqPrompt: "Which Queue/Deque method inserts at the front of an ArrayDeque?",
        mcqOptions: ["offerLast()", "offerFirst()", "pushBack()", "append()"]
      },
      {
        id: "mix1-mcq-2",
        questionType: "mcq",
        marks: 1,
        sortOrder: 2,
        mcqPrompt: "To turn a Java PriorityQueue<Integer> into a max-heap, what comparator do you pass?",
        mcqOptions: [
          "Collections.reverseOrder()",
          "Comparator.naturalOrder()",
          "Arrays.sort()",
          "PriorityQueue.max()"
        ]
      },
      {
        id: "mix1-mcq-3",
        questionType: "mcq",
        marks: 1,
        sortOrder: 3,
        mcqPrompt: "What is the time complexity of finding the kth largest element using a min-heap of size k over n items?",
        mcqOptions: ["O(n^2)", "O(n log k)", "O(k)", "O(log n)"]
      },
      {
        id: "mix1-mcq-4",
        questionType: "mcq",
        marks: 1,
        sortOrder: 4,
        mcqPrompt: "Why is Two Pointers applicable to finding the intersection of sorted arrays?",
        mcqOptions: [
          "Sorted order guarantees advancing the smaller pointer never skips a valid match",
          "Arrays are always fixed size 10",
          "It requires extra O(n^2) space",
          "Pointers work only on Strings"
        ]
      },
      {
        id: "mix1-mcq-5",
        questionType: "mcq",
        marks: 1,
        sortOrder: 5,
        mcqPrompt: "What does a monotonic decreasing deque store in the Sliding Window Maximum problem?",
        mcqOptions: [
          "Indices of candidate maximum elements in decreasing value order",
          "All negative numbers only",
          "Median of the current window",
          "Prefix sums of the array"
        ]
      },
      {
        id: "mix1-code-1",
        questionType: "coding",
        questionId: "java-intersection-arraylists",
        marks: 5,
        sortOrder: 6
      },
      {
        id: "mix1-code-2",
        questionType: "coding",
        questionId: "java-kth-largest-pq",
        marks: 10,
        sortOrder: 7
      }
    ]
  }
];

export const getPracticeTestById = (testId) =>
  PRACTICE_TESTS.find((t) => t.id === testId) || null;
