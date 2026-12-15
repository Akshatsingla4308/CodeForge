// ==============================================================================
// SERVER-ONLY Master Private Bank:
// - Trusted server driver templates (prevents client driver tampering)
// - Reference solutions (used only for verification script / admin seeding)
// - Hidden test cases (never returned to browser)
// - Practice Test MCQ answer keys & explanations (evaluated server-side only)
// ==============================================================================

import { PRIVATE_CORE_SOLUTIONS } from "./privateCoreSolutions.js";
import { PRIVATE_COLLECTION_SOLUTIONS } from "./privateCollectionSolutions.js";
import { JAVA_PRIV_1 } from "./packs/javaPriv1.js";
import { JAVA_PRIV_2 } from "./packs/javaPriv2.js";
import { JAVA_PRIV_3 } from "./packs/javaPriv3.js";
import { JAVA_PRIV_4 } from "./packs/javaPriv4.js";
import { JAVA_PRIV_5 } from "./packs/javaPriv5.js";
import { PYTHON_PRIV } from "./packs/pythonPriv.js";
import { JS_PRIV } from "./packs/jsPriv.js";
import { CPP_PRIV } from "./packs/cppPriv.js";
import { C_PRIV } from "./packs/cPriv.js";

const LEGACY_AND_MULTI_SOLUTIONS = {
  "q-1": {
    serverDriverTemplate: "",
    referenceSolution: `public class Main {
    public static void main(String[] args) {
        System.out.println("Hello, World!");
    }
}`,
    hiddenTestCases: [{ stdin: "", expectedOutput: "Hello, World!" }]
  },
  "q-2": {
    serverDriverTemplate: "",
    referenceSolution: `public class Main {
    public static void main(String[] args) {
        int a = 15;
        int b = 25;
        System.out.println(a + b);
    }
}`,
    hiddenTestCases: [{ stdin: "", expectedOutput: "40" }]
  },
  "q-3": {
    serverDriverTemplate: "",
    referenceSolution: `public class Main {
    public static void main(String[] args) {
        int n = 18;
        System.out.println(n % 2 == 0 ? "Even" : "Odd");
    }
}`,
    hiddenTestCases: [{ stdin: "", expectedOutput: "Even" }]
  },
  "q-4": {
    serverDriverTemplate: "",
    referenceSolution: `public class Main {
    public static void main(String[] args) {
        System.out.println(new StringBuilder("CodeForge").reverse().toString());
    }
}`,
    hiddenTestCases: [{ stdin: "", expectedOutput: "egroFedoC" }]
  },
  "q-5": {
    serverDriverTemplate: "",
    referenceSolution: `public class Main {
    public static void main(String[] args) {
        System.out.println(Math.max(45, Math.max(89, 32)));
    }
}`,
    hiddenTestCases: [{ stdin: "", expectedOutput: "89" }]
  },
  "q-6": {
    serverDriverTemplate: "",
    referenceSolution: `public class Main {
    public static void main(String[] args) {
        int fact = 1;
        for (int i = 1; i <= 5; i++) fact *= i;
        System.out.println(fact);
    }
}`,
    hiddenTestCases: [{ stdin: "", expectedOutput: "120" }]
  },
  "q-7": {
    serverDriverTemplate: "",
    referenceSolution: `public class Main {
    public static void main(String[] args) {
        System.out.println(12 * 8);
    }
}`,
    hiddenTestCases: [{ stdin: "", expectedOutput: "96" }]
  },
  "q-8": {
    serverDriverTemplate: "",
    referenceSolution: `public class Main {
    public static void main(String[] args) {
        System.out.println(5 * 5 * 5);
    }
}`,
    hiddenTestCases: [{ stdin: "", expectedOutput: "125" }]
  },
  "q-9": {
    serverDriverTemplate: "",
    referenceSolution: `public class Main {
    public static void main(String[] args) {
        System.out.println((25 * 9 / 5) + 32);
    }
}`,
    hiddenTestCases: [{ stdin: "", expectedOutput: "77" }]
  },
  "q-10": {
    serverDriverTemplate: "",
    referenceSolution: `public class Main {
    public static void main(String[] args) {
        System.out.println((1000 * 5 * 2) / 100);
    }
}`,
    hiddenTestCases: [{ stdin: "", expectedOutput: "100" }]
  },

  "py-word-freq": {
    serverDriverTemplate: `import sys

{{STUDENT_CODE}}

s = sys.stdin.read().strip()
res = count_words(s)
if not res:
    print('EMPTY')
else:
    print(' '.join(f'{k}:{res[k]}' for k in sorted(res)))`,
    referenceSolution: `def count_words(sentence: str) -> dict:
    freq = {}
    for word in sentence.lower().split():
        freq[word] = freq.get(word, 0) + 1
    return freq`,
    hiddenTestCases: [
      { stdin: "", expectedOutput: "EMPTY" },
      { stdin: "A a B b a", expectedOutput: "a:3 b:2" },
      { stdin: "one two three", expectedOutput: "one:1 three:1 two:1" },
      { stdin: "  spaced   out  spaced ", expectedOutput: "out:1 spaced:2" }
    ]
  },

  "cpp-two-sum-sorted": {
    serverDriverTemplate: `#include <iostream>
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
}`,
    referenceSolution: `bool hasPairWithSum(const vector<int>& nums, int target) {
    unordered_set<int> seen;
    for (int x : nums) {
        if (seen.count(target - x)) return true;
        seen.insert(x);
    }
    return false;
}`,
    hiddenTestCases: [
      { stdin: "0 5", expectedOutput: "NO" },
      { stdin: "2 8\n4 4", expectedOutput: "YES" },
      { stdin: "4 -10\n-3 -7 1 5", expectedOutput: "YES" },
      { stdin: "4 100\n1 2 3 4", expectedOutput: "NO" }
    ]
  },

  "c-array-reverse": {
    serverDriverTemplate: `#include <stdio.h>

{{STUDENT_CODE}}

int main() {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    int arr[1005];
    for (int i = 0; i < n; i++) scanf("%d", &arr[i]);
    reverseArray(arr, n);
    for (int i = 0; i < n; i++) printf("%s%d", i ? " " : "", arr[i]);
    printf("\\n");
    return 0;
}`,
    referenceSolution: `void reverseArray(int arr[], int n) {
    int l = 0, r = n - 1;
    while (l < r) {
        int tmp = arr[l];
        arr[l] = arr[r];
        arr[r] = tmp;
        l++;
        r--;
    }
}`,
    hiddenTestCases: [
      { stdin: "2\n1 2", expectedOutput: "2 1" },
      { stdin: "4\n-5 0 5 -10", expectedOutput: "-10 5 0 -5" },
      { stdin: "6\n1 2 3 4 5 6", expectedOutput: "6 5 4 3 2 1" }
    ]
  },

  "js-chunk-array": {
    serverDriverTemplate: `{{STUDENT_CODE}}

const fs = require('fs');
const input = JSON.parse(fs.readFileSync(0, 'utf8').trim() || '[]');
const out = uniqueSorted(input);
console.log(out.length ? out.join(' ') : 'EMPTY');`,
    referenceSolution: `function uniqueSorted(nums) {
  if (!Array.isArray(nums)) return [];
  return [...new Set(nums)].sort((a, b) => a - b);
}`,
    hiddenTestCases: [
      { stdin: "[1, 1, 1]", expectedOutput: "1" },
      { stdin: "[100, 20, 3, -10, -2, 0]", expectedOutput: "-10 -2 0 3 20 100" },
      { stdin: "[42]", expectedOutput: "42" }
    ]
  }
};

export const PRIVATE_QUESTION_SOLUTIONS = {
  ...PRIVATE_COLLECTION_SOLUTIONS,
  ...PRIVATE_CORE_SOLUTIONS,
  ...LEGACY_AND_MULTI_SOLUTIONS,
  ...JAVA_PRIV_1,
  ...JAVA_PRIV_2,
  ...JAVA_PRIV_3,
  ...JAVA_PRIV_4,
  ...JAVA_PRIV_5,
  ...PYTHON_PRIV,
  ...JS_PRIV,
  ...CPP_PRIV,
  ...C_PRIV
};

export const PRIVATE_TEST_MCQ_KEYS = {
  "ce1-mcq-1": { correctIndex: 2, explanation: "LinkedHashSet maintains insertion order while enforcing uniqueness." },
  "ce1-mcq-2": { correctIndex: 1, explanation: "HashMap lookup and insertion run in O(1) average time using hashing." },
  "ce1-mcq-3": { correctIndex: 1, explanation: "Queue.poll() returns null on an empty queue, unlike remove() which throws NoSuchElementException." },
  "ce1-mcq-4": { correctIndex: 1, explanation: "Collections.rotate(list, 2) shifts elements right by 2 positions: [40, 50, 10, 20, 30]." },
  "ce1-mcq-5": { correctIndex: 2, explanation: "Java PriorityQueue is backed by a balanced binary min-heap array." },

  "ce2-mcq-1": { correctIndex: 1, explanation: "super(...) calls the superclass constructor from the subclass constructor." },
  "ce2-mcq-2": { correctIndex: 1, explanation: "Overridden methods resolved on the runtime object demonstrate dynamic dispatch / runtime polymorphism." },
  "ce2-mcq-3": { correctIndex: 2, explanation: "The finally block executes after try/catch whether or not an exception occurred." },
  "ce2-mcq-4": { correctIndex: 1, explanation: "StringBuilder mutates an internal char/byte buffer in-place instead of creating O(n^2) intermediate Strings." },
  "ce2-mcq-5": { correctIndex: 1, explanation: "An abstract class can define both abstract methods and concrete implemented methods." },

  "mini1-mcq-1": { correctIndex: 2, explanation: "TreeMap stores entries in sorted natural key order (Red-Black Tree)." },
  "mini1-mcq-2": { correctIndex: 1, explanation: "Set.add(x) returns false if x was already present in the set." },
  "mini1-mcq-3": { correctIndex: 0, explanation: "map.getOrDefault(key, defaultVal) safely falls back when key is absent." },
  "mini1-mcq-4": { correctIndex: 1, explanation: "HashMap permits at most one null key and multiple null values." },
  "mini1-mcq-5": { correctIndex: 0, explanation: "retainAll keeps only elements common to both sets (set intersection)." },

  "mix1-mcq-1": { correctIndex: 1, explanation: "offerFirst() inserts at the head of an ArrayDeque without throwing on capacity." },
  "mix1-mcq-2": { correctIndex: 0, explanation: "Collections.reverseOrder() reverses natural ordering to form a max-heap." },
  "mix1-mcq-3": { correctIndex: 1, explanation: "Maintaining a heap of size k over n elements takes O(n log k) time." },
  "mix1-mcq-4": { correctIndex: 0, explanation: "Sorted ordering guarantees advancing the smaller value cannot miss future matches." },
  "mix1-mcq-5": { correctIndex: 0, explanation: "Storing indices in decreasing value order ensures the deque front is always the current window maximum." }
};
