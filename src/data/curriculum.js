// ==============================================================================
// CodeForge Curriculum Metadata: 5 Languages & Consolidated Major Topics
// Java: 12 major categories; Python/C++/JS: 5 each; C: 4 categories.
// Legacy 32-topic slugs/IDs map transparently via LEGACY_TOPIC_ALIAS.
// ==============================================================================

export const LANGUAGES = [
  {
    id: "java",
    name: "Java",
    slug: "java",
    judge0Id: 91,
    versionLabel: "OpenJDK 17",
    fileExtension: "Main.java",
    monacoLang: "java",
    description: "Core Java, OOP, Collections Framework, data structures, and algorithms.",
    isActive: true,
    sortOrder: 1
  },
  {
    id: "python",
    name: "Python",
    slug: "python",
    judge0Id: 92,
    versionLabel: "Python 3",
    fileExtension: "main.py",
    monacoLang: "python",
    description: "Clean syntax, lists, strings, dictionaries, sets, and algorithms.",
    isActive: true,
    sortOrder: 2
  },
  {
    id: "cpp",
    name: "C++",
    slug: "cpp",
    judge0Id: 105,
    versionLabel: "C++17",
    fileExtension: "main.cpp",
    monacoLang: "cpp",
    description: "STL vectors, sets, maps, sorting, and algorithmic problem solving.",
    isActive: true,
    sortOrder: 3
  },
  {
    id: "c",
    name: "C",
    slug: "c",
    judge0Id: 103,
    versionLabel: "C (GCC)",
    fileExtension: "main.c",
    monacoLang: "c",
    description: "Control flow, arrays, strings, pointers, searching, and sorting.",
    isActive: true,
    sortOrder: 4
  },
  {
    id: "javascript",
    name: "JavaScript",
    slug: "javascript",
    judge0Id: 102,
    versionLabel: "Node.js",
    fileExtension: "main.js",
    monacoLang: "javascript",
    description: "ES6+ functions, arrays, strings, Map/Set, and algorithmic patterns.",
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

export const TOPICS = [
  // --- Java (12 Major Categories) ---
  {
    id: "java-fundamentals",
    languageId: "java",
    name: "Java Fundamentals",
    slug: "java-fundamentals",
    icon: "terminal",
    difficultyRange: "Easy - Medium",
    description: "Input/output, variables, operators, conditional statements, and loops.",
    sortOrder: 1
  },
  {
    id: "java-functions-recursion",
    languageId: "java",
    name: "Functions and Recursion",
    slug: "functions-and-recursion",
    icon: "function-square",
    difficultyRange: "Easy - Hard",
    description: "Static methods, parameters, return values, and recursive decomposition.",
    sortOrder: 2
  },
  {
    id: "java-arrays",
    languageId: "java",
    name: "Arrays",
    slug: "arrays",
    icon: "grid",
    difficultyRange: "Easy - Hard",
    description: "1D and 2D arrays, manipulation, prefix sums, and subarrays.",
    sortOrder: 3
  },
  {
    id: "java-strings",
    languageId: "java",
    name: "Strings",
    slug: "strings",
    icon: "type",
    difficultyRange: "Easy - Hard",
    description: "String manipulation, StringBuilder, character counts, palindromes, and substrings.",
    sortOrder: 4
  },
  {
    id: "java-oop",
    languageId: "java",
    name: "Object-Oriented Programming",
    slug: "object-oriented-programming",
    icon: "boxes",
    difficultyRange: "Easy - Medium",
    description: "Classes, constructors, encapsulation, inheritance, polymorphism, abstract classes, and interfaces.",
    sortOrder: 5
  },
  {
    id: "java-lists",
    languageId: "java",
    name: "Lists",
    slug: "lists",
    icon: "list",
    difficultyRange: "Easy - Hard",
    description: "ArrayList, LinkedList, List interface operations, and sequence manipulation.",
    sortOrder: 6
  },
  {
    id: "java-sets",
    languageId: "java",
    name: "Sets",
    slug: "sets",
    icon: "circle-dot",
    difficultyRange: "Easy - Hard",
    description: "HashSet, TreeSet, set operations, and duplicate detection.",
    sortOrder: 7
  },
  {
    id: "java-maps",
    languageId: "java",
    name: "Maps",
    slug: "maps",
    icon: "braces",
    difficultyRange: "Easy - Hard",
    description: "HashMap, TreeMap, frequency counting, and key-value indexing.",
    sortOrder: 8
  },
  {
    id: "java-stack-queue",
    languageId: "java",
    name: "Stack and Queue",
    slug: "stack-and-queue",
    icon: "layers",
    difficultyRange: "Easy - Hard",
    description: "Stack, Queue, Deque, monotonic structures, and PriorityQueue.",
    sortOrder: 9
  },
  {
    id: "java-search-sort",
    languageId: "java",
    name: "Searching and Sorting",
    slug: "searching-and-sorting",
    icon: "arrow-up-down",
    difficultyRange: "Easy - Hard",
    description: "Linear search, binary search, sorting techniques, and custom comparators.",
    sortOrder: 10
  },
  {
    id: "java-patterns",
    languageId: "java",
    name: "Problem-Solving Patterns",
    slug: "problem-solving-patterns",
    icon: "sparkles",
    difficultyRange: "Medium - Hard",
    description: "Two pointers, sliding window, prefix sums, and frequency patterns.",
    sortOrder: 11
  },
  {
    id: "java-advanced",
    languageId: "java",
    name: "Exception Handling and Advanced Collections",
    slug: "exception-handling-advanced",
    icon: "shield-alert",
    difficultyRange: "Easy - Hard",
    description: "Exception handling, Collections utilities, Comparable, Comparator, and mixed Java problems.",
    sortOrder: 12
  },

  // --- Python (5 Major Categories) ---
  {
    id: "python-fundamentals",
    languageId: "python",
    name: "Python Fundamentals",
    slug: "python-fundamentals",
    icon: "terminal",
    difficultyRange: "Easy - Medium",
    description: "Control flow, loops, functions, and recursion in Python.",
    sortOrder: 1
  },
  {
    id: "python-lists-tuples",
    languageId: "python",
    name: "Lists & Matrices",
    slug: "lists-and-matrices",
    icon: "list",
    difficultyRange: "Easy - Hard",
    description: "Lists, comprehensions, matrices, and heap selection.",
    sortOrder: 2
  },
  {
    id: "python-strings",
    languageId: "python",
    name: "Strings & Parsing",
    slug: "strings-and-parsing",
    icon: "type",
    difficultyRange: "Easy - Hard",
    description: "String manipulation, anagrams, formatting, and windows.",
    sortOrder: 3
  },
  {
    id: "python-dicts-sets",
    languageId: "python",
    name: "Dictionaries & Sets",
    slug: "dicts-and-sets",
    icon: "braces",
    difficultyRange: "Easy - Hard",
    description: "Frequency dictionaries, set intersections, and grouping.",
    sortOrder: 4
  },
  {
    id: "python-algorithms",
    languageId: "python",
    name: "Algorithms & Patterns",
    slug: "python-algorithms",
    icon: "sparkles",
    difficultyRange: "Easy - Hard",
    description: "Binary search, sorting, stacks, two pointers, and sliding windows.",
    sortOrder: 5
  },

  // --- C++ (5 Major Categories) ---
  {
    id: "cpp-fundamentals",
    languageId: "cpp",
    name: "C++ Fundamentals & Functions",
    slug: "cpp-fundamentals",
    icon: "terminal",
    difficultyRange: "Easy - Medium",
    description: "Modular functions, math, bit logic, and recursion.",
    sortOrder: 1
  },
  {
    id: "cpp-arrays-strings",
    languageId: "cpp",
    name: "Arrays & Strings",
    slug: "cpp-arrays-strings",
    icon: "grid",
    difficultyRange: "Easy - Hard",
    description: "Vector arrays, matrices, prefix sums, and string handling.",
    sortOrder: 2
  },
  {
    id: "cpp-stl-containers",
    languageId: "cpp",
    name: "STL Containers",
    slug: "cpp-stl-containers",
    icon: "layers",
    difficultyRange: "Easy - Hard",
    description: "vector, set, unordered_map, stack, queue, and priority_queue.",
    sortOrder: 3
  },
  {
    id: "cpp-search-sort",
    languageId: "cpp",
    name: "Searching & Sorting",
    slug: "cpp-search-sort",
    icon: "arrow-up-down",
    difficultyRange: "Easy - Hard",
    description: "Binary search, lower_bound, std::sort, and comparators.",
    sortOrder: 4
  },
  {
    id: "cpp-patterns",
    languageId: "cpp",
    name: "Problem-Solving Patterns",
    slug: "cpp-patterns",
    icon: "sparkles",
    difficultyRange: "Medium - Hard",
    description: "Two pointers, sliding window, and algorithmic optimization.",
    sortOrder: 5
  },

  // --- C (4 Major Categories) ---
  {
    id: "c-fundamentals",
    languageId: "c",
    name: "C Fundamentals & Loops",
    slug: "c-fundamentals",
    icon: "terminal",
    difficultyRange: "Easy - Medium",
    description: "Operators, conditionals, loops, and functions.",
    sortOrder: 1
  },
  {
    id: "c-arrays",
    languageId: "c",
    name: "Arrays & Matrices",
    slug: "c-arrays",
    icon: "grid",
    difficultyRange: "Easy - Hard",
    description: "In-place array algorithms, prefix sums, and 2D grids.",
    sortOrder: 2
  },
  {
    id: "c-strings",
    languageId: "c",
    name: "Strings & Characters",
    slug: "c-strings",
    icon: "type",
    difficultyRange: "Easy - Hard",
    description: "Null-terminated strings, character counts, and checks.",
    sortOrder: 3
  },
  {
    id: "c-pointers-algorithms",
    languageId: "c",
    name: "Pointers, Searching & Sorting",
    slug: "c-pointers-algorithms",
    icon: "cpu",
    difficultyRange: "Easy - Hard",
    description: "Pointers, swaps, searching, and sorting algorithms.",
    sortOrder: 4
  },

  // --- JavaScript (5 Major Categories) ---
  {
    id: "js-fundamentals",
    languageId: "javascript",
    name: "ES6+ Fundamentals",
    slug: "es6-fundamentals",
    icon: "terminal",
    difficultyRange: "Easy - Medium",
    description: "Functions, closures, recursion, and objects.",
    sortOrder: 1
  },
  {
    id: "js-arrays",
    languageId: "javascript",
    name: "Arrays & Intervals",
    slug: "js-arrays",
    icon: "list",
    difficultyRange: "Easy - Hard",
    description: "Array transforms, intervals, rotations, and subarrays.",
    sortOrder: 2
  },
  {
    id: "js-strings",
    languageId: "javascript",
    name: "Strings & Parsing",
    slug: "js-strings",
    icon: "type",
    difficultyRange: "Easy - Hard",
    description: "String manipulation, anagrams, compression, and parsing.",
    sortOrder: 3
  },
  {
    id: "js-maps-sets",
    languageId: "javascript",
    name: "Map, Set & Frequency",
    slug: "js-maps-sets",
    icon: "braces",
    difficultyRange: "Easy - Hard",
    description: "Map, Set, grouping, and frequency lookups.",
    sortOrder: 4
  },
  {
    id: "js-algorithms",
    languageId: "javascript",
    name: "Patterns, Stack & Searching",
    slug: "js-algorithms",
    icon: "sparkles",
    difficultyRange: "Easy - Hard",
    description: "Two pointers, sliding window, binary search, and stacks.",
    sortOrder: 5
  }
];

export const LEGACY_TOPIC_ALIAS = {
  "java-basic-io": { topicId: "java-fundamentals", subtopic: "Basic Input and Output" },
  "java-operators": { topicId: "java-fundamentals", subtopic: "Operators" },
  "java-conditionals": { topicId: "java-fundamentals", subtopic: "Conditional Statements" },
  "java-loops": { topicId: "java-fundamentals", subtopic: "Loops" },
  "java-functions": { topicId: "java-functions-recursion", subtopic: "Functions and Methods" },
  "java-recursion": { topicId: "java-functions-recursion", subtopic: "Recursion" },
  "java-classes-objects": { topicId: "java-oop", subtopic: "Classes and Objects" },
  "java-constructors": { topicId: "java-oop", subtopic: "Constructors" },
  "java-encapsulation": { topicId: "java-oop", subtopic: "Encapsulation" },
  "java-inheritance": { topicId: "java-oop", subtopic: "Inheritance" },
  "java-polymorphism": { topicId: "java-oop", subtopic: "Polymorphism" },
  "java-abstract-classes": { topicId: "java-oop", subtopic: "Abstract Classes" },
  "java-interfaces": { topicId: "java-oop", subtopic: "Interfaces" },
  "java-arraylist": { topicId: "java-lists", subtopic: "ArrayList" },
  "java-linkedlist": { topicId: "java-lists", subtopic: "LinkedList" },
  "java-list": { topicId: "java-lists", subtopic: "List Interface" },
  "java-hashset": { topicId: "java-sets", subtopic: "HashSet" },
  "java-treeset": { topicId: "java-sets", subtopic: "TreeSet" },
  "java-hashmap": { topicId: "java-maps", subtopic: "HashMap" },
  "java-treemap": { topicId: "java-maps", subtopic: "TreeMap" },
  "java-stack": { topicId: "java-stack-queue", subtopic: "Stack" },
  "java-queue": { topicId: "java-stack-queue", subtopic: "Queue" },
  "java-priorityqueue": { topicId: "java-stack-queue", subtopic: "PriorityQueue" },
  "java-deque": { topicId: "java-stack-queue", subtopic: "Deque" },
  "java-searching": { topicId: "java-search-sort", subtopic: "Searching" },
  "java-sorting": { topicId: "java-search-sort", subtopic: "Sorting" },
  "java-two-pointers": { topicId: "java-patterns", subtopic: "Two Pointers" },
  "java-sliding-window": { topicId: "java-patterns", subtopic: "Sliding Window" },
  "java-exception-handling": { topicId: "java-advanced", subtopic: "Exception Handling" },
  "java-collections-framework": { topicId: "java-advanced", subtopic: "Collections Utilities" },
  "python-basics": { topicId: "python-fundamentals", subtopic: "Basics" },
  "python-lists-strings": { topicId: "python-lists-tuples", subtopic: "Lists" },
  "cpp-basics": { topicId: "cpp-fundamentals", subtopic: "Basics" },
  "cpp-stl-vectors": { topicId: "cpp-stl-containers", subtopic: "STL Vectors & Maps" },
  "c-basics": { topicId: "c-fundamentals", subtopic: "Basics" },
  "c-arrays-strings": { topicId: "c-arrays", subtopic: "Arrays" }
};

export const resolveTopicId = (topicIdOrSlug) => {
  if (!topicIdOrSlug) return "";
  const key = String(topicIdOrSlug).toLowerCase();
  if (LEGACY_TOPIC_ALIAS[key]) return LEGACY_TOPIC_ALIAS[key].topicId;
  const direct = TOPICS.find(
    (t) => t.id.toLowerCase() === key || t.slug.toLowerCase() === key
  );
  return direct ? direct.id : key;
};

export const resolveSubtopicHint = (topicIdOrSlug) => {
  const key = String(topicIdOrSlug || "").toLowerCase();
  return LEGACY_TOPIC_ALIAS[key]?.subtopic || "";
};

export const getTopicsByLanguage = (languageIdOrSlug) => {
  const key = String(languageIdOrSlug || "java").toLowerCase();
  return TOPICS.filter((t) => t.languageId === key).sort((a, b) => a.sortOrder - b.sortOrder);
};
