-- ==============================================================================
-- CodeForge PostgreSQL Migration 004
-- Reorganizes Java topics into 12 major categories (+ multi-lang categories),
-- preserves all existing questions/submissions/bookmarks/drafts, adds subtopics,
-- and introduces normalized MCQ pool, exam blueprints, generated exam snapshots,
-- and student question exposure tracking tables.
-- Safe to run repeatedly (idempotent).
-- ==============================================================================

BEGIN;

-- 1. Extend topics & questions cleanly without breaking existing FK rows
ALTER TABLE public.topics
  ADD COLUMN IF NOT EXISTS icon TEXT NOT NULL DEFAULT '';

ALTER TABLE public.topics
  ADD COLUMN IF NOT EXISTS difficulty_range TEXT NOT NULL DEFAULT 'Easy - Hard';

ALTER TABLE public.questions
  ADD COLUMN IF NOT EXISTS subtopic TEXT NOT NULL DEFAULT '';

ALTER TABLE public.questions
  ADD COLUMN IF NOT EXISTS tags JSONB NOT NULL DEFAULT '[]'::jsonb;

ALTER TABLE public.questions
  ADD COLUMN IF NOT EXISTS is_featured BOOLEAN NOT NULL DEFAULT FALSE;

-- 2. Expand practice_tests mode constraint to cover all 8 examination modes
ALTER TABLE public.practice_tests
  DROP CONSTRAINT IF EXISTS practice_tests_mode_check;

ALTER TABLE public.practice_tests
  ADD CONSTRAINT practice_tests_mode_check
  CHECK (
    mode IN (
      'ce_style',
      'topic_mini',
      'topic_practice',
      'coding_sprint',
      'mixed',
      'collections',
      'oop',
      'dsa',
      'custom'
    )
  );

-- 3. Release any legacy slug collisions before upserting consolidated topics
UPDATE public.topics t
SET slug = t.slug || '-legacy-' || t.id
WHERE t.id NOT IN (
  'java-fundamentals', 'java-functions-recursion', 'java-arrays', 'java-strings',
  'java-oop', 'java-lists', 'java-sets', 'java-maps', 'java-stack-queue',
  'java-search-sort', 'java-patterns', 'java-advanced',
  'python-fundamentals', 'python-lists-tuples', 'python-strings', 'python-dicts-sets', 'python-algorithms',
  'cpp-fundamentals', 'cpp-arrays-strings', 'cpp-stl-containers', 'cpp-search-sort', 'cpp-patterns',
  'c-fundamentals', 'c-arrays', 'c-strings', 'c-pointers-algorithms',
  'js-fundamentals', 'js-arrays', 'js-strings', 'js-maps-sets', 'js-algorithms'
)
AND EXISTS (
  SELECT 1
  FROM (VALUES
    ('java', 'java-fundamentals'), ('java', 'functions-and-recursion'), ('java', 'arrays'),
    ('java', 'strings'), ('java', 'object-oriented-programming'), ('java', 'lists'),
    ('java', 'sets'), ('java', 'maps'), ('java', 'stack-and-queue'),
    ('java', 'searching-and-sorting'), ('java', 'problem-solving-patterns'), ('java', 'exception-handling-advanced'),
    ('python', 'python-fundamentals'), ('python', 'lists-and-matrices'), ('python', 'strings-and-parsing'),
    ('python', 'dicts-and-sets'), ('python', 'python-algorithms'),
    ('cpp', 'cpp-fundamentals'), ('cpp', 'cpp-arrays-strings'), ('cpp', 'cpp-stl-containers'),
    ('cpp', 'cpp-search-sort'), ('cpp', 'cpp-patterns'),
    ('c', 'c-fundamentals'), ('c', 'c-arrays'), ('c', 'c-strings'), ('c', 'c-pointers-algorithms'),
    ('javascript', 'es6-fundamentals'), ('javascript', 'js-arrays'), ('javascript', 'js-strings'),
    ('javascript', 'js-maps-sets'), ('javascript', 'js-algorithms')
  ) AS target(lang_id, slug)
  WHERE target.lang_id = t.language_id AND target.slug = t.slug
);

-- Upsert the 12 Major Java Topics + Reorganized Multi-Language Topics
INSERT INTO public.topics (id, language_id, name, slug, description, sort_order, icon, difficulty_range)
VALUES
  -- Java (12 Major Categories)
  ('java-fundamentals', 'java', 'Java Fundamentals', 'java-fundamentals', 'Input/output, variables, operators, conditionals, and loops.', 1, 'terminal', 'Easy - Medium'),
  ('java-functions-recursion', 'java', 'Functions and Recursion', 'functions-and-recursion', 'Static methods, overloading, parameter passing, and recursive problem solving.', 2, 'function-square', 'Easy - Hard'),
  ('java-arrays', 'java', 'Arrays', 'arrays', '1D and 2D arrays, matrix traversal, prefix sums, and in-place transforms.', 3, 'grid', 'Easy - Hard'),
  ('java-strings', 'java', 'Strings', 'strings', 'String manipulation, StringBuilder, palindromes, frequency, and substrings.', 4, 'type', 'Easy - Hard'),
  ('java-oop', 'java', 'Object-Oriented Programming', 'object-oriented-programming', 'Classes, constructors, encapsulation, inheritance, polymorphism, abstract classes, and interfaces.', 5, 'boxes', 'Easy - Medium'),
  ('java-lists', 'java', 'Lists', 'lists', 'ArrayList, LinkedList, List interface manipulation, intervals, and dynamic arrays.', 6, 'list', 'Easy - Hard'),
  ('java-sets', 'java', 'Sets', 'sets', 'HashSet, TreeSet, set operations, duplicate detection, and sequence membership.', 7, 'circle-dot', 'Easy - Hard'),
  ('java-maps', 'java', 'Maps', 'maps', 'HashMap, TreeMap, frequency counting, grouping, and key-value indexing.', 8, 'braces', 'Easy - Hard'),
  ('java-stack-queue', 'java', 'Stack and Queue', 'stack-and-queue', 'Stack, Queue, Deque, monotonic structures, and PriorityQueue heaps.', 9, 'layers', 'Easy - Hard'),
  ('java-search-sort', 'java', 'Searching and Sorting', 'searching-and-sorting', 'Linear search, binary search, sorting algorithms, and custom comparators.', 10, 'arrow-up-down', 'Easy - Hard'),
  ('java-patterns', 'java', 'Problem-Solving Patterns', 'problem-solving-patterns', 'Two pointers, sliding window, prefix sums, and hashing-assisted patterns.', 11, 'sparkles', 'Medium - Hard'),
  ('java-advanced', 'java', 'Exception Handling and Advanced Collections', 'exception-handling-advanced', 'Exception handling, Comparable, Comparator, Collection utilities, and mixed challenges.', 12, 'shield-alert', 'Easy - Hard'),

  -- Python (5 Major Categories)
  ('python-fundamentals', 'python', 'Python Fundamentals', 'python-fundamentals', 'Control flow, functions, recursion, and clean Pythonic idioms.', 1, 'terminal', 'Easy - Medium'),
  ('python-lists-tuples', 'python', 'Lists & Matrices', 'lists-and-matrices', 'Lists, slicing, 2D grids, heaps, and comprehensions.', 2, 'list', 'Easy - Hard'),
  ('python-strings', 'python', 'Strings & Parsing', 'strings-and-parsing', 'Text formatting, sliding windows, anagrams, and decoding.', 3, 'type', 'Easy - Hard'),
  ('python-dicts-sets', 'python', 'Dictionaries & Sets', 'dicts-and-sets', 'Hash tables, counters, deduplication, and fast lookups.', 4, 'braces', 'Easy - Hard'),
  ('python-algorithms', 'python', 'Algorithms & Patterns', 'python-algorithms', 'Binary search, sorting, two pointers, stacks, and greedy logic.', 5, 'sparkles', 'Easy - Hard'),

  -- C++ (5 Major Categories)
  ('cpp-fundamentals', 'cpp', 'C++ Fundamentals & Functions', 'cpp-fundamentals', 'I/O streams, modular functions, math, and recursion.', 1, 'terminal', 'Easy - Medium'),
  ('cpp-arrays-strings', 'cpp', 'Arrays & Strings', 'cpp-arrays-strings', 'Vectors, 2D arrays, prefix sums, and C++ strings.', 2, 'grid', 'Easy - Hard'),
  ('cpp-stl-containers', 'cpp', 'STL Containers', 'cpp-stl-containers', 'vector, unordered_set, unordered_map, stack, queue, and priority_queue.', 3, 'layers', 'Easy - Hard'),
  ('cpp-search-sort', 'cpp', 'Searching & Sorting', 'cpp-search-sort', 'std::sort, custom comparators, binary search, and lower_bound.', 4, 'arrow-up-down', 'Easy - Hard'),
  ('cpp-patterns', 'cpp', 'Problem-Solving Patterns', 'cpp-patterns', 'Two pointers, sliding window, bit manipulation, and DP.', 5, 'sparkles', 'Medium - Hard'),

  -- C (4 Major Categories)
  ('c-fundamentals', 'c', 'C Fundamentals & Loops', 'c-fundamentals', 'printf/scanf, operators, conditionals, loops, and functions.', 1, 'terminal', 'Easy - Medium'),
  ('c-arrays', 'c', 'Arrays & Matrices', 'c-arrays', 'Static arrays, subarrays, rotations, and 2D matrix transforms.', 2, 'grid', 'Easy - Hard'),
  ('c-strings', 'c', 'Strings & Characters', 'c-strings', 'Null-terminated char arrays, parsing, and palindrome checks.', 3, 'type', 'Easy - Hard'),
  ('c-pointers-algorithms', 'c', 'Pointers, Searching & Sorting', 'c-pointers-algorithms', 'Pointer arithmetic, in-place swaps, searching, and sorting.', 4, 'cpu', 'Easy - Hard'),

  -- JavaScript (5 Major Categories)
  ('js-fundamentals', 'javascript', 'ES6+ Fundamentals', 'es6-fundamentals', 'Functions, closures, recursion, and object transformations.', 1, 'terminal', 'Easy - Medium'),
  ('js-arrays', 'javascript', 'Arrays & Intervals', 'js-arrays', 'Higher-order array transforms, prefix sums, and subarrays.', 2, 'list', 'Easy - Hard'),
  ('js-strings', 'javascript', 'Strings & Parsing', 'js-strings', 'String manipulation, parsing, balanced brackets, and substrings.', 3, 'type', 'Easy - Hard'),
  ('js-maps-sets', 'javascript', 'Map, Set & Frequency', 'js-maps-sets', 'ES6 Map and Set lookups, grouping, and deduplication.', 4, 'braces', 'Easy - Hard'),
  ('js-algorithms', 'javascript', 'Patterns, Stack & Searching', 'js-algorithms', 'Two pointers, sliding window, binary search, and monotonic stack.', 5, 'sparkles', 'Easy - Hard')
ON CONFLICT (id) DO UPDATE SET
  name = EXCLUDED.name,
  slug = EXCLUDED.slug,
  description = EXCLUDED.description,
  sort_order = EXCLUDED.sort_order,
  icon = EXCLUDED.icon,
  difficulty_range = EXCLUDED.difficulty_range;

-- 4. Safely remap any existing legacy question topic_ids into the new major categories
-- Zero rows are deleted; submissions/bookmarks/saved_code remain completely intact.
UPDATE public.questions
SET
  subtopic = CASE
    WHEN subtopic <> '' THEN subtopic
    ELSE CASE topic_id
      WHEN 'java-basic-io' THEN 'Basic Input and Output'
      WHEN 'java-operators' THEN 'Operators'
      WHEN 'java-conditionals' THEN 'Conditional Statements'
      WHEN 'java-loops' THEN 'Loops'
      WHEN 'java-functions' THEN 'Functions and Methods'
      WHEN 'java-recursion' THEN 'Recursion'
      WHEN 'java-arrays' THEN 'Arrays'
      WHEN 'java-strings' THEN 'Strings'
      WHEN 'java-classes-objects' THEN 'Classes and Objects'
      WHEN 'java-constructors' THEN 'Constructors'
      WHEN 'java-encapsulation' THEN 'Encapsulation'
      WHEN 'java-inheritance' THEN 'Inheritance'
      WHEN 'java-polymorphism' THEN 'Polymorphism'
      WHEN 'java-abstract-classes' THEN 'Abstract Classes'
      WHEN 'java-interfaces' THEN 'Interfaces'
      WHEN 'java-arraylist' THEN 'ArrayList'
      WHEN 'java-linkedlist' THEN 'LinkedList'
      WHEN 'java-list' THEN 'List Interface'
      WHEN 'java-hashset' THEN 'HashSet'
      WHEN 'java-treeset' THEN 'TreeSet'
      WHEN 'java-hashmap' THEN 'HashMap'
      WHEN 'java-treemap' THEN 'TreeMap'
      WHEN 'java-stack' THEN 'Stack'
      WHEN 'java-queue' THEN 'Queue'
      WHEN 'java-priorityqueue' THEN 'PriorityQueue'
      WHEN 'java-deque' THEN 'Deque'
      WHEN 'java-searching' THEN 'Searching'
      WHEN 'java-sorting' THEN 'Sorting'
      WHEN 'java-two-pointers' THEN 'Two Pointers'
      WHEN 'java-sliding-window' THEN 'Sliding Window'
      WHEN 'java-exception-handling' THEN 'Exception Handling'
      WHEN 'java-collections-framework' THEN 'Collections Utilities'
      WHEN 'c-arrays-strings' THEN 'Arrays'
      WHEN 'cpp-stl-vectors' THEN 'STL Vectors & Maps'
      ELSE subtopic
    END
  END,
  topic_id = CASE topic_id
    WHEN 'java-basic-io' THEN 'java-fundamentals'
    WHEN 'java-operators' THEN 'java-fundamentals'
    WHEN 'java-conditionals' THEN 'java-fundamentals'
    WHEN 'java-loops' THEN 'java-fundamentals'
    WHEN 'java-functions' THEN 'java-functions-recursion'
    WHEN 'java-recursion' THEN 'java-functions-recursion'
    WHEN 'java-classes-objects' THEN 'java-oop'
    WHEN 'java-constructors' THEN 'java-oop'
    WHEN 'java-encapsulation' THEN 'java-oop'
    WHEN 'java-inheritance' THEN 'java-oop'
    WHEN 'java-polymorphism' THEN 'java-oop'
    WHEN 'java-abstract-classes' THEN 'java-oop'
    WHEN 'java-interfaces' THEN 'java-oop'
    WHEN 'java-arraylist' THEN 'java-lists'
    WHEN 'java-linkedlist' THEN 'java-lists'
    WHEN 'java-list' THEN 'java-lists'
    WHEN 'java-hashset' THEN 'java-sets'
    WHEN 'java-treeset' THEN 'java-sets'
    WHEN 'java-hashmap' THEN 'java-maps'
    WHEN 'java-treemap' THEN 'java-maps'
    WHEN 'java-stack' THEN 'java-stack-queue'
    WHEN 'java-queue' THEN 'java-stack-queue'
    WHEN 'java-priorityqueue' THEN 'java-stack-queue'
    WHEN 'java-deque' THEN 'java-stack-queue'
    WHEN 'java-searching' THEN 'java-search-sort'
    WHEN 'java-sorting' THEN 'java-search-sort'
    WHEN 'java-two-pointers' THEN 'java-patterns'
    WHEN 'java-sliding-window' THEN 'java-patterns'
    WHEN 'java-exception-handling' THEN 'java-advanced'
    WHEN 'java-collections-framework' THEN 'java-advanced'
    WHEN 'python-basics' THEN 'python-fundamentals'
    WHEN 'python-lists-strings' THEN 'python-lists-tuples'
    WHEN 'cpp-basics' THEN 'cpp-fundamentals'
    WHEN 'cpp-stl-vectors' THEN 'cpp-stl-containers'
    WHEN 'c-basics' THEN 'c-fundamentals'
    WHEN 'c-arrays-strings' THEN 'c-arrays'
    ELSE topic_id
  END;

-- Remove old superseded topics only when no questions point to them anymore
DELETE FROM public.topics t
WHERE t.id NOT IN (
  'java-fundamentals', 'java-functions-recursion', 'java-arrays', 'java-strings',
  'java-oop', 'java-lists', 'java-sets', 'java-maps', 'java-stack-queue',
  'java-search-sort', 'java-patterns', 'java-advanced',
  'python-fundamentals', 'python-lists-tuples', 'python-strings', 'python-dicts-sets', 'python-algorithms',
  'cpp-fundamentals', 'cpp-arrays-strings', 'cpp-stl-containers', 'cpp-search-sort', 'cpp-patterns',
  'c-fundamentals', 'c-arrays', 'c-strings', 'c-pointers-algorithms',
  'js-fundamentals', 'js-arrays', 'js-strings', 'js-maps-sets', 'js-algorithms'
)
AND NOT EXISTS (
  SELECT 1 FROM public.questions q WHERE q.topic_id = t.id
);

-- 5. MCQ Question Pool (client-readable without answers)
CREATE TABLE IF NOT EXISTS public.mcq_pool (
  id TEXT PRIMARY KEY,
  language_id TEXT NOT NULL REFERENCES public.languages(id) ON DELETE RESTRICT,
  topic_id TEXT NOT NULL REFERENCES public.topics(id) ON DELETE RESTRICT,
  subtopic TEXT NOT NULL DEFAULT '',
  difficulty TEXT NOT NULL CHECK (difficulty IN ('Easy', 'Medium', 'Hard')),
  prompt TEXT NOT NULL,
  options JSONB NOT NULL DEFAULT '[]'::jsonb,
  marks INTEGER NOT NULL DEFAULT 1 CHECK (marks > 0),
  is_published BOOLEAN NOT NULL DEFAULT TRUE,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 6. Protected MCQ Pool Answer Keys (service_role only, ZERO client access)
CREATE TABLE IF NOT EXISTS public.mcq_pool_keys (
  mcq_id TEXT PRIMARY KEY REFERENCES public.mcq_pool(id) ON DELETE CASCADE,
  correct_option_index INTEGER NOT NULL,
  explanation TEXT NOT NULL DEFAULT ''
);

-- 7. Reusable Examination Mode Blueprints (Modes 1..8)
CREATE TABLE IF NOT EXISTS public.exam_blueprints (
  id TEXT PRIMARY KEY,
  mode TEXT NOT NULL CHECK (
    mode IN (
      'ce_style',
      'topic_practice',
      'coding_sprint',
      'mixed',
      'collections',
      'oop',
      'dsa',
      'custom'
    )
  ),
  title TEXT NOT NULL,
  description TEXT NOT NULL DEFAULT '',
  language_id TEXT NOT NULL REFERENCES public.languages(id) ON DELETE RESTRICT,
  duration_minutes INTEGER NOT NULL DEFAULT 45 CHECK (duration_minutes > 0),
  total_marks INTEGER NOT NULL DEFAULT 25 CHECK (total_marks >= 0),
  config JSONB NOT NULL DEFAULT '{}'::jsonb,
  instructions JSONB NOT NULL DEFAULT '[]'::jsonb,
  sort_order INTEGER NOT NULL DEFAULT 1,
  is_published BOOLEAN NOT NULL DEFAULT TRUE,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 8. Server-Generated Immutable Exam Attempt Snapshots
CREATE TABLE IF NOT EXISTS public.generated_exam_attempts (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  blueprint_id TEXT NOT NULL,
  mode TEXT NOT NULL,
  title TEXT NOT NULL,
  language_id TEXT NOT NULL REFERENCES public.languages(id) ON DELETE RESTRICT,
  config JSONB NOT NULL DEFAULT '{}'::jsonb,
  status TEXT NOT NULL DEFAULT 'in_progress' CHECK (status IN ('in_progress', 'submitted', 'auto_submitted')),
  duration_minutes INTEGER NOT NULL DEFAULT 45 CHECK (duration_minutes > 0),
  total_marks NUMERIC(6,2) NOT NULL DEFAULT 0,
  earned_marks NUMERIC(6,2) NOT NULL DEFAULT 0,
  percentage NUMERIC(5,2) NOT NULL DEFAULT 0,
  started_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  expires_at TIMESTAMPTZ NOT NULL DEFAULT (NOW() + INTERVAL '45 minutes'),
  submitted_at TIMESTAMPTZ,
  time_spent_seconds INTEGER NOT NULL DEFAULT 0,
  breakdown JSONB NOT NULL DEFAULT '{}'::jsonb
);

-- 9. Ordered Fixed Exam Question Items (survives page refresh cleanly)
CREATE TABLE IF NOT EXISTS public.generated_exam_items (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  attempt_id UUID NOT NULL REFERENCES public.generated_exam_attempts(id) ON DELETE CASCADE,
  item_order INTEGER NOT NULL,
  item_type TEXT NOT NULL CHECK (item_type IN ('mcq', 'coding')),
  source_mcq_id TEXT REFERENCES public.mcq_pool(id) ON DELETE SET NULL,
  source_question_id TEXT REFERENCES public.questions(id) ON DELETE SET NULL,
  marks INTEGER NOT NULL DEFAULT 1 CHECK (marks > 0),
  prompt_snapshot JSONB NOT NULL DEFAULT '{}'::jsonb,
  UNIQUE (attempt_id, item_order)
);

-- 10. Per-Student Question Exposure Tracking (reduces repetition across exams)
CREATE TABLE IF NOT EXISTS public.question_exposure (
  user_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  item_type TEXT NOT NULL CHECK (item_type IN ('mcq', 'coding')),
  item_ref_id TEXT NOT NULL,
  exposure_count INTEGER NOT NULL DEFAULT 1 CHECK (exposure_count > 0),
  last_exposed_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  PRIMARY KEY (user_id, item_type, item_ref_id)
);

COMMIT;
