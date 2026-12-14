// ==============================================================================
// CodeForge Curriculum Metadata: Languages & Language-Specific Topics
// ==============================================================================

export const LANGUAGES = [
  {
    id: "java",
    name: "Java",
    slug: "java",
    judge0Id: 91,
    versionLabel: "OpenJDK 17.0.6",
    fileExtension: "Main.java",
    monacoLang: "java",
    priority: "Primary (Chitkara Exam Track)",
    description:
      "Core Java, OOP principles, Java Collections Framework, recursion, and function-based DSA patterns aligned with Chitkara coding evaluations.",
    isActive: true,
    sortOrder: 1
  },
  {
    id: "python",
    name: "Python",
    slug: "python",
    judge0Id: 92,
    versionLabel: "Python 3.11.2",
    fileExtension: "main.py",
    monacoLang: "python",
    priority: "Multi-Language Track",
    description:
      "Expressive scripting, lists, dictionaries, sets, and algorithmic problem solving using Python 3.",
    isActive: true,
    sortOrder: 2
  },
  {
    id: "cpp",
    name: "C++",
    slug: "cpp",
    judge0Id: 105,
    versionLabel: "GCC 14.1.0 (C++17)",
    fileExtension: "main.cpp",
    monacoLang: "cpp",
    priority: "Multi-Language Track",
    description:
      "High-performance algorithms with STL vectors, maps, sets, and competitive programming fundamentals.",
    isActive: true,
    sortOrder: 3
  },
  {
    id: "c",
    name: "C",
    slug: "c",
    judge0Id: 103,
    versionLabel: "GCC 14.1.0",
    fileExtension: "main.c",
    monacoLang: "c",
    priority: "Multi-Language Track",
    description:
      "Structured programming, memory fundamentals, loops, arrays, and pointer-based string manipulation.",
    isActive: true,
    sortOrder: 4
  },
  {
    id: "javascript",
    name: "JavaScript",
    slug: "javascript",
    judge0Id: 102,
    versionLabel: "Node.js 22.08",
    fileExtension: "main.js",
    monacoLang: "javascript",
    priority: "Web & Logic Track",
    description:
      "Modern ES6+ array methods, maps, sets, closures, and algorithmic logic running on Node.js.",
    isActive: true,
    sortOrder: 5
  }
];

export const LANGUAGE_BY_NAME = Object.fromEntries(
  LANGUAGES.map((lang) => [lang.name.toLowerCase(), lang])
);

export const LANGUAGE_BY_SLUG = Object.fromEntries(
  LANGUAGES.map((lang) => [lang.slug.toLowerCase(), lang])
);

// All 32 Chitkara-aligned Java topics + topics for Python, C++, C, JavaScript
export const TOPICS = [
  // --- Java (32 Required Topics) ---
  { id: "java-basic-io", languageId: "java", name: "Basic Input and Output", slug: "basic-input-and-output", description: "Console I/O, variables, formatting, and foundational Java syntax.", sortOrder: 1 },
  { id: "java-operators", languageId: "java", name: "Operators", slug: "operators", description: "Arithmetic, relational, logical, bitwise, and ternary operators.", sortOrder: 2 },
  { id: "java-conditionals", languageId: "java", name: "Conditional Statements", slug: "conditional-statements", description: "if-else ladders, nested conditions, and switch expressions.", sortOrder: 3 },
  { id: "java-loops", languageId: "java", name: "Loops", slug: "loops", description: "for, while, do-while, digit traversal, and pattern iteration.", sortOrder: 4 },
  { id: "java-functions", languageId: "java", name: "Functions and Methods", slug: "functions-and-methods", description: "Static methods, parameter passing, return values, and overloading.", sortOrder: 5 },
  { id: "java-arrays", languageId: "java", name: "Arrays", slug: "arrays", description: "1D/2D arrays, traversal, merging, prefix sums, and in-place transforms.", sortOrder: 6 },
  { id: "java-strings", languageId: "java", name: "Strings", slug: "strings", description: "StringBuilder, palindromes, character manipulation, and substring logic.", sortOrder: 7 },
  { id: "java-searching", languageId: "java", name: "Searching", slug: "searching", description: "Linear search, binary search, and search space bounds.", sortOrder: 8 },
  { id: "java-sorting", languageId: "java", name: "Sorting", slug: "sorting", description: "Bubble, selection, insertion, custom comparators, and swap counts.", sortOrder: 9 },
  { id: "java-recursion", languageId: "java", name: "Recursion", slug: "recursion", description: "Base cases, recursive decomposition, factorial, and Fibonacci series.", sortOrder: 10 },
  { id: "java-classes-objects", languageId: "java", name: "Classes and Objects", slug: "classes-and-objects", description: "Instance fields, object state, methods, and object instantiation.", sortOrder: 11 },
  { id: "java-constructors", languageId: "java", name: "Constructors", slug: "constructors", description: "Default, parameterized, and overloaded constructors with this keyword.", sortOrder: 12 },
  { id: "java-encapsulation", languageId: "java", name: "Encapsulation", slug: "encapsulation", description: "Private fields, validated setters, getters, and invariant protection.", sortOrder: 13 },
  { id: "java-inheritance", languageId: "java", name: "Inheritance", slug: "inheritance", description: "extends keyword, super constructor chaining, and inherited behavior.", sortOrder: 14 },
  { id: "java-polymorphism", languageId: "java", name: "Polymorphism", slug: "polymorphism", description: "Method overriding, dynamic dispatch, and compile-time overloading.", sortOrder: 15 },
  { id: "java-abstract-classes", languageId: "java", name: "Abstract Classes", slug: "abstract-classes", description: "Abstract methods, concrete template methods, and subclass contracts.", sortOrder: 16 },
  { id: "java-interfaces", languageId: "java", name: "Interfaces", slug: "interfaces", description: "Multiple interface implementation, contracts, and default methods.", sortOrder: 17 },
  { id: "java-exception-handling", languageId: "java", name: "Exception Handling", slug: "exception-handling", description: "try-catch-finally, checked vs unchecked exceptions, and custom throws.", sortOrder: 18 },
  { id: "java-arraylist", languageId: "java", name: "ArrayList", slug: "arraylist", description: "Dynamic arrays, rotations, pair sums, intersections, and frequency logic.", sortOrder: 19 },
  { id: "java-linkedlist", languageId: "java", name: "LinkedList", slug: "linkedlist", description: "Doubly-linked list operations, middle node, and sequential access.", sortOrder: 20 },
  { id: "java-list", languageId: "java", name: "List", slug: "list", description: "List interface programming, deduplication, and order preservation.", sortOrder: 21 },
  { id: "java-hashset", languageId: "java", name: "HashSet", slug: "hashset", description: "O(1) membership, duplicate detection, and cycle tracking.", sortOrder: 22 },
  { id: "java-treeset", languageId: "java", name: "TreeSet", slug: "treeset", description: "Sorted unique sets, union, intersection, and ceiling/floor queries.", sortOrder: 23 },
  { id: "java-hashmap", languageId: "java", name: "HashMap", slug: "hashmap", description: "Frequency maps, character counts, and fast key-value lookups.", sortOrder: 24 },
  { id: "java-treemap", languageId: "java", name: "TreeMap", slug: "treemap", description: "Lexicographically sorted maps and ordered dictionary reporting.", sortOrder: 25 },
  { id: "java-stack", languageId: "java", name: "Stack", slug: "stack", description: "LIFO operations, balanced parentheses, and expression validation.", sortOrder: 26 },
  { id: "java-queue", languageId: "java", name: "Queue", slug: "queue", description: "FIFO queue simulation, reversal, and level-order patterns.", sortOrder: 27 },
  { id: "java-priorityqueue", languageId: "java", name: "PriorityQueue", slug: "priorityqueue", description: "Min-heaps, max-heaps, and top-K element selection.", sortOrder: 28 },
  { id: "java-deque", languageId: "java", name: "Deque", slug: "deque", description: "Double-ended queue operations and monotonic window maximums.", sortOrder: 29 },
  { id: "java-collections-framework", languageId: "java", name: "Collections Framework", slug: "collections-framework", description: "Comparator sorting, frequency sorting, and Collection utilities.", sortOrder: 30 },
  { id: "java-two-pointers", languageId: "java", name: "Two Pointers", slug: "two-pointers", description: "In-place array partitioning, sorted array merging, and triple intersection.", sortOrder: 31 },
  { id: "java-sliding-window", languageId: "java", name: "Sliding Window", slug: "sliding-window", description: "Variable and fixed window substring and subarray optimization.", sortOrder: 32 },

  // --- Python Topics ---
  { id: "python-basics", languageId: "python", name: "Basics & Control Flow", slug: "basics-control-flow", description: "Python syntax, conditions, loops, and functions.", sortOrder: 1 },
  { id: "python-lists-strings", languageId: "python", name: "Lists & Strings", slug: "lists-and-strings", description: "Slicing, comprehensions, and string transformations.", sortOrder: 2 },
  { id: "python-dicts-sets", languageId: "python", name: "Dictionaries & Sets", slug: "dicts-and-sets", description: "Hash-based counting, deduplication, and lookups.", sortOrder: 3 },

  // --- C++ Topics ---
  { id: "cpp-basics", languageId: "cpp", name: "Basics & Functions", slug: "basics-and-functions", description: "I/O streams, loops, and modular functions.", sortOrder: 1 },
  { id: "cpp-stl-vectors", languageId: "cpp", name: "STL Vectors & Maps", slug: "stl-vectors-and-maps", description: "std::vector, std::sort, and std::unordered_map algorithms.", sortOrder: 2 },

  // --- C Topics ---
  { id: "c-basics", languageId: "c", name: "Basics & Operators", slug: "basics-and-operators", description: "printf/scanf, arithmetic expressions, and conditionals.", sortOrder: 1 },
  { id: "c-arrays-strings", languageId: "c", name: "Arrays & Strings", slug: "arrays-and-strings", description: "Character arrays, pointers, and iterative algorithms.", sortOrder: 2 },

  // --- JavaScript Topics ---
  { id: "js-fundamentals", languageId: "javascript", name: "ES6+ Fundamentals", slug: "es6-fundamentals", description: "Arrow functions, destructuring, and array higher-order methods.", sortOrder: 1 },
  { id: "js-algorithms", languageId: "javascript", name: "Arrays & Objects", slug: "arrays-and-objects", description: "Map, Set, filtering, reducing, and string logic.", sortOrder: 2 }
];

export const getTopicsByLanguage = (languageIdOrSlug) => {
  const key = String(languageIdOrSlug || "java").toLowerCase();
  return TOPICS.filter((t) => t.languageId === key).sort((a, b) => a.sortOrder - b.sortOrder);
};
