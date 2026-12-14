-- ==============================================================================
-- CodeForge Seed Data (Generated from verified curriculum & question bank)
-- Includes 5 languages, 41 topics (32 Java + multi-lang), 53 coding questions,
-- public + hidden test cases, private reference solutions, and 4 practice tests.
-- ==============================================================================

BEGIN;

-- 1. Languages
INSERT INTO public.languages (id, name, slug, judge0_id, version_label, description, is_active, sort_order) VALUES ('java', 'Java', 'java', 91, 'OpenJDK 17.0.6', 'Core Java, OOP principles, Java Collections Framework, recursion, and function-based DSA patterns aligned with Chitkara coding evaluations.', true, 1) ON CONFLICT (id) DO UPDATE SET name = EXCLUDED.name, judge0_id = EXCLUDED.judge0_id, version_label = EXCLUDED.version_label, description = EXCLUDED.description;
INSERT INTO public.languages (id, name, slug, judge0_id, version_label, description, is_active, sort_order) VALUES ('python', 'Python', 'python', 92, 'Python 3.11.2', 'Expressive scripting, lists, dictionaries, sets, and algorithmic problem solving using Python 3.', true, 2) ON CONFLICT (id) DO UPDATE SET name = EXCLUDED.name, judge0_id = EXCLUDED.judge0_id, version_label = EXCLUDED.version_label, description = EXCLUDED.description;
INSERT INTO public.languages (id, name, slug, judge0_id, version_label, description, is_active, sort_order) VALUES ('cpp', 'C++', 'cpp', 105, 'GCC 14.1.0 (C++17)', 'High-performance algorithms with STL vectors, maps, sets, and competitive programming fundamentals.', true, 3) ON CONFLICT (id) DO UPDATE SET name = EXCLUDED.name, judge0_id = EXCLUDED.judge0_id, version_label = EXCLUDED.version_label, description = EXCLUDED.description;
INSERT INTO public.languages (id, name, slug, judge0_id, version_label, description, is_active, sort_order) VALUES ('c', 'C', 'c', 103, 'GCC 14.1.0', 'Structured programming, memory fundamentals, loops, arrays, and pointer-based string manipulation.', true, 4) ON CONFLICT (id) DO UPDATE SET name = EXCLUDED.name, judge0_id = EXCLUDED.judge0_id, version_label = EXCLUDED.version_label, description = EXCLUDED.description;
INSERT INTO public.languages (id, name, slug, judge0_id, version_label, description, is_active, sort_order) VALUES ('javascript', 'JavaScript', 'javascript', 102, 'Node.js 22.08', 'Modern ES6+ array methods, maps, sets, closures, and algorithmic logic running on Node.js.', true, 5) ON CONFLICT (id) DO UPDATE SET name = EXCLUDED.name, judge0_id = EXCLUDED.judge0_id, version_label = EXCLUDED.version_label, description = EXCLUDED.description;

-- 2. Topics
INSERT INTO public.topics (id, language_id, name, slug, description, sort_order) VALUES ('java-basic-io', 'java', 'Basic Input and Output', 'basic-input-and-output', 'Console I/O, variables, formatting, and foundational Java syntax.', 1) ON CONFLICT (id) DO UPDATE SET name = EXCLUDED.name, description = EXCLUDED.description, sort_order = EXCLUDED.sort_order;
INSERT INTO public.topics (id, language_id, name, slug, description, sort_order) VALUES ('java-operators', 'java', 'Operators', 'operators', 'Arithmetic, relational, logical, bitwise, and ternary operators.', 2) ON CONFLICT (id) DO UPDATE SET name = EXCLUDED.name, description = EXCLUDED.description, sort_order = EXCLUDED.sort_order;
INSERT INTO public.topics (id, language_id, name, slug, description, sort_order) VALUES ('java-conditionals', 'java', 'Conditional Statements', 'conditional-statements', 'if-else ladders, nested conditions, and switch expressions.', 3) ON CONFLICT (id) DO UPDATE SET name = EXCLUDED.name, description = EXCLUDED.description, sort_order = EXCLUDED.sort_order;
INSERT INTO public.topics (id, language_id, name, slug, description, sort_order) VALUES ('java-loops', 'java', 'Loops', 'loops', 'for, while, do-while, digit traversal, and pattern iteration.', 4) ON CONFLICT (id) DO UPDATE SET name = EXCLUDED.name, description = EXCLUDED.description, sort_order = EXCLUDED.sort_order;
INSERT INTO public.topics (id, language_id, name, slug, description, sort_order) VALUES ('java-functions', 'java', 'Functions and Methods', 'functions-and-methods', 'Static methods, parameter passing, return values, and overloading.', 5) ON CONFLICT (id) DO UPDATE SET name = EXCLUDED.name, description = EXCLUDED.description, sort_order = EXCLUDED.sort_order;
INSERT INTO public.topics (id, language_id, name, slug, description, sort_order) VALUES ('java-arrays', 'java', 'Arrays', 'arrays', '1D/2D arrays, traversal, merging, prefix sums, and in-place transforms.', 6) ON CONFLICT (id) DO UPDATE SET name = EXCLUDED.name, description = EXCLUDED.description, sort_order = EXCLUDED.sort_order;
INSERT INTO public.topics (id, language_id, name, slug, description, sort_order) VALUES ('java-strings', 'java', 'Strings', 'strings', 'StringBuilder, palindromes, character manipulation, and substring logic.', 7) ON CONFLICT (id) DO UPDATE SET name = EXCLUDED.name, description = EXCLUDED.description, sort_order = EXCLUDED.sort_order;
INSERT INTO public.topics (id, language_id, name, slug, description, sort_order) VALUES ('java-searching', 'java', 'Searching', 'searching', 'Linear search, binary search, and search space bounds.', 8) ON CONFLICT (id) DO UPDATE SET name = EXCLUDED.name, description = EXCLUDED.description, sort_order = EXCLUDED.sort_order;
INSERT INTO public.topics (id, language_id, name, slug, description, sort_order) VALUES ('java-sorting', 'java', 'Sorting', 'sorting', 'Bubble, selection, insertion, custom comparators, and swap counts.', 9) ON CONFLICT (id) DO UPDATE SET name = EXCLUDED.name, description = EXCLUDED.description, sort_order = EXCLUDED.sort_order;
INSERT INTO public.topics (id, language_id, name, slug, description, sort_order) VALUES ('java-recursion', 'java', 'Recursion', 'recursion', 'Base cases, recursive decomposition, factorial, and Fibonacci series.', 10) ON CONFLICT (id) DO UPDATE SET name = EXCLUDED.name, description = EXCLUDED.description, sort_order = EXCLUDED.sort_order;
INSERT INTO public.topics (id, language_id, name, slug, description, sort_order) VALUES ('java-classes-objects', 'java', 'Classes and Objects', 'classes-and-objects', 'Instance fields, object state, methods, and object instantiation.', 11) ON CONFLICT (id) DO UPDATE SET name = EXCLUDED.name, description = EXCLUDED.description, sort_order = EXCLUDED.sort_order;
INSERT INTO public.topics (id, language_id, name, slug, description, sort_order) VALUES ('java-constructors', 'java', 'Constructors', 'constructors', 'Default, parameterized, and overloaded constructors with this keyword.', 12) ON CONFLICT (id) DO UPDATE SET name = EXCLUDED.name, description = EXCLUDED.description, sort_order = EXCLUDED.sort_order;
INSERT INTO public.topics (id, language_id, name, slug, description, sort_order) VALUES ('java-encapsulation', 'java', 'Encapsulation', 'encapsulation', 'Private fields, validated setters, getters, and invariant protection.', 13) ON CONFLICT (id) DO UPDATE SET name = EXCLUDED.name, description = EXCLUDED.description, sort_order = EXCLUDED.sort_order;
INSERT INTO public.topics (id, language_id, name, slug, description, sort_order) VALUES ('java-inheritance', 'java', 'Inheritance', 'inheritance', 'extends keyword, super constructor chaining, and inherited behavior.', 14) ON CONFLICT (id) DO UPDATE SET name = EXCLUDED.name, description = EXCLUDED.description, sort_order = EXCLUDED.sort_order;
INSERT INTO public.topics (id, language_id, name, slug, description, sort_order) VALUES ('java-polymorphism', 'java', 'Polymorphism', 'polymorphism', 'Method overriding, dynamic dispatch, and compile-time overloading.', 15) ON CONFLICT (id) DO UPDATE SET name = EXCLUDED.name, description = EXCLUDED.description, sort_order = EXCLUDED.sort_order;
INSERT INTO public.topics (id, language_id, name, slug, description, sort_order) VALUES ('java-abstract-classes', 'java', 'Abstract Classes', 'abstract-classes', 'Abstract methods, concrete template methods, and subclass contracts.', 16) ON CONFLICT (id) DO UPDATE SET name = EXCLUDED.name, description = EXCLUDED.description, sort_order = EXCLUDED.sort_order;
INSERT INTO public.topics (id, language_id, name, slug, description, sort_order) VALUES ('java-interfaces', 'java', 'Interfaces', 'interfaces', 'Multiple interface implementation, contracts, and default methods.', 17) ON CONFLICT (id) DO UPDATE SET name = EXCLUDED.name, description = EXCLUDED.description, sort_order = EXCLUDED.sort_order;
INSERT INTO public.topics (id, language_id, name, slug, description, sort_order) VALUES ('java-exception-handling', 'java', 'Exception Handling', 'exception-handling', 'try-catch-finally, checked vs unchecked exceptions, and custom throws.', 18) ON CONFLICT (id) DO UPDATE SET name = EXCLUDED.name, description = EXCLUDED.description, sort_order = EXCLUDED.sort_order;
INSERT INTO public.topics (id, language_id, name, slug, description, sort_order) VALUES ('java-arraylist', 'java', 'ArrayList', 'arraylist', 'Dynamic arrays, rotations, pair sums, intersections, and frequency logic.', 19) ON CONFLICT (id) DO UPDATE SET name = EXCLUDED.name, description = EXCLUDED.description, sort_order = EXCLUDED.sort_order;
INSERT INTO public.topics (id, language_id, name, slug, description, sort_order) VALUES ('java-linkedlist', 'java', 'LinkedList', 'linkedlist', 'Doubly-linked list operations, middle node, and sequential access.', 20) ON CONFLICT (id) DO UPDATE SET name = EXCLUDED.name, description = EXCLUDED.description, sort_order = EXCLUDED.sort_order;
INSERT INTO public.topics (id, language_id, name, slug, description, sort_order) VALUES ('java-list', 'java', 'List', 'list', 'List interface programming, deduplication, and order preservation.', 21) ON CONFLICT (id) DO UPDATE SET name = EXCLUDED.name, description = EXCLUDED.description, sort_order = EXCLUDED.sort_order;
INSERT INTO public.topics (id, language_id, name, slug, description, sort_order) VALUES ('java-hashset', 'java', 'HashSet', 'hashset', 'O(1) membership, duplicate detection, and cycle tracking.', 22) ON CONFLICT (id) DO UPDATE SET name = EXCLUDED.name, description = EXCLUDED.description, sort_order = EXCLUDED.sort_order;
INSERT INTO public.topics (id, language_id, name, slug, description, sort_order) VALUES ('java-treeset', 'java', 'TreeSet', 'treeset', 'Sorted unique sets, union, intersection, and ceiling/floor queries.', 23) ON CONFLICT (id) DO UPDATE SET name = EXCLUDED.name, description = EXCLUDED.description, sort_order = EXCLUDED.sort_order;
INSERT INTO public.topics (id, language_id, name, slug, description, sort_order) VALUES ('java-hashmap', 'java', 'HashMap', 'hashmap', 'Frequency maps, character counts, and fast key-value lookups.', 24) ON CONFLICT (id) DO UPDATE SET name = EXCLUDED.name, description = EXCLUDED.description, sort_order = EXCLUDED.sort_order;
INSERT INTO public.topics (id, language_id, name, slug, description, sort_order) VALUES ('java-treemap', 'java', 'TreeMap', 'treemap', 'Lexicographically sorted maps and ordered dictionary reporting.', 25) ON CONFLICT (id) DO UPDATE SET name = EXCLUDED.name, description = EXCLUDED.description, sort_order = EXCLUDED.sort_order;
INSERT INTO public.topics (id, language_id, name, slug, description, sort_order) VALUES ('java-stack', 'java', 'Stack', 'stack', 'LIFO operations, balanced parentheses, and expression validation.', 26) ON CONFLICT (id) DO UPDATE SET name = EXCLUDED.name, description = EXCLUDED.description, sort_order = EXCLUDED.sort_order;
INSERT INTO public.topics (id, language_id, name, slug, description, sort_order) VALUES ('java-queue', 'java', 'Queue', 'queue', 'FIFO queue simulation, reversal, and level-order patterns.', 27) ON CONFLICT (id) DO UPDATE SET name = EXCLUDED.name, description = EXCLUDED.description, sort_order = EXCLUDED.sort_order;
INSERT INTO public.topics (id, language_id, name, slug, description, sort_order) VALUES ('java-priorityqueue', 'java', 'PriorityQueue', 'priorityqueue', 'Min-heaps, max-heaps, and top-K element selection.', 28) ON CONFLICT (id) DO UPDATE SET name = EXCLUDED.name, description = EXCLUDED.description, sort_order = EXCLUDED.sort_order;
INSERT INTO public.topics (id, language_id, name, slug, description, sort_order) VALUES ('java-deque', 'java', 'Deque', 'deque', 'Double-ended queue operations and monotonic window maximums.', 29) ON CONFLICT (id) DO UPDATE SET name = EXCLUDED.name, description = EXCLUDED.description, sort_order = EXCLUDED.sort_order;
INSERT INTO public.topics (id, language_id, name, slug, description, sort_order) VALUES ('java-collections-framework', 'java', 'Collections Framework', 'collections-framework', 'Comparator sorting, frequency sorting, and Collection utilities.', 30) ON CONFLICT (id) DO UPDATE SET name = EXCLUDED.name, description = EXCLUDED.description, sort_order = EXCLUDED.sort_order;
INSERT INTO public.topics (id, language_id, name, slug, description, sort_order) VALUES ('java-two-pointers', 'java', 'Two Pointers', 'two-pointers', 'In-place array partitioning, sorted array merging, and triple intersection.', 31) ON CONFLICT (id) DO UPDATE SET name = EXCLUDED.name, description = EXCLUDED.description, sort_order = EXCLUDED.sort_order;
INSERT INTO public.topics (id, language_id, name, slug, description, sort_order) VALUES ('java-sliding-window', 'java', 'Sliding Window', 'sliding-window', 'Variable and fixed window substring and subarray optimization.', 32) ON CONFLICT (id) DO UPDATE SET name = EXCLUDED.name, description = EXCLUDED.description, sort_order = EXCLUDED.sort_order;
INSERT INTO public.topics (id, language_id, name, slug, description, sort_order) VALUES ('python-basics', 'python', 'Basics & Control Flow', 'basics-control-flow', 'Python syntax, conditions, loops, and functions.', 1) ON CONFLICT (id) DO UPDATE SET name = EXCLUDED.name, description = EXCLUDED.description, sort_order = EXCLUDED.sort_order;
INSERT INTO public.topics (id, language_id, name, slug, description, sort_order) VALUES ('python-lists-strings', 'python', 'Lists & Strings', 'lists-and-strings', 'Slicing, comprehensions, and string transformations.', 2) ON CONFLICT (id) DO UPDATE SET name = EXCLUDED.name, description = EXCLUDED.description, sort_order = EXCLUDED.sort_order;
INSERT INTO public.topics (id, language_id, name, slug, description, sort_order) VALUES ('python-dicts-sets', 'python', 'Dictionaries & Sets', 'dicts-and-sets', 'Hash-based counting, deduplication, and lookups.', 3) ON CONFLICT (id) DO UPDATE SET name = EXCLUDED.name, description = EXCLUDED.description, sort_order = EXCLUDED.sort_order;
INSERT INTO public.topics (id, language_id, name, slug, description, sort_order) VALUES ('cpp-basics', 'cpp', 'Basics & Functions', 'basics-and-functions', 'I/O streams, loops, and modular functions.', 1) ON CONFLICT (id) DO UPDATE SET name = EXCLUDED.name, description = EXCLUDED.description, sort_order = EXCLUDED.sort_order;
INSERT INTO public.topics (id, language_id, name, slug, description, sort_order) VALUES ('cpp-stl-vectors', 'cpp', 'STL Vectors & Maps', 'stl-vectors-and-maps', 'std::vector, std::sort, and std::unordered_map algorithms.', 2) ON CONFLICT (id) DO UPDATE SET name = EXCLUDED.name, description = EXCLUDED.description, sort_order = EXCLUDED.sort_order;
INSERT INTO public.topics (id, language_id, name, slug, description, sort_order) VALUES ('c-basics', 'c', 'Basics & Operators', 'basics-and-operators', 'printf/scanf, arithmetic expressions, and conditionals.', 1) ON CONFLICT (id) DO UPDATE SET name = EXCLUDED.name, description = EXCLUDED.description, sort_order = EXCLUDED.sort_order;
INSERT INTO public.topics (id, language_id, name, slug, description, sort_order) VALUES ('c-arrays-strings', 'c', 'Arrays & Strings', 'arrays-and-strings', 'Character arrays, pointers, and iterative algorithms.', 2) ON CONFLICT (id) DO UPDATE SET name = EXCLUDED.name, description = EXCLUDED.description, sort_order = EXCLUDED.sort_order;
INSERT INTO public.topics (id, language_id, name, slug, description, sort_order) VALUES ('js-fundamentals', 'javascript', 'ES6+ Fundamentals', 'es6-fundamentals', 'Arrow functions, destructuring, and array higher-order methods.', 1) ON CONFLICT (id) DO UPDATE SET name = EXCLUDED.name, description = EXCLUDED.description, sort_order = EXCLUDED.sort_order;
INSERT INTO public.topics (id, language_id, name, slug, description, sort_order) VALUES ('js-algorithms', 'javascript', 'Arrays & Objects', 'arrays-and-objects', 'Map, Set, filtering, reducing, and string logic.', 2) ON CONFLICT (id) DO UPDATE SET name = EXCLUDED.name, description = EXCLUDED.description, sort_order = EXCLUDED.sort_order;

-- 3. Questions & Private Solutions & Test Cases
INSERT INTO public.questions (id, language_id, topic_id, title, slug, difficulty, marks, description, input_format, output_format, constraints, sample_input, sample_output, sample_explanation, function_signature, starter_code, starter_codes, locked_header, locked_footer, driver_mode, hints, is_published) VALUES ('java-second-largest-arraylist', 'java', 'java-arraylist', 'Find Second Largest in ArrayList', 'java-second-largest-arraylist', 'Easy', 5, 'Given an `ArrayList<Integer> list`, return the second largest distinct integer in the list. If there are fewer than 2 distinct elements, return `-1`.', 'Line 1: n
Line 2: n integers (if n > 0)', 'Second largest distinct integer, or -1.', '0 <= n <= 10^4, -10^6 <= list[i] <= 10^6', '5
12 35 1 10 34', '34', 'Largest is 35, second largest distinct element is 34.', 'public static int secondLargest(ArrayList<Integer> list)', '    public static int secondLargest(ArrayList<Integer> list) {
        // Write your code here
        return -1;
    }', '{}'::jsonb, 'import java.util.*;

class Solution {', '}

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.hasNextInt() ? sc.nextInt() : 0;
        ArrayList<Integer> list = new ArrayList<>();
        for (int i = 0; i < n; i++) list.add(sc.nextInt());
        System.out.println(Solution.secondLargest(list));
    }
}', 'function', '["Track max1 and max2 as Long.MIN_VALUE so negative numbers work properly, skipping values equal to max1."]'::jsonb, TRUE) ON CONFLICT (id) DO UPDATE SET title = EXCLUDED.title, difficulty = EXCLUDED.difficulty, marks = EXCLUDED.marks, description = EXCLUDED.description, starter_code = EXCLUDED.starter_code, locked_header = EXCLUDED.locked_header, locked_footer = EXCLUDED.locked_footer;
INSERT INTO public.question_solutions (question_id, reference_solution, server_driver_template) VALUES ('java-second-largest-arraylist', '    public static int secondLargest(ArrayList<Integer> list) {
        if (list == null || list.size() < 2) return -1;
        long max1 = Long.MIN_VALUE;
        long max2 = Long.MIN_VALUE;
        for (int num : list) {
            if (num > max1) {
                max2 = max1;
                max1 = num;
            } else if (num > max2 && num != max1) {
                max2 = num;
            }
        }
        return max2 == Long.MIN_VALUE ? -1 : (int) max2;
    }', 'import java.util.*;

class Solution {
{{STUDENT_CODE}}
}

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.hasNextInt() ? sc.nextInt() : 0;
        ArrayList<Integer> list = new ArrayList<>();
        for (int i = 0; i < n; i++) list.add(sc.nextInt());
        System.out.println(Solution.secondLargest(list));
    }
}') ON CONFLICT (question_id) DO UPDATE SET reference_solution = EXCLUDED.reference_solution, server_driver_template = EXCLUDED.server_driver_template;
DELETE FROM public.test_cases WHERE question_id = 'java-second-largest-arraylist';
INSERT INTO public.test_cases (question_id, is_hidden, stdin, expected_output, display_input, explanation, sort_order) VALUES ('java-second-largest-arraylist', FALSE, '5
12 35 1 10 34', '34', '[12, 35, 1, 10, 34]', '34 is second largest.', 1);
INSERT INTO public.test_cases (question_id, is_hidden, stdin, expected_output, display_input, explanation, sort_order) VALUES ('java-second-largest-arraylist', FALSE, '3
10 10 10', '-1', '[10, 10, 10]', 'Only one distinct element.', 2);
INSERT INTO public.test_cases (question_id, is_hidden, stdin, expected_output, display_input, explanation, sort_order) VALUES ('java-second-largest-arraylist', TRUE, '0', '-1', '', '', 3);
INSERT INTO public.test_cases (question_id, is_hidden, stdin, expected_output, display_input, explanation, sort_order) VALUES ('java-second-largest-arraylist', TRUE, '1
42', '-1', '', '', 4);
INSERT INTO public.test_cases (question_id, is_hidden, stdin, expected_output, display_input, explanation, sort_order) VALUES ('java-second-largest-arraylist', TRUE, '4
-5 -2 -9 -2', '-5', '', '', 5);
INSERT INTO public.test_cases (question_id, is_hidden, stdin, expected_output, display_input, explanation, sort_order) VALUES ('java-second-largest-arraylist', TRUE, '5
100 100 99 98 99', '99', '', '', 6);
INSERT INTO public.test_cases (question_id, is_hidden, stdin, expected_output, display_input, explanation, sort_order) VALUES ('java-second-largest-arraylist', TRUE, '2
-1000000 1000000', '-1000000', '', '', 7);
INSERT INTO public.questions (id, language_id, topic_id, title, slug, difficulty, marks, description, input_format, output_format, constraints, sample_input, sample_output, sample_explanation, function_signature, starter_code, starter_codes, locked_header, locked_footer, driver_mode, hints, is_published) VALUES ('java-rotate-arraylist', 'java', 'java-arraylist', 'Rotate ArrayList by K Positions', 'java-rotate-arraylist', 'Medium', 5, 'Given an `ArrayList<Integer> list` and non-negative integer `k`, rotate the list to the right by `k` positions and return the rotated `ArrayList<Integer>`.', 'Line 1: n k
Line 2: n integers', 'Space-separated rotated elements, or EMPTY if list is empty.', '0 <= n <= 10^4, 0 <= k <= 10^9', '5 2
1 2 3 4 5', '4 5 1 2 3', 'Rotating right by 2 places [4, 5] in front of [1, 2, 3].', 'public static ArrayList<Integer> rotateArrayList(ArrayList<Integer> list, int k)', '    public static ArrayList<Integer> rotateArrayList(ArrayList<Integer> list, int k) {
        // Write your code here
        return list;
    }', '{}'::jsonb, 'import java.util.*;

class Solution {', '}

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();
        int k = sc.nextInt();
        ArrayList<Integer> list = new ArrayList<>();
        for (int i = 0; i < n; i++) list.add(sc.nextInt());
        ArrayList<Integer> res = Solution.rotateArrayList(list, k);
        if (res.isEmpty()) System.out.println("EMPTY");
        else {
            StringBuilder sb = new StringBuilder();
            for (int i = 0; i < res.size(); i++) sb.append(i > 0 ? " " : "").append(res.get(i));
            System.out.println(sb.toString());
        }
    }
}', 'function', '["Normalize k = k % n when n > 0; Collections.rotate(list, k) or three-reversal works cleanly."]'::jsonb, TRUE) ON CONFLICT (id) DO UPDATE SET title = EXCLUDED.title, difficulty = EXCLUDED.difficulty, marks = EXCLUDED.marks, description = EXCLUDED.description, starter_code = EXCLUDED.starter_code, locked_header = EXCLUDED.locked_header, locked_footer = EXCLUDED.locked_footer;
INSERT INTO public.question_solutions (question_id, reference_solution, server_driver_template) VALUES ('java-rotate-arraylist', '    public static ArrayList<Integer> rotateArrayList(ArrayList<Integer> list, int k) {
        if (list == null || list.isEmpty()) return list == null ? new ArrayList<>() : list;
        int n = list.size();
        int shift = ((k % n) + n) % n;
        Collections.rotate(list, shift);
        return list;
    }', 'import java.util.*;

class Solution {
{{STUDENT_CODE}}
}

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();
        int k = sc.nextInt();
        ArrayList<Integer> list = new ArrayList<>();
        for (int i = 0; i < n; i++) list.add(sc.nextInt());
        ArrayList<Integer> res = Solution.rotateArrayList(list, k);
        if (res.isEmpty()) System.out.println("EMPTY");
        else {
            StringBuilder sb = new StringBuilder();
            for (int i = 0; i < res.size(); i++) sb.append(i > 0 ? " " : "").append(res.get(i));
            System.out.println(sb.toString());
        }
    }
}') ON CONFLICT (question_id) DO UPDATE SET reference_solution = EXCLUDED.reference_solution, server_driver_template = EXCLUDED.server_driver_template;
DELETE FROM public.test_cases WHERE question_id = 'java-rotate-arraylist';
INSERT INTO public.test_cases (question_id, is_hidden, stdin, expected_output, display_input, explanation, sort_order) VALUES ('java-rotate-arraylist', FALSE, '5 2
1 2 3 4 5', '4 5 1 2 3', 'list=[1,2,3,4,5], k=2', 'Shifted right by 2.', 1);
INSERT INTO public.test_cases (question_id, is_hidden, stdin, expected_output, display_input, explanation, sort_order) VALUES ('java-rotate-arraylist', FALSE, '3 7
10 20 30', '30 10 20', 'list=[10,20,30], k=7', '7 % 3 = 1 right rotation.', 2);
INSERT INTO public.test_cases (question_id, is_hidden, stdin, expected_output, display_input, explanation, sort_order) VALUES ('java-rotate-arraylist', TRUE, '0 3', 'EMPTY', '', '', 3);
INSERT INTO public.test_cases (question_id, is_hidden, stdin, expected_output, display_input, explanation, sort_order) VALUES ('java-rotate-arraylist', TRUE, '1 5
99', '99', '', '', 4);
INSERT INTO public.test_cases (question_id, is_hidden, stdin, expected_output, display_input, explanation, sort_order) VALUES ('java-rotate-arraylist', TRUE, '4 0
1 2 3 4', '1 2 3 4', '', '', 5);
INSERT INTO public.test_cases (question_id, is_hidden, stdin, expected_output, display_input, explanation, sort_order) VALUES ('java-rotate-arraylist', TRUE, '4 4
10 20 30 40', '10 20 30 40', '', '', 6);
INSERT INTO public.test_cases (question_id, is_hidden, stdin, expected_output, display_input, explanation, sort_order) VALUES ('java-rotate-arraylist', TRUE, '6 1000000000
1 2 3 4 5 6', '3 4 5 6 1 2', '', '', 7);
INSERT INTO public.questions (id, language_id, topic_id, title, slug, difficulty, marks, description, input_format, output_format, constraints, sample_input, sample_output, sample_explanation, function_signature, starter_code, starter_codes, locked_header, locked_footer, driver_mode, hints, is_published) VALUES ('java-pair-sum-arraylist', 'java', 'java-arraylist', 'Pair Sum in ArrayList', 'java-pair-sum-arraylist', 'Medium', 5, 'Given an `ArrayList<Integer> list` and integer `target`, return `true` if any two elements at distinct indices sum up to `target`, otherwise `false`.', 'Line 1: n target
Line 2: n integers', 'true or false', '0 <= n <= 10^4', '5 9
2 7 11 15 3', 'true', '2 + 7 = 9.', 'public static boolean hasPairSum(ArrayList<Integer> list, int target)', '    public static boolean hasPairSum(ArrayList<Integer> list, int target) {
        // Write your code here
        return false;
    }', '{}'::jsonb, 'import java.util.*;

class Solution {', '}

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();
        int target = sc.nextInt();
        ArrayList<Integer> list = new ArrayList<>();
        for (int i = 0; i < n; i++) list.add(sc.nextInt());
        System.out.println(Solution.hasPairSum(list, target));
    }
}', 'function', '["Keep a HashSet<Integer> seen; check seen.contains(target - x) before adding x."]'::jsonb, TRUE) ON CONFLICT (id) DO UPDATE SET title = EXCLUDED.title, difficulty = EXCLUDED.difficulty, marks = EXCLUDED.marks, description = EXCLUDED.description, starter_code = EXCLUDED.starter_code, locked_header = EXCLUDED.locked_header, locked_footer = EXCLUDED.locked_footer;
INSERT INTO public.question_solutions (question_id, reference_solution, server_driver_template) VALUES ('java-pair-sum-arraylist', '    public static boolean hasPairSum(ArrayList<Integer> list, int target) {
        Set<Integer> seen = new HashSet<>();
        for (int num : list) {
            if (seen.contains(target - num)) return true;
            seen.add(num);
        }
        return false;
    }', 'import java.util.*;

class Solution {
{{STUDENT_CODE}}
}

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();
        int target = sc.nextInt();
        ArrayList<Integer> list = new ArrayList<>();
        for (int i = 0; i < n; i++) list.add(sc.nextInt());
        System.out.println(Solution.hasPairSum(list, target));
    }
}') ON CONFLICT (question_id) DO UPDATE SET reference_solution = EXCLUDED.reference_solution, server_driver_template = EXCLUDED.server_driver_template;
DELETE FROM public.test_cases WHERE question_id = 'java-pair-sum-arraylist';
INSERT INTO public.test_cases (question_id, is_hidden, stdin, expected_output, display_input, explanation, sort_order) VALUES ('java-pair-sum-arraylist', FALSE, '5 9
2 7 11 15 3', 'true', 'list=[2,7,11,15,3], target=9', '2 + 7 = 9.', 1);
INSERT INTO public.test_cases (question_id, is_hidden, stdin, expected_output, display_input, explanation, sort_order) VALUES ('java-pair-sum-arraylist', FALSE, '3 8
4 1 2', 'false', 'list=[4,1,2], target=8', 'Cannot pair 4 with itself.', 2);
INSERT INTO public.test_cases (question_id, is_hidden, stdin, expected_output, display_input, explanation, sort_order) VALUES ('java-pair-sum-arraylist', TRUE, '0 5', 'false', '', '', 3);
INSERT INTO public.test_cases (question_id, is_hidden, stdin, expected_output, display_input, explanation, sort_order) VALUES ('java-pair-sum-arraylist', TRUE, '1 10
10', 'false', '', '', 4);
INSERT INTO public.test_cases (question_id, is_hidden, stdin, expected_output, display_input, explanation, sort_order) VALUES ('java-pair-sum-arraylist', TRUE, '2 8
4 4', 'true', '', '', 5);
INSERT INTO public.test_cases (question_id, is_hidden, stdin, expected_output, display_input, explanation, sort_order) VALUES ('java-pair-sum-arraylist', TRUE, '4 -10
-3 -7 2 5', 'true', '', '', 6);
INSERT INTO public.test_cases (question_id, is_hidden, stdin, expected_output, display_input, explanation, sort_order) VALUES ('java-pair-sum-arraylist', TRUE, '4 0
-5 1 2 5', 'true', '', '', 7);
INSERT INTO public.questions (id, language_id, topic_id, title, slug, difficulty, marks, description, input_format, output_format, constraints, sample_input, sample_output, sample_explanation, function_signature, starter_code, starter_codes, locked_header, locked_footer, driver_mode, hints, is_published) VALUES ('java-intersection-arraylists', 'java', 'java-arraylist', 'Intersection of Two ArrayLists', 'java-intersection-arraylists', 'Medium', 5, 'Given two `ArrayList<Integer>` instances `a` and `b`, return a sorted `ArrayList<Integer>` containing all unique elements that appear in both lists.', 'Line 1: n
Line 2: n integers
Line 3: m
Line 4: m integers', 'Space-separated sorted unique intersection, or EMPTY.', '0 <= n, m <= 10^4', '4
4 9 5 9
5
9 4 9 8 4', '4 9', 'Both lists contain 4 and 9.', 'public static ArrayList<Integer> intersectLists(ArrayList<Integer> a, ArrayList<Integer> b)', '    public static ArrayList<Integer> intersectLists(ArrayList<Integer> a, ArrayList<Integer> b) {
        // Write your code here
        return new ArrayList<>();
    }', '{}'::jsonb, 'import java.util.*;

class Solution {', '}

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.hasNextInt() ? sc.nextInt() : 0;
        ArrayList<Integer> a = new ArrayList<>();
        for (int i = 0; i < n; i++) a.add(sc.nextInt());
        int m = sc.hasNextInt() ? sc.nextInt() : 0;
        ArrayList<Integer> b = new ArrayList<>();
        for (int i = 0; i < m; i++) b.add(sc.nextInt());
        ArrayList<Integer> res = Solution.intersectLists(a, b);
        if (res.isEmpty()) System.out.println("EMPTY");
        else {
            StringBuilder sb = new StringBuilder();
            for (int i = 0; i < res.size(); i++) sb.append(i > 0 ? " " : "").append(res.get(i));
            System.out.println(sb.toString());
        }
    }
}', 'function', '["Put elements of a into a HashSet, match elements from b into a TreeSet, then return new ArrayList<>(treeSet)."]'::jsonb, TRUE) ON CONFLICT (id) DO UPDATE SET title = EXCLUDED.title, difficulty = EXCLUDED.difficulty, marks = EXCLUDED.marks, description = EXCLUDED.description, starter_code = EXCLUDED.starter_code, locked_header = EXCLUDED.locked_header, locked_footer = EXCLUDED.locked_footer;
INSERT INTO public.question_solutions (question_id, reference_solution, server_driver_template) VALUES ('java-intersection-arraylists', '    public static ArrayList<Integer> intersectLists(ArrayList<Integer> a, ArrayList<Integer> b) {
        Set<Integer> setA = new HashSet<>(a);
        TreeSet<Integer> common = new TreeSet<>();
        for (int val : b) {
            if (setA.contains(val)) common.add(val);
        }
        return new ArrayList<>(common);
    }', 'import java.util.*;

class Solution {
{{STUDENT_CODE}}
}

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.hasNextInt() ? sc.nextInt() : 0;
        ArrayList<Integer> a = new ArrayList<>();
        for (int i = 0; i < n; i++) a.add(sc.nextInt());
        int m = sc.hasNextInt() ? sc.nextInt() : 0;
        ArrayList<Integer> b = new ArrayList<>();
        for (int i = 0; i < m; i++) b.add(sc.nextInt());
        ArrayList<Integer> res = Solution.intersectLists(a, b);
        if (res.isEmpty()) System.out.println("EMPTY");
        else {
            StringBuilder sb = new StringBuilder();
            for (int i = 0; i < res.size(); i++) sb.append(i > 0 ? " " : "").append(res.get(i));
            System.out.println(sb.toString());
        }
    }
}') ON CONFLICT (question_id) DO UPDATE SET reference_solution = EXCLUDED.reference_solution, server_driver_template = EXCLUDED.server_driver_template;
DELETE FROM public.test_cases WHERE question_id = 'java-intersection-arraylists';
INSERT INTO public.test_cases (question_id, is_hidden, stdin, expected_output, display_input, explanation, sort_order) VALUES ('java-intersection-arraylists', FALSE, '4
4 9 5 9
5
9 4 9 8 4', '4 9', 'a=[4,9,5,9], b=[9,4,9,8,4]', 'Sorted unique common integers.', 1);
INSERT INTO public.test_cases (question_id, is_hidden, stdin, expected_output, display_input, explanation, sort_order) VALUES ('java-intersection-arraylists', FALSE, '3
1 2 3
3
4 5 6', 'EMPTY', 'a=[1,2,3], b=[4,5,6]', 'Disjoint lists.', 2);
INSERT INTO public.test_cases (question_id, is_hidden, stdin, expected_output, display_input, explanation, sort_order) VALUES ('java-intersection-arraylists', TRUE, '0
3
1 2 3', 'EMPTY', '', '', 3);
INSERT INTO public.test_cases (question_id, is_hidden, stdin, expected_output, display_input, explanation, sort_order) VALUES ('java-intersection-arraylists', TRUE, '3
-3 -1 0
3
0 -3 5', '-3 0', '', '', 4);
INSERT INTO public.test_cases (question_id, is_hidden, stdin, expected_output, display_input, explanation, sort_order) VALUES ('java-intersection-arraylists', TRUE, '4
5 5 5 5
2
5 5', '5', '', '', 5);
INSERT INTO public.test_cases (question_id, is_hidden, stdin, expected_output, display_input, explanation, sort_order) VALUES ('java-intersection-arraylists', TRUE, '5
10 20 30 40 50
5
50 40 30 20 10', '10 20 30 40 50', '', '', 6);
INSERT INTO public.test_cases (question_id, is_hidden, stdin, expected_output, display_input, explanation, sort_order) VALUES ('java-intersection-arraylists', TRUE, '1
0
1
0', '0', '', '', 7);
INSERT INTO public.questions (id, language_id, topic_id, title, slug, difficulty, marks, description, input_format, output_format, constraints, sample_input, sample_output, sample_explanation, function_signature, starter_code, starter_codes, locked_header, locked_footer, driver_mode, hints, is_published) VALUES ('java-linkedlist-middle', 'java', 'java-linkedlist', 'Middle Element of LinkedList', 'java-linkedlist-middle', 'Easy', 5, 'Given a `LinkedList<Integer> list`, return its middle element (if the size is even, return the element at index `size / 2`). Return `-1` if the list is empty.', 'Line 1: n
Line 2: n integers', 'Middle integer or -1.', '0 <= n <= 10^4', '5
10 20 30 40 50', '30', 'Index 5 / 2 = 2, element is 30.', 'public static int middleElement(LinkedList<Integer> list)', '    public static int middleElement(LinkedList<Integer> list) {
        // Write your code here
        return -1;
    }', '{}'::jsonb, 'import java.util.*;

class Solution {', '}

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.hasNextInt() ? sc.nextInt() : 0;
        LinkedList<Integer> list = new LinkedList<>();
        for (int i = 0; i < n; i++) list.add(sc.nextInt());
        System.out.println(Solution.middleElement(list));
    }
}', 'function', '["Either use fast/slow ListIterator or list.get(list.size() / 2) after checking list.isEmpty()."]'::jsonb, TRUE) ON CONFLICT (id) DO UPDATE SET title = EXCLUDED.title, difficulty = EXCLUDED.difficulty, marks = EXCLUDED.marks, description = EXCLUDED.description, starter_code = EXCLUDED.starter_code, locked_header = EXCLUDED.locked_header, locked_footer = EXCLUDED.locked_footer;
INSERT INTO public.question_solutions (question_id, reference_solution, server_driver_template) VALUES ('java-linkedlist-middle', '    public static int middleElement(LinkedList<Integer> list) {
        if (list == null || list.isEmpty()) return -1;
        return list.get(list.size() / 2);
    }', 'import java.util.*;

class Solution {
{{STUDENT_CODE}}
}

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.hasNextInt() ? sc.nextInt() : 0;
        LinkedList<Integer> list = new LinkedList<>();
        for (int i = 0; i < n; i++) list.add(sc.nextInt());
        System.out.println(Solution.middleElement(list));
    }
}') ON CONFLICT (question_id) DO UPDATE SET reference_solution = EXCLUDED.reference_solution, server_driver_template = EXCLUDED.server_driver_template;
DELETE FROM public.test_cases WHERE question_id = 'java-linkedlist-middle';
INSERT INTO public.test_cases (question_id, is_hidden, stdin, expected_output, display_input, explanation, sort_order) VALUES ('java-linkedlist-middle', FALSE, '5
10 20 30 40 50', '30', '[10, 20, 30, 40, 50]', 'Middle of 5 elements is 30.', 1);
INSERT INTO public.test_cases (question_id, is_hidden, stdin, expected_output, display_input, explanation, sort_order) VALUES ('java-linkedlist-middle', FALSE, '4
10 20 30 40', '30', '[10, 20, 30, 40]', 'For even length 4, index 2 is 30.', 2);
INSERT INTO public.test_cases (question_id, is_hidden, stdin, expected_output, display_input, explanation, sort_order) VALUES ('java-linkedlist-middle', TRUE, '0', '-1', '', '', 3);
INSERT INTO public.test_cases (question_id, is_hidden, stdin, expected_output, display_input, explanation, sort_order) VALUES ('java-linkedlist-middle', TRUE, '1
77', '77', '', '', 4);
INSERT INTO public.test_cases (question_id, is_hidden, stdin, expected_output, display_input, explanation, sort_order) VALUES ('java-linkedlist-middle', TRUE, '2
5 9', '9', '', '', 5);
INSERT INTO public.test_cases (question_id, is_hidden, stdin, expected_output, display_input, explanation, sort_order) VALUES ('java-linkedlist-middle', TRUE, '6
-3 -2 -1 0 1 2', '0', '', '', 6);
INSERT INTO public.test_cases (question_id, is_hidden, stdin, expected_output, display_input, explanation, sort_order) VALUES ('java-linkedlist-middle', TRUE, '3
100 200 300', '200', '', '', 7);
INSERT INTO public.questions (id, language_id, topic_id, title, slug, difficulty, marks, description, input_format, output_format, constraints, sample_input, sample_output, sample_explanation, function_signature, starter_code, starter_codes, locked_header, locked_footer, driver_mode, hints, is_published) VALUES ('java-remove-duplicates-list', 'java', 'java-list', 'Remove Duplicate Elements', 'java-remove-duplicates-list', 'Easy', 5, 'Given a `List<Integer> list`, remove all duplicate integers while preserving the original order of first appearance, and return the deduplicated `List<Integer>`.', 'Line 1: n
Line 2: n integers', 'Space-separated deduplicated elements, or EMPTY.', '0 <= n <= 10^4', '7
4 2 4 1 2 9 1', '4 2 1 9', 'First occurrences appear in order: 4, 2, 1, 9.', 'public static List<Integer> removeDuplicates(List<Integer> list)', '    public static List<Integer> removeDuplicates(List<Integer> list) {
        // Write your code here
        return new ArrayList<>();
    }', '{}'::jsonb, 'import java.util.*;

class Solution {', '}

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.hasNextInt() ? sc.nextInt() : 0;
        List<Integer> list = new ArrayList<>();
        for (int i = 0; i < n; i++) list.add(sc.nextInt());
        List<Integer> res = Solution.removeDuplicates(list);
        if (res.isEmpty()) System.out.println("EMPTY");
        else {
            StringBuilder sb = new StringBuilder();
            for (int i = 0; i < res.size(); i++) sb.append(i > 0 ? " " : "").append(res.get(i));
            System.out.println(sb.toString());
        }
    }
}', 'function', '["Pass list to new LinkedHashSet<>(list) and return new ArrayList<>(set)."]'::jsonb, TRUE) ON CONFLICT (id) DO UPDATE SET title = EXCLUDED.title, difficulty = EXCLUDED.difficulty, marks = EXCLUDED.marks, description = EXCLUDED.description, starter_code = EXCLUDED.starter_code, locked_header = EXCLUDED.locked_header, locked_footer = EXCLUDED.locked_footer;
INSERT INTO public.question_solutions (question_id, reference_solution, server_driver_template) VALUES ('java-remove-duplicates-list', '    public static List<Integer> removeDuplicates(List<Integer> list) {
        if (list == null) return new ArrayList<>();
        return new ArrayList<>(new LinkedHashSet<>(list));
    }', 'import java.util.*;

class Solution {
{{STUDENT_CODE}}
}

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.hasNextInt() ? sc.nextInt() : 0;
        List<Integer> list = new ArrayList<>();
        for (int i = 0; i < n; i++) list.add(sc.nextInt());
        List<Integer> res = Solution.removeDuplicates(list);
        if (res.isEmpty()) System.out.println("EMPTY");
        else {
            StringBuilder sb = new StringBuilder();
            for (int i = 0; i < res.size(); i++) sb.append(i > 0 ? " " : "").append(res.get(i));
            System.out.println(sb.toString());
        }
    }
}') ON CONFLICT (question_id) DO UPDATE SET reference_solution = EXCLUDED.reference_solution, server_driver_template = EXCLUDED.server_driver_template;
DELETE FROM public.test_cases WHERE question_id = 'java-remove-duplicates-list';
INSERT INTO public.test_cases (question_id, is_hidden, stdin, expected_output, display_input, explanation, sort_order) VALUES ('java-remove-duplicates-list', FALSE, '7
4 2 4 1 2 9 1', '4 2 1 9', '[4, 2, 4, 1, 2, 9, 1]', 'Preserves first appearance order.', 1);
INSERT INTO public.test_cases (question_id, is_hidden, stdin, expected_output, display_input, explanation, sort_order) VALUES ('java-remove-duplicates-list', FALSE, '3
-5 -5 0', '-5 0', '[-5, -5, 0]', 'Handles negative duplicates.', 2);
INSERT INTO public.test_cases (question_id, is_hidden, stdin, expected_output, display_input, explanation, sort_order) VALUES ('java-remove-duplicates-list', TRUE, '0', 'EMPTY', '', '', 3);
INSERT INTO public.test_cases (question_id, is_hidden, stdin, expected_output, display_input, explanation, sort_order) VALUES ('java-remove-duplicates-list', TRUE, '5
7 7 7 7 7', '7', '', '', 4);
INSERT INTO public.test_cases (question_id, is_hidden, stdin, expected_output, display_input, explanation, sort_order) VALUES ('java-remove-duplicates-list', TRUE, '4
10 20 30 40', '10 20 30 40', '', '', 5);
INSERT INTO public.test_cases (question_id, is_hidden, stdin, expected_output, display_input, explanation, sort_order) VALUES ('java-remove-duplicates-list', TRUE, '6
0 -1 0 -2 -1 3', '0 -1 -2 3', '', '', 6);
INSERT INTO public.test_cases (question_id, is_hidden, stdin, expected_output, display_input, explanation, sort_order) VALUES ('java-remove-duplicates-list', TRUE, '1
99', '99', '', '', 7);
INSERT INTO public.questions (id, language_id, topic_id, title, slug, difficulty, marks, description, input_format, output_format, constraints, sample_input, sample_output, sample_explanation, function_signature, starter_code, starter_codes, locked_header, locked_footer, driver_mode, hints, is_published) VALUES ('java-happy-number', 'java', 'java-hashset', 'Happy Number', 'java-happy-number', 'Easy', 5, 'A number is happy if replacing it repeatedly by the sum of the squares of its digits eventually reaches `1`. Use a `HashSet<Integer>` to detect cycles and return `true` if `n` is a happy number, else `false`.', 'Single positive integer n.', 'true or false', '1 <= n <= 10^6', '19', 'true', '1^2 + 9^2 = 82 -> 68 -> 100 -> 1.', 'public static boolean isHappy(int n)', '    public static boolean isHappy(int n) {
        // Write your code here
        return false;
    }', '{}'::jsonb, 'import java.util.*;

class Solution {', '}

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();
        System.out.println(Solution.isHappy(n));
    }
}', 'function', '["While n != 1 and seen.add(n) is true, update n to sum of squared digits."]'::jsonb, TRUE) ON CONFLICT (id) DO UPDATE SET title = EXCLUDED.title, difficulty = EXCLUDED.difficulty, marks = EXCLUDED.marks, description = EXCLUDED.description, starter_code = EXCLUDED.starter_code, locked_header = EXCLUDED.locked_header, locked_footer = EXCLUDED.locked_footer;
INSERT INTO public.question_solutions (question_id, reference_solution, server_driver_template) VALUES ('java-happy-number', '    public static boolean isHappy(int n) {
        Set<Integer> seen = new HashSet<>();
        while (n != 1 && seen.add(n)) {
            int next = 0;
            while (n > 0) {
                int d = n % 10;
                next += d * d;
                n /= 10;
            }
            n = next;
        }
        return n == 1;
    }', 'import java.util.*;

class Solution {
{{STUDENT_CODE}}
}

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();
        System.out.println(Solution.isHappy(n));
    }
}') ON CONFLICT (question_id) DO UPDATE SET reference_solution = EXCLUDED.reference_solution, server_driver_template = EXCLUDED.server_driver_template;
DELETE FROM public.test_cases WHERE question_id = 'java-happy-number';
INSERT INTO public.test_cases (question_id, is_hidden, stdin, expected_output, display_input, explanation, sort_order) VALUES ('java-happy-number', FALSE, '19', 'true', 'n = 19', 'Reaches 1.', 1);
INSERT INTO public.test_cases (question_id, is_hidden, stdin, expected_output, display_input, explanation, sort_order) VALUES ('java-happy-number', FALSE, '2', 'false', 'n = 2', 'Enters cycle 4->16->37->58->89->145->42->20->4.', 2);
INSERT INTO public.test_cases (question_id, is_hidden, stdin, expected_output, display_input, explanation, sort_order) VALUES ('java-happy-number', TRUE, '1', 'true', '', '', 3);
INSERT INTO public.test_cases (question_id, is_hidden, stdin, expected_output, display_input, explanation, sort_order) VALUES ('java-happy-number', TRUE, '7', 'true', '', '', 4);
INSERT INTO public.test_cases (question_id, is_hidden, stdin, expected_output, display_input, explanation, sort_order) VALUES ('java-happy-number', TRUE, '4', 'false', '', '', 5);
INSERT INTO public.test_cases (question_id, is_hidden, stdin, expected_output, display_input, explanation, sort_order) VALUES ('java-happy-number', TRUE, '100', 'true', '', '', 6);
INSERT INTO public.test_cases (question_id, is_hidden, stdin, expected_output, display_input, explanation, sort_order) VALUES ('java-happy-number', TRUE, '116', 'false', '', '', 7);
INSERT INTO public.questions (id, language_id, topic_id, title, slug, difficulty, marks, description, input_format, output_format, constraints, sample_input, sample_output, sample_explanation, function_signature, starter_code, starter_codes, locked_header, locked_footer, driver_mode, hints, is_published) VALUES ('java-find-duplicates-set', 'java', 'java-hashset', 'Find Duplicate Elements Using Set', 'java-find-duplicates-set', 'Easy', 5, 'Given an integer array `nums`, use a `Set` to identify every element that appears two or more times, and return them sorted in ascending order as an `ArrayList<Integer>`.', 'Line 1: n
Line 2: n integers', 'Sorted duplicate integers separated by spaces, or NONE if no duplicates.', '0 <= n <= 10^4', '7
4 3 2 7 8 2 3', '2 3', '2 and 3 appear more than once.', 'public static ArrayList<Integer> findDuplicates(int[] nums)', '    public static ArrayList<Integer> findDuplicates(int[] nums) {
        // Write your code here
        return new ArrayList<>();
    }', '{}'::jsonb, 'import java.util.*;

class Solution {', '}

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.hasNextInt() ? sc.nextInt() : 0;
        int[] nums = new int[n];
        for (int i = 0; i < n; i++) nums[i] = sc.nextInt();
        ArrayList<Integer> res = Solution.findDuplicates(nums);
        if (res.isEmpty()) System.out.println("NONE");
        else {
            StringBuilder sb = new StringBuilder();
            for (int i = 0; i < res.size(); i++) sb.append(i > 0 ? " " : "").append(res.get(i));
            System.out.println(sb.toString());
        }
    }
}', 'function', '["Keep HashSet<Integer> seen and TreeSet<Integer> duplicates; when !seen.add(x), add x to duplicates."]'::jsonb, TRUE) ON CONFLICT (id) DO UPDATE SET title = EXCLUDED.title, difficulty = EXCLUDED.difficulty, marks = EXCLUDED.marks, description = EXCLUDED.description, starter_code = EXCLUDED.starter_code, locked_header = EXCLUDED.locked_header, locked_footer = EXCLUDED.locked_footer;
INSERT INTO public.question_solutions (question_id, reference_solution, server_driver_template) VALUES ('java-find-duplicates-set', '    public static ArrayList<Integer> findDuplicates(int[] nums) {
        Set<Integer> seen = new HashSet<>();
        TreeSet<Integer> dups = new TreeSet<>();
        for (int x : nums) {
            if (!seen.add(x)) dups.add(x);
        }
        return new ArrayList<>(dups);
    }', 'import java.util.*;

class Solution {
{{STUDENT_CODE}}
}

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.hasNextInt() ? sc.nextInt() : 0;
        int[] nums = new int[n];
        for (int i = 0; i < n; i++) nums[i] = sc.nextInt();
        ArrayList<Integer> res = Solution.findDuplicates(nums);
        if (res.isEmpty()) System.out.println("NONE");
        else {
            StringBuilder sb = new StringBuilder();
            for (int i = 0; i < res.size(); i++) sb.append(i > 0 ? " " : "").append(res.get(i));
            System.out.println(sb.toString());
        }
    }
}') ON CONFLICT (question_id) DO UPDATE SET reference_solution = EXCLUDED.reference_solution, server_driver_template = EXCLUDED.server_driver_template;
DELETE FROM public.test_cases WHERE question_id = 'java-find-duplicates-set';
INSERT INTO public.test_cases (question_id, is_hidden, stdin, expected_output, display_input, explanation, sort_order) VALUES ('java-find-duplicates-set', FALSE, '7
4 3 2 7 8 2 3', '2 3', '[4, 3, 2, 7, 8, 2, 3]', '2 and 3 are duplicates.', 1);
INSERT INTO public.test_cases (question_id, is_hidden, stdin, expected_output, display_input, explanation, sort_order) VALUES ('java-find-duplicates-set', FALSE, '4
1 2 3 4', 'NONE', '[1, 2, 3, 4]', 'All elements distinct.', 2);
INSERT INTO public.test_cases (question_id, is_hidden, stdin, expected_output, display_input, explanation, sort_order) VALUES ('java-find-duplicates-set', TRUE, '0', 'NONE', '', '', 3);
INSERT INTO public.test_cases (question_id, is_hidden, stdin, expected_output, display_input, explanation, sort_order) VALUES ('java-find-duplicates-set', TRUE, '1
1', 'NONE', '', '', 4);
INSERT INTO public.test_cases (question_id, is_hidden, stdin, expected_output, display_input, explanation, sort_order) VALUES ('java-find-duplicates-set', TRUE, '5
-1 -2 -1 0 -2', '-2 -1', '', '', 5);
INSERT INTO public.test_cases (question_id, is_hidden, stdin, expected_output, display_input, explanation, sort_order) VALUES ('java-find-duplicates-set', TRUE, '6
5 5 5 1 1 2', '1 5', '', '', 6);
INSERT INTO public.test_cases (question_id, is_hidden, stdin, expected_output, display_input, explanation, sort_order) VALUES ('java-find-duplicates-set', TRUE, '4
10 20 10 20', '10 20', '', '', 7);
INSERT INTO public.questions (id, language_id, topic_id, title, slug, difficulty, marks, description, input_format, output_format, constraints, sample_input, sample_output, sample_explanation, function_signature, starter_code, starter_codes, locked_header, locked_footer, driver_mode, hints, is_published) VALUES ('java-union-intersection-sets', 'java', 'java-treeset', 'Union and Intersection of Sets', 'java-union-intersection-sets', 'Medium', 5, 'Given two `Set<Integer>` sets `a` and `b`, return a formatted two-line String: Line 1 `"UNION: <sorted elements or EMPTY>"` and Line 2 `"INTERSECTION: <sorted elements or EMPTY>"`.', 'Line 1: n
Line 2: n integers
Line 3: m
Line 4: m integers', 'Two lines: UNION and INTERSECTION.', '0 <= n, m <= 10^3', '3
5 1 3
3
3 7 1', 'UNION: 1 3 5 7
INTERSECTION: 1 3', 'TreeSet maintains sorted ascending order for union and intersection.', 'public static String unionAndIntersection(Set<Integer> a, Set<Integer> b)', '    public static String unionAndIntersection(Set<Integer> a, Set<Integer> b) {
        // Write your code here
        return "UNION: EMPTY\nINTERSECTION: EMPTY";
    }', '{}'::jsonb, 'import java.util.*;

class Solution {', '}

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.hasNextInt() ? sc.nextInt() : 0;
        Set<Integer> a = new HashSet<>();
        for (int i = 0; i < n; i++) a.add(sc.nextInt());
        int m = sc.hasNextInt() ? sc.nextInt() : 0;
        Set<Integer> b = new HashSet<>();
        for (int i = 0; i < m; i++) b.add(sc.nextInt());
        System.out.println(Solution.unionAndIntersection(a, b));
    }
}', 'function', '["Create TreeSet<Integer> union = new TreeSet<>(a); union.addAll(b); and intersection using retainAll(b)."]'::jsonb, TRUE) ON CONFLICT (id) DO UPDATE SET title = EXCLUDED.title, difficulty = EXCLUDED.difficulty, marks = EXCLUDED.marks, description = EXCLUDED.description, starter_code = EXCLUDED.starter_code, locked_header = EXCLUDED.locked_header, locked_footer = EXCLUDED.locked_footer;
INSERT INTO public.question_solutions (question_id, reference_solution, server_driver_template) VALUES ('java-union-intersection-sets', '    private static String formatSet(TreeSet<Integer> set) {
        if (set.isEmpty()) return "EMPTY";
        StringBuilder sb = new StringBuilder();
        for (int x : set) {
            if (sb.length() > 0) sb.append(" ");
            sb.append(x);
        }
        return sb.toString();
    }

    public static String unionAndIntersection(Set<Integer> a, Set<Integer> b) {
        TreeSet<Integer> union = new TreeSet<>(a);
        union.addAll(b);
        TreeSet<Integer> inter = new TreeSet<>(a);
        inter.retainAll(b);
        return "UNION: " + formatSet(union) + "\nINTERSECTION: " + formatSet(inter);
    }', 'import java.util.*;

class Solution {
{{STUDENT_CODE}}
}

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.hasNextInt() ? sc.nextInt() : 0;
        Set<Integer> a = new HashSet<>();
        for (int i = 0; i < n; i++) a.add(sc.nextInt());
        int m = sc.hasNextInt() ? sc.nextInt() : 0;
        Set<Integer> b = new HashSet<>();
        for (int i = 0; i < m; i++) b.add(sc.nextInt());
        System.out.println(Solution.unionAndIntersection(a, b));
    }
}') ON CONFLICT (question_id) DO UPDATE SET reference_solution = EXCLUDED.reference_solution, server_driver_template = EXCLUDED.server_driver_template;
DELETE FROM public.test_cases WHERE question_id = 'java-union-intersection-sets';
INSERT INTO public.test_cases (question_id, is_hidden, stdin, expected_output, display_input, explanation, sort_order) VALUES ('java-union-intersection-sets', FALSE, '3
5 1 3
3
3 7 1', 'UNION: 1 3 5 7
INTERSECTION: 1 3', 'A={5,1,3}, B={3,7,1}', 'Sorted union and intersection.', 1);
INSERT INTO public.test_cases (question_id, is_hidden, stdin, expected_output, display_input, explanation, sort_order) VALUES ('java-union-intersection-sets', FALSE, '2
1 2
2
3 4', 'UNION: 1 2 3 4
INTERSECTION: EMPTY', 'A={1,2}, B={3,4}', 'Empty intersection.', 2);
INSERT INTO public.test_cases (question_id, is_hidden, stdin, expected_output, display_input, explanation, sort_order) VALUES ('java-union-intersection-sets', TRUE, '0
0', 'UNION: EMPTY
INTERSECTION: EMPTY', '', '', 3);
INSERT INTO public.test_cases (question_id, is_hidden, stdin, expected_output, display_input, explanation, sort_order) VALUES ('java-union-intersection-sets', TRUE, '0
2
4 2', 'UNION: 2 4
INTERSECTION: EMPTY', '', '', 4);
INSERT INTO public.test_cases (question_id, is_hidden, stdin, expected_output, display_input, explanation, sort_order) VALUES ('java-union-intersection-sets', TRUE, '3
-5 0 5
2
0 -5', 'UNION: -5 0 5
INTERSECTION: -5 0', '', '', 5);
INSERT INTO public.test_cases (question_id, is_hidden, stdin, expected_output, display_input, explanation, sort_order) VALUES ('java-union-intersection-sets', TRUE, '2
10 10
2
10 20', 'UNION: 10 20
INTERSECTION: 10', '', '', 6);
INSERT INTO public.test_cases (question_id, is_hidden, stdin, expected_output, display_input, explanation, sort_order) VALUES ('java-union-intersection-sets', TRUE, '3
9 3 6
3
6 3 9', 'UNION: 3 6 9
INTERSECTION: 3 6 9', '', '', 7);
INSERT INTO public.questions (id, language_id, topic_id, title, slug, difficulty, marks, description, input_format, output_format, constraints, sample_input, sample_output, sample_explanation, function_signature, starter_code, starter_codes, locked_header, locked_footer, driver_mode, hints, is_published) VALUES ('java-character-frequency', 'java', 'java-hashmap', 'Character Frequency', 'java-character-frequency', 'Easy', 5, 'Given a string `s` (ignore spaces), count the frequency of each character using a `Map<Character, Integer>` and return the populated map. The driver prints entries sorted by character key.', 'A single line string s.', 'Space-separated char:count pairs sorted by ASCII order, or EMPTY.', '0 <= s.length() <= 10^4', 'banana', 'a:3 b:1 n:2', '''a'' occurs 3 times, ''b'' 1 time, ''n'' 2 times.', 'public static Map<Character, Integer> charFrequency(String s)', '    public static Map<Character, Integer> charFrequency(String s) {
        // Write your code here (skip space '' '' characters)
        return new HashMap<>();
    }', '{}'::jsonb, 'import java.util.*;

class Solution {', '}

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        String s = sc.hasNextLine() ? sc.nextLine() : "";
        Map<Character, Integer> map = new TreeMap<>(Solution.charFrequency(s));
        if (map.isEmpty()) System.out.println("EMPTY");
        else {
            StringBuilder sb = new StringBuilder();
            for (Map.Entry<Character, Integer> e : map.entrySet()) {
                if (sb.length() > 0) sb.append(" ");
                sb.append(e.getKey()).append(":").append(e.getValue());
            }
            System.out.println(sb.toString());
        }
    }
}', 'function', '["Skip space characters (if (c == '' '') continue;) and use map.put(c, map.getOrDefault(c, 0) + 1)."]'::jsonb, TRUE) ON CONFLICT (id) DO UPDATE SET title = EXCLUDED.title, difficulty = EXCLUDED.difficulty, marks = EXCLUDED.marks, description = EXCLUDED.description, starter_code = EXCLUDED.starter_code, locked_header = EXCLUDED.locked_header, locked_footer = EXCLUDED.locked_footer;
INSERT INTO public.question_solutions (question_id, reference_solution, server_driver_template) VALUES ('java-character-frequency', '    public static Map<Character, Integer> charFrequency(String s) {
        Map<Character, Integer> freq = new HashMap<>();
        if (s == null) return freq;
        for (char c : s.toCharArray()) {
            if (c != '' '') {
                freq.put(c, freq.getOrDefault(c, 0) + 1);
            }
        }
        return freq;
    }', 'import java.util.*;

class Solution {
{{STUDENT_CODE}}
}

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        String s = sc.hasNextLine() ? sc.nextLine() : "";
        Map<Character, Integer> map = new TreeMap<>(Solution.charFrequency(s));
        if (map.isEmpty()) System.out.println("EMPTY");
        else {
            StringBuilder sb = new StringBuilder();
            for (Map.Entry<Character, Integer> e : map.entrySet()) {
                if (sb.length() > 0) sb.append(" ");
                sb.append(e.getKey()).append(":").append(e.getValue());
            }
            System.out.println(sb.toString());
        }
    }
}') ON CONFLICT (question_id) DO UPDATE SET reference_solution = EXCLUDED.reference_solution, server_driver_template = EXCLUDED.server_driver_template;
DELETE FROM public.test_cases WHERE question_id = 'java-character-frequency';
INSERT INTO public.test_cases (question_id, is_hidden, stdin, expected_output, display_input, explanation, sort_order) VALUES ('java-character-frequency', FALSE, 'banana', 'a:3 b:1 n:2', '"banana"', 'Sorted character counts.', 1);
INSERT INTO public.test_cases (question_id, is_hidden, stdin, expected_output, display_input, explanation, sort_order) VALUES ('java-character-frequency', FALSE, 'hi hi', 'h:2 i:2', '"hi hi"', 'Spaces are ignored.', 2);
INSERT INTO public.test_cases (question_id, is_hidden, stdin, expected_output, display_input, explanation, sort_order) VALUES ('java-character-frequency', TRUE, '', 'EMPTY', '', '', 3);
INSERT INTO public.test_cases (question_id, is_hidden, stdin, expected_output, display_input, explanation, sort_order) VALUES ('java-character-frequency', TRUE, '   ', 'EMPTY', '', '', 4);
INSERT INTO public.test_cases (question_id, is_hidden, stdin, expected_output, display_input, explanation, sort_order) VALUES ('java-character-frequency', TRUE, 'aaa', 'a:3', '', '', 5);
INSERT INTO public.test_cases (question_id, is_hidden, stdin, expected_output, display_input, explanation, sort_order) VALUES ('java-character-frequency', TRUE, 'Java', 'J:1 a:2 v:1', '', '', 6);
INSERT INTO public.test_cases (question_id, is_hidden, stdin, expected_output, display_input, explanation, sort_order) VALUES ('java-character-frequency', TRUE, 'ab ba', 'a:2 b:2', '', '', 7);
INSERT INTO public.questions (id, language_id, topic_id, title, slug, difficulty, marks, description, input_format, output_format, constraints, sample_input, sample_output, sample_explanation, function_signature, starter_code, starter_codes, locked_header, locked_footer, driver_mode, hints, is_published) VALUES ('java-frequency-count-hashmap', 'java', 'java-hashmap', 'Frequency Count Using HashMap', 'java-frequency-count-hashmap', 'Easy', 5, 'Given an integer array `nums`, compute the frequency of each distinct number using `HashMap<Integer, Integer>` and return a `Map<Integer, Integer>` containing the counts.', 'Line 1: n
Line 2: n integers', 'Sorted key:count pairs separated by spaces, or EMPTY.', '0 <= n <= 10^4', '6
5 2 5 1 2 5', '1:1 2:2 5:3', '1 occurs once, 2 twice, 5 thrice.', 'public static Map<Integer, Integer> countFrequencies(int[] nums)', '    public static Map<Integer, Integer> countFrequencies(int[] nums) {
        // Write your code here
        return new HashMap<>();
    }', '{}'::jsonb, 'import java.util.*;

class Solution {', '}

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.hasNextInt() ? sc.nextInt() : 0;
        int[] nums = new int[n];
        for (int i = 0; i < n; i++) nums[i] = sc.nextInt();
        Map<Integer, Integer> map = new TreeMap<>(Solution.countFrequencies(nums));
        if (map.isEmpty()) System.out.println("EMPTY");
        else {
            StringBuilder sb = new StringBuilder();
            for (Map.Entry<Integer, Integer> e : map.entrySet()) {
                if (sb.length() > 0) sb.append(" ");
                sb.append(e.getKey()).append(":").append(e.getValue());
            }
            System.out.println(sb.toString());
        }
    }
}', 'function', '["Use map.merge(x, 1, Integer::sum) or getOrDefault."]'::jsonb, TRUE) ON CONFLICT (id) DO UPDATE SET title = EXCLUDED.title, difficulty = EXCLUDED.difficulty, marks = EXCLUDED.marks, description = EXCLUDED.description, starter_code = EXCLUDED.starter_code, locked_header = EXCLUDED.locked_header, locked_footer = EXCLUDED.locked_footer;
INSERT INTO public.question_solutions (question_id, reference_solution, server_driver_template) VALUES ('java-frequency-count-hashmap', '    public static Map<Integer, Integer> countFrequencies(int[] nums) {
        Map<Integer, Integer> freq = new HashMap<>();
        for (int num : nums) {
            freq.put(num, freq.getOrDefault(num, 0) + 1);
        }
        return freq;
    }', 'import java.util.*;

class Solution {
{{STUDENT_CODE}}
}

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.hasNextInt() ? sc.nextInt() : 0;
        int[] nums = new int[n];
        for (int i = 0; i < n; i++) nums[i] = sc.nextInt();
        Map<Integer, Integer> map = new TreeMap<>(Solution.countFrequencies(nums));
        if (map.isEmpty()) System.out.println("EMPTY");
        else {
            StringBuilder sb = new StringBuilder();
            for (Map.Entry<Integer, Integer> e : map.entrySet()) {
                if (sb.length() > 0) sb.append(" ");
                sb.append(e.getKey()).append(":").append(e.getValue());
            }
            System.out.println(sb.toString());
        }
    }
}') ON CONFLICT (question_id) DO UPDATE SET reference_solution = EXCLUDED.reference_solution, server_driver_template = EXCLUDED.server_driver_template;
DELETE FROM public.test_cases WHERE question_id = 'java-frequency-count-hashmap';
INSERT INTO public.test_cases (question_id, is_hidden, stdin, expected_output, display_input, explanation, sort_order) VALUES ('java-frequency-count-hashmap', FALSE, '6
5 2 5 1 2 5', '1:1 2:2 5:3', '[5, 2, 5, 1, 2, 5]', 'Frequency of each distinct number.', 1);
INSERT INTO public.test_cases (question_id, is_hidden, stdin, expected_output, display_input, explanation, sort_order) VALUES ('java-frequency-count-hashmap', FALSE, '3
-1 -1 0', '-1:2 0:1', '[-1, -1, 0]', 'Negative key supported.', 2);
INSERT INTO public.test_cases (question_id, is_hidden, stdin, expected_output, display_input, explanation, sort_order) VALUES ('java-frequency-count-hashmap', TRUE, '0', 'EMPTY', '', '', 3);
INSERT INTO public.test_cases (question_id, is_hidden, stdin, expected_output, display_input, explanation, sort_order) VALUES ('java-frequency-count-hashmap', TRUE, '1
99', '99:1', '', '', 4);
INSERT INTO public.test_cases (question_id, is_hidden, stdin, expected_output, display_input, explanation, sort_order) VALUES ('java-frequency-count-hashmap', TRUE, '4
0 0 0 0', '0:4', '', '', 5);
INSERT INTO public.test_cases (question_id, is_hidden, stdin, expected_output, display_input, explanation, sort_order) VALUES ('java-frequency-count-hashmap', TRUE, '5
10 -10 10 0 -10', '-10:2 0:1 10:2', '', '', 6);
INSERT INTO public.test_cases (question_id, is_hidden, stdin, expected_output, display_input, explanation, sort_order) VALUES ('java-frequency-count-hashmap', TRUE, '3
3 2 1', '1:1 2:1 3:1', '', '', 7);
INSERT INTO public.questions (id, language_id, topic_id, title, slug, difficulty, marks, description, input_format, output_format, constraints, sample_input, sample_output, sample_explanation, function_signature, starter_code, starter_codes, locked_header, locked_footer, driver_mode, hints, is_published) VALUES ('java-treemap-word-order', 'java', 'java-treemap', 'Sorted Word Directory Using TreeMap', 'java-treemap-word-order', 'Medium', 5, 'Given an array of words `String[] words`, normalize each word to lowercase and return a `TreeMap<String, Integer>` storing each word and its occurrence count in alphabetical order.', 'Line 1: n
Line 2: n space-separated words', 'Alphabetical word=count pairs separated by spaces, or EMPTY.', '0 <= n <= 10^3', '5
Java TreeMap java Map map', 'java=2 map=2 treemap=1', 'Lowercased and ordered alphabetically via TreeMap.', 'public static TreeMap<String, Integer> buildWordDirectory(String[] words)', '    public static TreeMap<String, Integer> buildWordDirectory(String[] words) {
        // Write your code here
        return new TreeMap<>();
    }', '{}'::jsonb, 'import java.util.*;

class Solution {', '}

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.hasNextInt() ? sc.nextInt() : 0;
        String[] words = new String[n];
        for (int i = 0; i < n; i++) words[i] = sc.next();
        TreeMap<String, Integer> tm = Solution.buildWordDirectory(words);
        if (tm.isEmpty()) System.out.println("EMPTY");
        else {
            StringBuilder sb = new StringBuilder();
            for (Map.Entry<String, Integer> e : tm.entrySet()) {
                if (sb.length() > 0) sb.append(" ");
                sb.append(e.getKey()).append("=").append(e.getValue());
            }
            System.out.println(sb.toString());
        }
    }
}', 'function', '["Convert w.toLowerCase() before inserting into TreeMap<String, Integer>."]'::jsonb, TRUE) ON CONFLICT (id) DO UPDATE SET title = EXCLUDED.title, difficulty = EXCLUDED.difficulty, marks = EXCLUDED.marks, description = EXCLUDED.description, starter_code = EXCLUDED.starter_code, locked_header = EXCLUDED.locked_header, locked_footer = EXCLUDED.locked_footer;
INSERT INTO public.question_solutions (question_id, reference_solution, server_driver_template) VALUES ('java-treemap-word-order', '    public static TreeMap<String, Integer> buildWordDirectory(String[] words) {
        TreeMap<String, Integer> tm = new TreeMap<>();
        if (words == null) return tm;
        for (String w : words) {
            String key = w.toLowerCase();
            tm.put(key, tm.getOrDefault(key, 0) + 1);
        }
        return tm;
    }', 'import java.util.*;

class Solution {
{{STUDENT_CODE}}
}

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.hasNextInt() ? sc.nextInt() : 0;
        String[] words = new String[n];
        for (int i = 0; i < n; i++) words[i] = sc.next();
        TreeMap<String, Integer> tm = Solution.buildWordDirectory(words);
        if (tm.isEmpty()) System.out.println("EMPTY");
        else {
            StringBuilder sb = new StringBuilder();
            for (Map.Entry<String, Integer> e : tm.entrySet()) {
                if (sb.length() > 0) sb.append(" ");
                sb.append(e.getKey()).append("=").append(e.getValue());
            }
            System.out.println(sb.toString());
        }
    }
}') ON CONFLICT (question_id) DO UPDATE SET reference_solution = EXCLUDED.reference_solution, server_driver_template = EXCLUDED.server_driver_template;
DELETE FROM public.test_cases WHERE question_id = 'java-treemap-word-order';
INSERT INTO public.test_cases (question_id, is_hidden, stdin, expected_output, display_input, explanation, sort_order) VALUES ('java-treemap-word-order', FALSE, '5
Java TreeMap java Map map', 'java=2 map=2 treemap=1', '["Java", "TreeMap", "java", "Map", "map"]', 'Sorted alphabetically.', 1);
INSERT INTO public.test_cases (question_id, is_hidden, stdin, expected_output, display_input, explanation, sort_order) VALUES ('java-treemap-word-order', FALSE, '0', 'EMPTY', '[]', 'Empty input.', 2);
INSERT INTO public.test_cases (question_id, is_hidden, stdin, expected_output, display_input, explanation, sort_order) VALUES ('java-treemap-word-order', TRUE, '1
Hello', 'hello=1', '', '', 3);
INSERT INTO public.test_cases (question_id, is_hidden, stdin, expected_output, display_input, explanation, sort_order) VALUES ('java-treemap-word-order', TRUE, '3
ZOO zoo Zoo', 'zoo=3', '', '', 4);
INSERT INTO public.test_cases (question_id, is_hidden, stdin, expected_output, display_input, explanation, sort_order) VALUES ('java-treemap-word-order', TRUE, '4
dog cat bird ant', 'ant=1 bird=1 cat=1 dog=1', '', '', 5);
INSERT INTO public.test_cases (question_id, is_hidden, stdin, expected_output, display_input, explanation, sort_order) VALUES ('java-treemap-word-order', TRUE, '4
Code code Forge forge', 'code=2 forge=2', '', '', 6);
INSERT INTO public.test_cases (question_id, is_hidden, stdin, expected_output, display_input, explanation, sort_order) VALUES ('java-treemap-word-order', TRUE, '2
b a', 'a=1 b=1', '', '', 7);
INSERT INTO public.questions (id, language_id, topic_id, title, slug, difficulty, marks, description, input_format, output_format, constraints, sample_input, sample_output, sample_explanation, function_signature, starter_code, starter_codes, locked_header, locked_footer, driver_mode, hints, is_published) VALUES ('java-valid-parentheses', 'java', 'java-stack', 'Valid Parentheses', 'java-valid-parentheses', 'Medium', 5, 'Given a string `s` containing only `''(''`, `'')''`, `''{''`, `''}''`, `''[''`, and `'']''`, return `true` if the brackets are balanced and properly nested, else `false`.', 'Single line string s.', 'true or false', '0 <= s.length() <= 10^4', '{[()]}', 'true', 'Every opening bracket closes in correct LIFO order.', 'public static boolean isValidParentheses(String s)', '    public static boolean isValidParentheses(String s) {
        // Write your code here
        return false;
    }', '{}'::jsonb, 'import java.util.*;

class Solution {', '}

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        String s = sc.hasNextLine() ? sc.nextLine().trim() : "";
        System.out.println(Solution.isValidParentheses(s));
    }
}', 'function', '["Push expected closing bracket onto Stack<Character>, and verify stack.pop() matches closing characters."]'::jsonb, TRUE) ON CONFLICT (id) DO UPDATE SET title = EXCLUDED.title, difficulty = EXCLUDED.difficulty, marks = EXCLUDED.marks, description = EXCLUDED.description, starter_code = EXCLUDED.starter_code, locked_header = EXCLUDED.locked_header, locked_footer = EXCLUDED.locked_footer;
INSERT INTO public.question_solutions (question_id, reference_solution, server_driver_template) VALUES ('java-valid-parentheses', '    public static boolean isValidParentheses(String s) {
        Deque<Character> stack = new ArrayDeque<>();
        for (char c : s.toCharArray()) {
            if (c == ''('') stack.push('')'');
            else if (c == ''{'') stack.push(''}'');
            else if (c == ''['') stack.push('']'');
            else {
                if (stack.isEmpty() || stack.pop() != c) return false;
            }
        }
        return stack.isEmpty();
    }', 'import java.util.*;

class Solution {
{{STUDENT_CODE}}
}

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        String s = sc.hasNextLine() ? sc.nextLine().trim() : "";
        System.out.println(Solution.isValidParentheses(s));
    }
}') ON CONFLICT (question_id) DO UPDATE SET reference_solution = EXCLUDED.reference_solution, server_driver_template = EXCLUDED.server_driver_template;
DELETE FROM public.test_cases WHERE question_id = 'java-valid-parentheses';
INSERT INTO public.test_cases (question_id, is_hidden, stdin, expected_output, display_input, explanation, sort_order) VALUES ('java-valid-parentheses', FALSE, '{[()]}', 'true', '"{[()]}"', 'Balanced brackets.', 1);
INSERT INTO public.test_cases (question_id, is_hidden, stdin, expected_output, display_input, explanation, sort_order) VALUES ('java-valid-parentheses', FALSE, '([)]', 'false', '"([)]"', 'Wrong nesting order.', 2);
INSERT INTO public.test_cases (question_id, is_hidden, stdin, expected_output, display_input, explanation, sort_order) VALUES ('java-valid-parentheses', TRUE, '', 'true', '', '', 3);
INSERT INTO public.test_cases (question_id, is_hidden, stdin, expected_output, display_input, explanation, sort_order) VALUES ('java-valid-parentheses', TRUE, '((()))', 'true', '', '', 4);
INSERT INTO public.test_cases (question_id, is_hidden, stdin, expected_output, display_input, explanation, sort_order) VALUES ('java-valid-parentheses', TRUE, '(((', 'false', '', '', 5);
INSERT INTO public.test_cases (question_id, is_hidden, stdin, expected_output, display_input, explanation, sort_order) VALUES ('java-valid-parentheses', TRUE, ']', 'false', '', '', 6);
INSERT INTO public.test_cases (question_id, is_hidden, stdin, expected_output, display_input, explanation, sort_order) VALUES ('java-valid-parentheses', TRUE, '{[]}()', 'true', '', '', 7);
INSERT INTO public.questions (id, language_id, topic_id, title, slug, difficulty, marks, description, input_format, output_format, constraints, sample_input, sample_output, sample_explanation, function_signature, starter_code, starter_codes, locked_header, locked_footer, driver_mode, hints, is_published) VALUES ('java-implement-stack-ops', 'java', 'java-stack', 'Implement Stack Operations', 'java-implement-stack-ops', 'Medium', 5, 'Process a sequence of stack commands (`PUSH x`, `POP`, `PEEK`, `SIZE`) using a Stack. For `POP` and `PEEK`, record the popped/top integer or `"EMPTY"` if empty; for `SIZE`, record the stack size. Return all recorded outputs joined by spaces (or `"NONE"` if no query commands).', 'Line 1: q (number of operations)
Next q lines: command string', 'Space-separated outputs of POP/PEEK/SIZE.', '1 <= q <= 1000', '6
PUSH 10
PUSH 20
PEEK
POP
SIZE
POP', '20 20 1 10', 'PEEK->20, POP->20, SIZE->1, POP->10.', 'public static String processStackOps(String[] ops)', '    public static String processStackOps(String[] ops) {
        // Write your code here
        return "NONE";
    }', '{}'::jsonb, 'import java.util.*;

class Solution {', '}

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int q = Integer.parseInt(sc.nextLine().trim());
        String[] ops = new String[q];
        for (int i = 0; i < q; i++) ops[i] = sc.nextLine().trim();
        System.out.println(Solution.processStackOps(ops));
    }
}', 'function', '["Use ArrayDeque<Integer> or Stack<Integer> and split each op by whitespace."]'::jsonb, TRUE) ON CONFLICT (id) DO UPDATE SET title = EXCLUDED.title, difficulty = EXCLUDED.difficulty, marks = EXCLUDED.marks, description = EXCLUDED.description, starter_code = EXCLUDED.starter_code, locked_header = EXCLUDED.locked_header, locked_footer = EXCLUDED.locked_footer;
INSERT INTO public.question_solutions (question_id, reference_solution, server_driver_template) VALUES ('java-implement-stack-ops', '    public static String processStackOps(String[] ops) {
        Deque<Integer> stack = new ArrayDeque<>();
        List<String> out = new ArrayList<>();
        for (String op : ops) {
            if (op.startsWith("PUSH ")) {
                stack.push(Integer.parseInt(op.substring(5).trim()));
            } else if (op.equals("POP")) {
                out.add(stack.isEmpty() ? "EMPTY" : String.valueOf(stack.pop()));
            } else if (op.equals("PEEK")) {
                out.add(stack.isEmpty() ? "EMPTY" : String.valueOf(stack.peek()));
            } else if (op.equals("SIZE")) {
                out.add(String.valueOf(stack.size()));
            }
        }
        return out.isEmpty() ? "NONE" : String.join(" ", out);
    }', 'import java.util.*;

class Solution {
{{STUDENT_CODE}}
}

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int q = Integer.parseInt(sc.nextLine().trim());
        String[] ops = new String[q];
        for (int i = 0; i < q; i++) ops[i] = sc.nextLine().trim();
        System.out.println(Solution.processStackOps(ops));
    }
}') ON CONFLICT (question_id) DO UPDATE SET reference_solution = EXCLUDED.reference_solution, server_driver_template = EXCLUDED.server_driver_template;
DELETE FROM public.test_cases WHERE question_id = 'java-implement-stack-ops';
INSERT INTO public.test_cases (question_id, is_hidden, stdin, expected_output, display_input, explanation, sort_order) VALUES ('java-implement-stack-ops', FALSE, '6
PUSH 10
PUSH 20
PEEK
POP
SIZE
POP', '20 20 1 10', 'PUSH 10, PUSH 20, PEEK, POP, SIZE, POP', 'LIFO order verified.', 1);
INSERT INTO public.test_cases (question_id, is_hidden, stdin, expected_output, display_input, explanation, sort_order) VALUES ('java-implement-stack-ops', FALSE, '3
POP
PEEK
SIZE', 'EMPTY EMPTY 0', 'POP, PEEK, SIZE on empty stack', 'Safe empty handling.', 2);
INSERT INTO public.test_cases (question_id, is_hidden, stdin, expected_output, display_input, explanation, sort_order) VALUES ('java-implement-stack-ops', TRUE, '2
PUSH 1
PUSH 2', 'NONE', '', '', 3);
INSERT INTO public.test_cases (question_id, is_hidden, stdin, expected_output, display_input, explanation, sort_order) VALUES ('java-implement-stack-ops', TRUE, '4
PUSH -5
POP
POP
SIZE', '-5 EMPTY 0', '', '', 4);
INSERT INTO public.test_cases (question_id, is_hidden, stdin, expected_output, display_input, explanation, sort_order) VALUES ('java-implement-stack-ops', TRUE, '5
PUSH 7
PUSH 8
SIZE
PEEK
POP', '2 8 8', '', '', 5);
INSERT INTO public.test_cases (question_id, is_hidden, stdin, expected_output, display_input, explanation, sort_order) VALUES ('java-implement-stack-ops', TRUE, '4
PEEK
PUSH 100
PEEK
POP', 'EMPTY 100 100', '', '', 6);
INSERT INTO public.test_cases (question_id, is_hidden, stdin, expected_output, display_input, explanation, sort_order) VALUES ('java-implement-stack-ops', TRUE, '6
PUSH 1
PUSH 2
POP
PUSH 3
POP
POP', '2 3 1', '', '', 7);
INSERT INTO public.questions (id, language_id, topic_id, title, slug, difficulty, marks, description, input_format, output_format, constraints, sample_input, sample_output, sample_explanation, function_signature, starter_code, starter_codes, locked_header, locked_footer, driver_mode, hints, is_published) VALUES ('java-reverse-queue', 'java', 'java-queue', 'Reverse a Queue', 'java-reverse-queue', 'Easy', 5, 'Given a `Queue<Integer> q`, reverse all elements in the queue (using a Stack or recursion) and return the reversed queue.', 'Line 1: n
Line 2: n integers', 'Space-separated elements of reversed queue, or EMPTY.', '0 <= n <= 10^4', '5
1 2 3 4 5', '5 4 3 2 1', 'Dequeue into a Stack, then pop back into the Queue.', 'public static Queue<Integer> reverseQueue(Queue<Integer> q)', '    public static Queue<Integer> reverseQueue(Queue<Integer> q) {
        // Write your code here
        return q;
    }', '{}'::jsonb, 'import java.util.*;

class Solution {', '}

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.hasNextInt() ? sc.nextInt() : 0;
        Queue<Integer> q = new LinkedList<>();
        for (int i = 0; i < n; i++) q.offer(sc.nextInt());
        Queue<Integer> res = Solution.reverseQueue(q);
        if (res.isEmpty()) System.out.println("EMPTY");
        else {
            StringBuilder sb = new StringBuilder();
            while (!res.isEmpty()) {
                if (sb.length() > 0) sb.append(" ");
                sb.append(res.poll());
            }
            System.out.println(sb.toString());
        }
    }
}', 'function', '["Poll everything from q onto a Stack<Integer>, then pop from Stack back into q."]'::jsonb, TRUE) ON CONFLICT (id) DO UPDATE SET title = EXCLUDED.title, difficulty = EXCLUDED.difficulty, marks = EXCLUDED.marks, description = EXCLUDED.description, starter_code = EXCLUDED.starter_code, locked_header = EXCLUDED.locked_header, locked_footer = EXCLUDED.locked_footer;
INSERT INTO public.question_solutions (question_id, reference_solution, server_driver_template) VALUES ('java-reverse-queue', '    public static Queue<Integer> reverseQueue(Queue<Integer> q) {
        if (q == null) return new LinkedList<>();
        Deque<Integer> st = new ArrayDeque<>();
        while (!q.isEmpty()) st.push(q.poll());
        while (!st.isEmpty()) q.offer(st.pop());
        return q;
    }', 'import java.util.*;

class Solution {
{{STUDENT_CODE}}
}

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.hasNextInt() ? sc.nextInt() : 0;
        Queue<Integer> q = new LinkedList<>();
        for (int i = 0; i < n; i++) q.offer(sc.nextInt());
        Queue<Integer> res = Solution.reverseQueue(q);
        if (res.isEmpty()) System.out.println("EMPTY");
        else {
            StringBuilder sb = new StringBuilder();
            while (!res.isEmpty()) {
                if (sb.length() > 0) sb.append(" ");
                sb.append(res.poll());
            }
            System.out.println(sb.toString());
        }
    }
}') ON CONFLICT (question_id) DO UPDATE SET reference_solution = EXCLUDED.reference_solution, server_driver_template = EXCLUDED.server_driver_template;
DELETE FROM public.test_cases WHERE question_id = 'java-reverse-queue';
INSERT INTO public.test_cases (question_id, is_hidden, stdin, expected_output, display_input, explanation, sort_order) VALUES ('java-reverse-queue', FALSE, '5
1 2 3 4 5', '5 4 3 2 1', 'Queue [1, 2, 3, 4, 5]', 'Queue reversed.', 1);
INSERT INTO public.test_cases (question_id, is_hidden, stdin, expected_output, display_input, explanation, sort_order) VALUES ('java-reverse-queue', FALSE, '0', 'EMPTY', 'Queue []', 'Empty queue.', 2);
INSERT INTO public.test_cases (question_id, is_hidden, stdin, expected_output, display_input, explanation, sort_order) VALUES ('java-reverse-queue', TRUE, '1
99', '99', '', '', 3);
INSERT INTO public.test_cases (question_id, is_hidden, stdin, expected_output, display_input, explanation, sort_order) VALUES ('java-reverse-queue', TRUE, '2
10 20', '20 10', '', '', 4);
INSERT INTO public.test_cases (question_id, is_hidden, stdin, expected_output, display_input, explanation, sort_order) VALUES ('java-reverse-queue', TRUE, '4
-5 0 5 -10', '-10 5 0 -5', '', '', 5);
INSERT INTO public.test_cases (question_id, is_hidden, stdin, expected_output, display_input, explanation, sort_order) VALUES ('java-reverse-queue', TRUE, '3
7 7 7', '7 7 7', '', '', 6);
INSERT INTO public.test_cases (question_id, is_hidden, stdin, expected_output, display_input, explanation, sort_order) VALUES ('java-reverse-queue', TRUE, '6
10 20 30 40 50 60', '60 50 40 30 20 10', '', '', 7);
INSERT INTO public.questions (id, language_id, topic_id, title, slug, difficulty, marks, description, input_format, output_format, constraints, sample_input, sample_output, sample_explanation, function_signature, starter_code, starter_codes, locked_header, locked_footer, driver_mode, hints, is_published) VALUES ('java-implement-queue-ops', 'java', 'java-queue', 'Implement Queue Operations', 'java-implement-queue-ops', 'Medium', 5, 'Process a sequence of queue commands (`ENQUEUE x`, `DEQUEUE`, `FRONT`, `SIZE`) in FIFO order. Record the dequeued/front integer or `"EMPTY"` on empty queue, and integer size for `SIZE`. Return space-separated outputs (or `"NONE"`).', 'Line 1: q
Next q lines: command string', 'Space-separated results of DEQUEUE/FRONT/SIZE.', '1 <= q <= 1000', '6
ENQUEUE 5
ENQUEUE 9
FRONT
DEQUEUE
SIZE
DEQUEUE', '5 5 1 9', 'FIFO: 5 enters first so FRONT=5 and first DEQUEUE=5.', 'public static String processQueueOps(String[] ops)', '    public static String processQueueOps(String[] ops) {
        // Write your code here
        return "NONE";
    }', '{}'::jsonb, 'import java.util.*;

class Solution {', '}

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int q = Integer.parseInt(sc.nextLine().trim());
        String[] ops = new String[q];
        for (int i = 0; i < q; i++) ops[i] = sc.nextLine().trim();
        System.out.println(Solution.processQueueOps(ops));
    }
}', 'function', '["Use Queue<Integer> queue = new LinkedList<>(); with offer, poll, peek, and size."]'::jsonb, TRUE) ON CONFLICT (id) DO UPDATE SET title = EXCLUDED.title, difficulty = EXCLUDED.difficulty, marks = EXCLUDED.marks, description = EXCLUDED.description, starter_code = EXCLUDED.starter_code, locked_header = EXCLUDED.locked_header, locked_footer = EXCLUDED.locked_footer;
INSERT INTO public.question_solutions (question_id, reference_solution, server_driver_template) VALUES ('java-implement-queue-ops', '    public static String processQueueOps(String[] ops) {
        Queue<Integer> q = new LinkedList<>();
        List<String> out = new ArrayList<>();
        for (String op : ops) {
            if (op.startsWith("ENQUEUE ")) {
                q.offer(Integer.parseInt(op.substring(8).trim()));
            } else if (op.equals("DEQUEUE")) {
                out.add(q.isEmpty() ? "EMPTY" : String.valueOf(q.poll()));
            } else if (op.equals("FRONT")) {
                out.add(q.isEmpty() ? "EMPTY" : String.valueOf(q.peek()));
            } else if (op.equals("SIZE")) {
                out.add(String.valueOf(q.size()));
            }
        }
        return out.isEmpty() ? "NONE" : String.join(" ", out);
    }', 'import java.util.*;

class Solution {
{{STUDENT_CODE}}
}

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int q = Integer.parseInt(sc.nextLine().trim());
        String[] ops = new String[q];
        for (int i = 0; i < q; i++) ops[i] = sc.nextLine().trim();
        System.out.println(Solution.processQueueOps(ops));
    }
}') ON CONFLICT (question_id) DO UPDATE SET reference_solution = EXCLUDED.reference_solution, server_driver_template = EXCLUDED.server_driver_template;
DELETE FROM public.test_cases WHERE question_id = 'java-implement-queue-ops';
INSERT INTO public.test_cases (question_id, is_hidden, stdin, expected_output, display_input, explanation, sort_order) VALUES ('java-implement-queue-ops', FALSE, '6
ENQUEUE 5
ENQUEUE 9
FRONT
DEQUEUE
SIZE
DEQUEUE', '5 5 1 9', 'ENQUEUE 5, ENQUEUE 9, FRONT, DEQUEUE, SIZE, DEQUEUE', 'FIFO behavior.', 1);
INSERT INTO public.test_cases (question_id, is_hidden, stdin, expected_output, display_input, explanation, sort_order) VALUES ('java-implement-queue-ops', FALSE, '2
DEQUEUE
FRONT', 'EMPTY EMPTY', 'DEQUEUE, FRONT on empty queue', 'Underflow handled cleanly.', 2);
INSERT INTO public.test_cases (question_id, is_hidden, stdin, expected_output, display_input, explanation, sort_order) VALUES ('java-implement-queue-ops', TRUE, '2
ENQUEUE 4
ENQUEUE 8', 'NONE', '', '', 3);
INSERT INTO public.test_cases (question_id, is_hidden, stdin, expected_output, display_input, explanation, sort_order) VALUES ('java-implement-queue-ops', TRUE, '4
ENQUEUE -3
DEQUEUE
DEQUEUE
SIZE', '-3 EMPTY 0', '', '', 4);
INSERT INTO public.test_cases (question_id, is_hidden, stdin, expected_output, display_input, explanation, sort_order) VALUES ('java-implement-queue-ops', TRUE, '5
ENQUEUE 1
ENQUEUE 2
SIZE
FRONT
DEQUEUE', '2 1 1', '', '', 5);
INSERT INTO public.test_cases (question_id, is_hidden, stdin, expected_output, display_input, explanation, sort_order) VALUES ('java-implement-queue-ops', TRUE, '5
ENQUEUE 10
DEQUEUE
ENQUEUE 20
FRONT
SIZE', '10 20 1', '', '', 6);
INSERT INTO public.test_cases (question_id, is_hidden, stdin, expected_output, display_input, explanation, sort_order) VALUES ('java-implement-queue-ops', TRUE, '3
SIZE
FRONT
DEQUEUE', '0 EMPTY EMPTY', '', '', 7);
INSERT INTO public.questions (id, language_id, topic_id, title, slug, difficulty, marks, description, input_format, output_format, constraints, sample_input, sample_output, sample_explanation, function_signature, starter_code, starter_codes, locked_header, locked_footer, driver_mode, hints, is_published) VALUES ('java-kth-largest-pq', 'java', 'java-priorityqueue', 'Kth Largest Element Using PriorityQueue', 'java-kth-largest-pq', 'Medium', 10, 'Given an integer array `nums` and integer `k`, use a `PriorityQueue<Integer>` (min-heap of size k) to find and return the kth largest element (1-indexed, including duplicates).', 'Line 1: n k
Line 2: n integers', 'The kth largest integer.', '1 <= k <= n <= 10^4', '6 2
3 2 1 5 6 4', '5', 'Sorted descending: 6, 5, 4, 3, 2, 1 -> 2nd largest is 5.', 'public static int kthLargest(int[] nums, int k)', '    public static int kthLargest(int[] nums, int k) {
        // Write your code here
        return 0;
    }', '{}'::jsonb, 'import java.util.*;

class Solution {', '}

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();
        int k = sc.nextInt();
        int[] nums = new int[n];
        for (int i = 0; i < n; i++) nums[i] = sc.nextInt();
        System.out.println(Solution.kthLargest(nums, k));
    }
}', 'function', '["Keep a min-heap PriorityQueue<Integer> pq; whenever pq.size() > k, call pq.poll(). Answer is pq.peek()."]'::jsonb, TRUE) ON CONFLICT (id) DO UPDATE SET title = EXCLUDED.title, difficulty = EXCLUDED.difficulty, marks = EXCLUDED.marks, description = EXCLUDED.description, starter_code = EXCLUDED.starter_code, locked_header = EXCLUDED.locked_header, locked_footer = EXCLUDED.locked_footer;
INSERT INTO public.question_solutions (question_id, reference_solution, server_driver_template) VALUES ('java-kth-largest-pq', '    public static int kthLargest(int[] nums, int k) {
        PriorityQueue<Integer> pq = new PriorityQueue<>();
        for (int num : nums) {
            pq.offer(num);
            if (pq.size() > k) pq.poll();
        }
        return pq.peek();
    }', 'import java.util.*;

class Solution {
{{STUDENT_CODE}}
}

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();
        int k = sc.nextInt();
        int[] nums = new int[n];
        for (int i = 0; i < n; i++) nums[i] = sc.nextInt();
        System.out.println(Solution.kthLargest(nums, k));
    }
}') ON CONFLICT (question_id) DO UPDATE SET reference_solution = EXCLUDED.reference_solution, server_driver_template = EXCLUDED.server_driver_template;
DELETE FROM public.test_cases WHERE question_id = 'java-kth-largest-pq';
INSERT INTO public.test_cases (question_id, is_hidden, stdin, expected_output, display_input, explanation, sort_order) VALUES ('java-kth-largest-pq', FALSE, '6 2
3 2 1 5 6 4', '5', 'nums=[3,2,1,5,6,4], k=2', '2nd largest is 5.', 1);
INSERT INTO public.test_cases (question_id, is_hidden, stdin, expected_output, display_input, explanation, sort_order) VALUES ('java-kth-largest-pq', FALSE, '5 3
4 4 2 9 1', '4', 'nums=[4,4,2,9,1], k=3', 'Sorted desc: [9,4,4,2,1], 3rd is 4.', 2);
INSERT INTO public.test_cases (question_id, is_hidden, stdin, expected_output, display_input, explanation, sort_order) VALUES ('java-kth-largest-pq', TRUE, '1 1
42', '42', '', '', 3);
INSERT INTO public.test_cases (question_id, is_hidden, stdin, expected_output, display_input, explanation, sort_order) VALUES ('java-kth-largest-pq', TRUE, '5 5
1 2 3 4 5', '1', '', '', 4);
INSERT INTO public.test_cases (question_id, is_hidden, stdin, expected_output, display_input, explanation, sort_order) VALUES ('java-kth-largest-pq', TRUE, '5 1
-10 -3 -20 -1 -5', '-1', '', '', 5);
INSERT INTO public.test_cases (question_id, is_hidden, stdin, expected_output, display_input, explanation, sort_order) VALUES ('java-kth-largest-pq', TRUE, '6 4
5 5 5 5 5 5', '5', '', '', 6);
INSERT INTO public.test_cases (question_id, is_hidden, stdin, expected_output, display_input, explanation, sort_order) VALUES ('java-kth-largest-pq', TRUE, '7 3
10 2 8 6 4 12 0', '8', '', '', 7);
INSERT INTO public.questions (id, language_id, topic_id, title, slug, difficulty, marks, description, input_format, output_format, constraints, sample_input, sample_output, sample_explanation, function_signature, starter_code, starter_codes, locked_header, locked_footer, driver_mode, hints, is_published) VALUES ('java-sliding-window-max-deque', 'java', 'java-deque', 'Maximum in Every Window of Size K', 'java-sliding-window-max-deque', 'Hard', 10, 'Given an integer array `nums` and window size `k`, use a monotonic `Deque<Integer>` (storing indices) to return an `int[]` containing the maximum element of every contiguous subarray of size `k` in O(n) time.', 'Line 1: n k
Line 2: n integers', 'Space-separated window maximums, or EMPTY if n == 0.', '1 <= k <= n <= 10^4 (or n == 0)', '8 3
1 3 -1 -3 5 3 6 7', '3 3 5 5 6 7', 'Windows: [1,3,-1]->3, [3,-1,-3]->3, [-1,-3,5]->5, [-3,5,3]->5, [5,3,6]->6, [3,6,7]->7.', 'public static int[] maxSlidingWindow(int[] nums, int k)', '    public static int[] maxSlidingWindow(int[] nums, int k) {
        // Write your code here
        return new int[0];
    }', '{}'::jsonb, 'import java.util.*;

class Solution {', '}

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.hasNextInt() ? sc.nextInt() : 0;
        int k = sc.hasNextInt() ? sc.nextInt() : 0;
        int[] nums = new int[n];
        for (int i = 0; i < n; i++) nums[i] = sc.nextInt();
        int[] res = Solution.maxSlidingWindow(nums, k);
        if (res.length == 0) System.out.println("EMPTY");
        else {
            StringBuilder sb = new StringBuilder();
            for (int i = 0; i < res.length; i++) sb.append(i > 0 ? " " : "").append(res[i]);
            System.out.println(sb.toString());
        }
    }
}', 'function', '["Remove out-of-window indices from front, pop smaller values from back, front index gives current window max."]'::jsonb, TRUE) ON CONFLICT (id) DO UPDATE SET title = EXCLUDED.title, difficulty = EXCLUDED.difficulty, marks = EXCLUDED.marks, description = EXCLUDED.description, starter_code = EXCLUDED.starter_code, locked_header = EXCLUDED.locked_header, locked_footer = EXCLUDED.locked_footer;
INSERT INTO public.question_solutions (question_id, reference_solution, server_driver_template) VALUES ('java-sliding-window-max-deque', '    public static int[] maxSlidingWindow(int[] nums, int k) {
        if (nums == null || nums.length == 0 || k <= 0) return new int[0];
        int n = nums.length;
        int[] res = new int[n - k + 1];
        Deque<Integer> dq = new ArrayDeque<>();
        for (int i = 0; i < n; i++) {
            while (!dq.isEmpty() && dq.peekFirst() <= i - k) dq.pollFirst();
            while (!dq.isEmpty() && nums[dq.peekLast()] <= nums[i]) dq.pollLast();
            dq.offerLast(i);
            if (i >= k - 1) res[i - k + 1] = nums[dq.peekFirst()];
        }
        return res;
    }', 'import java.util.*;

class Solution {
{{STUDENT_CODE}}
}

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.hasNextInt() ? sc.nextInt() : 0;
        int k = sc.hasNextInt() ? sc.nextInt() : 0;
        int[] nums = new int[n];
        for (int i = 0; i < n; i++) nums[i] = sc.nextInt();
        int[] res = Solution.maxSlidingWindow(nums, k);
        if (res.length == 0) System.out.println("EMPTY");
        else {
            StringBuilder sb = new StringBuilder();
            for (int i = 0; i < res.length; i++) sb.append(i > 0 ? " " : "").append(res[i]);
            System.out.println(sb.toString());
        }
    }
}') ON CONFLICT (question_id) DO UPDATE SET reference_solution = EXCLUDED.reference_solution, server_driver_template = EXCLUDED.server_driver_template;
DELETE FROM public.test_cases WHERE question_id = 'java-sliding-window-max-deque';
INSERT INTO public.test_cases (question_id, is_hidden, stdin, expected_output, display_input, explanation, sort_order) VALUES ('java-sliding-window-max-deque', FALSE, '8 3
1 3 -1 -3 5 3 6 7', '3 3 5 5 6 7', 'nums=[1,3,-1,-3,5,3,6,7], k=3', 'All 6 windows evaluated.', 1);
INSERT INTO public.test_cases (question_id, is_hidden, stdin, expected_output, display_input, explanation, sort_order) VALUES ('java-sliding-window-max-deque', FALSE, '3 1
-5 2 -1', '-5 2 -1', 'nums=[-5,2,-1], k=1', 'Window size 1 returns elements.', 2);
INSERT INTO public.test_cases (question_id, is_hidden, stdin, expected_output, display_input, explanation, sort_order) VALUES ('java-sliding-window-max-deque', TRUE, '0 0', 'EMPTY', '', '', 3);
INSERT INTO public.test_cases (question_id, is_hidden, stdin, expected_output, display_input, explanation, sort_order) VALUES ('java-sliding-window-max-deque', TRUE, '1 1
9', '9', '', '', 4);
INSERT INTO public.test_cases (question_id, is_hidden, stdin, expected_output, display_input, explanation, sort_order) VALUES ('java-sliding-window-max-deque', TRUE, '4 4
2 7 1 4', '7', '', '', 5);
INSERT INTO public.test_cases (question_id, is_hidden, stdin, expected_output, display_input, explanation, sort_order) VALUES ('java-sliding-window-max-deque', TRUE, '5 2
9 7 5 3 1', '9 7 5 3', '', '', 6);
INSERT INTO public.test_cases (question_id, is_hidden, stdin, expected_output, display_input, explanation, sort_order) VALUES ('java-sliding-window-max-deque', TRUE, '5 3
-7 -8 -1 -5 -2', '-1 -1 -1', '', '', 7);
INSERT INTO public.questions (id, language_id, topic_id, title, slug, difficulty, marks, description, input_format, output_format, constraints, sample_input, sample_output, sample_explanation, function_signature, starter_code, starter_codes, locked_header, locked_footer, driver_mode, hints, is_published) VALUES ('java-sort-words-frequency', 'java', 'java-collections-framework', 'Sort Words by Frequency', 'java-sort-words-frequency', 'Medium', 10, 'Given a `List<String> words`, return a `List<String>` of unique words sorted by descending frequency. If two words have the same frequency, sort them in ascending alphabetical order.', 'Line 1: n
Line 2: n lowercase words', 'Sorted unique words separated by spaces, or EMPTY.', '0 <= n <= 10^4', '6
i love coding i love java', 'i love coding java', 'i(2) and love(2) come first alphabetically, then coding(1) and java(1).', 'public static List<String> sortWordsByFrequency(List<String> words)', '    public static List<String> sortWordsByFrequency(List<String> words) {
        // Write your code here
        return new ArrayList<>();
    }', '{}'::jsonb, 'import java.util.*;

class Solution {', '}

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.hasNextInt() ? sc.nextInt() : 0;
        List<String> words = new ArrayList<>();
        for (int i = 0; i < n; i++) words.add(sc.next());
        List<String> res = Solution.sortWordsByFrequency(words);
        if (res.isEmpty()) System.out.println("EMPTY");
        else System.out.println(String.join(" ", res));
    }
}', 'function', '["Count with HashMap<String, Integer>, sort keys using Collections.sort with a Comparator comparing freq desc then String.compareTo."]'::jsonb, TRUE) ON CONFLICT (id) DO UPDATE SET title = EXCLUDED.title, difficulty = EXCLUDED.difficulty, marks = EXCLUDED.marks, description = EXCLUDED.description, starter_code = EXCLUDED.starter_code, locked_header = EXCLUDED.locked_header, locked_footer = EXCLUDED.locked_footer;
INSERT INTO public.question_solutions (question_id, reference_solution, server_driver_template) VALUES ('java-sort-words-frequency', '    public static List<String> sortWordsByFrequency(List<String> words) {
        if (words == null || words.isEmpty()) return new ArrayList<>();
        Map<String, Integer> freq = new HashMap<>();
        for (String w : words) freq.put(w, freq.getOrDefault(w, 0) + 1);
        List<String> unique = new ArrayList<>(freq.keySet());
        unique.sort((a, b) -> {
            int cmp = Integer.compare(freq.get(b), freq.get(a));
            return cmp != 0 ? cmp : a.compareTo(b);
        });
        return unique;
    }', 'import java.util.*;

class Solution {
{{STUDENT_CODE}}
}

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.hasNextInt() ? sc.nextInt() : 0;
        List<String> words = new ArrayList<>();
        for (int i = 0; i < n; i++) words.add(sc.next());
        List<String> res = Solution.sortWordsByFrequency(words);
        if (res.isEmpty()) System.out.println("EMPTY");
        else System.out.println(String.join(" ", res));
    }
}') ON CONFLICT (question_id) DO UPDATE SET reference_solution = EXCLUDED.reference_solution, server_driver_template = EXCLUDED.server_driver_template;
DELETE FROM public.test_cases WHERE question_id = 'java-sort-words-frequency';
INSERT INTO public.test_cases (question_id, is_hidden, stdin, expected_output, display_input, explanation, sort_order) VALUES ('java-sort-words-frequency', FALSE, '6
i love coding i love java', 'i love coding java', '["i","love","coding","i","love","java"]', 'Sorted by freq desc then lexicographical.', 1);
INSERT INTO public.test_cases (question_id, is_hidden, stdin, expected_output, display_input, explanation, sort_order) VALUES ('java-sort-words-frequency', FALSE, '4
zebra apple apple banana', 'apple banana zebra', '["zebra","apple","apple","banana"]', 'apple(2), banana(1), zebra(1).', 2);
INSERT INTO public.test_cases (question_id, is_hidden, stdin, expected_output, display_input, explanation, sort_order) VALUES ('java-sort-words-frequency', TRUE, '0', 'EMPTY', '', '', 3);
INSERT INTO public.test_cases (question_id, is_hidden, stdin, expected_output, display_input, explanation, sort_order) VALUES ('java-sort-words-frequency', TRUE, '3
a a a', 'a', '', '', 4);
INSERT INTO public.test_cases (question_id, is_hidden, stdin, expected_output, display_input, explanation, sort_order) VALUES ('java-sort-words-frequency', TRUE, '4
dog cat bat ant', 'ant bat cat dog', '', '', 5);
INSERT INTO public.test_cases (question_id, is_hidden, stdin, expected_output, display_input, explanation, sort_order) VALUES ('java-sort-words-frequency', TRUE, '5
beta alpha beta gamma alpha', 'alpha beta gamma', '', '', 6);
INSERT INTO public.test_cases (question_id, is_hidden, stdin, expected_output, display_input, explanation, sort_order) VALUES ('java-sort-words-frequency', TRUE, '6
x y z z y z', 'z y x', '', '', 7);
INSERT INTO public.questions (id, language_id, topic_id, title, slug, difficulty, marks, description, input_format, output_format, constraints, sample_input, sample_output, sample_explanation, function_signature, starter_code, starter_codes, locked_header, locked_footer, driver_mode, hints, is_published) VALUES ('java-loop-digit-sum', 'java', 'java-loops', 'Digital Root (Repeated Digit Sum)', 'java-loop-digit-sum', 'Easy', 5, 'Given a non-negative integer n, repeatedly sum its digits until the result has only one digit, and return that single-digit result.', 'Single integer n.', 'Single integer representing the digital root.', '0 <= n <= 10^9', '9875', '2', '9+8+7+5 = 29 -> 2+9 = 11 -> 1+1 = 2.', 'public static int digitalRoot(int n)', '    public static int digitalRoot(int n) {
        // Write your code here
        return 0;
    }', '{}'::jsonb, 'import java.util.*;

class Solution {', '}

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.hasNextInt() ? sc.nextInt() : 0;
        System.out.println(Solution.digitalRoot(n));
    }
}', 'function', '["Use nested while loops: outer loop while n >= 10, inner loop extracts digits with n % 10."]'::jsonb, TRUE) ON CONFLICT (id) DO UPDATE SET title = EXCLUDED.title, difficulty = EXCLUDED.difficulty, marks = EXCLUDED.marks, description = EXCLUDED.description, starter_code = EXCLUDED.starter_code, locked_header = EXCLUDED.locked_header, locked_footer = EXCLUDED.locked_footer;
INSERT INTO public.question_solutions (question_id, reference_solution, server_driver_template) VALUES ('java-loop-digit-sum', '    public static int digitalRoot(int n) {
        while (n >= 10) {
            int sum = 0;
            while (n > 0) {
                sum += n % 10;
                n /= 10;
            }
            n = sum;
        }
        return n;
    }', 'import java.util.*;

class Solution {
{{STUDENT_CODE}}
}

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.hasNextInt() ? sc.nextInt() : 0;
        System.out.println(Solution.digitalRoot(n));
    }
}') ON CONFLICT (question_id) DO UPDATE SET reference_solution = EXCLUDED.reference_solution, server_driver_template = EXCLUDED.server_driver_template;
DELETE FROM public.test_cases WHERE question_id = 'java-loop-digit-sum';
INSERT INTO public.test_cases (question_id, is_hidden, stdin, expected_output, display_input, explanation, sort_order) VALUES ('java-loop-digit-sum', FALSE, '9875', '2', 'n = 9875', '9+8+7+5=29 -> 2+9=11 -> 1+1=2', 1);
INSERT INTO public.test_cases (question_id, is_hidden, stdin, expected_output, display_input, explanation, sort_order) VALUES ('java-loop-digit-sum', FALSE, '0', '0', 'n = 0', '0 already has one digit.', 2);
INSERT INTO public.test_cases (question_id, is_hidden, stdin, expected_output, display_input, explanation, sort_order) VALUES ('java-loop-digit-sum', TRUE, '9', '9', '', '', 3);
INSERT INTO public.test_cases (question_id, is_hidden, stdin, expected_output, display_input, explanation, sort_order) VALUES ('java-loop-digit-sum', TRUE, '10', '1', '', '', 4);
INSERT INTO public.test_cases (question_id, is_hidden, stdin, expected_output, display_input, explanation, sort_order) VALUES ('java-loop-digit-sum', TRUE, '999999999', '9', '', '', 5);
INSERT INTO public.test_cases (question_id, is_hidden, stdin, expected_output, display_input, explanation, sort_order) VALUES ('java-loop-digit-sum', TRUE, '123456', '3', '', '', 6);
INSERT INTO public.test_cases (question_id, is_hidden, stdin, expected_output, display_input, explanation, sort_order) VALUES ('java-loop-digit-sum', TRUE, '19', '1', '', '', 7);
INSERT INTO public.questions (id, language_id, topic_id, title, slug, difficulty, marks, description, input_format, output_format, constraints, sample_input, sample_output, sample_explanation, function_signature, starter_code, starter_codes, locked_header, locked_footer, driver_mode, hints, is_published) VALUES ('java-gcd-lcm-methods', 'java', 'java-functions', 'GCD and LCM Using Methods', 'java-gcd-lcm-methods', 'Easy', 5, 'Implement `gcdAndLcm(int a, int b)` returning a 2-element `int[]` where index 0 is the Greatest Common Divisor (GCD) and index 1 is the Least Common Multiple (LCM) of two positive integers a and b.', 'Two positive integers a and b separated by space.', 'Two integers: GCD LCM.', '1 <= a, b <= 10^4', '12 18', '6 36', 'GCD(12, 18) = 6 and LCM(12, 18) = (12 * 18) / 6 = 36.', 'public static int[] gcdAndLcm(int a, int b)', '    public static int[] gcdAndLcm(int a, int b) {
        // Write your code here
        return new int[]{0, 0};
    }', '{}'::jsonb, 'import java.util.*;

class Solution {', '}

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int a = sc.nextInt();
        int b = sc.nextInt();
        int[] ans = Solution.gcdAndLcm(a, b);
        System.out.println(ans[0] + " " + ans[1]);
    }
}', 'function', '["Compute GCD with Euclidean algorithm: while (b != 0) { int t = a % b; a = b; b = t; }","Compute LCM safely as (a / gcd) * b."]'::jsonb, TRUE) ON CONFLICT (id) DO UPDATE SET title = EXCLUDED.title, difficulty = EXCLUDED.difficulty, marks = EXCLUDED.marks, description = EXCLUDED.description, starter_code = EXCLUDED.starter_code, locked_header = EXCLUDED.locked_header, locked_footer = EXCLUDED.locked_footer;
INSERT INTO public.question_solutions (question_id, reference_solution, server_driver_template) VALUES ('java-gcd-lcm-methods', '    public static int[] gcdAndLcm(int a, int b) {
        int x = a, y = b;
        while (y != 0) {
            int t = x % y;
            x = y;
            y = t;
        }
        int gcd = x;
        int lcm = (a / gcd) * b;
        return new int[]{gcd, lcm};
    }', 'import java.util.*;

class Solution {
{{STUDENT_CODE}}
}

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int a = sc.nextInt();
        int b = sc.nextInt();
        int[] ans = Solution.gcdAndLcm(a, b);
        System.out.println(ans[0] + " " + ans[1]);
    }
}') ON CONFLICT (question_id) DO UPDATE SET reference_solution = EXCLUDED.reference_solution, server_driver_template = EXCLUDED.server_driver_template;
DELETE FROM public.test_cases WHERE question_id = 'java-gcd-lcm-methods';
INSERT INTO public.test_cases (question_id, is_hidden, stdin, expected_output, display_input, explanation, sort_order) VALUES ('java-gcd-lcm-methods', FALSE, '12 18', '6 36', 'a = 12, b = 18', 'GCD=6, LCM=36', 1);
INSERT INTO public.test_cases (question_id, is_hidden, stdin, expected_output, display_input, explanation, sort_order) VALUES ('java-gcd-lcm-methods', FALSE, '7 13', '1 91', 'a = 7, b = 13', 'Coprime numbers have GCD 1.', 2);
INSERT INTO public.test_cases (question_id, is_hidden, stdin, expected_output, display_input, explanation, sort_order) VALUES ('java-gcd-lcm-methods', TRUE, '1 1', '1 1', '', '', 3);
INSERT INTO public.test_cases (question_id, is_hidden, stdin, expected_output, display_input, explanation, sort_order) VALUES ('java-gcd-lcm-methods', TRUE, '24 36', '12 72', '', '', 4);
INSERT INTO public.test_cases (question_id, is_hidden, stdin, expected_output, display_input, explanation, sort_order) VALUES ('java-gcd-lcm-methods', TRUE, '100 25', '25 100', '', '', 5);
INSERT INTO public.test_cases (question_id, is_hidden, stdin, expected_output, display_input, explanation, sort_order) VALUES ('java-gcd-lcm-methods', TRUE, '17 19', '1 323', '', '', 6);
INSERT INTO public.test_cases (question_id, is_hidden, stdin, expected_output, display_input, explanation, sort_order) VALUES ('java-gcd-lcm-methods', TRUE, '48 180', '12 720', '', '', 7);
INSERT INTO public.questions (id, language_id, topic_id, title, slug, difficulty, marks, description, input_format, output_format, constraints, sample_input, sample_output, sample_explanation, function_signature, starter_code, starter_codes, locked_header, locked_footer, driver_mode, hints, is_published) VALUES ('java-merge-sorted-arrays', 'java', 'java-arrays', 'Merge Two Sorted Arrays', 'java-merge-sorted-arrays', 'Easy', 5, 'Given two non-decreasing sorted integer arrays `a` and `b`, return a single sorted `int[]` containing all elements from both arrays (preserving duplicates).', 'Line 1: n (size of a)
Line 2: n integers (if n > 0)
Line 3: m (size of b)
Line 4: m integers (if m > 0)', 'Merged sorted elements separated by spaces, or EMPTY if both arrays are empty.', '0 <= n, m <= 10^4, -10^5 <= values <= 10^5', '3
1 3 5
3
2 4 6', '1 2 3 4 5 6', 'Interleave elements using two index pointers i and j.', 'public static int[] mergeSortedArrays(int[] a, int[] b)', '    public static int[] mergeSortedArrays(int[] a, int[] b) {
        // Write your code here
        return new int[0];
    }', '{}'::jsonb, 'import java.util.*;

class Solution {', '}

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.hasNextInt() ? sc.nextInt() : 0;
        int[] a = new int[n];
        for (int i = 0; i < n; i++) a[i] = sc.nextInt();
        int m = sc.hasNextInt() ? sc.nextInt() : 0;
        int[] b = new int[m];
        for (int i = 0; i < m; i++) b[i] = sc.nextInt();
        int[] res = Solution.mergeSortedArrays(a, b);
        if (res.length == 0) System.out.println("EMPTY");
        else {
            StringBuilder sb = new StringBuilder();
            for (int i = 0; i < res.length; i++) sb.append(i > 0 ? " " : "").append(res[i]);
            System.out.println(sb.toString());
        }
    }
}', 'function', '["Compare a[i] and b[j] while both pointers are within bounds, then copy remaining elements."]'::jsonb, TRUE) ON CONFLICT (id) DO UPDATE SET title = EXCLUDED.title, difficulty = EXCLUDED.difficulty, marks = EXCLUDED.marks, description = EXCLUDED.description, starter_code = EXCLUDED.starter_code, locked_header = EXCLUDED.locked_header, locked_footer = EXCLUDED.locked_footer;
INSERT INTO public.question_solutions (question_id, reference_solution, server_driver_template) VALUES ('java-merge-sorted-arrays', '    public static int[] mergeSortedArrays(int[] a, int[] b) {
        int[] res = new int[a.length + b.length];
        int i = 0, j = 0, k = 0;
        while (i < a.length && j < b.length) {
            if (a[i] <= b[j]) res[k++] = a[i++];
            else res[k++] = b[j++];
        }
        while (i < a.length) res[k++] = a[i++];
        while (j < b.length) res[k++] = b[j++];
        return res;
    }', 'import java.util.*;

class Solution {
{{STUDENT_CODE}}
}

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.hasNextInt() ? sc.nextInt() : 0;
        int[] a = new int[n];
        for (int i = 0; i < n; i++) a[i] = sc.nextInt();
        int m = sc.hasNextInt() ? sc.nextInt() : 0;
        int[] b = new int[m];
        for (int i = 0; i < m; i++) b[i] = sc.nextInt();
        int[] res = Solution.mergeSortedArrays(a, b);
        if (res.length == 0) System.out.println("EMPTY");
        else {
            StringBuilder sb = new StringBuilder();
            for (int i = 0; i < res.length; i++) sb.append(i > 0 ? " " : "").append(res[i]);
            System.out.println(sb.toString());
        }
    }
}') ON CONFLICT (question_id) DO UPDATE SET reference_solution = EXCLUDED.reference_solution, server_driver_template = EXCLUDED.server_driver_template;
DELETE FROM public.test_cases WHERE question_id = 'java-merge-sorted-arrays';
INSERT INTO public.test_cases (question_id, is_hidden, stdin, expected_output, display_input, explanation, sort_order) VALUES ('java-merge-sorted-arrays', FALSE, '3
1 3 5
3
2 4 6', '1 2 3 4 5 6', 'a=[1,3,5], b=[2,4,6]', 'Sorted merge.', 1);
INSERT INTO public.test_cases (question_id, is_hidden, stdin, expected_output, display_input, explanation, sort_order) VALUES ('java-merge-sorted-arrays', FALSE, '2
-5 2
3
-3 0 2', '-5 -3 0 2 2', 'a=[-5,2], b=[-3,0,2]', 'Handles negatives and duplicates.', 2);
INSERT INTO public.test_cases (question_id, is_hidden, stdin, expected_output, display_input, explanation, sort_order) VALUES ('java-merge-sorted-arrays', TRUE, '0
0', 'EMPTY', '', '', 3);
INSERT INTO public.test_cases (question_id, is_hidden, stdin, expected_output, display_input, explanation, sort_order) VALUES ('java-merge-sorted-arrays', TRUE, '0
3
-2 0 4', '-2 0 4', '', '', 4);
INSERT INTO public.test_cases (question_id, is_hidden, stdin, expected_output, display_input, explanation, sort_order) VALUES ('java-merge-sorted-arrays', TRUE, '3
1 1 1
2
1 1', '1 1 1 1 1', '', '', 5);
INSERT INTO public.test_cases (question_id, is_hidden, stdin, expected_output, display_input, explanation, sort_order) VALUES ('java-merge-sorted-arrays', TRUE, '4
-10 -5 0 10
2
-7 20', '-10 -7 -5 0 10 20', '', '', 6);
INSERT INTO public.test_cases (question_id, is_hidden, stdin, expected_output, display_input, explanation, sort_order) VALUES ('java-merge-sorted-arrays', TRUE, '1
100
1
5', '5 100', '', '', 7);
INSERT INTO public.questions (id, language_id, topic_id, title, slug, difficulty, marks, description, input_format, output_format, constraints, sample_input, sample_output, sample_explanation, function_signature, starter_code, starter_codes, locked_header, locked_footer, driver_mode, hints, is_published) VALUES ('java-reverse-string-fn', 'java', 'java-strings', 'Reverse a String', 'java-reverse-string-fn', 'Easy', 5, 'Implement `reverseString(String s)` to return the reversed version of the given string without printing directly inside the method.', 'A single line string s (possibly empty).', 'Reversed string (or EMPTY if length is 0).', '0 <= s.length() <= 10^4', 'Chitkara', 'araktihC', 'Reverse characters from right to left.', 'public static String reverseString(String s)', '    public static String reverseString(String s) {
        // Write your code here
        return "";
    }', '{}'::jsonb, 'import java.util.*;

class Solution {', '}

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        String s = sc.hasNextLine() ? sc.nextLine() : "";
        String res = Solution.reverseString(s);
        System.out.println(res.isEmpty() ? "EMPTY" : res);
    }
}', 'function', '["Convert to char[] and swap with two pointers, or use StringBuilder."]'::jsonb, TRUE) ON CONFLICT (id) DO UPDATE SET title = EXCLUDED.title, difficulty = EXCLUDED.difficulty, marks = EXCLUDED.marks, description = EXCLUDED.description, starter_code = EXCLUDED.starter_code, locked_header = EXCLUDED.locked_header, locked_footer = EXCLUDED.locked_footer;
INSERT INTO public.question_solutions (question_id, reference_solution, server_driver_template) VALUES ('java-reverse-string-fn', '    public static String reverseString(String s) {
        if (s == null) return "";
        return new StringBuilder(s).reverse().toString();
    }', 'import java.util.*;

class Solution {
{{STUDENT_CODE}}
}

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        String s = sc.hasNextLine() ? sc.nextLine() : "";
        String res = Solution.reverseString(s);
        System.out.println(res.isEmpty() ? "EMPTY" : res);
    }
}') ON CONFLICT (question_id) DO UPDATE SET reference_solution = EXCLUDED.reference_solution, server_driver_template = EXCLUDED.server_driver_template;
DELETE FROM public.test_cases WHERE question_id = 'java-reverse-string-fn';
INSERT INTO public.test_cases (question_id, is_hidden, stdin, expected_output, display_input, explanation, sort_order) VALUES ('java-reverse-string-fn', FALSE, 'Chitkara', 'araktihC', '"Chitkara"', 'Reverses all characters.', 1);
INSERT INTO public.test_cases (question_id, is_hidden, stdin, expected_output, display_input, explanation, sort_order) VALUES ('java-reverse-string-fn', FALSE, 'Java 17', '71 avaJ', '"Java 17"', 'Spaces and digits are preserved in reverse order.', 2);
INSERT INTO public.test_cases (question_id, is_hidden, stdin, expected_output, display_input, explanation, sort_order) VALUES ('java-reverse-string-fn', TRUE, '', 'EMPTY', '', '', 3);
INSERT INTO public.test_cases (question_id, is_hidden, stdin, expected_output, display_input, explanation, sort_order) VALUES ('java-reverse-string-fn', TRUE, 'a', 'a', '', '', 4);
INSERT INTO public.test_cases (question_id, is_hidden, stdin, expected_output, display_input, explanation, sort_order) VALUES ('java-reverse-string-fn', TRUE, 'madam', 'madam', '', '', 5);
INSERT INTO public.test_cases (question_id, is_hidden, stdin, expected_output, display_input, explanation, sort_order) VALUES ('java-reverse-string-fn', TRUE, '12345!', '!54321', '', '', 6);
INSERT INTO public.test_cases (question_id, is_hidden, stdin, expected_output, display_input, explanation, sort_order) VALUES ('java-reverse-string-fn', TRUE, 'CodeForge Exam', 'maxE egroFedoC', '', '', 7);
INSERT INTO public.questions (id, language_id, topic_id, title, slug, difficulty, marks, description, input_format, output_format, constraints, sample_input, sample_output, sample_explanation, function_signature, starter_code, starter_codes, locked_header, locked_footer, driver_mode, hints, is_published) VALUES ('java-check-palindrome', 'java', 'java-strings', 'Check Palindrome', 'java-check-palindrome', 'Easy', 5, 'Implement `isPalindrome(String s)` to determine whether string `s` is a palindrome after converting uppercase letters to lowercase and ignoring all non-alphanumeric characters.', 'A single line string s.', 'true or false', '0 <= s.length() <= 10^4', 'A man, a plan, a canal: Panama', 'true', 'Cleaned string is ''amanaplanacanalpanama'', which reads identically forward and backward.', 'public static boolean isPalindrome(String s)', '    public static boolean isPalindrome(String s) {
        // Write your code here
        return false;
    }', '{}'::jsonb, 'import java.util.*;

class Solution {', '}

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        String s = sc.hasNextLine() ? sc.nextLine() : "";
        System.out.println(Solution.isPalindrome(s));
    }
}', 'function', '["Use two pointers left and right with Character.isLetterOrDigit() and Character.toLowerCase()."]'::jsonb, TRUE) ON CONFLICT (id) DO UPDATE SET title = EXCLUDED.title, difficulty = EXCLUDED.difficulty, marks = EXCLUDED.marks, description = EXCLUDED.description, starter_code = EXCLUDED.starter_code, locked_header = EXCLUDED.locked_header, locked_footer = EXCLUDED.locked_footer;
INSERT INTO public.question_solutions (question_id, reference_solution, server_driver_template) VALUES ('java-check-palindrome', '    public static boolean isPalindrome(String s) {
        if (s == null) return true;
        int l = 0, r = s.length() - 1;
        while (l < r) {
            while (l < r && !Character.isLetterOrDigit(s.charAt(l))) l++;
            while (l < r && !Character.isLetterOrDigit(s.charAt(r))) r--;
            if (Character.toLowerCase(s.charAt(l)) != Character.toLowerCase(s.charAt(r))) {
                return false;
            }
            l++;
            r--;
        }
        return true;
    }', 'import java.util.*;

class Solution {
{{STUDENT_CODE}}
}

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        String s = sc.hasNextLine() ? sc.nextLine() : "";
        System.out.println(Solution.isPalindrome(s));
    }
}') ON CONFLICT (question_id) DO UPDATE SET reference_solution = EXCLUDED.reference_solution, server_driver_template = EXCLUDED.server_driver_template;
DELETE FROM public.test_cases WHERE question_id = 'java-check-palindrome';
INSERT INTO public.test_cases (question_id, is_hidden, stdin, expected_output, display_input, explanation, sort_order) VALUES ('java-check-palindrome', FALSE, 'A man, a plan, a canal: Panama', 'true', '"A man, a plan, a canal: Panama"', 'Ignores punctuation and case.', 1);
INSERT INTO public.test_cases (question_id, is_hidden, stdin, expected_output, display_input, explanation, sort_order) VALUES ('java-check-palindrome', FALSE, 'CodeForge', 'false', '"CodeForge"', 'Not a palindrome.', 2);
INSERT INTO public.test_cases (question_id, is_hidden, stdin, expected_output, display_input, explanation, sort_order) VALUES ('java-check-palindrome', TRUE, '', 'true', '', '', 3);
INSERT INTO public.test_cases (question_id, is_hidden, stdin, expected_output, display_input, explanation, sort_order) VALUES ('java-check-palindrome', TRUE, 'RaceCar', 'true', '', '', 4);
INSERT INTO public.test_cases (question_id, is_hidden, stdin, expected_output, display_input, explanation, sort_order) VALUES ('java-check-palindrome', TRUE, '0P', 'false', '', '', 5);
INSERT INTO public.test_cases (question_id, is_hidden, stdin, expected_output, display_input, explanation, sort_order) VALUES ('java-check-palindrome', TRUE, '12321', 'true', '', '', 6);
INSERT INTO public.test_cases (question_id, is_hidden, stdin, expected_output, display_input, explanation, sort_order) VALUES ('java-check-palindrome', TRUE, 'Was it a car or a cat I saw?', 'true', '', '', 7);
INSERT INTO public.questions (id, language_id, topic_id, title, slug, difficulty, marks, description, input_format, output_format, constraints, sample_input, sample_output, sample_explanation, function_signature, starter_code, starter_codes, locked_header, locked_footer, driver_mode, hints, is_published) VALUES ('java-first-non-repeating-char', 'java', 'java-strings', 'First Non-Repeating Character', 'java-first-non-repeating-char', 'Medium', 5, 'Given a string `s`, return the first character that appears exactly once in `s`. If every character repeats or the string is empty, return `''_''`.', 'A single line string s.', 'A single character (or _ if none exists).', '0 <= s.length() <= 10^5', 'swiss', 'w', '''s'' repeats 3 times; ''w'' appears once and comes before ''i''.', 'public static char firstNonRepeatingChar(String s)', '    public static char firstNonRepeatingChar(String s) {
        // Write your code here
        return ''_'';
    }', '{}'::jsonb, 'import java.util.*;

class Solution {', '}

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        String s = sc.hasNextLine() ? sc.nextLine() : "";
        System.out.println(Solution.firstNonRepeatingChar(s));
    }
}', 'function', '["Count frequencies in a LinkedHashMap<Character, Integer> or int[256] array, then scan s from index 0."]'::jsonb, TRUE) ON CONFLICT (id) DO UPDATE SET title = EXCLUDED.title, difficulty = EXCLUDED.difficulty, marks = EXCLUDED.marks, description = EXCLUDED.description, starter_code = EXCLUDED.starter_code, locked_header = EXCLUDED.locked_header, locked_footer = EXCLUDED.locked_footer;
INSERT INTO public.question_solutions (question_id, reference_solution, server_driver_template) VALUES ('java-first-non-repeating-char', '    public static char firstNonRepeatingChar(String s) {
        if (s == null || s.isEmpty()) return ''_'';
        Map<Character, Integer> freq = new HashMap<>();
        for (char c : s.toCharArray()) freq.put(c, freq.getOrDefault(c, 0) + 1);
        for (char c : s.toCharArray()) {
            if (freq.get(c) == 1) return c;
        }
        return ''_'';
    }', 'import java.util.*;

class Solution {
{{STUDENT_CODE}}
}

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        String s = sc.hasNextLine() ? sc.nextLine() : "";
        System.out.println(Solution.firstNonRepeatingChar(s));
    }
}') ON CONFLICT (question_id) DO UPDATE SET reference_solution = EXCLUDED.reference_solution, server_driver_template = EXCLUDED.server_driver_template;
DELETE FROM public.test_cases WHERE question_id = 'java-first-non-repeating-char';
INSERT INTO public.test_cases (question_id, is_hidden, stdin, expected_output, display_input, explanation, sort_order) VALUES ('java-first-non-repeating-char', FALSE, 'swiss', 'w', '"swiss"', '''w'' is the first unique character.', 1);
INSERT INTO public.test_cases (question_id, is_hidden, stdin, expected_output, display_input, explanation, sort_order) VALUES ('java-first-non-repeating-char', FALSE, 'aabbcc', '_', '"aabbcc"', 'No non-repeating character exists.', 2);
INSERT INTO public.test_cases (question_id, is_hidden, stdin, expected_output, display_input, explanation, sort_order) VALUES ('java-first-non-repeating-char', TRUE, '', '_', '', '', 3);
INSERT INTO public.test_cases (question_id, is_hidden, stdin, expected_output, display_input, explanation, sort_order) VALUES ('java-first-non-repeating-char', TRUE, 'z', 'z', '', '', 4);
INSERT INTO public.test_cases (question_id, is_hidden, stdin, expected_output, display_input, explanation, sort_order) VALUES ('java-first-non-repeating-char', TRUE, 'leetcode', 'l', '', '', 5);
INSERT INTO public.test_cases (question_id, is_hidden, stdin, expected_output, display_input, explanation, sort_order) VALUES ('java-first-non-repeating-char', TRUE, 'loveleetcode', 'v', '', '', 6);
INSERT INTO public.test_cases (question_id, is_hidden, stdin, expected_output, display_input, explanation, sort_order) VALUES ('java-first-non-repeating-char', TRUE, 'xxyyzz', '_', '', '', 7);
INSERT INTO public.questions (id, language_id, topic_id, title, slug, difficulty, marks, description, input_format, output_format, constraints, sample_input, sample_output, sample_explanation, function_signature, starter_code, starter_codes, locked_header, locked_footer, driver_mode, hints, is_published) VALUES ('java-binary-search', 'java', 'java-searching', 'Binary Search in Sorted Array', 'java-binary-search', 'Easy', 5, 'Given a strictly ascending sorted array `arr` and an integer `target`, implement binary search to return the 0-based index of `target`, or `-1` if not found.', 'Line 1: n target
Line 2: n sorted integers', '0-based index or -1.', '0 <= n <= 10^5, O(log n) expected.', '6 15
2 5 8 15 23 40', '3', '15 is located at index 3.', 'public static int binarySearch(int[] arr, int target)', '    public static int binarySearch(int[] arr, int target) {
        // Write your code here
        return -1;
    }', '{}'::jsonb, 'import java.util.*;

class Solution {', '}

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();
        int target = sc.nextInt();
        int[] arr = new int[n];
        for (int i = 0; i < n; i++) arr[i] = sc.nextInt();
        System.out.println(Solution.binarySearch(arr, target));
    }
}', 'function', '["Use mid = low + (high - low) / 2 to avoid integer overflow."]'::jsonb, TRUE) ON CONFLICT (id) DO UPDATE SET title = EXCLUDED.title, difficulty = EXCLUDED.difficulty, marks = EXCLUDED.marks, description = EXCLUDED.description, starter_code = EXCLUDED.starter_code, locked_header = EXCLUDED.locked_header, locked_footer = EXCLUDED.locked_footer;
INSERT INTO public.question_solutions (question_id, reference_solution, server_driver_template) VALUES ('java-binary-search', '    public static int binarySearch(int[] arr, int target) {
        int low = 0, high = arr.length - 1;
        while (low <= high) {
            int mid = low + (high - low) / 2;
            if (arr[mid] == target) return mid;
            if (arr[mid] < target) low = mid + 1;
            else high = mid - 1;
        }
        return -1;
    }', 'import java.util.*;

class Solution {
{{STUDENT_CODE}}
}

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();
        int target = sc.nextInt();
        int[] arr = new int[n];
        for (int i = 0; i < n; i++) arr[i] = sc.nextInt();
        System.out.println(Solution.binarySearch(arr, target));
    }
}') ON CONFLICT (question_id) DO UPDATE SET reference_solution = EXCLUDED.reference_solution, server_driver_template = EXCLUDED.server_driver_template;
DELETE FROM public.test_cases WHERE question_id = 'java-binary-search';
INSERT INTO public.test_cases (question_id, is_hidden, stdin, expected_output, display_input, explanation, sort_order) VALUES ('java-binary-search', FALSE, '6 15
2 5 8 15 23 40', '3', 'arr=[2,5,8,15,23,40], target=15', 'Found at index 3.', 1);
INSERT INTO public.test_cases (question_id, is_hidden, stdin, expected_output, display_input, explanation, sort_order) VALUES ('java-binary-search', FALSE, '4 10
1 3 5 7', '-1', 'arr=[1,3,5,7], target=10', 'Target absent.', 2);
INSERT INTO public.test_cases (question_id, is_hidden, stdin, expected_output, display_input, explanation, sort_order) VALUES ('java-binary-search', TRUE, '0 5', '-1', '', '', 3);
INSERT INTO public.test_cases (question_id, is_hidden, stdin, expected_output, display_input, explanation, sort_order) VALUES ('java-binary-search', TRUE, '1 7
7', '0', '', '', 4);
INSERT INTO public.test_cases (question_id, is_hidden, stdin, expected_output, display_input, explanation, sort_order) VALUES ('java-binary-search', TRUE, '5 -3
-10 -3 0 4 9', '1', '', '', 5);
INSERT INTO public.test_cases (question_id, is_hidden, stdin, expected_output, display_input, explanation, sort_order) VALUES ('java-binary-search', TRUE, '5 9
-10 -3 0 4 9', '4', '', '', 6);
INSERT INTO public.test_cases (question_id, is_hidden, stdin, expected_output, display_input, explanation, sort_order) VALUES ('java-binary-search', TRUE, '5 -11
-10 -3 0 4 9', '-1', '', '', 7);
INSERT INTO public.questions (id, language_id, topic_id, title, slug, difficulty, marks, description, input_format, output_format, constraints, sample_input, sample_output, sample_explanation, function_signature, starter_code, starter_codes, locked_header, locked_footer, driver_mode, hints, is_published) VALUES ('java-bubble-sort-swaps', 'java', 'java-sorting', 'Sort Array and Count Swaps', 'java-bubble-sort-swaps', 'Easy', 5, 'Sort the array `arr` in ascending order using Bubble Sort and return the total number of adjacent swaps performed.', 'Line 1: n
Line 2: n integers', 'Total swap count.', '0 <= n <= 1000', '4
4 3 1 2', '5', 'Inversions (4,3), (4,1), (4,2), (3,1), (3,2) result in 5 swaps.', 'public static int countBubbleSwaps(int[] arr)', '    public static int countBubbleSwaps(int[] arr) {
        // Write your code here
        return 0;
    }', '{}'::jsonb, 'import java.util.*;

class Solution {', '}

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.hasNextInt() ? sc.nextInt() : 0;
        int[] arr = new int[n];
        for (int i = 0; i < n; i++) arr[i] = sc.nextInt();
        System.out.println(Solution.countBubbleSwaps(arr));
    }
}', 'function', '["Increment swap counter whenever arr[j] > arr[j + 1] and swap them."]'::jsonb, TRUE) ON CONFLICT (id) DO UPDATE SET title = EXCLUDED.title, difficulty = EXCLUDED.difficulty, marks = EXCLUDED.marks, description = EXCLUDED.description, starter_code = EXCLUDED.starter_code, locked_header = EXCLUDED.locked_header, locked_footer = EXCLUDED.locked_footer;
INSERT INTO public.question_solutions (question_id, reference_solution, server_driver_template) VALUES ('java-bubble-sort-swaps', '    public static int countBubbleSwaps(int[] arr) {
        int swaps = 0;
        int n = arr.length;
        for (int i = 0; i < n - 1; i++) {
            for (int j = 0; j < n - 1 - i; j++) {
                if (arr[j] > arr[j + 1]) {
                    int tmp = arr[j];
                    arr[j] = arr[j + 1];
                    arr[j + 1] = tmp;
                    swaps++;
                }
            }
        }
        return swaps;
    }', 'import java.util.*;

class Solution {
{{STUDENT_CODE}}
}

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.hasNextInt() ? sc.nextInt() : 0;
        int[] arr = new int[n];
        for (int i = 0; i < n; i++) arr[i] = sc.nextInt();
        System.out.println(Solution.countBubbleSwaps(arr));
    }
}') ON CONFLICT (question_id) DO UPDATE SET reference_solution = EXCLUDED.reference_solution, server_driver_template = EXCLUDED.server_driver_template;
DELETE FROM public.test_cases WHERE question_id = 'java-bubble-sort-swaps';
INSERT INTO public.test_cases (question_id, is_hidden, stdin, expected_output, display_input, explanation, sort_order) VALUES ('java-bubble-sort-swaps', FALSE, '4
4 3 1 2', '5', 'arr=[4,3,1,2]', '5 swaps needed.', 1);
INSERT INTO public.test_cases (question_id, is_hidden, stdin, expected_output, display_input, explanation, sort_order) VALUES ('java-bubble-sort-swaps', FALSE, '4
1 2 3 4', '0', 'arr=[1,2,3,4]', 'Already sorted.', 2);
INSERT INTO public.test_cases (question_id, is_hidden, stdin, expected_output, display_input, explanation, sort_order) VALUES ('java-bubble-sort-swaps', TRUE, '0', '0', '', '', 3);
INSERT INTO public.test_cases (question_id, is_hidden, stdin, expected_output, display_input, explanation, sort_order) VALUES ('java-bubble-sort-swaps', TRUE, '1
42', '0', '', '', 4);
INSERT INTO public.test_cases (question_id, is_hidden, stdin, expected_output, display_input, explanation, sort_order) VALUES ('java-bubble-sort-swaps', TRUE, '5
5 4 3 2 1', '10', '', '', 5);
INSERT INTO public.test_cases (question_id, is_hidden, stdin, expected_output, display_input, explanation, sort_order) VALUES ('java-bubble-sort-swaps', TRUE, '4
2 2 1 1', '4', '', '', 6);
INSERT INTO public.test_cases (question_id, is_hidden, stdin, expected_output, display_input, explanation, sort_order) VALUES ('java-bubble-sort-swaps', TRUE, '5
-1 -5 3 0 -2', '5', '', '', 7);
INSERT INTO public.questions (id, language_id, topic_id, title, slug, difficulty, marks, description, input_format, output_format, constraints, sample_input, sample_output, sample_explanation, function_signature, starter_code, starter_codes, locked_header, locked_footer, driver_mode, hints, is_published) VALUES ('java-recursive-fibonacci', 'java', 'java-recursion', 'Nth Fibonacci Number Using Recursion', 'java-recursive-fibonacci', 'Easy', 5, 'Implement `fibonacci(int n)` where F(0) = 0, F(1) = 1, and F(n) = F(n - 1) + F(n - 2) for n >= 2. Use recursion (with memoization for larger n).', 'Single integer n.', 'Long value of F(n).', '0 <= n <= 40', '7', '13', 'Sequence: 0, 1, 1, 2, 3, 5, 8, 13.', 'public static long fibonacci(int n)', '    public static long fibonacci(int n) {
        // Write your code here
        return 0;
    }', '{}'::jsonb, 'import java.util.*;

class Solution {', '}

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();
        System.out.println(Solution.fibonacci(n));
    }
}', 'function', '["Base cases: if (n <= 1) return n; use a memo array long[] to avoid exponential TLE for n up to 40."]'::jsonb, TRUE) ON CONFLICT (id) DO UPDATE SET title = EXCLUDED.title, difficulty = EXCLUDED.difficulty, marks = EXCLUDED.marks, description = EXCLUDED.description, starter_code = EXCLUDED.starter_code, locked_header = EXCLUDED.locked_header, locked_footer = EXCLUDED.locked_footer;
INSERT INTO public.question_solutions (question_id, reference_solution, server_driver_template) VALUES ('java-recursive-fibonacci', '    private static long fibMemo(int n, long[] memo) {
        if (n <= 1) return n;
        if (memo[n] != -1) return memo[n];
        memo[n] = fibMemo(n - 1, memo) + fibMemo(n - 2, memo);
        return memo[n];
    }

    public static long fibonacci(int n) {
        if (n <= 1) return n;
        long[] memo = new long[n + 1];
        Arrays.fill(memo, -1);
        return fibMemo(n, memo);
    }', 'import java.util.*;

class Solution {
{{STUDENT_CODE}}
}

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();
        System.out.println(Solution.fibonacci(n));
    }
}') ON CONFLICT (question_id) DO UPDATE SET reference_solution = EXCLUDED.reference_solution, server_driver_template = EXCLUDED.server_driver_template;
DELETE FROM public.test_cases WHERE question_id = 'java-recursive-fibonacci';
INSERT INTO public.test_cases (question_id, is_hidden, stdin, expected_output, display_input, explanation, sort_order) VALUES ('java-recursive-fibonacci', FALSE, '7', '13', 'n = 7', '7th Fibonacci number is 13.', 1);
INSERT INTO public.test_cases (question_id, is_hidden, stdin, expected_output, display_input, explanation, sort_order) VALUES ('java-recursive-fibonacci', FALSE, '0', '0', 'n = 0', 'Base case F(0) = 0.', 2);
INSERT INTO public.test_cases (question_id, is_hidden, stdin, expected_output, display_input, explanation, sort_order) VALUES ('java-recursive-fibonacci', TRUE, '1', '1', '', '', 3);
INSERT INTO public.test_cases (question_id, is_hidden, stdin, expected_output, display_input, explanation, sort_order) VALUES ('java-recursive-fibonacci', TRUE, '2', '1', '', '', 4);
INSERT INTO public.test_cases (question_id, is_hidden, stdin, expected_output, display_input, explanation, sort_order) VALUES ('java-recursive-fibonacci', TRUE, '10', '55', '', '', 5);
INSERT INTO public.test_cases (question_id, is_hidden, stdin, expected_output, display_input, explanation, sort_order) VALUES ('java-recursive-fibonacci', TRUE, '20', '6765', '', '', 6);
INSERT INTO public.test_cases (question_id, is_hidden, stdin, expected_output, display_input, explanation, sort_order) VALUES ('java-recursive-fibonacci', TRUE, '35', '9227465', '', '', 7);
INSERT INTO public.questions (id, language_id, topic_id, title, slug, difficulty, marks, description, input_format, output_format, constraints, sample_input, sample_output, sample_explanation, function_signature, starter_code, starter_codes, locked_header, locked_footer, driver_mode, hints, is_published) VALUES ('java-move-zeroes', 'java', 'java-two-pointers', 'Move Zeroes', 'java-move-zeroes', 'Easy', 5, 'Given an integer array `nums`, move all `0`s to the end while maintaining the relative order of all non-zero elements, and return the resulting array.', 'Line 1: n
Line 2: n integers', 'Space-separated elements (or EMPTY if n == 0).', '0 <= n <= 10^4', '5
0 1 0 3 12', '1 3 12 0 0', 'Non-zero order [1, 3, 12] preserved, zeroes moved to the end.', 'public static int[] moveZeroes(int[] nums)', '    public static int[] moveZeroes(int[] nums) {
        // Write your code here
        return nums;
    }', '{}'::jsonb, 'import java.util.*;

class Solution {', '}

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.hasNextInt() ? sc.nextInt() : 0;
        int[] nums = new int[n];
        for (int i = 0; i < n; i++) nums[i] = sc.nextInt();
        int[] res = Solution.moveZeroes(nums);
        if (res.length == 0) System.out.println("EMPTY");
        else {
            StringBuilder sb = new StringBuilder();
            for (int i = 0; i < res.length; i++) sb.append(i > 0 ? " " : "").append(res[i]);
            System.out.println(sb.toString());
        }
    }
}', 'function', '["Keep a writeIdx pointer at 0; copy non-zero elements forward, then fill remaining positions with 0."]'::jsonb, TRUE) ON CONFLICT (id) DO UPDATE SET title = EXCLUDED.title, difficulty = EXCLUDED.difficulty, marks = EXCLUDED.marks, description = EXCLUDED.description, starter_code = EXCLUDED.starter_code, locked_header = EXCLUDED.locked_header, locked_footer = EXCLUDED.locked_footer;
INSERT INTO public.question_solutions (question_id, reference_solution, server_driver_template) VALUES ('java-move-zeroes', '    public static int[] moveZeroes(int[] nums) {
        int write = 0;
        for (int num : nums) {
            if (num != 0) nums[write++] = num;
        }
        while (write < nums.length) nums[write++] = 0;
        return nums;
    }', 'import java.util.*;

class Solution {
{{STUDENT_CODE}}
}

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.hasNextInt() ? sc.nextInt() : 0;
        int[] nums = new int[n];
        for (int i = 0; i < n; i++) nums[i] = sc.nextInt();
        int[] res = Solution.moveZeroes(nums);
        if (res.length == 0) System.out.println("EMPTY");
        else {
            StringBuilder sb = new StringBuilder();
            for (int i = 0; i < res.length; i++) sb.append(i > 0 ? " " : "").append(res[i]);
            System.out.println(sb.toString());
        }
    }
}') ON CONFLICT (question_id) DO UPDATE SET reference_solution = EXCLUDED.reference_solution, server_driver_template = EXCLUDED.server_driver_template;
DELETE FROM public.test_cases WHERE question_id = 'java-move-zeroes';
INSERT INTO public.test_cases (question_id, is_hidden, stdin, expected_output, display_input, explanation, sort_order) VALUES ('java-move-zeroes', FALSE, '5
0 1 0 3 12', '1 3 12 0 0', 'nums = [0, 1, 0, 3, 12]', 'All zeroes shifted right.', 1);
INSERT INTO public.test_cases (question_id, is_hidden, stdin, expected_output, display_input, explanation, sort_order) VALUES ('java-move-zeroes', FALSE, '4
0 -2 0 5', '-2 5 0 0', 'nums = [0, -2, 0, 5]', 'Negative values stay in relative order.', 2);
INSERT INTO public.test_cases (question_id, is_hidden, stdin, expected_output, display_input, explanation, sort_order) VALUES ('java-move-zeroes', TRUE, '0', 'EMPTY', '', '', 3);
INSERT INTO public.test_cases (question_id, is_hidden, stdin, expected_output, display_input, explanation, sort_order) VALUES ('java-move-zeroes', TRUE, '1
0', '0', '', '', 4);
INSERT INTO public.test_cases (question_id, is_hidden, stdin, expected_output, display_input, explanation, sort_order) VALUES ('java-move-zeroes', TRUE, '4
0 0 0 0', '0 0 0 0', '', '', 5);
INSERT INTO public.test_cases (question_id, is_hidden, stdin, expected_output, display_input, explanation, sort_order) VALUES ('java-move-zeroes', TRUE, '4
1 2 3 4', '1 2 3 4', '', '', 6);
INSERT INTO public.test_cases (question_id, is_hidden, stdin, expected_output, display_input, explanation, sort_order) VALUES ('java-move-zeroes', TRUE, '6
0 0 -9 0 4 0', '-9 4 0 0 0 0', '', '', 7);
INSERT INTO public.questions (id, language_id, topic_id, title, slug, difficulty, marks, description, input_format, output_format, constraints, sample_input, sample_output, sample_explanation, function_signature, starter_code, starter_codes, locked_header, locked_footer, driver_mode, hints, is_published) VALUES ('java-intersection-three-sorted', 'java', 'java-two-pointers', 'Intersection of Three Sorted Arrays', 'java-intersection-three-sorted', 'Medium', 10, 'Given three sorted integer arrays `a`, `b`, and `c` (may contain duplicates), return a sorted `ArrayList<Integer>` of unique elements present in all three arrays using three pointers.', 'Three pairs of (size, elements) lines.', 'Common unique sorted elements separated by space, or EMPTY.', '0 <= lengths <= 10^4', '5
1 5 10 20 40
5
6 7 20 80 100
6
3 4 15 20 30 70', '20', 'Only 20 appears in all three arrays.', 'public static ArrayList<Integer> commonInThreeSorted(int[] a, int[] b, int[] c)', '    public static ArrayList<Integer> commonInThreeSorted(int[] a, int[] b, int[] c) {
        // Write your code here
        return new ArrayList<>();
    }', '{}'::jsonb, 'import java.util.*;

class Solution {', '}

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n1 = sc.nextInt(); int[] a = new int[n1]; for (int i = 0; i < n1; i++) a[i] = sc.nextInt();
        int n2 = sc.nextInt(); int[] b = new int[n2]; for (int i = 0; i < n2; i++) b[i] = sc.nextInt();
        int n3 = sc.nextInt(); int[] c = new int[n3]; for (int i = 0; i < n3; i++) c[i] = sc.nextInt();
        ArrayList<Integer> res = Solution.commonInThreeSorted(a, b, c);
        if (res.isEmpty()) System.out.println("EMPTY");
        else {
            StringBuilder sb = new StringBuilder();
            for (int i = 0; i < res.size(); i++) sb.append(i > 0 ? " " : "").append(res.get(i));
            System.out.println(sb.toString());
        }
    }
}', 'function', '["Advance whichever pointer points to the smallest of a[i], b[j], c[k]. Avoid adding duplicates when res.isEmpty() || res.get(res.size()-1) != a[i]."]'::jsonb, TRUE) ON CONFLICT (id) DO UPDATE SET title = EXCLUDED.title, difficulty = EXCLUDED.difficulty, marks = EXCLUDED.marks, description = EXCLUDED.description, starter_code = EXCLUDED.starter_code, locked_header = EXCLUDED.locked_header, locked_footer = EXCLUDED.locked_footer;
INSERT INTO public.question_solutions (question_id, reference_solution, server_driver_template) VALUES ('java-intersection-three-sorted', '    public static ArrayList<Integer> commonInThreeSorted(int[] a, int[] b, int[] c) {
        ArrayList<Integer> res = new ArrayList<>();
        int i = 0, j = 0, k = 0;
        while (i < a.length && j < b.length && k < c.length) {
            if (a[i] == b[j] && b[j] == c[k]) {
                if (res.isEmpty() || res.get(res.size() - 1) != a[i]) {
                    res.add(a[i]);
                }
                i++; j++; k++;
            } else if (a[i] < b[j]) {
                i++;
            } else if (b[j] < c[k]) {
                j++;
            } else {
                k++;
            }
        }
        return res;
    }', 'import java.util.*;

class Solution {
{{STUDENT_CODE}}
}

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n1 = sc.nextInt(); int[] a = new int[n1]; for (int i = 0; i < n1; i++) a[i] = sc.nextInt();
        int n2 = sc.nextInt(); int[] b = new int[n2]; for (int i = 0; i < n2; i++) b[i] = sc.nextInt();
        int n3 = sc.nextInt(); int[] c = new int[n3]; for (int i = 0; i < n3; i++) c[i] = sc.nextInt();
        ArrayList<Integer> res = Solution.commonInThreeSorted(a, b, c);
        if (res.isEmpty()) System.out.println("EMPTY");
        else {
            StringBuilder sb = new StringBuilder();
            for (int i = 0; i < res.size(); i++) sb.append(i > 0 ? " " : "").append(res.get(i));
            System.out.println(sb.toString());
        }
    }
}') ON CONFLICT (question_id) DO UPDATE SET reference_solution = EXCLUDED.reference_solution, server_driver_template = EXCLUDED.server_driver_template;
DELETE FROM public.test_cases WHERE question_id = 'java-intersection-three-sorted';
INSERT INTO public.test_cases (question_id, is_hidden, stdin, expected_output, display_input, explanation, sort_order) VALUES ('java-intersection-three-sorted', FALSE, '5
1 5 10 20 40
5
6 7 20 80 100
6
3 4 15 20 30 70', '20', '[1,5,10,20,40], [6,7,20,80,100], [3,4,15,20,30,70]', '20 is common to all three.', 1);
INSERT INTO public.test_cases (question_id, is_hidden, stdin, expected_output, display_input, explanation, sort_order) VALUES ('java-intersection-three-sorted', FALSE, '4
1 2 2 3
4
2 2 3 4
3
2 2 5', '2', '[1,2,2,3], [2,2,3,4], [2,2,5]', 'Returns unique common element 2.', 2);
INSERT INTO public.test_cases (question_id, is_hidden, stdin, expected_output, display_input, explanation, sort_order) VALUES ('java-intersection-three-sorted', TRUE, '0
3
1 2 3
2
1 2', 'EMPTY', '', '', 3);
INSERT INTO public.test_cases (question_id, is_hidden, stdin, expected_output, display_input, explanation, sort_order) VALUES ('java-intersection-three-sorted', TRUE, '3
-5 -1 0
3
-5 0 2
3
-5 -2 0', '-5 0', '', '', 4);
INSERT INTO public.test_cases (question_id, is_hidden, stdin, expected_output, display_input, explanation, sort_order) VALUES ('java-intersection-three-sorted', TRUE, '3
1 2 3
3
4 5 6
3
7 8 9', 'EMPTY', '', '', 5);
INSERT INTO public.test_cases (question_id, is_hidden, stdin, expected_output, display_input, explanation, sort_order) VALUES ('java-intersection-three-sorted', TRUE, '5
1 1 1 2 3
5
1 1 2 2 3
4
1 2 3 3', '1 2 3', '', '', 6);
INSERT INTO public.test_cases (question_id, is_hidden, stdin, expected_output, display_input, explanation, sort_order) VALUES ('java-intersection-three-sorted', TRUE, '4
10 20 30 40
2
20 40
3
5 20 40', '20 40', '', '', 7);
INSERT INTO public.questions (id, language_id, topic_id, title, slug, difficulty, marks, description, input_format, output_format, constraints, sample_input, sample_output, sample_explanation, function_signature, starter_code, starter_codes, locked_header, locked_footer, driver_mode, hints, is_published) VALUES ('java-longest-substring-unique', 'java', 'java-sliding-window', 'Longest Substring Without Repeating Characters', 'java-longest-substring-unique', 'Medium', 10, 'Given a string `s`, find and return the length of the longest contiguous substring without any repeating characters.', 'A single line string s.', 'Integer representing maximum unique-character window length.', '0 <= s.length() <= 5 * 10^4', 'abcabcbb', '3', 'The answer is ''abc'', with length 3.', 'public static int lengthOfLongestSubstring(String s)', '    public static int lengthOfLongestSubstring(String s) {
        // Write your code here
        return 0;
    }', '{}'::jsonb, 'import java.util.*;

class Solution {', '}

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        String s = sc.hasNextLine() ? sc.nextLine() : "";
        System.out.println(Solution.lengthOfLongestSubstring(s));
    }
}', 'function', '["Maintain a sliding window [left..right] with a HashMap<Character, Integer> storing each character''s last seen index."]'::jsonb, TRUE) ON CONFLICT (id) DO UPDATE SET title = EXCLUDED.title, difficulty = EXCLUDED.difficulty, marks = EXCLUDED.marks, description = EXCLUDED.description, starter_code = EXCLUDED.starter_code, locked_header = EXCLUDED.locked_header, locked_footer = EXCLUDED.locked_footer;
INSERT INTO public.question_solutions (question_id, reference_solution, server_driver_template) VALUES ('java-longest-substring-unique', '    public static int lengthOfLongestSubstring(String s) {
        if (s == null || s.isEmpty()) return 0;
        Map<Character, Integer> lastSeen = new HashMap<>();
        int maxLen = 0, left = 0;
        for (int right = 0; right < s.length(); right++) {
            char c = s.charAt(right);
            if (lastSeen.containsKey(c)) {
                left = Math.max(left, lastSeen.get(c) + 1);
            }
            lastSeen.put(c, right);
            maxLen = Math.max(maxLen, right - left + 1);
        }
        return maxLen;
    }', 'import java.util.*;

class Solution {
{{STUDENT_CODE}}
}

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        String s = sc.hasNextLine() ? sc.nextLine() : "";
        System.out.println(Solution.lengthOfLongestSubstring(s));
    }
}') ON CONFLICT (question_id) DO UPDATE SET reference_solution = EXCLUDED.reference_solution, server_driver_template = EXCLUDED.server_driver_template;
DELETE FROM public.test_cases WHERE question_id = 'java-longest-substring-unique';
INSERT INTO public.test_cases (question_id, is_hidden, stdin, expected_output, display_input, explanation, sort_order) VALUES ('java-longest-substring-unique', FALSE, 'abcabcbb', '3', '"abcabcbb"', '''abc'' has length 3.', 1);
INSERT INTO public.test_cases (question_id, is_hidden, stdin, expected_output, display_input, explanation, sort_order) VALUES ('java-longest-substring-unique', FALSE, 'pwwkew', '3', '"pwwkew"', '''wke'' has length 3.', 2);
INSERT INTO public.test_cases (question_id, is_hidden, stdin, expected_output, display_input, explanation, sort_order) VALUES ('java-longest-substring-unique', TRUE, '', '0', '', '', 3);
INSERT INTO public.test_cases (question_id, is_hidden, stdin, expected_output, display_input, explanation, sort_order) VALUES ('java-longest-substring-unique', TRUE, 'bbbbb', '1', '', '', 4);
INSERT INTO public.test_cases (question_id, is_hidden, stdin, expected_output, display_input, explanation, sort_order) VALUES ('java-longest-substring-unique', TRUE, 'dvdf', '3', '', '', 5);
INSERT INTO public.test_cases (question_id, is_hidden, stdin, expected_output, display_input, explanation, sort_order) VALUES ('java-longest-substring-unique', TRUE, 'abcdefg', '7', '', '', 6);
INSERT INTO public.test_cases (question_id, is_hidden, stdin, expected_output, display_input, explanation, sort_order) VALUES ('java-longest-substring-unique', TRUE, 'abba', '2', '', '', 7);
INSERT INTO public.questions (id, language_id, topic_id, title, slug, difficulty, marks, description, input_format, output_format, constraints, sample_input, sample_output, sample_explanation, function_signature, starter_code, starter_codes, locked_header, locked_footer, driver_mode, hints, is_published) VALUES ('java-student-class-objects', 'java', 'java-classes-objects', 'Student Class and Objects', 'java-student-class-objects', 'Easy', 5, 'Design a `Student` class with fields `name` (String), `rollNo` (int), and `marks` (int). Implement `setDetails(String name, int rollNo, int marks)`, `getGrade()` returning `''A''` (>=90), `''B''` (>=75), `''C''` (>=50), else `''F''`, and `getSummary()` returning `"Name (RollNo): Marks - Grade"`.', 'Name (single token), rollNo (int), marks (int).', 'Formatted summary string from student.getSummary().', '0 <= marks <= 100', 'Aarav 101 88', 'Aarav (101): 88 - B', '88 falls in [75, 89], so grade is B.', 'class Student { void setDetails(...); char getGrade(); String getSummary(); }', 'class Student {
    private String name;
    private int rollNo;
    private int marks;

    public void setDetails(String name, int rollNo, int marks) {
        // Write your code here
    }

    public char getGrade() {
        // Write your code here
        return ''F'';
    }

    public String getSummary() {
        // Format: "Name (RollNo): Marks - Grade"
        return "";
    }
}', '{}'::jsonb, 'import java.util.*;
', '
public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        String name = sc.next();
        int roll = sc.nextInt();
        int marks = sc.nextInt();
        Student s = new Student();
        s.setDetails(name, roll, marks);
        System.out.println(s.getSummary());
    }
}', 'oop', '["Assign instance fields using this.name = name; etc. Return formatted String in getSummary()."]'::jsonb, TRUE) ON CONFLICT (id) DO UPDATE SET title = EXCLUDED.title, difficulty = EXCLUDED.difficulty, marks = EXCLUDED.marks, description = EXCLUDED.description, starter_code = EXCLUDED.starter_code, locked_header = EXCLUDED.locked_header, locked_footer = EXCLUDED.locked_footer;
INSERT INTO public.question_solutions (question_id, reference_solution, server_driver_template) VALUES ('java-student-class-objects', 'class Student {
    private String name;
    private int rollNo;
    private int marks;

    public void setDetails(String name, int rollNo, int marks) {
        this.name = name;
        this.rollNo = rollNo;
        this.marks = marks;
    }

    public char getGrade() {
        if (marks >= 90) return ''A'';
        if (marks >= 75) return ''B'';
        if (marks >= 50) return ''C'';
        return ''F'';
    }

    public String getSummary() {
        return name + " (" + rollNo + "): " + marks + " - " + getGrade();
    }
}', 'import java.util.*;

{{STUDENT_CODE}}

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        String name = sc.next();
        int roll = sc.nextInt();
        int marks = sc.nextInt();
        Student s = new Student();
        s.setDetails(name, roll, marks);
        System.out.println(s.getSummary());
    }
}') ON CONFLICT (question_id) DO UPDATE SET reference_solution = EXCLUDED.reference_solution, server_driver_template = EXCLUDED.server_driver_template;
DELETE FROM public.test_cases WHERE question_id = 'java-student-class-objects';
INSERT INTO public.test_cases (question_id, is_hidden, stdin, expected_output, display_input, explanation, sort_order) VALUES ('java-student-class-objects', FALSE, 'Aarav 101 88', 'Aarav (101): 88 - B', 'name=Aarav, roll=101, marks=88', 'Grade B for 88 marks.', 1);
INSERT INTO public.test_cases (question_id, is_hidden, stdin, expected_output, display_input, explanation, sort_order) VALUES ('java-student-class-objects', FALSE, 'Diya 205 94', 'Diya (205): 94 - A', 'name=Diya, roll=205, marks=94', 'Grade A for 94 marks.', 2);
INSERT INTO public.test_cases (question_id, is_hidden, stdin, expected_output, display_input, explanation, sort_order) VALUES ('java-student-class-objects', TRUE, 'Priya 102 90', 'Priya (102): 90 - A', '', '', 3);
INSERT INTO public.test_cases (question_id, is_hidden, stdin, expected_output, display_input, explanation, sort_order) VALUES ('java-student-class-objects', TRUE, 'Karan 103 75', 'Karan (103): 75 - B', '', '', 4);
INSERT INTO public.test_cases (question_id, is_hidden, stdin, expected_output, display_input, explanation, sort_order) VALUES ('java-student-class-objects', TRUE, 'Neha 104 50', 'Neha (104): 50 - C', '', '', 5);
INSERT INTO public.test_cases (question_id, is_hidden, stdin, expected_output, display_input, explanation, sort_order) VALUES ('java-student-class-objects', TRUE, 'Sahil 105 49', 'Sahil (105): 49 - F', '', '', 6);
INSERT INTO public.test_cases (question_id, is_hidden, stdin, expected_output, display_input, explanation, sort_order) VALUES ('java-student-class-objects', TRUE, 'Zoya 106 0', 'Zoya (106): 0 - F', '', '', 7);
INSERT INTO public.questions (id, language_id, topic_id, title, slug, difficulty, marks, description, input_format, output_format, constraints, sample_input, sample_output, sample_explanation, function_signature, starter_code, starter_codes, locked_header, locked_footer, driver_mode, hints, is_published) VALUES ('java-constructor-bank-account', 'java', 'java-constructors', 'Constructor-Based Bank Account', 'java-constructor-bank-account', 'Easy', 5, 'Implement a `BankAccount` class with constructor `BankAccount(String holder, int initialBalance)` (if initialBalance < 0, clamp to 0), `deposit(int amount)` (adds only if amount > 0), `withdraw(int amount)` (deducts only if amount > 0 && amount <= balance), and `getBalance()`.', 'Line 1: holder initialBalance
Line 2: depositAmount withdrawAmount', 'holder:finalBalance', 'Amounts fit in int.', 'Rohan 1000
500 300', 'Rohan:1200', 'Start 1000 -> +500 = 1500 -> -300 = 1200.', 'class BankAccount { BankAccount(String holder, int initialBalance); ... }', 'class BankAccount {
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
}', '{}'::jsonb, 'import java.util.*;
', '
public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        String holder = sc.next();
        int init = sc.nextInt();
        int dep = sc.nextInt();
        int wd = sc.nextInt();
        BankAccount acc = new BankAccount(holder, init);
        acc.deposit(dep);
        acc.withdraw(wd);
        System.out.println(acc.getHolder() + ":" + acc.getBalance());
    }
}', 'oop', '["Validate negative initial balance in constructor and overdraft in withdraw()."]'::jsonb, TRUE) ON CONFLICT (id) DO UPDATE SET title = EXCLUDED.title, difficulty = EXCLUDED.difficulty, marks = EXCLUDED.marks, description = EXCLUDED.description, starter_code = EXCLUDED.starter_code, locked_header = EXCLUDED.locked_header, locked_footer = EXCLUDED.locked_footer;
INSERT INTO public.question_solutions (question_id, reference_solution, server_driver_template) VALUES ('java-constructor-bank-account', 'class BankAccount {
    private String holder;
    private int balance;

    public BankAccount(String holder, int initialBalance) {
        this.holder = holder;
        this.balance = Math.max(0, initialBalance);
    }

    public void deposit(int amount) {
        if (amount > 0) balance += amount;
    }

    public void withdraw(int amount) {
        if (amount > 0 && amount <= balance) balance -= amount;
    }

    public String getHolder() { return holder; }
    public int getBalance() { return balance; }
}', 'import java.util.*;

{{STUDENT_CODE}}

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        String holder = sc.next();
        int init = sc.nextInt();
        int dep = sc.nextInt();
        int wd = sc.nextInt();
        BankAccount acc = new BankAccount(holder, init);
        acc.deposit(dep);
        acc.withdraw(wd);
        System.out.println(acc.getHolder() + ":" + acc.getBalance());
    }
}') ON CONFLICT (question_id) DO UPDATE SET reference_solution = EXCLUDED.reference_solution, server_driver_template = EXCLUDED.server_driver_template;
DELETE FROM public.test_cases WHERE question_id = 'java-constructor-bank-account';
INSERT INTO public.test_cases (question_id, is_hidden, stdin, expected_output, display_input, explanation, sort_order) VALUES ('java-constructor-bank-account', FALSE, 'Rohan 1000
500 300', 'Rohan:1200', 'holder=Rohan, init=1000, dep=500, wd=300', '1000 + 500 - 300 = 1200', 1);
INSERT INTO public.test_cases (question_id, is_hidden, stdin, expected_output, display_input, explanation, sort_order) VALUES ('java-constructor-bank-account', FALSE, 'Meera 500
100 900', 'Meera:600', 'holder=Meera, init=500, dep=100, wd=900', 'Overdraft withdraw 900 rejected, balance remains 600.', 2);
INSERT INTO public.test_cases (question_id, is_hidden, stdin, expected_output, display_input, explanation, sort_order) VALUES ('java-constructor-bank-account', TRUE, 'Aman -500
200 100', 'Aman:100', '', '', 3);
INSERT INTO public.test_cases (question_id, is_hidden, stdin, expected_output, display_input, explanation, sort_order) VALUES ('java-constructor-bank-account', TRUE, 'Riya 100
-50 100', 'Riya:0', '', '', 4);
INSERT INTO public.test_cases (question_id, is_hidden, stdin, expected_output, display_input, explanation, sort_order) VALUES ('java-constructor-bank-account', TRUE, 'Vikas 500
0 -200', 'Vikas:500', '', '', 5);
INSERT INTO public.test_cases (question_id, is_hidden, stdin, expected_output, display_input, explanation, sort_order) VALUES ('java-constructor-bank-account', TRUE, 'Tina 0
0 1', 'Tina:0', '', '', 6);
INSERT INTO public.test_cases (question_id, is_hidden, stdin, expected_output, display_input, explanation, sort_order) VALUES ('java-constructor-bank-account', TRUE, 'Dev 2500
1500 4000', 'Dev:0', '', '', 7);
INSERT INTO public.questions (id, language_id, topic_id, title, slug, difficulty, marks, description, input_format, output_format, constraints, sample_input, sample_output, sample_explanation, function_signature, starter_code, starter_codes, locked_header, locked_footer, driver_mode, hints, is_published) VALUES ('java-encapsulation-temperature', 'java', 'java-encapsulation', 'Encapsulation: Validated Thermostat', 'java-encapsulation-temperature', 'Easy', 5, 'Create an encapsulated `Thermostat` class with a private field `temperature` (default 22). `setTemperature(int t)` must accept values only in `[16, 30]`; out-of-range values are ignored and keep the previous valid temperature. Implement `getTemperature()`.', 'Line 1: k (number of updates)
Line 2: k integers', 'Final valid temperature.', '0 <= k <= 50', '3
25 40 18', '18', '25 accepted -> 40 ignored (stays 25) -> 18 accepted.', 'class Thermostat { public void setTemperature(int t); public int getTemperature(); }', 'class Thermostat {
    private int temperature = 22;

    public void setTemperature(int t) {
        // Write your code here
    }

    public int getTemperature() {
        return temperature;
    }
}', '{}'::jsonb, 'import java.util.*;
', '
public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int k = sc.nextInt();
        Thermostat th = new Thermostat();
        for (int i = 0; i < k; i++) th.setTemperature(sc.nextInt());
        System.out.println(th.getTemperature());
    }
}', 'oop', '["Keep temperature private and enforce 16 <= t && t <= 30 inside setTemperature."]'::jsonb, TRUE) ON CONFLICT (id) DO UPDATE SET title = EXCLUDED.title, difficulty = EXCLUDED.difficulty, marks = EXCLUDED.marks, description = EXCLUDED.description, starter_code = EXCLUDED.starter_code, locked_header = EXCLUDED.locked_header, locked_footer = EXCLUDED.locked_footer;
INSERT INTO public.question_solutions (question_id, reference_solution, server_driver_template) VALUES ('java-encapsulation-temperature', 'class Thermostat {
    private int temperature = 22;

    public void setTemperature(int t) {
        if (t >= 16 && t <= 30) {
            this.temperature = t;
        }
    }

    public int getTemperature() {
        return temperature;
    }
}', 'import java.util.*;

{{STUDENT_CODE}}

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int k = sc.nextInt();
        Thermostat th = new Thermostat();
        for (int i = 0; i < k; i++) th.setTemperature(sc.nextInt());
        System.out.println(th.getTemperature());
    }
}') ON CONFLICT (question_id) DO UPDATE SET reference_solution = EXCLUDED.reference_solution, server_driver_template = EXCLUDED.server_driver_template;
DELETE FROM public.test_cases WHERE question_id = 'java-encapsulation-temperature';
INSERT INTO public.test_cases (question_id, is_hidden, stdin, expected_output, display_input, explanation, sort_order) VALUES ('java-encapsulation-temperature', FALSE, '3
25 40 18', '18', 'updates=[25, 40, 18]', '40 rejected; final is 18.', 1);
INSERT INTO public.test_cases (question_id, is_hidden, stdin, expected_output, display_input, explanation, sort_order) VALUES ('java-encapsulation-temperature', FALSE, '2
10 35', '22', 'updates=[10, 35]', 'Both invalid; retains default 22.', 2);
INSERT INTO public.test_cases (question_id, is_hidden, stdin, expected_output, display_input, explanation, sort_order) VALUES ('java-encapsulation-temperature', TRUE, '0', '22', '', '', 3);
INSERT INTO public.test_cases (question_id, is_hidden, stdin, expected_output, display_input, explanation, sort_order) VALUES ('java-encapsulation-temperature', TRUE, '2
16 31', '16', '', '', 4);
INSERT INTO public.test_cases (question_id, is_hidden, stdin, expected_output, display_input, explanation, sort_order) VALUES ('java-encapsulation-temperature', TRUE, '2
15 30', '30', '', '', 5);
INSERT INTO public.test_cases (question_id, is_hidden, stdin, expected_output, display_input, explanation, sort_order) VALUES ('java-encapsulation-temperature', TRUE, '4
24 100 -5 20', '20', '', '', 6);
INSERT INTO public.test_cases (question_id, is_hidden, stdin, expected_output, display_input, explanation, sort_order) VALUES ('java-encapsulation-temperature', TRUE, '3
-10 0 15', '22', '', '', 7);
INSERT INTO public.questions (id, language_id, topic_id, title, slug, difficulty, marks, description, input_format, output_format, constraints, sample_input, sample_output, sample_explanation, function_signature, starter_code, starter_codes, locked_header, locked_footer, driver_mode, hints, is_published) VALUES ('java-inheritance-employee', 'java', 'java-inheritance', 'Inheritance: Employee and Manager', 'java-inheritance-employee', 'Medium', 5, 'Given base class `Employee` with `name` and `baseSalary`, create subclass `Manager extends Employee` that adds `bonus` (int), invokes `super(name, baseSalary)`, and overrides `getTotalSalary()` to return `baseSalary + bonus`.', 'name baseSalary bonus', 'name:totalSalary', 'baseSalary, bonus >= 0', 'Kabir 50000 12000', 'Kabir:62000', '50000 + 12000 = 62000.', 'class Manager extends Employee', 'class Manager extends Employee {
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
}', '{}'::jsonb, 'import java.util.*;

class Employee {
    protected String name;
    protected int baseSalary;
    public Employee(String name, int baseSalary) {
        this.name = name;
        this.baseSalary = baseSalary;
    }
    public String getName() { return name; }
    public int getTotalSalary() { return baseSalary; }
}
', '
public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        String name = sc.next();
        int base = sc.nextInt();
        int bonus = sc.nextInt();
        Employee emp = new Manager(name, base, bonus);
        System.out.println(emp.getName() + ":" + emp.getTotalSalary());
    }
}', 'oop', '["Call super(name, baseSalary) as the first statement in Manager''s constructor and override getTotalSalary()."]'::jsonb, TRUE) ON CONFLICT (id) DO UPDATE SET title = EXCLUDED.title, difficulty = EXCLUDED.difficulty, marks = EXCLUDED.marks, description = EXCLUDED.description, starter_code = EXCLUDED.starter_code, locked_header = EXCLUDED.locked_header, locked_footer = EXCLUDED.locked_footer;
INSERT INTO public.question_solutions (question_id, reference_solution, server_driver_template) VALUES ('java-inheritance-employee', 'class Manager extends Employee {
    private int bonus;

    public Manager(String name, int baseSalary, int bonus) {
        super(name, baseSalary);
        this.bonus = bonus;
    }

    @Override
    public int getTotalSalary() {
        return baseSalary + bonus;
    }
}', 'import java.util.*;

class Employee {
    protected String name;
    protected int baseSalary;
    public Employee(String name, int baseSalary) {
        this.name = name;
        this.baseSalary = baseSalary;
    }
    public String getName() { return name; }
    public int getTotalSalary() { return baseSalary; }
}

{{STUDENT_CODE}}

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        String name = sc.next();
        int base = sc.nextInt();
        int bonus = sc.nextInt();
        Employee emp = new Manager(name, base, bonus);
        System.out.println(emp.getName() + ":" + emp.getTotalSalary());
    }
}') ON CONFLICT (question_id) DO UPDATE SET reference_solution = EXCLUDED.reference_solution, server_driver_template = EXCLUDED.server_driver_template;
DELETE FROM public.test_cases WHERE question_id = 'java-inheritance-employee';
INSERT INTO public.test_cases (question_id, is_hidden, stdin, expected_output, display_input, explanation, sort_order) VALUES ('java-inheritance-employee', FALSE, 'Kabir 50000 12000', 'Kabir:62000', 'Kabir, base=50000, bonus=12000', 'Inherited name and overridden salary.', 1);
INSERT INTO public.test_cases (question_id, is_hidden, stdin, expected_output, display_input, explanation, sort_order) VALUES ('java-inheritance-employee', FALSE, 'Ananya 45000 0', 'Ananya:45000', 'Ananya, base=45000, bonus=0', 'Zero bonus returns base salary.', 2);
INSERT INTO public.test_cases (question_id, is_hidden, stdin, expected_output, display_input, explanation, sort_order) VALUES ('java-inheritance-employee', TRUE, 'Raj 0 0', 'Raj:0', '', '', 3);
INSERT INTO public.test_cases (question_id, is_hidden, stdin, expected_output, display_input, explanation, sort_order) VALUES ('java-inheritance-employee', TRUE, 'Sonia 30000 5000', 'Sonia:35000', '', '', 4);
INSERT INTO public.test_cases (question_id, is_hidden, stdin, expected_output, display_input, explanation, sort_order) VALUES ('java-inheritance-employee', TRUE, 'Vikram 80000 20000', 'Vikram:100000', '', '', 5);
INSERT INTO public.test_cases (question_id, is_hidden, stdin, expected_output, display_input, explanation, sort_order) VALUES ('java-inheritance-employee', TRUE, 'Nisha 12500 2500', 'Nisha:15000', '', '', 6);
INSERT INTO public.test_cases (question_id, is_hidden, stdin, expected_output, display_input, explanation, sort_order) VALUES ('java-inheritance-employee', TRUE, 'Arjun 100000 1', 'Arjun:100001', '', '', 7);
INSERT INTO public.questions (id, language_id, topic_id, title, slug, difficulty, marks, description, input_format, output_format, constraints, sample_input, sample_output, sample_explanation, function_signature, starter_code, starter_codes, locked_header, locked_footer, driver_mode, hints, is_published) VALUES ('java-polymorphism-discount', 'java', 'java-polymorphism', 'Polymorphism: Method Overriding Discount', 'java-polymorphism-discount', 'Medium', 5, 'Given base class `PricingPlan` with `applyDiscount(int price)` (returns original price), implement `StudentPlan extends PricingPlan` (20% off using integer arithmetic: `price * 80 / 100`) and `FestivalPlan extends PricingPlan` (flat 150 off, minimum 0).', 'planType (STUDENT or FESTIVAL) and integer price.', 'Discounted integer price via polymorphic PricingPlan reference.', '0 <= price <= 10^6', 'STUDENT 1000', '800', '1000 * 80 / 100 = 800.', 'class StudentPlan extends PricingPlan / class FestivalPlan extends PricingPlan', 'class StudentPlan extends PricingPlan {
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
}', '{}'::jsonb, 'import java.util.*;

class PricingPlan {
    public int applyDiscount(int price) { return price; }
}
', '
public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        String type = sc.next();
        int price = sc.nextInt();
        PricingPlan plan = type.equals("STUDENT") ? new StudentPlan() : new FestivalPlan();
        System.out.println(plan.applyDiscount(price));
    }
}', 'oop', '["Override applyDiscount(int price) in both subclasses and clamp FestivalPlan at Math.max(0, price - 150)."]'::jsonb, TRUE) ON CONFLICT (id) DO UPDATE SET title = EXCLUDED.title, difficulty = EXCLUDED.difficulty, marks = EXCLUDED.marks, description = EXCLUDED.description, starter_code = EXCLUDED.starter_code, locked_header = EXCLUDED.locked_header, locked_footer = EXCLUDED.locked_footer;
INSERT INTO public.question_solutions (question_id, reference_solution, server_driver_template) VALUES ('java-polymorphism-discount', 'class StudentPlan extends PricingPlan {
    @Override
    public int applyDiscount(int price) {
        return (price * 80) / 100;
    }
}

class FestivalPlan extends PricingPlan {
    @Override
    public int applyDiscount(int price) {
        return Math.max(0, price - 150);
    }
}', 'import java.util.*;

class PricingPlan {
    public int applyDiscount(int price) { return price; }
}

{{STUDENT_CODE}}

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        String type = sc.next();
        int price = sc.nextInt();
        PricingPlan plan = type.equals("STUDENT") ? new StudentPlan() : new FestivalPlan();
        System.out.println(plan.applyDiscount(price));
    }
}') ON CONFLICT (question_id) DO UPDATE SET reference_solution = EXCLUDED.reference_solution, server_driver_template = EXCLUDED.server_driver_template;
DELETE FROM public.test_cases WHERE question_id = 'java-polymorphism-discount';
INSERT INTO public.test_cases (question_id, is_hidden, stdin, expected_output, display_input, explanation, sort_order) VALUES ('java-polymorphism-discount', FALSE, 'STUDENT 1000', '800', 'plan=STUDENT, price=1000', '20% student discount.', 1);
INSERT INTO public.test_cases (question_id, is_hidden, stdin, expected_output, display_input, explanation, sort_order) VALUES ('java-polymorphism-discount', FALSE, 'FESTIVAL 100', '0', 'plan=FESTIVAL, price=100', 'Flat 150 off clamped to 0.', 2);
INSERT INTO public.test_cases (question_id, is_hidden, stdin, expected_output, display_input, explanation, sort_order) VALUES ('java-polymorphism-discount', TRUE, 'STUDENT 0', '0', '', '', 3);
INSERT INTO public.test_cases (question_id, is_hidden, stdin, expected_output, display_input, explanation, sort_order) VALUES ('java-polymorphism-discount', TRUE, 'STUDENT 550', '440', '', '', 4);
INSERT INTO public.test_cases (question_id, is_hidden, stdin, expected_output, display_input, explanation, sort_order) VALUES ('java-polymorphism-discount', TRUE, 'FESTIVAL 150', '0', '', '', 5);
INSERT INTO public.test_cases (question_id, is_hidden, stdin, expected_output, display_input, explanation, sort_order) VALUES ('java-polymorphism-discount', TRUE, 'FESTIVAL 1000', '850', '', '', 6);
INSERT INTO public.test_cases (question_id, is_hidden, stdin, expected_output, display_input, explanation, sort_order) VALUES ('java-polymorphism-discount', TRUE, 'STUDENT 255', '204', '', '', 7);
INSERT INTO public.questions (id, language_id, topic_id, title, slug, difficulty, marks, description, input_format, output_format, constraints, sample_input, sample_output, sample_explanation, function_signature, starter_code, starter_codes, locked_header, locked_footer, driver_mode, hints, is_published) VALUES ('java-abstract-class-shape', 'java', 'java-abstract-classes', 'Abstract Class: Shape Area Calculator', 'java-abstract-class-shape', 'Medium', 5, 'Given abstract class `Shape` with abstract method `int area()`, implement concrete subclasses `RectangleShape(int width, int height)` and `SquareShape(int side)` extending `Shape`.', 'shapeType (RECT or SQUARE) followed by dimensions.', 'Calculated integer area.', '0 <= dimensions <= 10^4', 'RECT 7 9', '63', '7 * 9 = 63.', 'class RectangleShape extends Shape / class SquareShape extends Shape', 'class RectangleShape extends Shape {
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
}', '{}'::jsonb, 'import java.util.*;

abstract class Shape {
    public abstract int area();
}
', '
public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        String type = sc.next();
        Shape s = type.equals("RECT") ? new RectangleShape(sc.nextInt(), sc.nextInt()) : new SquareShape(sc.nextInt());
        System.out.println(s.area());
    }
}', 'oop', '["Provide constructors storing dimensions and override public int area()."]'::jsonb, TRUE) ON CONFLICT (id) DO UPDATE SET title = EXCLUDED.title, difficulty = EXCLUDED.difficulty, marks = EXCLUDED.marks, description = EXCLUDED.description, starter_code = EXCLUDED.starter_code, locked_header = EXCLUDED.locked_header, locked_footer = EXCLUDED.locked_footer;
INSERT INTO public.question_solutions (question_id, reference_solution, server_driver_template) VALUES ('java-abstract-class-shape', 'class RectangleShape extends Shape {
    private int width;
    private int height;

    public RectangleShape(int width, int height) {
        this.width = width;
        this.height = height;
    }

    @Override
    public int area() {
        return width * height;
    }
}

class SquareShape extends Shape {
    private int side;

    public SquareShape(int side) {
        this.side = side;
    }

    @Override
    public int area() {
        return side * side;
    }
}', 'import java.util.*;

abstract class Shape {
    public abstract int area();
}

{{STUDENT_CODE}}

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        String type = sc.next();
        Shape s = type.equals("RECT") ? new RectangleShape(sc.nextInt(), sc.nextInt()) : new SquareShape(sc.nextInt());
        System.out.println(s.area());
    }
}') ON CONFLICT (question_id) DO UPDATE SET reference_solution = EXCLUDED.reference_solution, server_driver_template = EXCLUDED.server_driver_template;
DELETE FROM public.test_cases WHERE question_id = 'java-abstract-class-shape';
INSERT INTO public.test_cases (question_id, is_hidden, stdin, expected_output, display_input, explanation, sort_order) VALUES ('java-abstract-class-shape', FALSE, 'RECT 7 9', '63', 'RECT width=7, height=9', 'Rectangle area = 63.', 1);
INSERT INTO public.test_cases (question_id, is_hidden, stdin, expected_output, display_input, explanation, sort_order) VALUES ('java-abstract-class-shape', FALSE, 'SQUARE 11', '121', 'SQUARE side=11', 'Square area = 121.', 2);
INSERT INTO public.test_cases (question_id, is_hidden, stdin, expected_output, display_input, explanation, sort_order) VALUES ('java-abstract-class-shape', TRUE, 'RECT 0 10', '0', '', '', 3);
INSERT INTO public.test_cases (question_id, is_hidden, stdin, expected_output, display_input, explanation, sort_order) VALUES ('java-abstract-class-shape', TRUE, 'SQUARE 0', '0', '', '', 4);
INSERT INTO public.test_cases (question_id, is_hidden, stdin, expected_output, display_input, explanation, sort_order) VALUES ('java-abstract-class-shape', TRUE, 'RECT 15 4', '60', '', '', 5);
INSERT INTO public.test_cases (question_id, is_hidden, stdin, expected_output, display_input, explanation, sort_order) VALUES ('java-abstract-class-shape', TRUE, 'SQUARE 25', '625', '', '', 6);
INSERT INTO public.test_cases (question_id, is_hidden, stdin, expected_output, display_input, explanation, sort_order) VALUES ('java-abstract-class-shape', TRUE, 'RECT 100 100', '10000', '', '', 7);
INSERT INTO public.questions (id, language_id, topic_id, title, slug, difficulty, marks, description, input_format, output_format, constraints, sample_input, sample_output, sample_explanation, function_signature, starter_code, starter_codes, locked_header, locked_footer, driver_mode, hints, is_published) VALUES ('java-interface-payable', 'java', 'java-interfaces', 'Interface Implementation: Payable Invoice', 'java-interface-payable', 'Medium', 5, 'Given interface `Payable` with `int getPayableAmount()`, implement `Invoice(int quantity, int unitPrice)` and `SalariedWorker(int monthlyPay)` both implementing `Payable`.', 'Line 1: qty unitPrice
Line 2: monthlyPay', 'Sum of both Payable amounts.', 'Non-negative integers.', '4 250
15000', '16000', '(4 * 250) + 15000 = 16000.', 'class Invoice implements Payable / class SalariedWorker implements Payable', 'class Invoice implements Payable {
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
}', '{}'::jsonb, 'import java.util.*;

interface Payable {
    int getPayableAmount();
}
', '
public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        Payable p1 = new Invoice(sc.nextInt(), sc.nextInt());
        Payable p2 = new SalariedWorker(sc.nextInt());
        System.out.println(p1.getPayableAmount() + p2.getPayableAmount());
    }
}', 'oop', '["Implement getPayableAmount() in both classes as public int getPayableAmount()."]'::jsonb, TRUE) ON CONFLICT (id) DO UPDATE SET title = EXCLUDED.title, difficulty = EXCLUDED.difficulty, marks = EXCLUDED.marks, description = EXCLUDED.description, starter_code = EXCLUDED.starter_code, locked_header = EXCLUDED.locked_header, locked_footer = EXCLUDED.locked_footer;
INSERT INTO public.question_solutions (question_id, reference_solution, server_driver_template) VALUES ('java-interface-payable', 'class Invoice implements Payable {
    private int quantity;
    private int unitPrice;

    public Invoice(int quantity, int unitPrice) {
        this.quantity = quantity;
        this.unitPrice = unitPrice;
    }

    @Override
    public int getPayableAmount() {
        return quantity * unitPrice;
    }
}

class SalariedWorker implements Payable {
    private int monthlyPay;

    public SalariedWorker(int monthlyPay) {
        this.monthlyPay = monthlyPay;
    }

    @Override
    public int getPayableAmount() {
        return monthlyPay;
    }
}', 'import java.util.*;

interface Payable {
    int getPayableAmount();
}

{{STUDENT_CODE}}

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        Payable p1 = new Invoice(sc.nextInt(), sc.nextInt());
        Payable p2 = new SalariedWorker(sc.nextInt());
        System.out.println(p1.getPayableAmount() + p2.getPayableAmount());
    }
}') ON CONFLICT (question_id) DO UPDATE SET reference_solution = EXCLUDED.reference_solution, server_driver_template = EXCLUDED.server_driver_template;
DELETE FROM public.test_cases WHERE question_id = 'java-interface-payable';
INSERT INTO public.test_cases (question_id, is_hidden, stdin, expected_output, display_input, explanation, sort_order) VALUES ('java-interface-payable', FALSE, '4 250
15000', '16000', 'Invoice(4,250) + SalariedWorker(15000)', '1000 + 15000 = 16000.', 1);
INSERT INTO public.test_cases (question_id, is_hidden, stdin, expected_output, display_input, explanation, sort_order) VALUES ('java-interface-payable', FALSE, '0 500
12000', '12000', 'Invoice(0,500) + SalariedWorker(12000)', '0 + 12000 = 12000.', 2);
INSERT INTO public.test_cases (question_id, is_hidden, stdin, expected_output, display_input, explanation, sort_order) VALUES ('java-interface-payable', TRUE, '0 0
0', '0', '', '', 3);
INSERT INTO public.test_cases (question_id, is_hidden, stdin, expected_output, display_input, explanation, sort_order) VALUES ('java-interface-payable', TRUE, '10 99
10', '1000', '', '', 4);
INSERT INTO public.test_cases (question_id, is_hidden, stdin, expected_output, display_input, explanation, sort_order) VALUES ('java-interface-payable', TRUE, '3 400
0', '1200', '', '', 5);
INSERT INTO public.test_cases (question_id, is_hidden, stdin, expected_output, display_input, explanation, sort_order) VALUES ('java-interface-payable', TRUE, '1 1
999', '1000', '', '', 6);
INSERT INTO public.test_cases (question_id, is_hidden, stdin, expected_output, display_input, explanation, sort_order) VALUES ('java-interface-payable', TRUE, '7 150
25000', '26050', '', '', 7);
INSERT INTO public.questions (id, language_id, topic_id, title, slug, difficulty, marks, description, input_format, output_format, constraints, sample_input, sample_output, sample_explanation, function_signature, starter_code, starter_codes, locked_header, locked_footer, driver_mode, hints, is_published) VALUES ('java-exception-safe-divide', 'java', 'java-exception-handling', 'Exception Handling: Safe Array Division', 'java-exception-safe-divide', 'Medium', 5, 'Implement `safeDivide(int[] arr, int index, int divisor)` using `try-catch`: return `String.valueOf(arr[index] / divisor)` when valid, `"INVALID_INDEX"` on `ArrayIndexOutOfBoundsException`, and `"DIVIDE_BY_ZERO"` on `ArithmeticException`.', 'Line 1: n index divisor
Line 2: n integers', 'Division result string or exact exception code.', '0 <= n <= 100', '3 1 5
10 35 50', '7', 'arr[1] = 35, 35 / 5 = 7.', 'public static String safeDivide(int[] arr, int index, int divisor)', '    public static String safeDivide(int[] arr, int index, int divisor) {
        // Write your code here using try-catch
        return "";
    }', '{}'::jsonb, 'import java.util.*;

class Solution {', '}

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();
        int idx = sc.nextInt();
        int div = sc.nextInt();
        int[] arr = new int[n];
        for (int i = 0; i < n; i++) arr[i] = sc.nextInt();
        System.out.println(Solution.safeDivide(arr, idx, div));
    }
}', 'function', '["Wrap arr[index] / divisor inside a try block with two catch clauses."]'::jsonb, TRUE) ON CONFLICT (id) DO UPDATE SET title = EXCLUDED.title, difficulty = EXCLUDED.difficulty, marks = EXCLUDED.marks, description = EXCLUDED.description, starter_code = EXCLUDED.starter_code, locked_header = EXCLUDED.locked_header, locked_footer = EXCLUDED.locked_footer;
INSERT INTO public.question_solutions (question_id, reference_solution, server_driver_template) VALUES ('java-exception-safe-divide', '    public static String safeDivide(int[] arr, int index, int divisor) {
        try {
            return String.valueOf(arr[index] / divisor);
        } catch (ArrayIndexOutOfBoundsException e) {
            return "INVALID_INDEX";
        } catch (ArithmeticException e) {
            return "DIVIDE_BY_ZERO";
        }
    }', 'import java.util.*;

class Solution {
{{STUDENT_CODE}}
}

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();
        int idx = sc.nextInt();
        int div = sc.nextInt();
        int[] arr = new int[n];
        for (int i = 0; i < n; i++) arr[i] = sc.nextInt();
        System.out.println(Solution.safeDivide(arr, idx, div));
    }
}') ON CONFLICT (question_id) DO UPDATE SET reference_solution = EXCLUDED.reference_solution, server_driver_template = EXCLUDED.server_driver_template;
DELETE FROM public.test_cases WHERE question_id = 'java-exception-safe-divide';
INSERT INTO public.test_cases (question_id, is_hidden, stdin, expected_output, display_input, explanation, sort_order) VALUES ('java-exception-safe-divide', FALSE, '3 1 5
10 35 50', '7', 'arr=[10,35,50], idx=1, div=5', '35 / 5 = 7.', 1);
INSERT INTO public.test_cases (question_id, is_hidden, stdin, expected_output, display_input, explanation, sort_order) VALUES ('java-exception-safe-divide', FALSE, '3 5 2
10 20 30', 'INVALID_INDEX', 'arr=[10,20,30], idx=5, div=2', 'Out-of-bounds index caught.', 2);
INSERT INTO public.test_cases (question_id, is_hidden, stdin, expected_output, display_input, explanation, sort_order) VALUES ('java-exception-safe-divide', TRUE, '3 1 0
10 20 30', 'DIVIDE_BY_ZERO', '', '', 3);
INSERT INTO public.test_cases (question_id, is_hidden, stdin, expected_output, display_input, explanation, sort_order) VALUES ('java-exception-safe-divide', TRUE, '3 -1 2
10 20 30', 'INVALID_INDEX', '', '', 4);
INSERT INTO public.test_cases (question_id, is_hidden, stdin, expected_output, display_input, explanation, sort_order) VALUES ('java-exception-safe-divide', TRUE, '0 0 0', 'INVALID_INDEX', '', '', 5);
INSERT INTO public.test_cases (question_id, is_hidden, stdin, expected_output, display_input, explanation, sort_order) VALUES ('java-exception-safe-divide', TRUE, '3 2 -5
10 20 -35', '7', '', '', 6);
INSERT INTO public.test_cases (question_id, is_hidden, stdin, expected_output, display_input, explanation, sort_order) VALUES ('java-exception-safe-divide', TRUE, '2 0 4
0 10', '0', '', '', 7);
INSERT INTO public.questions (id, language_id, topic_id, title, slug, difficulty, marks, description, input_format, output_format, constraints, sample_input, sample_output, sample_explanation, function_signature, starter_code, starter_codes, locked_header, locked_footer, driver_mode, hints, is_published) VALUES ('q-1', 'java', 'java-basic-io', 'Hello World', 'q-1', 'Easy', 2, 'Write a standard program that outputs ''Hello, World!'' to the console output.', 'No input required', 'A single line containing: Hello, World!', 'Exact case and punctuation match required.', 'None', 'Hello, World!', 'Print the exact greeting string to standard output.', 'public static void main(String[] args)', 'public class Main {
    public static void main(String[] args) {
        System.out.println("Hello, World!");
    }
}', '{"Java":"public class Main {\n    public static void main(String[] args) {\n        System.out.println(\"Hello, World!\");\n    }\n}","Python":"print(\"Hello, World!\")","C":"#include <stdio.h>\n\nint main() {\n    printf(\"Hello, World!\\n\");\n    return 0;\n}","C++":"#include <iostream>\nusing namespace std;\n\nint main() {\n    cout << \"Hello, World!\" << endl;\n    return 0;\n}","JavaScript":"console.log(\"Hello, World!\");"}'::jsonb, '', '', 'program', '["Use System.out.println(\"Hello, World!\"); in Java."]'::jsonb, TRUE) ON CONFLICT (id) DO UPDATE SET title = EXCLUDED.title, difficulty = EXCLUDED.difficulty, marks = EXCLUDED.marks, description = EXCLUDED.description, starter_code = EXCLUDED.starter_code, locked_header = EXCLUDED.locked_header, locked_footer = EXCLUDED.locked_footer;
INSERT INTO public.question_solutions (question_id, reference_solution, server_driver_template) VALUES ('q-1', 'public class Main {
    public static void main(String[] args) {
        System.out.println("Hello, World!");
    }
}', '') ON CONFLICT (question_id) DO UPDATE SET reference_solution = EXCLUDED.reference_solution, server_driver_template = EXCLUDED.server_driver_template;
DELETE FROM public.test_cases WHERE question_id = 'q-1';
INSERT INTO public.test_cases (question_id, is_hidden, stdin, expected_output, display_input, explanation, sort_order) VALUES ('q-1', FALSE, '', 'Hello, World!', 'None', 'Prints exact greeting.', 1);
INSERT INTO public.test_cases (question_id, is_hidden, stdin, expected_output, display_input, explanation, sort_order) VALUES ('q-1', TRUE, '', 'Hello, World!', '', '', 2);
INSERT INTO public.questions (id, language_id, topic_id, title, slug, difficulty, marks, description, input_format, output_format, constraints, sample_input, sample_output, sample_explanation, function_signature, starter_code, starter_codes, locked_header, locked_footer, driver_mode, hints, is_published) VALUES ('q-2', 'java', 'java-operators', 'Sum of Two Numbers', 'q-2', 'Easy', 2, 'Initialize two integer variables a = 15 and b = 25, compute their sum, and print the calculated sum.', 'Predefined variables a = 15, b = 25', 'Print the integer sum to the console', 'Output must be 40.', 'a = 15, b = 25', '40', '15 + 25 = 40.', 'public static void main(String[] args)', 'public class Main {
    public static void main(String[] args) {
        int a = 15;
        int b = 25;
        int sum = a + b;
        System.out.println(sum);
    }
}', '{"Java":"public class Main {\n    public static void main(String[] args) {\n        int a = 15;\n        int b = 25;\n        int sum = a + b;\n        System.out.println(sum);\n    }\n}","Python":"a = 15\nb = 25\nprint(a + b)","C":"#include <stdio.h>\n\nint main() {\n    int a = 15, b = 25;\n    printf(\"%d\\n\", a + b);\n    return 0;\n}","C++":"#include <iostream>\nusing namespace std;\n\nint main() {\n    int a = 15, b = 25;\n    cout << (a + b) << endl;\n    return 0;\n}","JavaScript":"const a = 15;\nconst b = 25;\nconsole.log(a + b);"}'::jsonb, '', '', 'program', '["Use the + arithmetic operator on int variables."]'::jsonb, TRUE) ON CONFLICT (id) DO UPDATE SET title = EXCLUDED.title, difficulty = EXCLUDED.difficulty, marks = EXCLUDED.marks, description = EXCLUDED.description, starter_code = EXCLUDED.starter_code, locked_header = EXCLUDED.locked_header, locked_footer = EXCLUDED.locked_footer;
INSERT INTO public.question_solutions (question_id, reference_solution, server_driver_template) VALUES ('q-2', 'public class Main {
    public static void main(String[] args) {
        int a = 15;
        int b = 25;
        System.out.println(a + b);
    }
}', '') ON CONFLICT (question_id) DO UPDATE SET reference_solution = EXCLUDED.reference_solution, server_driver_template = EXCLUDED.server_driver_template;
DELETE FROM public.test_cases WHERE question_id = 'q-2';
INSERT INTO public.test_cases (question_id, is_hidden, stdin, expected_output, display_input, explanation, sort_order) VALUES ('q-2', FALSE, '', '40', 'a = 15, b = 25', '15 + 25 equals 40.', 1);
INSERT INTO public.test_cases (question_id, is_hidden, stdin, expected_output, display_input, explanation, sort_order) VALUES ('q-2', TRUE, '', '40', '', '', 2);
INSERT INTO public.questions (id, language_id, topic_id, title, slug, difficulty, marks, description, input_format, output_format, constraints, sample_input, sample_output, sample_explanation, function_signature, starter_code, starter_codes, locked_header, locked_footer, driver_mode, hints, is_published) VALUES ('q-3', 'java', 'java-conditionals', 'Even or Odd', 'q-3', 'Easy', 2, 'Given an integer n = 18, check whether the number is even or odd. Print ''Even'' if it is divisible by 2, else print ''Odd''.', 'Predefined integer n = 18', 'Print ''Even'' or ''Odd''', 'Exact casing: Even or Odd.', 'n = 18', 'Even', '18 % 2 == 0, so output is Even.', 'public static void main(String[] args)', 'public class Main {
    public static void main(String[] args) {
        int n = 18;
        if (n % 2 == 0) {
            System.out.println("Even");
        } else {
            System.out.println("Odd");
        }
    }
}', '{"Java":"public class Main {\n    public static void main(String[] args) {\n        int n = 18;\n        if (n % 2 == 0) {\n            System.out.println(\"Even\");\n        } else {\n            System.out.println(\"Odd\");\n        }\n    }\n}","Python":"n = 18\nif n % 2 == 0:\n    print(\"Even\")\nelse:\n    print(\"Odd\")","C":"#include <stdio.h>\n\nint main() {\n    int n = 18;\n    if (n % 2 == 0) {\n        printf(\"Even\\n\");\n    } else {\n        printf(\"Odd\\n\");\n    }\n    return 0;\n}","C++":"#include <iostream>\nusing namespace std;\n\nint main() {\n    int n = 18;\n    if (n % 2 == 0) {\n        cout << \"Even\" << endl;\n    } else {\n        cout << \"Odd\" << endl;\n    }\n    return 0;\n}","JavaScript":"const n = 18;\nif (n % 2 === 0) {\n    console.log(\"Even\");\n} else {\n    console.log(\"Odd\");\n}"}'::jsonb, '', '', 'program', '["Check divisibility using modulo operator n % 2 == 0."]'::jsonb, TRUE) ON CONFLICT (id) DO UPDATE SET title = EXCLUDED.title, difficulty = EXCLUDED.difficulty, marks = EXCLUDED.marks, description = EXCLUDED.description, starter_code = EXCLUDED.starter_code, locked_header = EXCLUDED.locked_header, locked_footer = EXCLUDED.locked_footer;
INSERT INTO public.question_solutions (question_id, reference_solution, server_driver_template) VALUES ('q-3', 'public class Main {
    public static void main(String[] args) {
        int n = 18;
        System.out.println(n % 2 == 0 ? "Even" : "Odd");
    }
}', '') ON CONFLICT (question_id) DO UPDATE SET reference_solution = EXCLUDED.reference_solution, server_driver_template = EXCLUDED.server_driver_template;
DELETE FROM public.test_cases WHERE question_id = 'q-3';
INSERT INTO public.test_cases (question_id, is_hidden, stdin, expected_output, display_input, explanation, sort_order) VALUES ('q-3', FALSE, '', 'Even', 'n = 18', '18 is divisible by 2.', 1);
INSERT INTO public.test_cases (question_id, is_hidden, stdin, expected_output, display_input, explanation, sort_order) VALUES ('q-3', TRUE, '', 'Even', '', '', 2);
INSERT INTO public.questions (id, language_id, topic_id, title, slug, difficulty, marks, description, input_format, output_format, constraints, sample_input, sample_output, sample_explanation, function_signature, starter_code, starter_codes, locked_header, locked_footer, driver_mode, hints, is_published) VALUES ('q-4', 'java', 'java-strings', 'Reverse String Literal (Classic)', 'q-4', 'Easy', 2, 'Given a string str = ''CodeForge'', reverse the characters in the string and print the reversed result.', 'String str = ''CodeForge''', 'Print the reversed string', 'Preserve character casing.', 'str = ''CodeForge''', 'egroFedoC', 'Characters in ''CodeForge'' reversed from end to start form ''egroFedoC''.', 'public static void main(String[] args)', 'public class Main {
    public static void main(String[] args) {
        String str = "CodeForge";
        StringBuilder sb = new StringBuilder(str);
        System.out.println(sb.reverse().toString());
    }
}', '{"Java":"public class Main {\n    public static void main(String[] args) {\n        String str = \"CodeForge\";\n        StringBuilder sb = new StringBuilder(str);\n        System.out.println(sb.reverse().toString());\n    }\n}","Python":"str_val = \"CodeForge\"\nprint(str_val[::-1])","C":"#include <stdio.h>\n#include <string.h>\n\nint main() {\n    char str[] = \"CodeForge\";\n    int len = strlen(str);\n    for (int i = len - 1; i >= 0; i--) {\n        putchar(str[i]);\n    }\n    putchar(''\\n'');\n    return 0;\n}","C++":"#include <iostream>\n#include <string>\n#include <algorithm>\nusing namespace std;\n\nint main() {\n    string s = \"CodeForge\";\n    reverse(s.begin(), s.end());\n    cout << s << endl;\n    return 0;\n}","JavaScript":"const str = \"CodeForge\";\nconsole.log(str.split(\"\").reverse().join(\"\"));"}'::jsonb, '', '', 'program', '["Use StringBuilder(str).reverse().toString() in Java."]'::jsonb, TRUE) ON CONFLICT (id) DO UPDATE SET title = EXCLUDED.title, difficulty = EXCLUDED.difficulty, marks = EXCLUDED.marks, description = EXCLUDED.description, starter_code = EXCLUDED.starter_code, locked_header = EXCLUDED.locked_header, locked_footer = EXCLUDED.locked_footer;
INSERT INTO public.question_solutions (question_id, reference_solution, server_driver_template) VALUES ('q-4', 'public class Main {
    public static void main(String[] args) {
        System.out.println(new StringBuilder("CodeForge").reverse().toString());
    }
}', '') ON CONFLICT (question_id) DO UPDATE SET reference_solution = EXCLUDED.reference_solution, server_driver_template = EXCLUDED.server_driver_template;
DELETE FROM public.test_cases WHERE question_id = 'q-4';
INSERT INTO public.test_cases (question_id, is_hidden, stdin, expected_output, display_input, explanation, sort_order) VALUES ('q-4', FALSE, '', 'egroFedoC', 'str = ''CodeForge''', 'Reverses ''CodeForge''.', 1);
INSERT INTO public.test_cases (question_id, is_hidden, stdin, expected_output, display_input, explanation, sort_order) VALUES ('q-4', TRUE, '', 'egroFedoC', '', '', 2);
INSERT INTO public.questions (id, language_id, topic_id, title, slug, difficulty, marks, description, input_format, output_format, constraints, sample_input, sample_output, sample_explanation, function_signature, starter_code, starter_codes, locked_header, locked_footer, driver_mode, hints, is_published) VALUES ('q-5', 'java', 'java-conditionals', 'Find the Largest of Three Numbers', 'q-5', 'Easy', 2, 'Given three numbers a = 45, b = 89, and c = 32, determine the largest number and print it to the console.', 'Variables a = 45, b = 89, c = 32', 'Print the largest integer', 'All three inputs are integers.', 'a = 45, b = 89, c = 32', '89', '89 is greater than 45 and 32.', 'public static void main(String[] args)', 'public class Main {
    public static void main(String[] args) {
        int a = 45;
        int b = 89;
        int c = 32;
        int max = a;
        if (b > max) max = b;
        if (c > max) max = c;
        System.out.println(max);
    }
}', '{"Java":"public class Main {\n    public static void main(String[] args) {\n        int a = 45;\n        int b = 89;\n        int c = 32;\n        int max = a;\n        if (b > max) max = b;\n        if (c > max) max = c;\n        System.out.println(max);\n    }\n}","Python":"a, b, c = 45, 89, 32\nprint(max(a, b, c))","C":"#include <stdio.h>\n\nint main() {\n    int a = 45, b = 89, c = 32;\n    int max = a;\n    if (b > max) max = b;\n    if (c > max) max = c;\n    printf(\"%d\\n\", max);\n    return 0;\n}","C++":"#include <iostream>\n#include <algorithm>\nusing namespace std;\n\nint main() {\n    int a = 45, b = 89, c = 32;\n    cout << max({a, b, c}) << endl;\n    return 0;\n}","JavaScript":"const a = 45, b = 89, c = 32;\nconsole.log(Math.max(a, b, c));"}'::jsonb, '', '', 'program', '["Compare sequentially with a running max variable."]'::jsonb, TRUE) ON CONFLICT (id) DO UPDATE SET title = EXCLUDED.title, difficulty = EXCLUDED.difficulty, marks = EXCLUDED.marks, description = EXCLUDED.description, starter_code = EXCLUDED.starter_code, locked_header = EXCLUDED.locked_header, locked_footer = EXCLUDED.locked_footer;
INSERT INTO public.question_solutions (question_id, reference_solution, server_driver_template) VALUES ('q-5', 'public class Main {
    public static void main(String[] args) {
        System.out.println(Math.max(45, Math.max(89, 32)));
    }
}', '') ON CONFLICT (question_id) DO UPDATE SET reference_solution = EXCLUDED.reference_solution, server_driver_template = EXCLUDED.server_driver_template;
DELETE FROM public.test_cases WHERE question_id = 'q-5';
INSERT INTO public.test_cases (question_id, is_hidden, stdin, expected_output, display_input, explanation, sort_order) VALUES ('q-5', FALSE, '', '89', 'a = 45, b = 89, c = 32', 'Maximum is 89.', 1);
INSERT INTO public.test_cases (question_id, is_hidden, stdin, expected_output, display_input, explanation, sort_order) VALUES ('q-5', TRUE, '', '89', '', '', 2);
INSERT INTO public.questions (id, language_id, topic_id, title, slug, difficulty, marks, description, input_format, output_format, constraints, sample_input, sample_output, sample_explanation, function_signature, starter_code, starter_codes, locked_header, locked_footer, driver_mode, hints, is_published) VALUES ('q-6', 'java', 'java-loops', 'Factorial of a Number', 'q-6', 'Medium', 3, 'Calculate the factorial of integer n = 5 (5! = 5 * 4 * 3 * 2 * 1) and print the result.', 'n = 5', 'Print the factorial integer', '0 <= n <= 12.', 'n = 5', '120', '1 * 2 * 3 * 4 * 5 = 120.', 'public static void main(String[] args)', 'public class Main {
    public static void main(String[] args) {
        int n = 5;
        int fact = 1;
        for (int i = 1; i <= n; i++) {
            fact *= i;
        }
        System.out.println(fact);
    }
}', '{"Java":"public class Main {\n    public static void main(String[] args) {\n        int n = 5;\n        int fact = 1;\n        for (int i = 1; i <= n; i++) {\n            fact *= i;\n        }\n        System.out.println(fact);\n    }\n}","Python":"n = 5\nfact = 1\nfor i in range(1, n + 1):\n    fact *= i\nprint(fact)","C":"#include <stdio.h>\n\nint main() {\n    int n = 5, fact = 1;\n    for (int i = 1; i <= n; i++) {\n        fact *= i;\n    }\n    printf(\"%d\\n\", fact);\n    return 0;\n}","C++":"#include <iostream>\nusing namespace std;\n\nint main() {\n    int n = 5, fact = 1;\n    for (int i = 1; i <= n; i++) {\n        fact *= i;\n    }\n    cout << fact << endl;\n    return 0;\n}","JavaScript":"let n = 5;\nlet fact = 1;\nfor (let i = 1; i <= n; i++) {\n    fact *= i;\n}\nconsole.log(fact);"}'::jsonb, '', '', 'program', '["Accumulate product from i = 1 to n in a loop."]'::jsonb, TRUE) ON CONFLICT (id) DO UPDATE SET title = EXCLUDED.title, difficulty = EXCLUDED.difficulty, marks = EXCLUDED.marks, description = EXCLUDED.description, starter_code = EXCLUDED.starter_code, locked_header = EXCLUDED.locked_header, locked_footer = EXCLUDED.locked_footer;
INSERT INTO public.question_solutions (question_id, reference_solution, server_driver_template) VALUES ('q-6', 'public class Main {
    public static void main(String[] args) {
        int fact = 1;
        for (int i = 1; i <= 5; i++) fact *= i;
        System.out.println(fact);
    }
}', '') ON CONFLICT (question_id) DO UPDATE SET reference_solution = EXCLUDED.reference_solution, server_driver_template = EXCLUDED.server_driver_template;
DELETE FROM public.test_cases WHERE question_id = 'q-6';
INSERT INTO public.test_cases (question_id, is_hidden, stdin, expected_output, display_input, explanation, sort_order) VALUES ('q-6', FALSE, '', '120', 'n = 5', '5! = 120.', 1);
INSERT INTO public.test_cases (question_id, is_hidden, stdin, expected_output, display_input, explanation, sort_order) VALUES ('q-6', TRUE, '', '120', '', '', 2);
INSERT INTO public.questions (id, language_id, topic_id, title, slug, difficulty, marks, description, input_format, output_format, constraints, sample_input, sample_output, sample_explanation, function_signature, starter_code, starter_codes, locked_header, locked_footer, driver_mode, hints, is_published) VALUES ('q-7', 'java', 'java-operators', 'Area of Rectangle', 'q-7', 'Easy', 2, 'Calculate the area of a rectangle with length = 12 and width = 8, then print the calculated area.', 'length = 12, width = 8', 'Print the rectangle area', 'Positive integer dimensions.', 'length = 12, width = 8', '96', '12 * 8 = 96.', 'public static void main(String[] args)', 'public class Main {
    public static void main(String[] args) {
        int length = 12;
        int width = 8;
        int area = length * width;
        System.out.println(area);
    }
}', '{"Java":"public class Main {\n    public static void main(String[] args) {\n        int length = 12;\n        int width = 8;\n        int area = length * width;\n        System.out.println(area);\n    }\n}","Python":"length = 12\nwidth = 8\nprint(length * width)","C":"#include <stdio.h>\n\nint main() {\n    int length = 12, width = 8;\n    printf(\"%d\\n\", length * width);\n    return 0;\n}","C++":"#include <iostream>\nusing namespace std;\n\nint main() {\n    int length = 12, width = 8;\n    cout << (length * width) << endl;\n    return 0;\n}","JavaScript":"const length = 12, width = 8;\nconsole.log(length * width);"}'::jsonb, '', '', 'program', '["Multiply length and width using *."]'::jsonb, TRUE) ON CONFLICT (id) DO UPDATE SET title = EXCLUDED.title, difficulty = EXCLUDED.difficulty, marks = EXCLUDED.marks, description = EXCLUDED.description, starter_code = EXCLUDED.starter_code, locked_header = EXCLUDED.locked_header, locked_footer = EXCLUDED.locked_footer;
INSERT INTO public.question_solutions (question_id, reference_solution, server_driver_template) VALUES ('q-7', 'public class Main {
    public static void main(String[] args) {
        System.out.println(12 * 8);
    }
}', '') ON CONFLICT (question_id) DO UPDATE SET reference_solution = EXCLUDED.reference_solution, server_driver_template = EXCLUDED.server_driver_template;
DELETE FROM public.test_cases WHERE question_id = 'q-7';
INSERT INTO public.test_cases (question_id, is_hidden, stdin, expected_output, display_input, explanation, sort_order) VALUES ('q-7', FALSE, '', '96', 'length = 12, width = 8', '12 * 8 = 96.', 1);
INSERT INTO public.test_cases (question_id, is_hidden, stdin, expected_output, display_input, explanation, sort_order) VALUES ('q-7', TRUE, '', '96', '', '', 2);
INSERT INTO public.questions (id, language_id, topic_id, title, slug, difficulty, marks, description, input_format, output_format, constraints, sample_input, sample_output, sample_explanation, function_signature, starter_code, starter_codes, locked_header, locked_footer, driver_mode, hints, is_published) VALUES ('q-8', 'java', 'java-operators', 'Cube of a Number', 'q-8', 'Easy', 2, 'Calculate the cube of integer n = 5 (n * n * n) and print the result.', 'n = 5', 'Print the cube of n', 'Integer output.', 'n = 5', '125', '5 * 5 * 5 = 125.', 'public static void main(String[] args)', 'public class Main {
    public static void main(String[] args) {
        int n = 5;
        int cube = n * n * n;
        System.out.println(cube);
    }
}', '{"Java":"public class Main {\n    public static void main(String[] args) {\n        int n = 5;\n        int cube = n * n * n;\n        System.out.println(cube);\n    }\n}","Python":"n = 5\nprint(n ** 3)","C":"#include <stdio.h>\n\nint main() {\n    int n = 5;\n    printf(\"%d\\n\", n * n * n);\n    return 0;\n}","C++":"#include <iostream>\nusing namespace std;\n\nint main() {\n    int n = 5;\n    cout << (n * n * n) << endl;\n    return 0;\n}","JavaScript":"const n = 5;\nconsole.log(n ** 3);"}'::jsonb, '', '', 'program', '["Compute n * n * n."]'::jsonb, TRUE) ON CONFLICT (id) DO UPDATE SET title = EXCLUDED.title, difficulty = EXCLUDED.difficulty, marks = EXCLUDED.marks, description = EXCLUDED.description, starter_code = EXCLUDED.starter_code, locked_header = EXCLUDED.locked_header, locked_footer = EXCLUDED.locked_footer;
INSERT INTO public.question_solutions (question_id, reference_solution, server_driver_template) VALUES ('q-8', 'public class Main {
    public static void main(String[] args) {
        System.out.println(5 * 5 * 5);
    }
}', '') ON CONFLICT (question_id) DO UPDATE SET reference_solution = EXCLUDED.reference_solution, server_driver_template = EXCLUDED.server_driver_template;
DELETE FROM public.test_cases WHERE question_id = 'q-8';
INSERT INTO public.test_cases (question_id, is_hidden, stdin, expected_output, display_input, explanation, sort_order) VALUES ('q-8', FALSE, '', '125', 'n = 5', '5^3 = 125.', 1);
INSERT INTO public.test_cases (question_id, is_hidden, stdin, expected_output, display_input, explanation, sort_order) VALUES ('q-8', TRUE, '', '125', '', '', 2);
INSERT INTO public.questions (id, language_id, topic_id, title, slug, difficulty, marks, description, input_format, output_format, constraints, sample_input, sample_output, sample_explanation, function_signature, starter_code, starter_codes, locked_header, locked_footer, driver_mode, hints, is_published) VALUES ('q-9', 'java', 'java-basic-io', 'Celsius to Fahrenheit', 'q-9', 'Easy', 2, 'Convert a temperature of 25 degrees Celsius to Fahrenheit using formula (C * 9 / 5) + 32 and print the result.', 'celsius = 25', 'Print the temperature in Fahrenheit', 'Use integer arithmetic as specified.', 'celsius = 25', '77', '(25 * 9 / 5) + 32 = 45 + 32 = 77.', 'public static void main(String[] args)', 'public class Main {
    public static void main(String[] args) {
        int celsius = 25;
        int fahrenheit = (celsius * 9 / 5) + 32;
        System.out.println(fahrenheit);
    }
}', '{"Java":"public class Main {\n    public static void main(String[] args) {\n        int celsius = 25;\n        int fahrenheit = (celsius * 9 / 5) + 32;\n        System.out.println(fahrenheit);\n    }\n}","Python":"celsius = 25\nfahrenheit = (celsius * 9 // 5) + 32\nprint(fahrenheit)","C":"#include <stdio.h>\n\nint main() {\n    int celsius = 25;\n    int fahrenheit = (celsius * 9 / 5) + 32;\n    printf(\"%d\\n\", fahrenheit);\n    return 0;\n}","C++":"#include <iostream>\nusing namespace std;\n\nint main() {\n    int celsius = 25;\n    int fahrenheit = (celsius * 9 / 5) + 32;\n    cout << fahrenheit << endl;\n    return 0;\n}","JavaScript":"const celsius = 25;\nconst fahrenheit = Math.floor((celsius * 9) / 5) + 32;\nconsole.log(fahrenheit);"}'::jsonb, '', '', 'program', '["Multiply before dividing when using integer arithmetic."]'::jsonb, TRUE) ON CONFLICT (id) DO UPDATE SET title = EXCLUDED.title, difficulty = EXCLUDED.difficulty, marks = EXCLUDED.marks, description = EXCLUDED.description, starter_code = EXCLUDED.starter_code, locked_header = EXCLUDED.locked_header, locked_footer = EXCLUDED.locked_footer;
INSERT INTO public.question_solutions (question_id, reference_solution, server_driver_template) VALUES ('q-9', 'public class Main {
    public static void main(String[] args) {
        System.out.println((25 * 9 / 5) + 32);
    }
}', '') ON CONFLICT (question_id) DO UPDATE SET reference_solution = EXCLUDED.reference_solution, server_driver_template = EXCLUDED.server_driver_template;
DELETE FROM public.test_cases WHERE question_id = 'q-9';
INSERT INTO public.test_cases (question_id, is_hidden, stdin, expected_output, display_input, explanation, sort_order) VALUES ('q-9', FALSE, '', '77', 'celsius = 25', '25 C equals 77 F.', 1);
INSERT INTO public.test_cases (question_id, is_hidden, stdin, expected_output, display_input, explanation, sort_order) VALUES ('q-9', TRUE, '', '77', '', '', 2);
INSERT INTO public.questions (id, language_id, topic_id, title, slug, difficulty, marks, description, input_format, output_format, constraints, sample_input, sample_output, sample_explanation, function_signature, starter_code, starter_codes, locked_header, locked_footer, driver_mode, hints, is_published) VALUES ('q-10', 'java', 'java-basic-io', 'Simple Interest Calculator', 'q-10', 'Easy', 2, 'Calculate simple interest for Principal = 1000, Rate = 5, and Time = 2 years using formula (P * R * T) / 100, and print the interest.', 'P = 1000, R = 5, T = 2', 'Print the calculated interest value', 'Integer division.', 'P = 1000, R = 5, T = 2', '100', '(1000 * 5 * 2) / 100 = 100.', 'public static void main(String[] args)', 'public class Main {
    public static void main(String[] args) {
        int principal = 1000;
        int rate = 5;
        int time = 2;
        int interest = (principal * rate * time) / 100;
        System.out.println(interest);
    }
}', '{"Java":"public class Main {\n    public static void main(String[] args) {\n        int principal = 1000;\n        int rate = 5;\n        int time = 2;\n        int interest = (principal * rate * time) / 100;\n        System.out.println(interest);\n    }\n}","Python":"principal = 1000\nrate = 5\ntime = 2\ninterest = (principal * rate * time) // 100\nprint(interest)","C":"#include <stdio.h>\n\nint main() {\n    int principal = 1000, rate = 5, time = 2;\n    int interest = (principal * rate * time) / 100;\n    printf(\"%d\\n\", interest);\n    return 0;\n}","C++":"#include <iostream>\nusing namespace std;\n\nint main() {\n    int principal = 1000, rate = 5, time = 2;\n    int interest = (principal * rate * time) / 100;\n    cout << interest << endl;\n    return 0;\n}","JavaScript":"const principal = 1000, rate = 5, time = 2;\nconst interest = (principal * rate * time) / 100;\nconsole.log(interest);"}'::jsonb, '', '', 'program', '["Compute (principal * rate * time) / 100."]'::jsonb, TRUE) ON CONFLICT (id) DO UPDATE SET title = EXCLUDED.title, difficulty = EXCLUDED.difficulty, marks = EXCLUDED.marks, description = EXCLUDED.description, starter_code = EXCLUDED.starter_code, locked_header = EXCLUDED.locked_header, locked_footer = EXCLUDED.locked_footer;
INSERT INTO public.question_solutions (question_id, reference_solution, server_driver_template) VALUES ('q-10', 'public class Main {
    public static void main(String[] args) {
        System.out.println((1000 * 5 * 2) / 100);
    }
}', '') ON CONFLICT (question_id) DO UPDATE SET reference_solution = EXCLUDED.reference_solution, server_driver_template = EXCLUDED.server_driver_template;
DELETE FROM public.test_cases WHERE question_id = 'q-10';
INSERT INTO public.test_cases (question_id, is_hidden, stdin, expected_output, display_input, explanation, sort_order) VALUES ('q-10', FALSE, '', '100', 'P = 1000, R = 5, T = 2', 'Interest is 100.', 1);
INSERT INTO public.test_cases (question_id, is_hidden, stdin, expected_output, display_input, explanation, sort_order) VALUES ('q-10', TRUE, '', '100', '', '', 2);
INSERT INTO public.questions (id, language_id, topic_id, title, slug, difficulty, marks, description, input_format, output_format, constraints, sample_input, sample_output, sample_explanation, function_signature, starter_code, starter_codes, locked_header, locked_footer, driver_mode, hints, is_published) VALUES ('py-word-freq', 'python', 'python-dicts-sets', 'Word Frequency Counter (Python)', 'py-word-freq', 'Easy', 5, 'Implement count_words(sentence) that returns a dictionary mapping each lowercase word to its count, printed sorted alphabetically by word as `word:count` pairs separated by spaces.', 'A single line containing space-separated words.', 'Sorted word:count pairs separated by single spaces, or EMPTY if blank.', '1 <= length of sentence <= 1000', 'Java Python java code python', 'code:1 java:2 python:2', 'Words are lowercased and counted: code(1), java(2), python(2).', 'def count_words(sentence: str) -> dict:', 'def count_words(sentence: str) -> dict:
    # Write your code here
    return {}', '{}'::jsonb, '# Locked driver imports
import sys
', '
# Locked driver main
s = sys.stdin.read().strip()
res = count_words(s)
if not res:
    print(''EMPTY'')
else:
    print('' ''.join(f''{k}:{res[k]}'' for k in sorted(res)))', 'function', '["Use sentence.lower().split() and iterate into a dict."]'::jsonb, TRUE) ON CONFLICT (id) DO UPDATE SET title = EXCLUDED.title, difficulty = EXCLUDED.difficulty, marks = EXCLUDED.marks, description = EXCLUDED.description, starter_code = EXCLUDED.starter_code, locked_header = EXCLUDED.locked_header, locked_footer = EXCLUDED.locked_footer;
INSERT INTO public.question_solutions (question_id, reference_solution, server_driver_template) VALUES ('py-word-freq', 'def count_words(sentence: str) -> dict:
    freq = {}
    for word in sentence.lower().split():
        freq[word] = freq.get(word, 0) + 1
    return freq', 'import sys

{{STUDENT_CODE}}

s = sys.stdin.read().strip()
res = count_words(s)
if not res:
    print(''EMPTY'')
else:
    print('' ''.join(f''{k}:{res[k]}'' for k in sorted(res)))') ON CONFLICT (question_id) DO UPDATE SET reference_solution = EXCLUDED.reference_solution, server_driver_template = EXCLUDED.server_driver_template;
DELETE FROM public.test_cases WHERE question_id = 'py-word-freq';
INSERT INTO public.test_cases (question_id, is_hidden, stdin, expected_output, display_input, explanation, sort_order) VALUES ('py-word-freq', FALSE, 'Java Python java code python', 'code:1 java:2 python:2', '"Java Python java code python"', 'Case-insensitive counting sorted by key.', 1);
INSERT INTO public.test_cases (question_id, is_hidden, stdin, expected_output, display_input, explanation, sort_order) VALUES ('py-word-freq', FALSE, 'hello', 'hello:1', '"hello"', 'Single word input.', 2);
INSERT INTO public.test_cases (question_id, is_hidden, stdin, expected_output, display_input, explanation, sort_order) VALUES ('py-word-freq', TRUE, '', 'EMPTY', '', '', 3);
INSERT INTO public.test_cases (question_id, is_hidden, stdin, expected_output, display_input, explanation, sort_order) VALUES ('py-word-freq', TRUE, 'A a B b a', 'a:3 b:2', '', '', 4);
INSERT INTO public.test_cases (question_id, is_hidden, stdin, expected_output, display_input, explanation, sort_order) VALUES ('py-word-freq', TRUE, 'one two three', 'one:1 three:1 two:1', '', '', 5);
INSERT INTO public.test_cases (question_id, is_hidden, stdin, expected_output, display_input, explanation, sort_order) VALUES ('py-word-freq', TRUE, '  spaced   out  spaced ', 'out:1 spaced:2', '', '', 6);
INSERT INTO public.questions (id, language_id, topic_id, title, slug, difficulty, marks, description, input_format, output_format, constraints, sample_input, sample_output, sample_explanation, function_signature, starter_code, starter_codes, locked_header, locked_footer, driver_mode, hints, is_published) VALUES ('cpp-two-sum-sorted', 'cpp', 'cpp-stl-vectors', 'Pair Sum Count (C++ STL)', 'cpp-two-sum-sorted', 'Medium', 5, 'Implement `bool hasPairWithSum(const vector<int>& nums, int target)` to determine whether two distinct indices i != j exist such that nums[i] + nums[j] == target.', 'Line 1: n target
Line 2: n space-separated integers', 'YES or NO', '0 <= n <= 10000, -10^6 <= nums[i], target <= 10^6', '5 9
2 7 11 15 1', 'YES', '2 + 7 = 9.', 'bool hasPairWithSum(const vector<int>& nums, int target)', 'bool hasPairWithSum(const vector<int>& nums, int target) {
    // Write your code here
    return false;
}', '{}'::jsonb, '#include <iostream>
#include <vector>
#include <unordered_set>
using namespace std;
', '
int main() {
    int n, target;
    if (!(cin >> n >> target)) return 0;
    vector<int> nums(n);
    for (int i = 0; i < n; i++) cin >> nums[i];
    cout << (hasPairWithSum(nums, target) ? "YES" : "NO") << endl;
    return 0;
}', 'function', '["Store previously seen elements in an unordered_set<int> and check if (target - x) exists."]'::jsonb, TRUE) ON CONFLICT (id) DO UPDATE SET title = EXCLUDED.title, difficulty = EXCLUDED.difficulty, marks = EXCLUDED.marks, description = EXCLUDED.description, starter_code = EXCLUDED.starter_code, locked_header = EXCLUDED.locked_header, locked_footer = EXCLUDED.locked_footer;
INSERT INTO public.question_solutions (question_id, reference_solution, server_driver_template) VALUES ('cpp-two-sum-sorted', 'bool hasPairWithSum(const vector<int>& nums, int target) {
    unordered_set<int> seen;
    for (int x : nums) {
        if (seen.count(target - x)) return true;
        seen.insert(x);
    }
    return false;
}', '#include <iostream>
#include <vector>
#include <unordered_set>
using namespace std;

{{STUDENT_CODE}}

int main() {
    int n, target;
    if (!(cin >> n >> target)) return 0;
    vector<int> nums(n);
    for (int i = 0; i < n; i++) cin >> nums[i];
    cout << (hasPairWithSum(nums, target) ? "YES" : "NO") << endl;
    return 0;
}') ON CONFLICT (question_id) DO UPDATE SET reference_solution = EXCLUDED.reference_solution, server_driver_template = EXCLUDED.server_driver_template;
DELETE FROM public.test_cases WHERE question_id = 'cpp-two-sum-sorted';
INSERT INTO public.test_cases (question_id, is_hidden, stdin, expected_output, display_input, explanation, sort_order) VALUES ('cpp-two-sum-sorted', FALSE, '5 9
2 7 11 15 1', 'YES', 'nums=[2,7,11,15,1], target=9', '2 + 7 = 9.', 1);
INSERT INTO public.test_cases (question_id, is_hidden, stdin, expected_output, display_input, explanation, sort_order) VALUES ('cpp-two-sum-sorted', FALSE, '3 10
5 1 2', 'NO', 'nums=[5,1,2], target=10', 'Cannot reuse index 0 twice.', 2);
INSERT INTO public.test_cases (question_id, is_hidden, stdin, expected_output, display_input, explanation, sort_order) VALUES ('cpp-two-sum-sorted', TRUE, '0 5', 'NO', '', '', 3);
INSERT INTO public.test_cases (question_id, is_hidden, stdin, expected_output, display_input, explanation, sort_order) VALUES ('cpp-two-sum-sorted', TRUE, '2 8
4 4', 'YES', '', '', 4);
INSERT INTO public.test_cases (question_id, is_hidden, stdin, expected_output, display_input, explanation, sort_order) VALUES ('cpp-two-sum-sorted', TRUE, '4 -10
-3 -7 1 5', 'YES', '', '', 5);
INSERT INTO public.test_cases (question_id, is_hidden, stdin, expected_output, display_input, explanation, sort_order) VALUES ('cpp-two-sum-sorted', TRUE, '4 100
1 2 3 4', 'NO', '', '', 6);
INSERT INTO public.questions (id, language_id, topic_id, title, slug, difficulty, marks, description, input_format, output_format, constraints, sample_input, sample_output, sample_explanation, function_signature, starter_code, starter_codes, locked_header, locked_footer, driver_mode, hints, is_published) VALUES ('c-array-reverse', 'c', 'c-arrays-strings', 'Reverse Array In-Place (C)', 'c-array-reverse', 'Easy', 5, 'Write a C function `void reverseArray(int arr[], int n)` that reverses the elements of array `arr` in-place using pointers or two indices.', 'Line 1: n
Line 2: n integers', 'Reversed array elements separated by spaces', '1 <= n <= 1000', '5
10 20 30 40 50', '50 40 30 20 10', 'Swap symmetric elements from ends toward center.', 'void reverseArray(int arr[], int n)', 'void reverseArray(int arr[], int n) {
    // Write your code here
}', '{}'::jsonb, '#include <stdio.h>
', '
int main() {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    int arr[1005];
    for (int i = 0; i < n; i++) scanf("%d", &arr[i]);
    reverseArray(arr, n);
    for (int i = 0; i < n; i++) printf("%s%d", i ? " " : "", arr[i]);
    printf("\n");
    return 0;
}', 'function', '["Use left = 0 and right = n - 1, swap while left < right."]'::jsonb, TRUE) ON CONFLICT (id) DO UPDATE SET title = EXCLUDED.title, difficulty = EXCLUDED.difficulty, marks = EXCLUDED.marks, description = EXCLUDED.description, starter_code = EXCLUDED.starter_code, locked_header = EXCLUDED.locked_header, locked_footer = EXCLUDED.locked_footer;
INSERT INTO public.question_solutions (question_id, reference_solution, server_driver_template) VALUES ('c-array-reverse', 'void reverseArray(int arr[], int n) {
    int l = 0, r = n - 1;
    while (l < r) {
        int tmp = arr[l];
        arr[l] = arr[r];
        arr[r] = tmp;
        l++;
        r--;
    }
}', '#include <stdio.h>

{{STUDENT_CODE}}

int main() {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    int arr[1005];
    for (int i = 0; i < n; i++) scanf("%d", &arr[i]);
    reverseArray(arr, n);
    for (int i = 0; i < n; i++) printf("%s%d", i ? " " : "", arr[i]);
    printf("\n");
    return 0;
}') ON CONFLICT (question_id) DO UPDATE SET reference_solution = EXCLUDED.reference_solution, server_driver_template = EXCLUDED.server_driver_template;
DELETE FROM public.test_cases WHERE question_id = 'c-array-reverse';
INSERT INTO public.test_cases (question_id, is_hidden, stdin, expected_output, display_input, explanation, sort_order) VALUES ('c-array-reverse', FALSE, '5
10 20 30 40 50', '50 40 30 20 10', 'arr = [10, 20, 30, 40, 50]', 'Array reversed.', 1);
INSERT INTO public.test_cases (question_id, is_hidden, stdin, expected_output, display_input, explanation, sort_order) VALUES ('c-array-reverse', FALSE, '1
99', '99', 'arr = [99]', 'Single element stays unchanged.', 2);
INSERT INTO public.test_cases (question_id, is_hidden, stdin, expected_output, display_input, explanation, sort_order) VALUES ('c-array-reverse', TRUE, '2
1 2', '2 1', '', '', 3);
INSERT INTO public.test_cases (question_id, is_hidden, stdin, expected_output, display_input, explanation, sort_order) VALUES ('c-array-reverse', TRUE, '4
-5 0 5 -10', '-10 5 0 -5', '', '', 4);
INSERT INTO public.test_cases (question_id, is_hidden, stdin, expected_output, display_input, explanation, sort_order) VALUES ('c-array-reverse', TRUE, '6
1 2 3 4 5 6', '6 5 4 3 2 1', '', '', 5);
INSERT INTO public.questions (id, language_id, topic_id, title, slug, difficulty, marks, description, input_format, output_format, constraints, sample_input, sample_output, sample_explanation, function_signature, starter_code, starter_codes, locked_header, locked_footer, driver_mode, hints, is_published) VALUES ('js-chunk-array', 'javascript', 'js-algorithms', 'Array Deduplicate & Sort (JavaScript)', 'js-chunk-array', 'Easy', 5, 'Implement `uniqueSorted(nums)` in JavaScript (ES6+) that returns a new array containing only unique numbers sorted in ascending numerical order.', 'JSON array of integers on one line', 'Space-separated sorted unique numbers, or EMPTY', '0 <= nums.length <= 1000', '[10, 2, 10, -5, 2, 1]', '-5 1 2 10', 'Deduplicated and numerically sorted (remember JS Array.sort needs a numeric comparator!).', 'function uniqueSorted(nums)', 'function uniqueSorted(nums) {
  // Write your code here
  return [];
}', '{}'::jsonb, '// Locked Node.js driver reads stdin JSON
', '
const fs = require(''fs'');
const input = JSON.parse(fs.readFileSync(0, ''utf8'').trim() || ''[]'');
const out = uniqueSorted(input);
console.log(out.length ? out.join('' '') : ''EMPTY'');', 'function', '["Use [...new Set(nums)].sort((a, b) => a - b)."]'::jsonb, TRUE) ON CONFLICT (id) DO UPDATE SET title = EXCLUDED.title, difficulty = EXCLUDED.difficulty, marks = EXCLUDED.marks, description = EXCLUDED.description, starter_code = EXCLUDED.starter_code, locked_header = EXCLUDED.locked_header, locked_footer = EXCLUDED.locked_footer;
INSERT INTO public.question_solutions (question_id, reference_solution, server_driver_template) VALUES ('js-chunk-array', 'function uniqueSorted(nums) {
  if (!Array.isArray(nums)) return [];
  return [...new Set(nums)].sort((a, b) => a - b);
}', '{{STUDENT_CODE}}

const fs = require(''fs'');
const input = JSON.parse(fs.readFileSync(0, ''utf8'').trim() || ''[]'');
const out = uniqueSorted(input);
console.log(out.length ? out.join('' '') : ''EMPTY'');') ON CONFLICT (question_id) DO UPDATE SET reference_solution = EXCLUDED.reference_solution, server_driver_template = EXCLUDED.server_driver_template;
DELETE FROM public.test_cases WHERE question_id = 'js-chunk-array';
INSERT INTO public.test_cases (question_id, is_hidden, stdin, expected_output, display_input, explanation, sort_order) VALUES ('js-chunk-array', FALSE, '[10, 2, 10, -5, 2, 1]', '-5 1 2 10', '[10, 2, 10, -5, 2, 1]', 'Sorts numerically including negatives.', 1);
INSERT INTO public.test_cases (question_id, is_hidden, stdin, expected_output, display_input, explanation, sort_order) VALUES ('js-chunk-array', FALSE, '[]', 'EMPTY', '[]', 'Empty input array.', 2);
INSERT INTO public.test_cases (question_id, is_hidden, stdin, expected_output, display_input, explanation, sort_order) VALUES ('js-chunk-array', TRUE, '[1, 1, 1]', '1', '', '', 3);
INSERT INTO public.test_cases (question_id, is_hidden, stdin, expected_output, display_input, explanation, sort_order) VALUES ('js-chunk-array', TRUE, '[100, 20, 3, -10, -2, 0]', '-10 -2 0 3 20 100', '', '', 4);
INSERT INTO public.test_cases (question_id, is_hidden, stdin, expected_output, display_input, explanation, sort_order) VALUES ('js-chunk-array', TRUE, '[42]', '42', '', '', 5);

-- 4. Practice Tests & Questions & Protected MCQ Answer Keys
INSERT INTO public.practice_tests (id, title, description, mode, language_id, duration_minutes, total_marks, instructions, is_published) VALUES ('ce-java-mock-1', 'CE-Style Java Practice Test 01: Collections & Stack', 'Independent practice assessment modeled after the 25-mark Chitkara Coding Evaluation pattern: 5 conceptual MCQs (1 mark each), 2 medium coding functions (5 marks each), and 1 comprehensive problem (10 marks).', 'ce_style', 'java', 45, 25, '["This independent practice test contains 8 questions totaling 25 marks (5 MCQs of 1 mark, 2 coding problems of 5 marks, and 1 coding problem of 10 marks).","Coding questions use locked main methods: write your logic strictly inside the provided method signature.","Click ''Run Code'' to verify public sample cases and ''Save Answer'' to store your code or MCQ choice before moving on.","Final scores are computed server-side using 5 hidden test cases per coding question with proportional partial marking.","The examination auto-submits automatically when the countdown timer reaches 00:00."]'::jsonb, TRUE) ON CONFLICT (id) DO UPDATE SET title = EXCLUDED.title, duration_minutes = EXCLUDED.duration_minutes, total_marks = EXCLUDED.total_marks;
INSERT INTO public.practice_test_questions (id, test_id, question_type, question_id, mcq_prompt, mcq_options, marks, sort_order) VALUES ('ce1-mcq-1', 'ce-java-mock-1', 'mcq', NULL, 'Which Java Collection preserves insertion order while automatically rejecting duplicate elements?', '["HashSet","TreeSet","LinkedHashSet","PriorityQueue"]'::jsonb, 1, 1) ON CONFLICT (id) DO UPDATE SET mcq_prompt = EXCLUDED.mcq_prompt, mcq_options = EXCLUDED.mcq_options, marks = EXCLUDED.marks;
INSERT INTO public.practice_test_mcq_keys (test_question_id, correct_option_index, explanation) VALUES ('ce1-mcq-1', 2, 'LinkedHashSet maintains insertion order while enforcing uniqueness.') ON CONFLICT (test_question_id) DO UPDATE SET correct_option_index = EXCLUDED.correct_option_index, explanation = EXCLUDED.explanation;
INSERT INTO public.practice_test_questions (id, test_id, question_type, question_id, mcq_prompt, mcq_options, marks, sort_order) VALUES ('ce1-mcq-2', 'ce-java-mock-1', 'mcq', NULL, 'What is the average time complexity of HashMap.get(key) and HashMap.put(key, value) in Java?', '["O(log n)","O(1)","O(n)","O(n log n)"]'::jsonb, 1, 2) ON CONFLICT (id) DO UPDATE SET mcq_prompt = EXCLUDED.mcq_prompt, mcq_options = EXCLUDED.mcq_options, marks = EXCLUDED.marks;
INSERT INTO public.practice_test_mcq_keys (test_question_id, correct_option_index, explanation) VALUES ('ce1-mcq-2', 1, 'HashMap lookup and insertion run in O(1) average time using hashing.') ON CONFLICT (test_question_id) DO UPDATE SET correct_option_index = EXCLUDED.correct_option_index, explanation = EXCLUDED.explanation;
INSERT INTO public.practice_test_questions (id, test_id, question_type, question_id, mcq_prompt, mcq_options, marks, sort_order) VALUES ('ce1-mcq-3', 'ce-java-mock-1', 'mcq', NULL, 'Which method of java.util.Queue removes and returns the head, returning null instead of throwing an exception when the queue is empty?', '["remove()","poll()","element()","pop()"]'::jsonb, 1, 3) ON CONFLICT (id) DO UPDATE SET mcq_prompt = EXCLUDED.mcq_prompt, mcq_options = EXCLUDED.mcq_options, marks = EXCLUDED.marks;
INSERT INTO public.practice_test_mcq_keys (test_question_id, correct_option_index, explanation) VALUES ('ce1-mcq-3', 1, 'Queue.poll() returns null on an empty queue, unlike remove() which throws NoSuchElementException.') ON CONFLICT (test_question_id) DO UPDATE SET correct_option_index = EXCLUDED.correct_option_index, explanation = EXCLUDED.explanation;
INSERT INTO public.practice_test_questions (id, test_id, question_type, question_id, mcq_prompt, mcq_options, marks, sort_order) VALUES ('ce1-mcq-4', 'ce-java-mock-1', 'mcq', NULL, 'In Java, what happens when you call Collections.rotate(list, 2) on [10, 20, 30, 40, 50]?', '["[30, 40, 50, 10, 20]","[40, 50, 10, 20, 30]","[50, 40, 30, 20, 10]","[20, 30, 40, 50, 10]"]'::jsonb, 1, 4) ON CONFLICT (id) DO UPDATE SET mcq_prompt = EXCLUDED.mcq_prompt, mcq_options = EXCLUDED.mcq_options, marks = EXCLUDED.marks;
INSERT INTO public.practice_test_mcq_keys (test_question_id, correct_option_index, explanation) VALUES ('ce1-mcq-4', 1, 'Collections.rotate(list, 2) shifts elements right by 2 positions: [40, 50, 10, 20, 30].') ON CONFLICT (test_question_id) DO UPDATE SET correct_option_index = EXCLUDED.correct_option_index, explanation = EXCLUDED.explanation;
INSERT INTO public.practice_test_questions (id, test_id, question_type, question_id, mcq_prompt, mcq_options, marks, sort_order) VALUES ('ce1-mcq-5', 'ce-java-mock-1', 'mcq', NULL, 'Which data structure backs java.util.PriorityQueue by default?', '["Balanced Binary Search Tree (Red-Black Tree)","Doubly Linked List","Binary Min-Heap","Hash Table"]'::jsonb, 1, 5) ON CONFLICT (id) DO UPDATE SET mcq_prompt = EXCLUDED.mcq_prompt, mcq_options = EXCLUDED.mcq_options, marks = EXCLUDED.marks;
INSERT INTO public.practice_test_mcq_keys (test_question_id, correct_option_index, explanation) VALUES ('ce1-mcq-5', 2, 'Java PriorityQueue is backed by a balanced binary min-heap array.') ON CONFLICT (test_question_id) DO UPDATE SET correct_option_index = EXCLUDED.correct_option_index, explanation = EXCLUDED.explanation;
INSERT INTO public.practice_test_questions (id, test_id, question_type, question_id, mcq_prompt, mcq_options, marks, sort_order) VALUES ('ce1-code-1', 'ce-java-mock-1', 'coding', 'java-second-largest-arraylist', '', '[]'::jsonb, 5, 6) ON CONFLICT (id) DO UPDATE SET mcq_prompt = EXCLUDED.mcq_prompt, mcq_options = EXCLUDED.mcq_options, marks = EXCLUDED.marks;
INSERT INTO public.practice_test_questions (id, test_id, question_type, question_id, mcq_prompt, mcq_options, marks, sort_order) VALUES ('ce1-code-2', 'ce-java-mock-1', 'coding', 'java-valid-parentheses', '', '[]'::jsonb, 5, 7) ON CONFLICT (id) DO UPDATE SET mcq_prompt = EXCLUDED.mcq_prompt, mcq_options = EXCLUDED.mcq_options, marks = EXCLUDED.marks;
INSERT INTO public.practice_test_questions (id, test_id, question_type, question_id, mcq_prompt, mcq_options, marks, sort_order) VALUES ('ce1-code-3', 'ce-java-mock-1', 'coding', 'java-sort-words-frequency', '', '[]'::jsonb, 10, 8) ON CONFLICT (id) DO UPDATE SET mcq_prompt = EXCLUDED.mcq_prompt, mcq_options = EXCLUDED.mcq_options, marks = EXCLUDED.marks;
INSERT INTO public.practice_tests (id, title, description, mode, language_id, duration_minutes, total_marks, instructions, is_published) VALUES ('ce-java-mock-2', 'CE-Style Java Practice Test 02: Arrays, OOP & Sliding Window', '25-mark simulated practice test focusing on Java OOP design, Two Pointers, and Sliding Window problems.', 'ce_style', 'java', 45, 25, '["Format: 5 MCQs (1 mark each) + 2 Coding Questions (5 marks each) + 1 Coding Question (10 marks).","For OOP coding questions, implement the required class methods without renaming the class or adding a main method.","Partial credit is awarded proportionally for hidden test cases passed."]'::jsonb, TRUE) ON CONFLICT (id) DO UPDATE SET title = EXCLUDED.title, duration_minutes = EXCLUDED.duration_minutes, total_marks = EXCLUDED.total_marks;
INSERT INTO public.practice_test_questions (id, test_id, question_type, question_id, mcq_prompt, mcq_options, marks, sort_order) VALUES ('ce2-mcq-1', 'ce-java-mock-2', 'mcq', NULL, 'Which keyword is used inside a subclass constructor to invoke its parent class parameterized constructor?', '["this()","super()","extends()","parent()"]'::jsonb, 1, 1) ON CONFLICT (id) DO UPDATE SET mcq_prompt = EXCLUDED.mcq_prompt, mcq_options = EXCLUDED.mcq_options, marks = EXCLUDED.marks;
INSERT INTO public.practice_test_mcq_keys (test_question_id, correct_option_index, explanation) VALUES ('ce2-mcq-1', 1, 'super(...) calls the superclass constructor from the subclass constructor.') ON CONFLICT (test_question_id) DO UPDATE SET correct_option_index = EXCLUDED.correct_option_index, explanation = EXCLUDED.explanation;
INSERT INTO public.practice_test_questions (id, test_id, question_type, question_id, mcq_prompt, mcq_options, marks, sort_order) VALUES ('ce2-mcq-2', 'ce-java-mock-2', 'mcq', NULL, 'Which OOP principle is demonstrated when a base class reference calls an overridden method on a subclass object at runtime?', '["Compile-time Encapsulation","Runtime Polymorphism (Dynamic Dispatch)","Static Binding","Constructor Chaining"]'::jsonb, 1, 2) ON CONFLICT (id) DO UPDATE SET mcq_prompt = EXCLUDED.mcq_prompt, mcq_options = EXCLUDED.mcq_options, marks = EXCLUDED.marks;
INSERT INTO public.practice_test_mcq_keys (test_question_id, correct_option_index, explanation) VALUES ('ce2-mcq-2', 1, 'Overridden methods resolved on the runtime object demonstrate dynamic dispatch / runtime polymorphism.') ON CONFLICT (test_question_id) DO UPDATE SET correct_option_index = EXCLUDED.correct_option_index, explanation = EXCLUDED.explanation;
INSERT INTO public.practice_test_questions (id, test_id, question_type, question_id, mcq_prompt, mcq_options, marks, sort_order) VALUES ('ce2-mcq-3', 'ce-java-mock-2', 'mcq', NULL, 'Which block in Java exception handling always executes regardless of whether an exception was thrown or caught?', '["catch","throws","finally","final"]'::jsonb, 1, 3) ON CONFLICT (id) DO UPDATE SET mcq_prompt = EXCLUDED.mcq_prompt, mcq_options = EXCLUDED.mcq_options, marks = EXCLUDED.marks;
INSERT INTO public.practice_test_mcq_keys (test_question_id, correct_option_index, explanation) VALUES ('ce2-mcq-3', 2, 'The finally block executes after try/catch whether or not an exception occurred.') ON CONFLICT (test_question_id) DO UPDATE SET correct_option_index = EXCLUDED.correct_option_index, explanation = EXCLUDED.explanation;
INSERT INTO public.practice_test_questions (id, test_id, question_type, question_id, mcq_prompt, mcq_options, marks, sort_order) VALUES ('ce2-mcq-4', 'ce-java-mock-2', 'mcq', NULL, 'What is the key advantage of using StringBuilder over String concatenation inside loops in Java?', '["StringBuilder is immutable","StringBuilder modifies an internal buffer in-place without allocating a new String object every iteration","StringBuilder automatically synchronizes threads","StringBuilder converts characters to Unicode integers"]'::jsonb, 1, 4) ON CONFLICT (id) DO UPDATE SET mcq_prompt = EXCLUDED.mcq_prompt, mcq_options = EXCLUDED.mcq_options, marks = EXCLUDED.marks;
INSERT INTO public.practice_test_mcq_keys (test_question_id, correct_option_index, explanation) VALUES ('ce2-mcq-4', 1, 'StringBuilder mutates an internal char/byte buffer in-place instead of creating O(n^2) intermediate Strings.') ON CONFLICT (test_question_id) DO UPDATE SET correct_option_index = EXCLUDED.correct_option_index, explanation = EXCLUDED.explanation;
INSERT INTO public.practice_test_questions (id, test_id, question_type, question_id, mcq_prompt, mcq_options, marks, sort_order) VALUES ('ce2-mcq-5', 'ce-java-mock-2', 'mcq', NULL, 'In Java, can an abstract class contain both concrete methods with bodies and abstract methods without bodies?', '["No, only abstract methods are allowed","Yes, abstract classes can contain both concrete and abstract methods","Only if it implements an interface","Only when all fields are static final"]'::jsonb, 1, 5) ON CONFLICT (id) DO UPDATE SET mcq_prompt = EXCLUDED.mcq_prompt, mcq_options = EXCLUDED.mcq_options, marks = EXCLUDED.marks;
INSERT INTO public.practice_test_mcq_keys (test_question_id, correct_option_index, explanation) VALUES ('ce2-mcq-5', 1, 'An abstract class can define both abstract methods and concrete implemented methods.') ON CONFLICT (test_question_id) DO UPDATE SET correct_option_index = EXCLUDED.correct_option_index, explanation = EXCLUDED.explanation;
INSERT INTO public.practice_test_questions (id, test_id, question_type, question_id, mcq_prompt, mcq_options, marks, sort_order) VALUES ('ce2-code-1', 'ce-java-mock-2', 'coding', 'java-move-zeroes', '', '[]'::jsonb, 5, 6) ON CONFLICT (id) DO UPDATE SET mcq_prompt = EXCLUDED.mcq_prompt, mcq_options = EXCLUDED.mcq_options, marks = EXCLUDED.marks;
INSERT INTO public.practice_test_questions (id, test_id, question_type, question_id, mcq_prompt, mcq_options, marks, sort_order) VALUES ('ce2-code-2', 'ce-java-mock-2', 'coding', 'java-student-class-objects', '', '[]'::jsonb, 5, 7) ON CONFLICT (id) DO UPDATE SET mcq_prompt = EXCLUDED.mcq_prompt, mcq_options = EXCLUDED.mcq_options, marks = EXCLUDED.marks;
INSERT INTO public.practice_test_questions (id, test_id, question_type, question_id, mcq_prompt, mcq_options, marks, sort_order) VALUES ('ce2-code-3', 'ce-java-mock-2', 'coding', 'java-longest-substring-unique', '', '[]'::jsonb, 10, 8) ON CONFLICT (id) DO UPDATE SET mcq_prompt = EXCLUDED.mcq_prompt, mcq_options = EXCLUDED.mcq_options, marks = EXCLUDED.marks;
INSERT INTO public.practice_tests (id, title, description, mode, language_id, duration_minutes, total_marks, instructions, is_published) VALUES ('mini-collections-1', 'Topic Mini Test: Java Sets & Maps Sprint', 'Focused 15-mark topic assessment on HashSet, TreeSet, and HashMap mastery.', 'topic_mini', 'java', 25, 15, '["5 rapid-fire MCQs (1 mark each) + 2 HashSet/HashMap coding problems (5 marks each).","Designed for quick topic revision before lab evaluations."]'::jsonb, TRUE) ON CONFLICT (id) DO UPDATE SET title = EXCLUDED.title, duration_minutes = EXCLUDED.duration_minutes, total_marks = EXCLUDED.total_marks;
INSERT INTO public.practice_test_questions (id, test_id, question_type, question_id, mcq_prompt, mcq_options, marks, sort_order) VALUES ('mini1-mcq-1', 'mini-collections-1', 'mcq', NULL, 'Which Map implementation keeps keys sorted in natural ascending order?', '["HashMap","LinkedHashMap","TreeMap","WeakHashMap"]'::jsonb, 1, 1) ON CONFLICT (id) DO UPDATE SET mcq_prompt = EXCLUDED.mcq_prompt, mcq_options = EXCLUDED.mcq_options, marks = EXCLUDED.marks;
INSERT INTO public.practice_test_mcq_keys (test_question_id, correct_option_index, explanation) VALUES ('mini1-mcq-1', 2, 'TreeMap stores entries in sorted natural key order (Red-Black Tree).') ON CONFLICT (test_question_id) DO UPDATE SET correct_option_index = EXCLUDED.correct_option_index, explanation = EXCLUDED.explanation;
INSERT INTO public.practice_test_questions (id, test_id, question_type, question_id, mcq_prompt, mcq_options, marks, sort_order) VALUES ('mini1-mcq-2', 'mini-collections-1', 'mcq', NULL, 'What does set.add(x) return when x is already present in a HashSet?', '["true","false","null","Throws IllegalArgumentException"]'::jsonb, 1, 2) ON CONFLICT (id) DO UPDATE SET mcq_prompt = EXCLUDED.mcq_prompt, mcq_options = EXCLUDED.mcq_options, marks = EXCLUDED.marks;
INSERT INTO public.practice_test_mcq_keys (test_question_id, correct_option_index, explanation) VALUES ('mini1-mcq-2', 1, 'Set.add(x) returns false if x was already present in the set.') ON CONFLICT (test_question_id) DO UPDATE SET correct_option_index = EXCLUDED.correct_option_index, explanation = EXCLUDED.explanation;
INSERT INTO public.practice_test_questions (id, test_id, question_type, question_id, mcq_prompt, mcq_options, marks, sort_order) VALUES ('mini1-mcq-3', 'mini-collections-1', 'mcq', NULL, 'Which method safely returns a fallback value when a key is missing in HashMap?', '["getOrDefault(key, defaultVal)","getSafe(key)","fetch(key)","containsOr(key)"]'::jsonb, 1, 3) ON CONFLICT (id) DO UPDATE SET mcq_prompt = EXCLUDED.mcq_prompt, mcq_options = EXCLUDED.mcq_options, marks = EXCLUDED.marks;
INSERT INTO public.practice_test_mcq_keys (test_question_id, correct_option_index, explanation) VALUES ('mini1-mcq-3', 0, 'map.getOrDefault(key, defaultVal) safely falls back when key is absent.') ON CONFLICT (test_question_id) DO UPDATE SET correct_option_index = EXCLUDED.correct_option_index, explanation = EXCLUDED.explanation;
INSERT INTO public.practice_test_questions (id, test_id, question_type, question_id, mcq_prompt, mcq_options, marks, sort_order) VALUES ('mini1-mcq-4', 'mini-collections-1', 'mcq', NULL, 'How many null keys can a standard HashMap store in Java?', '["0","At most 1","Unlimited","2"]'::jsonb, 1, 4) ON CONFLICT (id) DO UPDATE SET mcq_prompt = EXCLUDED.mcq_prompt, mcq_options = EXCLUDED.mcq_options, marks = EXCLUDED.marks;
INSERT INTO public.practice_test_mcq_keys (test_question_id, correct_option_index, explanation) VALUES ('mini1-mcq-4', 1, 'HashMap permits at most one null key and multiple null values.') ON CONFLICT (test_question_id) DO UPDATE SET correct_option_index = EXCLUDED.correct_option_index, explanation = EXCLUDED.explanation;
INSERT INTO public.practice_test_questions (id, test_id, question_type, question_id, mcq_prompt, mcq_options, marks, sort_order) VALUES ('mini1-mcq-5', 'mini-collections-1', 'mcq', NULL, 'Which TreeSet method finds the intersection when called as setA.retainAll(setB)?', '["Keeps only elements of setA that also exist in setB","Adds all elements of setB into setA","Removes all common elements from setA","Clones setB into setA"]'::jsonb, 1, 5) ON CONFLICT (id) DO UPDATE SET mcq_prompt = EXCLUDED.mcq_prompt, mcq_options = EXCLUDED.mcq_options, marks = EXCLUDED.marks;
INSERT INTO public.practice_test_mcq_keys (test_question_id, correct_option_index, explanation) VALUES ('mini1-mcq-5', 0, 'retainAll keeps only elements common to both sets (set intersection).') ON CONFLICT (test_question_id) DO UPDATE SET correct_option_index = EXCLUDED.correct_option_index, explanation = EXCLUDED.explanation;
INSERT INTO public.practice_test_questions (id, test_id, question_type, question_id, mcq_prompt, mcq_options, marks, sort_order) VALUES ('mini1-code-1', 'mini-collections-1', 'coding', 'java-happy-number', '', '[]'::jsonb, 5, 6) ON CONFLICT (id) DO UPDATE SET mcq_prompt = EXCLUDED.mcq_prompt, mcq_options = EXCLUDED.mcq_options, marks = EXCLUDED.marks;
INSERT INTO public.practice_test_questions (id, test_id, question_type, question_id, mcq_prompt, mcq_options, marks, sort_order) VALUES ('mini1-code-2', 'mini-collections-1', 'coding', 'java-character-frequency', '', '[]'::jsonb, 5, 7) ON CONFLICT (id) DO UPDATE SET mcq_prompt = EXCLUDED.mcq_prompt, mcq_options = EXCLUDED.mcq_options, marks = EXCLUDED.marks;
INSERT INTO public.practice_tests (id, title, description, mode, language_id, duration_minutes, total_marks, instructions, is_published) VALUES ('mixed-dsa-1', 'Mixed-Topic Assessment: Two Pointers, Heap & Deque', '20-mark mixed practice test combining Two Pointers, PriorityQueue, and monotonic Deque patterns.', 'mixed', 'java', 35, 20, '["5 MCQs (1 mark each) + 1 medium coding problem (5 marks) + 1 hard PriorityQueue/Deque problem (10 marks).","Pay close attention to boundary cases like duplicate values and k = 1."]'::jsonb, TRUE) ON CONFLICT (id) DO UPDATE SET title = EXCLUDED.title, duration_minutes = EXCLUDED.duration_minutes, total_marks = EXCLUDED.total_marks;
INSERT INTO public.practice_test_questions (id, test_id, question_type, question_id, mcq_prompt, mcq_options, marks, sort_order) VALUES ('mix1-mcq-1', 'mixed-dsa-1', 'mcq', NULL, 'Which Queue/Deque method inserts at the front of an ArrayDeque?', '["offerLast()","offerFirst()","pushBack()","append()"]'::jsonb, 1, 1) ON CONFLICT (id) DO UPDATE SET mcq_prompt = EXCLUDED.mcq_prompt, mcq_options = EXCLUDED.mcq_options, marks = EXCLUDED.marks;
INSERT INTO public.practice_test_mcq_keys (test_question_id, correct_option_index, explanation) VALUES ('mix1-mcq-1', 1, 'offerFirst() inserts at the head of an ArrayDeque without throwing on capacity.') ON CONFLICT (test_question_id) DO UPDATE SET correct_option_index = EXCLUDED.correct_option_index, explanation = EXCLUDED.explanation;
INSERT INTO public.practice_test_questions (id, test_id, question_type, question_id, mcq_prompt, mcq_options, marks, sort_order) VALUES ('mix1-mcq-2', 'mixed-dsa-1', 'mcq', NULL, 'To turn a Java PriorityQueue<Integer> into a max-heap, what comparator do you pass?', '["Collections.reverseOrder()","Comparator.naturalOrder()","Arrays.sort()","PriorityQueue.max()"]'::jsonb, 1, 2) ON CONFLICT (id) DO UPDATE SET mcq_prompt = EXCLUDED.mcq_prompt, mcq_options = EXCLUDED.mcq_options, marks = EXCLUDED.marks;
INSERT INTO public.practice_test_mcq_keys (test_question_id, correct_option_index, explanation) VALUES ('mix1-mcq-2', 0, 'Collections.reverseOrder() reverses natural ordering to form a max-heap.') ON CONFLICT (test_question_id) DO UPDATE SET correct_option_index = EXCLUDED.correct_option_index, explanation = EXCLUDED.explanation;
INSERT INTO public.practice_test_questions (id, test_id, question_type, question_id, mcq_prompt, mcq_options, marks, sort_order) VALUES ('mix1-mcq-3', 'mixed-dsa-1', 'mcq', NULL, 'What is the time complexity of finding the kth largest element using a min-heap of size k over n items?', '["O(n^2)","O(n log k)","O(k)","O(log n)"]'::jsonb, 1, 3) ON CONFLICT (id) DO UPDATE SET mcq_prompt = EXCLUDED.mcq_prompt, mcq_options = EXCLUDED.mcq_options, marks = EXCLUDED.marks;
INSERT INTO public.practice_test_mcq_keys (test_question_id, correct_option_index, explanation) VALUES ('mix1-mcq-3', 1, 'Maintaining a heap of size k over n elements takes O(n log k) time.') ON CONFLICT (test_question_id) DO UPDATE SET correct_option_index = EXCLUDED.correct_option_index, explanation = EXCLUDED.explanation;
INSERT INTO public.practice_test_questions (id, test_id, question_type, question_id, mcq_prompt, mcq_options, marks, sort_order) VALUES ('mix1-mcq-4', 'mixed-dsa-1', 'mcq', NULL, 'Why is Two Pointers applicable to finding the intersection of sorted arrays?', '["Sorted order guarantees advancing the smaller pointer never skips a valid match","Arrays are always fixed size 10","It requires extra O(n^2) space","Pointers work only on Strings"]'::jsonb, 1, 4) ON CONFLICT (id) DO UPDATE SET mcq_prompt = EXCLUDED.mcq_prompt, mcq_options = EXCLUDED.mcq_options, marks = EXCLUDED.marks;
INSERT INTO public.practice_test_mcq_keys (test_question_id, correct_option_index, explanation) VALUES ('mix1-mcq-4', 0, 'Sorted ordering guarantees advancing the smaller value cannot miss future matches.') ON CONFLICT (test_question_id) DO UPDATE SET correct_option_index = EXCLUDED.correct_option_index, explanation = EXCLUDED.explanation;
INSERT INTO public.practice_test_questions (id, test_id, question_type, question_id, mcq_prompt, mcq_options, marks, sort_order) VALUES ('mix1-mcq-5', 'mixed-dsa-1', 'mcq', NULL, 'What does a monotonic decreasing deque store in the Sliding Window Maximum problem?', '["Indices of candidate maximum elements in decreasing value order","All negative numbers only","Median of the current window","Prefix sums of the array"]'::jsonb, 1, 5) ON CONFLICT (id) DO UPDATE SET mcq_prompt = EXCLUDED.mcq_prompt, mcq_options = EXCLUDED.mcq_options, marks = EXCLUDED.marks;
INSERT INTO public.practice_test_mcq_keys (test_question_id, correct_option_index, explanation) VALUES ('mix1-mcq-5', 0, 'Storing indices in decreasing value order ensures the deque front is always the current window maximum.') ON CONFLICT (test_question_id) DO UPDATE SET correct_option_index = EXCLUDED.correct_option_index, explanation = EXCLUDED.explanation;
INSERT INTO public.practice_test_questions (id, test_id, question_type, question_id, mcq_prompt, mcq_options, marks, sort_order) VALUES ('mix1-code-1', 'mixed-dsa-1', 'coding', 'java-intersection-arraylists', '', '[]'::jsonb, 5, 6) ON CONFLICT (id) DO UPDATE SET mcq_prompt = EXCLUDED.mcq_prompt, mcq_options = EXCLUDED.mcq_options, marks = EXCLUDED.marks;
INSERT INTO public.practice_test_questions (id, test_id, question_type, question_id, mcq_prompt, mcq_options, marks, sort_order) VALUES ('mix1-code-2', 'mixed-dsa-1', 'coding', 'java-kth-largest-pq', '', '[]'::jsonb, 10, 7) ON CONFLICT (id) DO UPDATE SET mcq_prompt = EXCLUDED.mcq_prompt, mcq_options = EXCLUDED.mcq_options, marks = EXCLUDED.marks;

COMMIT;
