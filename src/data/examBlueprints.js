// ==============================================================================
// Client-Safe Examination Mode Blueprints (Modes 1 through 8)
// Every mode generates fresh non-duplicate questions from verified topic/MCQ pools.
// ==============================================================================

export const EXAM_BLUEPRINTS = [
  {
    id: "bp-ce-style",
    mode: "ce_style",
    title: "CE-Style Mock Test",
    subtitle: "University exam simulation",
    badge: "Exam Format",
    description: "5 MCQs (1 mark each) plus 3 coding problems (5, 5, and 10 marks) sampled freshly every attempt.",
    languageId: "java",
    language: "Java",
    topicIds: [],
    difficulty: "Mixed",
    mcqCount: 5,
    codingCount: 3,
    codingSlots: [
      { marks: 5, difficulties: ["Easy", "Medium"] },
      { marks: 5, difficulties: ["Medium", "Easy"] },
      { marks: 10, difficulties: ["Hard", "Medium"] }
    ],
    durationMinutes: 45,
    totalMarks: 25,
    questionCountLabel: "8 questions",
    allowsTopicSelection: false,
    allowsCustomConfig: false,
    instructions: [
      "Contains 5 multiple-choice questions (1 mark each) and 3 coding problems (5, 5, and 10 marks).",
      "Questions are selected automatically from verified pools without repeating recent items when alternatives exist.",
      "Write your logic inside the editable region; locked wrapper code handles input parsing.",
      "Partial credit is awarded proportionally based on hidden test cases passed.",
      "Refreshing the page restores your exact active test and remaining timer."
    ]
  },
  {
    id: "bp-topic-practice",
    mode: "topic_practice",
    title: "Topic Practice Test",
    subtitle: "Focused drill by topic & difficulty",
    badge: "Configurable",
    description: "Choose a programming language, topic category, and difficulty to generate a targeted assessment.",
    languageId: "java",
    language: "Java",
    topicIds: ["java-arrays"],
    difficulty: "Mixed",
    mcqCount: 3,
    codingCount: 3,
    codingSlots: [
      { marks: 5, difficulties: ["Easy", "Medium"] },
      { marks: 5, difficulties: ["Medium", "Easy"] },
      { marks: 10, difficulties: ["Hard", "Medium"] }
    ],
    durationMinutes: 35,
    totalMarks: 23,
    questionCountLabel: "3-6 questions",
    allowsTopicSelection: true,
    allowsCustomConfig: false,
    instructions: [
      "Choose your target language, topic, and preferred difficulty level before starting.",
      "Java topic tests pair conceptual MCQs with topic-specific coding problems.",
      "All questions stay locked to your attempt if you refresh during the session."
    ]
  },
  {
    id: "bp-coding-sprint",
    mode: "coding_sprint",
    title: "Coding Sprint",
    subtitle: "Timed pure coding round",
    badge: "Speed",
    description: "4 pure coding problems across core data structures and algorithms with no MCQs.",
    languageId: "java",
    language: "Java",
    topicIds: [],
    difficulty: "Mixed",
    mcqCount: 0,
    codingCount: 4,
    codingSlots: [
      { marks: 5, difficulties: ["Easy"] },
      { marks: 5, difficulties: ["Medium", "Easy"] },
      { marks: 5, difficulties: ["Medium"] },
      { marks: 10, difficulties: ["Hard", "Medium"] }
    ],
    durationMinutes: 30,
    totalMarks: 25,
    questionCountLabel: "4 coding",
    allowsTopicSelection: false,
    allowsLanguageSelection: true,
    allowsCustomConfig: false,
    instructions: [
      "Solve 4 progressively harder coding problems within 30 minutes.",
      "Use Sample Run to verify formatting before final submission."
    ]
  },
  {
    id: "bp-mixed-challenge",
    mode: "mixed",
    title: "Mixed Challenge",
    subtitle: "Balanced cross-topic evaluation",
    badge: "Balanced",
    description: "Spreads 4 MCQs and 4 coding questions evenly across multiple topics and difficulty levels.",
    languageId: "java",
    language: "Java",
    topicIds: [],
    difficulty: "Mixed",
    mcqCount: 4,
    codingCount: 4,
    codingSlots: [
      { marks: 5, difficulties: ["Easy"] },
      { marks: 5, difficulties: ["Medium"] },
      { marks: 5, difficulties: ["Medium"] },
      { marks: 10, difficulties: ["Hard"] }
    ],
    durationMinutes: 45,
    totalMarks: 29,
    questionCountLabel: "8 questions",
    allowsTopicSelection: false,
    allowsCustomConfig: false,
    instructions: [
      "Balances Easy, Medium, and Hard problems across different curriculum modules.",
      "Prioritizes questions you have not attempted recently."
    ]
  },
  {
    id: "bp-collections",
    mode: "collections",
    title: "Collections Test",
    subtitle: "Lists, Sets, Maps & Stack/Queue",
    badge: "Java Track",
    description: "Deep assessment across ArrayList, HashSet, TreeSet, HashMap, Stack, Queue, and PriorityQueue.",
    languageId: "java",
    language: "Java",
    topicIds: ["java-lists", "java-sets", "java-maps", "java-stack-queue", "java-advanced"],
    difficulty: "Mixed",
    mcqCount: 5,
    codingCount: 3,
    codingSlots: [
      { marks: 5, difficulties: ["Easy", "Medium"] },
      { marks: 5, difficulties: ["Medium"] },
      { marks: 10, difficulties: ["Hard", "Medium"] }
    ],
    durationMinutes: 45,
    totalMarks: 25,
    questionCountLabel: "8 questions",
    allowsTopicSelection: false,
    allowsCustomConfig: false,
    instructions: [
      "Tests practical fluency with Java Collections interfaces, time complexity, and comparator rules."
    ]
  },
  {
    id: "bp-oop",
    mode: "oop",
    title: "OOP Test",
    subtitle: "Classes, inheritance & interfaces",
    badge: "Java Track",
    description: "Covers constructors, encapsulation, method overriding, polymorphism, abstract classes, and interfaces.",
    languageId: "java",
    language: "Java",
    topicIds: ["java-oop"],
    difficulty: "Mixed",
    mcqCount: 5,
    codingCount: 3,
    codingSlots: [
      { marks: 5, difficulties: ["Easy"] },
      { marks: 5, difficulties: ["Medium"] },
      { marks: 10, difficulties: ["Medium", "Hard"] }
    ],
    durationMinutes: 45,
    totalMarks: 25,
    questionCountLabel: "8 questions",
    allowsTopicSelection: false,
    allowsCustomConfig: false,
    instructions: [
      "Implement class hierarchies and object behaviors matching the locked test harness."
    ]
  },
  {
    id: "bp-dsa",
    mode: "dsa",
    title: "Data Structures & Algorithms",
    subtitle: "Arrays, Strings, Search/Sort & Patterns",
    badge: "Algorithms",
    description: "Intensive algorithmic test spanning arrays, strings, binary search, sorting, two pointers, and sliding windows.",
    languageId: "java",
    language: "Java",
    topicIds: ["java-arrays", "java-strings", "java-search-sort", "java-patterns"],
    difficulty: "Mixed",
    mcqCount: 4,
    codingCount: 3,
    codingSlots: [
      { marks: 5, difficulties: ["Medium", "Easy"] },
      { marks: 5, difficulties: ["Medium"] },
      { marks: 10, difficulties: ["Hard"] }
    ],
    durationMinutes: 50,
    totalMarks: 24,
    questionCountLabel: "7 questions",
    allowsTopicSelection: false,
    allowsCustomConfig: false,
    instructions: [
      "Focuses on optimal time and space solutions across large constraint bounds."
    ]
  },
  {
    id: "bp-custom",
    mode: "custom",
    title: "Custom Test Builder",
    subtitle: "Configure topics, counts & timer",
    badge: "Custom",
    description: "Build your own practice exam by choosing language, topics, difficulty, question mix, and time limit.",
    languageId: "java",
    language: "Java",
    topicIds: [],
    difficulty: "Mixed",
    mcqCount: 3,
    codingCount: 3,
    codingSlots: null,
    durationMinutes: 30,
    totalMarks: 23,
    questionCountLabel: "Custom",
    allowsTopicSelection: true,
    allowsLanguageSelection: true,
    allowsCustomConfig: true,
    instructions: [
      "Select 1 to 6 coding problems and optional conceptual MCQs (Java).",
      "Questions are pulled randomly without duplicates inside your test."
    ]
  }
];

export const EXAM_BLUEPRINT_MAP = Object.fromEntries(
  EXAM_BLUEPRINTS.map((bp) => [bp.id, bp])
);
