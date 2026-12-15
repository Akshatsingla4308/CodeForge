// ==============================================================================
// Client-Safe Java MCQ Pool: 132 Questions (11 per Major Java Topic)
// Contains ONLY question prompts, options, topicId, subtopic, difficulty, marks.
// Answer keys & explanations live exclusively in server/packs/mcqPoolKeys.js.
// ==============================================================================

const m = (id, topicId, subtopic, difficulty, question, options, marks = 1) => ({
  id,
  languageId: "java",
  topicId,
  subtopic,
  difficulty,
  marks,
  question,
  options
});

export const MCQ_POOL = [
  // 1. Java Fundamentals (11)
  m("mcq-fund-01", "java-fundamentals", "Operators", "Easy", "What does `System.out.println(7 / 2 + 1.5);` print in Java?", ["5.0", "4.5", "5", "4.0"]),
  m("mcq-fund-02", "java-fundamentals", "Types", "Easy", "Which primitive integer type occupies 64 bits and stores signed values?", ["int", "long", "short", "char"]),
  m("mcq-fund-03", "java-fundamentals", "Conditionals", "Easy", "What happens when a `case` block in a traditional `switch` omits `break`?", ["Compile error", "Execution falls through into the next case", "Throws RuntimeException", "Automatically exits switch"]),
  m("mcq-fund-04", "java-fundamentals", "Loops", "Easy", "How many times does a `do { ... } while (false);` loop execute its body?", ["0", "1", "2", "Infinite"]),
  m("mcq-fund-05", "java-fundamentals", "Operators", "Medium", "What is the value of `x` after `int x = 5; int y = x++ * 2;`?", ["x=5, y=10", "x=6, y=10", "x=6, y=12", "x=5, y=12"]),
  m("mcq-fund-06", "java-fundamentals", "Bitwise", "Medium", "Which expression checks if positive `n` is a power of two?", ["(n & (n - 1)) == 0", "(n | 1) == 0", "(n ^ n) == 1", "(n >> 1) == 0"]),
  m("mcq-fund-07", "java-fundamentals", "Casting", "Medium", "What does `byte b = (byte) 130; System.out.print(b);` output?", ["130", "-126", "-128", "Compile error"]),
  m("mcq-fund-08", "java-fundamentals", "Short-Circuit", "Medium", "In `if (a != null && a.length > 0)`, what prevents `NullPointerException` when `a` is null?", ["Lazy typing", "Short-circuit evaluation of &&", "Automatic null coalescing", "Compiler optimization only"]),
  m("mcq-fund-09", "java-fundamentals", "Loops", "Easy", "Which keyword skips only the remainder of the current loop iteration?", ["break", "continue", "return", "skip"]),
  m("mcq-fund-10", "java-fundamentals", "I/O", "Medium", "Why can `sc.nextLine()` appear skipped immediately after `sc.nextInt()`?", ["nextInt consumes the newline too", "nextInt leaves the trailing newline in the buffer", "Scanner resets on integers", "Standard input closes"]),
  m("mcq-fund-11", "java-fundamentals", "Unicode", "Hard", "What is the result of `System.out.print('a' + 1);` in Java?", ["b", "98", "a1", "Compile error"]),

  // 2. Functions and Recursion (11)
  m("mcq-fn-01", "java-functions-recursion", "Pass-by-Value", "Easy", "How does Java pass method arguments (both primitives and object references)?", ["Primitives by value, objects by reference", "Everything by value (references are passed by value)", "Everything by reference", "Immutable objects only by value"]),
  m("mcq-fn-02", "java-functions-recursion", "Overloading", "Medium", "Method overloading in the same class distinguishes methods by:", ["Return type only", "Parameter list (count, types, or order)", "Access modifier only", "Thrown exceptions only"]),
  m("mcq-fn-03", "java-functions-recursion", "Recursion", "Easy", "Every valid terminating recursive method must contain:", ["Static variable", "At least one base case", "A while loop", "synchronized modifier"]),
  m("mcq-fn-04", "java-functions-recursion", "Stack Frames", "Medium", "What error occurs when infinite recursion exhausts JVM call stack memory?", ["OutOfMemoryError", "StackOverflowError", "IllegalStateException", "ArithmeticException"]),
  m("mcq-fn-05", "java-functions-recursion", "Recursion", "Medium", "For naive recursive Fibonacci `fib(n) = fib(n-1) + fib(n-2)`, what is the time complexity?", ["O(n)", "O(n log n)", "O(2^n)", "O(log n)"]),
  m("mcq-fn-06", "java-functions-recursion", "Static Methods", "Easy", "Why cannot a `static` method directly access an instance field without an object reference?", ["Static fields are final", "Static methods belong to the class, not a specific instance", "Instance fields are private", "Static blocks override them"]),
  m("mcq-fn-07", "java-functions-recursion", "Binary Expo", "Medium", "Recursive fast power `pow(x, n)` computes x^n in how many multiplications asymptotically?", ["O(n)", "O(sqrt(n))", "O(log n)", "O(n^2)"]),
  m("mcq-fn-08", "java-functions-recursion", "Varargs", "Medium", "Which rule applies to a varargs parameter `(int... nums)` in Java?", ["Must appear first in parameters", "At most one varargs parameter per method and it must be last", "Can have two varargs", "Returns LinkedList"]),
  m("mcq-fn-09", "java-functions-recursion", "Memoization", "Hard", "Adding a memoization table to top-down Fibonacci reduces time complexity to:", ["O(log n)", "O(n)", "O(n log n)", "O(2^(n/2))"]),
  m("mcq-fn-10", "java-functions-recursion", "Return Type", "Easy", "Can a method with return type `void` execute a bare `return;` statement?", ["No, compile error", "Yes, to exit early", "Only in constructors", "Only inside catch blocks"]),
  m("mcq-fn-11", "java-functions-recursion", "Trace", "Hard", "What does `int f(int n){ return n<=1 ? 1 : f(n-1) + f(n-2); }` return for `f(4)`?", ["3", "4", "5", "8"]),

  // 3. Arrays (11)
  m("mcq-arr-01", "java-arrays", "Indexing", "Easy", "What exception is thrown when accessing index `arr.length` of a Java array?", ["NullPointerException", "ArrayIndexOutOfBoundsException", "IndexEmptyException", "IllegalArgumentException"]),
  m("mcq-arr-02", "java-arrays", "Defaults", "Easy", "What is the default value of elements in `new int[5]`?", ["null", "0", "-1", "Garbage value"]),
  m("mcq-arr-03", "java-arrays", "Properties", "Easy", "In Java, `arr.length` for an array is:", ["A method call arr.length()", "A final instance field", "A static helper", "O(n) scan"]),
  m("mcq-arr-04", "java-arrays", "2D Arrays", "Medium", "Are all rows required to have the same length in a Java `int[][]` matrix?", ["Yes, always rectangular", "No, Java supports jagged arrays (arrays of arrays)", "Only if declared final", "Only in Java 17+"]),
  m("mcq-arr-05", "java-arrays", "Prefix Sum", "Medium", "After computing prefix sum array of length `n+1`, any subarray sum `[L..R]` takes:", ["O(n)", "O(log n)", "O(1)", "O(R-L)"]),
  m("mcq-arr-06", "java-arrays", "Kadane", "Medium", "What is Kadane's algorithm's time and extra space complexity for max subarray sum?", ["O(n log n) time, O(n) space", "O(n) time, O(1) space", "O(n^2) time, O(1) space", "O(n) time, O(n) space"]),
  m("mcq-arr-07", "java-arrays", "Copying", "Medium", "Which Arrays utility creates a deep comparison of nested multi-dimensional arrays?", ["Arrays.equals(a, b)", "a == b", "Arrays.deepEquals(a, b)", "Arrays.compare(a, b)"]),
  m("mcq-arr-08", "java-arrays", "Covariance", "Hard", "Why does `Object[] a = new String[2]; a[0] = 42;` compile cleanly yet fail at runtime?", ["String[] checks type at runtime via ArrayStoreException", "Compiler bug", "42 auto-boxes to String", "Object[] is immutable"]),
  m("mcq-arr-09", "java-arrays", "Majority", "Medium", "Boyer-Moore majority vote finds a `> n/2` candidate using how much extra space?", ["O(n)", "O(log n)", "O(1)", "O(sqrt(n))"]),
  m("mcq-arr-10", "java-arrays", "Matrix", "Medium", "Transposing an `n x n` square matrix in-place swaps `m[i][j]` with `m[j][i]` for:", ["All i and j", "Only j > i (upper triangle)", "Only i == j", "Reverse diagonal only"]),
  m("mcq-arr-11", "java-arrays", "Rotation", "Medium", "To rotate an array right by `k` places in O(1) space using reversals, you reverse:", ["First k then last n-k", "Whole array, then [0..k-1], then [k..n-1]", "Only [k..n-1]", "Middle pair repeatedly"]),

  // 4. Strings (11)
  m("mcq-str-01", "java-strings", "Immutability", "Easy", "Why is concatenating inside a long loop with `+` slower than `StringBuilder`?", ["+ throws exceptions", "Strings are immutable so each + allocates a new object and copies chars", "StringBuilder runs multithreaded", "+ uses reflection"]),
  m("mcq-str-02", "java-strings", "Pool", "Medium", "In `String a = \"hi\"; String b = new String(\"hi\");`, what is `(a == b)` vs `a.equals(b)`?", ["true, true", "false, true", "true, false", "false, false"]),
  m("mcq-str-03", "java-strings", "Methods", "Easy", "What does `\"abcd\".substring(1, 3)` return?", ["abc", "bc", "bcd", "cd"]),
  m("mcq-str-04", "java-strings", "StringBuilder", "Easy", "Which `StringBuilder` method reverses its characters in-place?", ["invert()", "flip()", "reverse()", "backwards()"]),
  m("mcq-str-05", "java-strings", "Pool", "Medium", "Calling `.intern()` on a heap `String` returns:", ["A reversed copy", "Canonical reference from the JVM string constant pool", "A char array", "null if unmatched"]),
  m("mcq-str-06", "java-strings", "Chars", "Easy", "To convert lowercase `'a'..'z'` to index `0..25`, you write:", ["c - 'A'", "c - 'a'", "c + 'a'", "Character.digit(c, 10)"]),
  m("mcq-str-07", "java-strings", "NullSafety", "Easy", "Which comparison safely avoids NullPointerException when `s` might be null?", ["s.equals(\"ok\")", "\"ok\".equals(s)", "s == \"ok\"", "s.compareTo(\"ok\") == 0"]),
  m("mcq-str-08", "java-strings", "Regex", "Medium", "In `\"1.2.3\".split(\".\")`, why does it return an empty array?", ["Dot matches zero length", "`. ` is regex wildcard matching every character unless escaped `\\\\.`", "split ignores digits", "String needs trim()"]),
  m("mcq-str-09", "java-strings", "Anagram", "Medium", "Checking if two lowercase strings are anagrams via a 26-int histogram takes:", ["O(n log n) time, O(1) space", "O(n) time, O(1) space", "O(n^2) time, O(1) space", "O(n) time, O(n) space"]),
  m("mcq-str-10", "java-strings", "Palindromes", "Medium", "Center-expansion for longest palindromic substring uses how much auxiliary space?", ["O(n^2)", "O(n)", "O(1)", "O(log n)"]),
  m("mcq-str-11", "java-strings", "Security", "Hard", "Why do Java security APIs prefer `char[]` over `String` for storing passwords?", ["char[] has smaller length", "char[] can be explicitly overwritten with zeros before GC; String stays in heap/pool", "Strings cannot contain symbols", "char[] is encrypted automatically"]),

  // 5. Object-Oriented Programming (11)
  m("mcq-oop-01", "java-oop", "Constructors", "Easy", "What happens when a class defines a constructor with parameters and NO zero-arg constructor?", ["Java still generates a default no-arg constructor", "No default no-arg constructor is generated automatically", "Subclasses fail to compile only if final", "JVM supplies null fields"]),
  m("mcq-oop-02", "java-oop", "Inheritance", "Easy", "When calling a superclass constructor from a subclass constructor, `super(...)` must appear:", ["Anywhere in the body", "As the first statement in the constructor", "After initializing all subclass fields", "Inside a static initializer"]),
  m("mcq-oop-03", "java-oop", "Polymorphism", "Medium", "Dynamic method dispatch resolves overridden methods based on:", ["Declared reference type at compile time", "Actual runtime object type", "Import statement order", "Static variable hiding"]),
  m("mcq-oop-04", "java-oop", "Interfaces vs Abstract", "Medium", "Which capability distinguishes an `abstract class` from a Java `interface`?", ["Only interfaces can hold default methods", "Abstract classes can maintain mutable instance state and constructors", "Interfaces support multiple inheritance of state", "Abstract classes cannot declare abstract methods"]),
  m("mcq-oop-05", "java-oop", "Encapsulation", "Easy", "Core practice of encapsulation is:", ["Making all fields public static", "Keeping fields private with validated getters/setters", "Putting every class in default package", "Extending Object explicitly"]),
  m("mcq-oop-06", "java-oop", "Static Override", "Medium", "What happens if a subclass declares a `static` method with the exact signature of a superclass `static` method?", ["Runtime overriding", "Compile error", "Method hiding (resolved by reference type)", "Automatic abstract conversion"]),
  m("mcq-oop-07", "java-oop", "Final", "Easy", "Marking a class as `final` (such as `java.lang.String`) prevents:", ["Creating instances", "Subclassing / extending it", "Calling static methods", "Garbage collection"]),
  m("mcq-oop-08", "java-oop", "Equals/HashCode", "Hard", "If two objects are equal according to `.equals()`, what does the Java contract require?", ["They have identical memory addresses", "Their `.hashCode()` values MUST be equal", "hashCode() must return 0", "compareTo() must throw"]),
  m("mcq-oop-09", "java-oop", "Covariant Return", "Hard", "When overriding a method returning `Animal`, can the subclass override return `Dog` (where `Dog extends Animal`)?", ["No, exact return type required", "Yes, Java supports covariant return types", "Only for interfaces", "Only in Java 8"]),
  m("mcq-oop-10", "java-oop", "Diamond Problem", "Medium", "If a class implements two interfaces both providing a `default` method with the same signature, it must:", ["Ignore both", "Override the method explicitly to disambiguate", "Mark class abstract without option", "Pick the first interface in implements"]),
  m("mcq-oop-11", "java-oop", "This Keyword", "Easy", "Which use of `this` chains to another constructor in the same class?", ["this.field = x;", "this(args...);", "return this;", "super.this();"]),

  // 6. Lists (11)
  m("mcq-list-01", "java-lists", "ArrayList", "Easy", "What is the time complexity of `arrayList.get(index)`?", ["O(n)", "O(log n)", "O(1)", "O(n log n)"]),
  m("mcq-list-02", "java-lists", "LinkedList", "Medium", "Compared to `ArrayList`, `LinkedList` offers O(1) performance for:", ["Random indexed get(i)", "Adding/removing at both ends (head/tail)", "Binary search", "Cache locality"]),
  m("mcq-list-03", "java-lists", "Generics", "Easy", "Why cannot you declare `ArrayList<int>` in Java?", ["ArrayList accepts doubles only", "Java generics only work with reference types (use Integer)", "int exceeds heap size", "List must store Strings"]),
  m("mcq-list-04", "java-lists", "Iteration", "Medium", "Removing items directly via `list.remove(x)` inside a `for-each` loop throws:", ["NullPointerException", "ConcurrentModificationException", "UnsupportedOperationException", "ArrayStoreException"]),
  m("mcq-list-05", "java-lists", "Removal Trap", "Medium", "On `ArrayList<Integer> list`, what does `list.remove(1)` remove?", ["Element with value 1", "Element at index 1", "Both index 1 and value 1", "Throws compile error"]),
  m("mcq-list-06", "java-lists", "Immutable Lists", "Medium", "Calling `.add()` on a list returned by `List.of(1, 2, 3)` throws:", ["IndexOutOfBoundsException", "UnsupportedOperationException", "IllegalStateException", "NullPointerException"]),
  m("mcq-list-07", "java-lists", "AsList Trap", "Medium", "What characterizes `Arrays.asList(arr)`?", ["Resizable CopyOnWriteArrayList", "Fixed-size list backed by the original array (set ok, add/remove throw)", "Deep immutable snapshot", "Sorted TreeList"]),
  m("mcq-list-08", "java-lists", "Capacity", "Easy", "What happens when an `ArrayList` runs out of backing array capacity on `.add()`?", ["Throws ArrayFullException", "Allocates a larger backing array (~1.5x) and copies elements (O(1) amortized)", "Switches to LinkedList internally", "Drops oldest elements"]),
  m("mcq-list-09", "java-lists", "SubList", "Hard", "Mutating an element inside `list.subList(1, 4)` affects:", ["Only the returned copy", "The original backing list (structural changes on parent invalidate subList)", "Throws always", "Only primitives"]),
  m("mcq-list-10", "java-lists", "SubList Clear", "Hard", "How can you cleanly remove elements at indices `1..3` from an `ArrayList` in one expression?", ["list.trim(1, 4)", "list.subList(1, 4).clear()", "list.deleteRange(1, 3)", "Collections.erase(list, 1, 4)"]),
  m("mcq-list-11", "java-lists", "Iterator", "Medium", "Which method removes the last yielded element safely during iteration?", ["list.remove()", "iterator.remove()", "stream.delete()", "Collections.drop()"]),

  // 7. Sets (11)
  m("mcq-set-01", "java-sets", "Implementations", "Easy", "Which `Set` guarantees elements iterate in insertion order?", ["HashSet", "TreeSet", "LinkedHashSet", "EnumSet"]),
  m("mcq-set-02", "java-sets", "TreeSet", "Easy", "What is the time complexity of `add`, `remove`, and `contains` on a `TreeSet`?", ["O(1)", "O(log n)", "O(n)", "O(n log n)"]),
  m("mcq-set-03", "java-sets", "Nulls", "Medium", "How do `HashSet` and `TreeSet` treat `null` elements respectively?", ["Both disallow null", "HashSet allows one null; TreeSet throws NullPointerException with natural ordering", "TreeSet allows multiple nulls", "Both allow many nulls"]),
  m("mcq-set-04", "java-sets", "Duplicates", "Easy", "What does `set.add(x)` return if `x` is already present in the set?", ["Throws DuplicateException", "false", "true", "null"]),
  m("mcq-set-05", "java-sets", "Set Operations", "Medium", "Which `Set` method modifies `s1` in-place to retain only elements also present in `s2` (intersection)?", ["s1.intersect(s2)", "s1.retainAll(s2)", "s1.addAll(s2)", "s1.filter(s2)"]),
  m("mcq-set-06", "java-sets", "Set Difference", "Medium", "How do you compute set difference `s1 \\ s2` using Java's Set API?", ["s1.minus(s2)", "s1.removeAll(s2)", "s1.retainAll(s2)", "s1.xor(s2)"]),
  m("mcq-set-07", "java-sets", "Custom Objects", "Hard", "Storing custom `Point` objects in a `HashSet` without overriding `equals()` and `hashCode()` causes:", ["Compile failure", "Logical duplicates with identical coordinates to both be stored", "Automatic sorting by x", "Infinite hashing loop"]),
  m("mcq-set-08", "java-sets", "NavigableSet", "Medium", "In a `TreeSet<Integer>`, `treeSet.ceiling(10)` returns:", ["Smallest element strictly > 10", "Smallest element >= 10 (or null)", "Largest element <= 10", "Largest element < 10"]),
  m("mcq-set-09", "java-sets", "Mutable Key Hazard", "Hard", "Mutating an object's field used in `hashCode()` AFTER inserting it into a `HashSet` causes:", ["HashSet automatically rehashes it", "contains(obj) and remove(obj) may fail to locate the element cleanly", "Runtime re-balance exception", "Deep copy protection"]),
  m("mcq-set-10", "java-sets", "Hashing Speed", "Easy", "What is the expected average-case time complexity of `hashSet.contains(x)`?", ["O(1)", "O(log n)", "O(n)", "O(n log n)"]),
  m("mcq-set-11", "java-sets", "Sorted Bounds", "Medium", "Which interface does `TreeSet` implement to expose `floor`, `ceiling`, `lower`, and `higher`?", ["Queue", "NavigableSet", "RandomAccess", "List"]),

  // 8. Maps (11)
  m("mcq-map-01", "java-maps", "Hierarchy", "Easy", "Does `java.util.Map` extend the `Collection` interface?", ["Yes", "No, Map is a separate root interface of key-value pairs", "Only in Java 17", "Only TreeMap"]),
  m("mcq-map-02", "java-maps", "Frequency Pattern", "Easy", "Which `Map` method cleanly returns a fallback value when a key is absent?", ["map.fetch(k, 0)", "map.getOrDefault(k, 0)", "map.safeGet(k)", "map.tryGet(k, 0)"]),
  m("mcq-map-03", "java-maps", "Merge Pattern", "Medium", "What does `map.merge(word, 1, Integer::sum)` do if `word` already has count 3?", ["Throws KeyExistsException", "Updates count to 4", "Resets count to 1", "Leaves count at 3"]),
  m("mcq-map-04", "java-maps", "TreeMap", "Easy", "Which `Map` keeps keys sorted in natural or Comparator order with O(log n) lookup?", ["HashMap", "LinkedHashMap", "TreeMap", "IdentityHashMap"]),
  m("mcq-map-05", "java-maps", "LinkedHashMap", "Medium", "Setting `accessOrder = true` in `LinkedHashMap` constructor enables:", ["Thread-safe locking", "LRU cache ordering by recent access/insertion", "Lexicographical sorting", "Immutable views"]),
  m("mcq-map-06", "java-maps", "ComputeIfAbsent", "Medium", "Which one-liner cleanly inserts a new `ArrayList` only when key `k` is missing, and appends `v`?", ["map.get(k).add(v)", "map.computeIfAbsent(k, x -> new ArrayList<>()).add(v)", "map.putIfAbsent(k, v)", "map.replace(k, v)"]),
  m("mcq-map-07", "java-maps", "Hashing Internals", "Hard", "Since Java 8, when a single `HashMap` bucket exceeds the treeify threshold (default 8, table >= 64), collisions convert from linked list to:", ["Doubly linked ring", "Red-black tree (O(log k) worst bucket lookup)", "Binary heap", "Skip list"]),
  m("mcq-map-08", "java-maps", "Null Keys", "Medium", "How many `null` keys can a standard `HashMap` store vs `TreeMap`?", ["HashMap allows one null key; TreeMap rejects null with natural order", "Neither allows null keys", "TreeMap allows one null key; HashMap none", "Both allow unlimited null keys"]),
  m("mcq-map-09", "java-maps", "Entry Iteration", "Easy", "What is the most efficient way to iterate over both keys AND values of a `Map<K, V>`?", ["Loop map.keySet() and call map.get(k)", "Iterate over map.entrySet()", "Convert to String", "Use two iterators"]),
  m("mcq-map-10", "java-maps", "Put Return", "Medium", "What does `map.put(k, newVal)` return when `k` already existed with `oldVal`?", ["newVal", "oldVal", "true", "void"]),
  m("mcq-map-11", "java-maps", "Frequency", "Easy", "Finding Subarray Sum Equals K in O(n) uses a `HashMap` storing:", ["Sorted element indices", "Prefix sum -> frequency count seen so far", "Rightmost element only", "Sliding minimum"]),

  // 9. Stack and Queue (11)
  m("mcq-sq-01", "java-stack-queue", "ArrayDeque", "Medium", "Why does official Java documentation prefer `ArrayDeque` over legacy `java.util.Stack`?", ["Stack is deprecated for compilation", "Stack extends Vector with synchronized overhead on every call; ArrayDeque is faster and non-synchronized", "ArrayDeque sorts items automatically", "Stack only stores Strings"]),
  m("mcq-sq-02", "java-stack-queue", "Queue Methods", "Easy", "On an empty `Queue`, `poll()` vs `remove()` behave as:", ["Both return null", "poll() returns null; remove() throws NoSuchElementException", "remove() returns null; poll() throws", "Both block indefinitely"]),
  m("mcq-sq-03", "java-stack-queue", "PriorityQueue", "Easy", "By default, `new PriorityQueue<Integer>()` orders elements as a:", ["Max-heap (largest at head)", "Min-heap (smallest at head)", "FIFO queue", "Sorted iteration via enhanced for-loop"]),
  m("mcq-sq-04", "java-stack-queue", "MaxHeap", "Easy", "How do you create a max-heap `PriorityQueue<Integer>` safely without overflow?", ["new PriorityQueue<>((a, b) -> b - a)", "new PriorityQueue<>(Comparator.reverseOrder())", "new PriorityQueue<>(true)", "PriorityQueue.max()"]),
  m("mcq-sq-05", "java-stack-queue", "Complexity", "Medium", "What is the time complexity of `offer()` and `poll()` on a `PriorityQueue` of size `n`?", ["O(1)", "O(log n)", "O(n)", "O(n log n)"]),
  m("mcq-sq-06", "java-stack-queue", "Monotonic Stack", "Medium", "Solving Next Greater Element / Daily Temperatures in O(n) uses:", ["Two PriorityQueues", "A monotonic decreasing stack of indices", "Recursive binary search", "HashSet"]),
  m("mcq-sq-07", "java-stack-queue", "Monotonic Deque", "Hard", "Computing Sliding Window Maximum over `n` elements in O(n) uses:", ["TreeSet per window O(n log k)", "Monotonic deque of candidate indices", "Two Stacks O(n^2)", "Prefix max array alone"]),
  m("mcq-sq-08", "java-stack-queue", "Circular Queue", "Medium", "In an array-backed circular queue of capacity `cap`, advancing front index `head` cleanly wraps with:", ["head++", "(head + 1) % cap", "head - cap", "head * 2 % cap"]),
  m("mcq-sq-09", "java-stack-queue", "Two Stacks Queue", "Medium", "Simulating FIFO queue via `inStack` and `outStack` gives what amortized time per operation?", ["O(n)", "O(log n)", "O(1)", "O(n^2)"]),
  m("mcq-sq-10", "java-stack-queue", "ArrayDeque Null", "Easy", "Does `ArrayDeque` permit inserting `null` elements?", ["Yes, one null", "No, null is prohibited (throws NullPointerException) because poll uses null as sentinel", "Yes, at tail only", "Converts null to empty string"]),
  m("mcq-sq-11", "java-stack-queue", "RPN", "Medium", "Evaluating Reverse Polish Notation (postfix) expression `" + "4 13 5 / +" + "` yields:", ["3", "6", "7", "2"]),

  // 10. Searching and Sorting (11)
  m("mcq-ss-01", "java-search-sort", "Overflow", "Medium", "Why write `int mid = lo + (hi - lo) / 2;` instead of `(lo + hi) / 2`?", ["Faster division", "Prevents signed integer overflow when lo + hi > Integer.MAX_VALUE", "Handles negative indices", "Required by JVM verifier"]),
  m("mcq-ss-02", "java-search-sort", "Arrays.sort", "Hard", "What algorithms do `Arrays.sort(int[])` vs `Arrays.sort(Object[])` use in OpenJDK?", ["QuickSort for both", "Dual-Pivot Quicksort for primitives; TimSort (stable) for Objects", "MergeSort for primitives; HeapSort for Objects", "BubbleSort for small arrays only"]),
  m("mcq-ss-03", "java-search-sort", "Stability", "Easy", "What defines a *stable* sorting algorithm?", ["Never throws exceptions", "Preserves relative order of elements with equal sort keys", "Uses O(1) memory", "Always runs in O(n)"]),
  m("mcq-ss-04", "java-search-sort", "BinarySearch API", "Medium", "When `Arrays.binarySearch(arr, key)` does NOT find `key`, what does it return?", ["Always -1", "-(insertionPoint) - 1", "arr.length", "Throws NotFoundException"]),
  m("mcq-ss-05", "java-search-sort", "Rotated Search", "Medium", "In binary search on a rotated distinct sorted array, which key invariant always holds?", ["Middle element is the pivot", "At least one half [lo..mid] or [mid..hi] is strictly sorted", "Array must have even length", "All values > 0"]),
  m("mcq-ss-06", "java-search-sort", "Comparator Overflow", "Hard", "Why is `(a, b) -> a - b` dangerous inside a Java `Comparator<Integer>`?", ["Slightly slower", "Integer subtraction can overflow for extreme negative/positive values (use Integer.compare)", "Disallowed in Java 17", "Violates null rules"]),
  m("mcq-ss-07", "java-search-sort", "BS on Answer", "Medium", "Binary Search on Answer (e.g., Koko Eating Bananas, Ship Within Days) requires the feasibility predicate `canFinish(x)` to be:", ["Linear", "Monotonic (false...false, true...true)", "Random", "Symmetric"]),
  m("mcq-ss-08", "java-search-sort", "Merge Sort", "Easy", "What is Merge Sort's worst-case time complexity?", ["O(n)", "O(n log n)", "O(n^2)", "O(log n)"]),
  m("mcq-ss-09", "java-search-sort", "Dutch Flag", "Medium", "Dutch National Flag 3-way partition sorts `{0, 1, 2}` in:", ["O(n log n) time, O(n) space", "O(n) single pass, O(1) space", "O(n^2) time, O(1) space", "O(n) time, O(n) space"]),
  m("mcq-ss-10", "java-search-sort", "Inversions", "Hard", "During Merge Sort, when `right[j] < left[i]`, how many inversions are counted immediately?", ["1", "j - i", "mid - i + 1", "right.length - j"]),
  m("mcq-ss-11", "java-search-sort", "Intervals", "Medium", "Before merging overlapping intervals linearly, you first sort intervals by:", ["Interval length descending", "Start coordinate ascending", "End coordinate only", "Hash code"]),

  // 11. Problem-Solving Patterns (11)
  m("mcq-pat-01", "java-patterns", "Sliding Window", "Easy", "When is the variable-size Sliding Window pattern directly applicable to finding a shortest subarray with sum >= target?", ["With arbitrary negative and positive numbers", "When all numbers are positive so window sum changes monotonically", "Only on sorted arrays", "Only when k <= 3"]),
  m("mcq-pat-02", "java-patterns", "Two Pointers", "Easy", "Two Sum on an ALREADY sorted array runs without extra space using inward pointers in:", ["O(n log n) time, O(1) space", "O(n) time, O(1) space", "O(n) time, O(n) space", "O(log n) time"]),
  m("mcq-pat-03", "java-patterns", "Trapping Water", "Hard", "In O(1)-space two-pointer Trapping Rain Water, why do we process the side with smaller height `height[l] < height[r]`?", ["Because it guarantees leftMax <= rightMax, making water at l bounded strictly by leftMax", "Only left side can trap water", "Heights must increase", "For symmetry only"]),
  m("mcq-pat-04", "java-patterns", "AtMost Trick", "Hard", "How do you count subarrays with *exact* K distinct elements in O(n) using sliding window?", ["Single shrinking window directly", "atMost(K) - atMost(K - 1)", "HashSet per index", "MergeSort + Window"]),
  m("mcq-pat-05", "java-patterns", "Prefix Modulo", "Medium", "To normalize potentially negative remainder `sum % k` into `[0, k - 1]` in Java:", ["Math.abs(sum % k)", "((sum % k) + k) % k", "sum % (-k)", "(sum + 1) % k"]),
  m("mcq-pat-06", "java-patterns", "Fixed Window", "Easy", "Sliding a fixed window of size `k` across an array updates sum in O(1) per step via:", ["Re-summing k elements", "sum += arr[r] - arr[r - k]", "Binary search", "Stack pop"]),
  m("mcq-pat-07", "java-patterns", "3Sum", "Medium", "After sorting `nums`, finding unique zero-sum triplets runs in:", ["O(n^3)", "O(n^2)", "O(n log n)", "O(n)"]),
  m("mcq-pat-08", "java-patterns", "Min Window", "Hard", "In Minimum Window Substring, each index enters `r` once and `l` advances at most `n` times, giving total time:", ["O(n * m)", "O(n + m)", "O(n log n)", "O(n^2)"]),
  m("mcq-pat-09", "java-patterns", "Card Points", "Medium", "Maximizing `k` picks from either end of an array reduces to finding:", ["Maximum subarray of length k", "Minimum subarray of length (n - k) in the interior", "Kth largest element", "Sorted prefix"]),
  m("mcq-pat-10", "java-patterns", "Fast/Slow", "Medium", "Floyd's Tortoise and Hare algorithm detects cycles in sequences/linked structures using:", ["O(n) HashSet", "O(1) extra space with two speeds", "O(log n) recursion", "Stack traceback"]),
  m("mcq-pat-11", "java-patterns", "Container Water", "Medium", "In Container With Most Water, why move the shorter-bar pointer inward?", ["Moving the taller bar can never increase width AND height cannot exceed the shorter bar", "Tall bars break loops", "Array is circular", "To shrink memory"]),

  // 12. Exception Handling and Advanced Collections (11)
  m("mcq-adv-01", "java-advanced", "Exception Hierarchy", "Easy", "In Java, checked exceptions must be handled (`try-catch`) or declared (`throws`) unless they inherit from:", ["IOException", "RuntimeException or Error", "Exception", "Throwable"]),
  m("mcq-adv-02", "java-advanced", "Try-With-Resources", "Easy", "Any resource managed by `try (Resource r = ...)` must implement:", ["Serializable", "AutoCloseable", "Cloneable", "Iterable"]),
  m("mcq-adv-03", "java-advanced", "Finally Block", "Medium", "When does a `finally` block execute after `try` / `catch`?", ["Only when an exception occurs", "Always (except System.exit or JVM crash), even before method return", "Only for unchecked errors", "Only when try succeeds"]),
  m("mcq-adv-04", "java-advanced", "Comparable vs Comparator", "Medium", "What is the key difference between `Comparable<T>` and `Comparator<T>`?", ["Comparable defines external sortings; Comparator modifies class", "Comparable defines natural order inside T (compareTo); Comparator defines external/multiple orderings (compare)", "Comparator cannot sort Arrays", "Both require lambda expressions"]),
  m("mcq-adv-05", "java-advanced", "Collections Utilities", "Easy", "Which utility reverses a `List` in-place in O(n) time and O(1) space?", ["list.flip()", "Collections.reverse(list)", "Arrays.reverse(list)", "Collections.rotate(list, 1)"]),
  m("mcq-adv-06", "java-advanced", "Custom Exception", "Medium", "If `class MyEx extends Exception` is thrown inside a method, the method signature must:", ["Nothing special", "Declare `throws MyEx` (unless caught internally) because it is checked", "Mark static", "Extend Error instead"]),
  m("mcq-adv-07", "java-advanced", "Unmodifiable View Trap", "Hard", "What happens when the underlying `List` wrapped by `Collections.unmodifiableList(backing)` is mutated directly via `backing.add(...)`?", ["Compile error", "The unmodifiable wrapper reflects the change dynamically (not a defensive copy)", "Throws ConcurrentModificationException on backing", "Unmodifiable freezes backing too"]),
  m("mcq-adv-08", "java-advanced", "PriorityQueue + Comparator", "Medium", "To schedule tasks by highest priority (`p` desc) then earliest deadline (`d` asc), compare:", ["p1 - p2 then d1 - d2", "Integer.compare(b.p, a.p) then Integer.compare(a.d, b.d)", "b.d - a.d then a.p - b.p", "Random shuffle"]),
  m("mcq-adv-09", "java-advanced", "Throw vs Throws", "Easy", "Contrast `throw` vs `throws` keywords in Java:", ["Identical aliases", "`throw` explicitly dispatches an exception instance; `throws` declares potential exceptions on a method signature", "`throws` is used inside catch blocks", "`throw` only handles RuntimeExceptions"]),
  m("mcq-adv-10", "java-advanced", "Collections.binarySearch", "Medium", "Calling `Collections.binarySearch(list, key, customComp)` requires that `list` is:", ["Unsorted LinkedList", "Already sorted according to customComp", "Backed by HashSet", "Synchronized"]),
  m("mcq-adv-11", "java-advanced", "Collections.frequency", "Easy", "What does `Collections.frequency(list, target)` return?", ["First index of target", "Number of elements equal to target", "Ratio as double", "True if unique"])
];
