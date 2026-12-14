// ==============================================================================
// SERVER-ONLY: Reference Solutions, Hidden Test Cases (5 per question),
// and Trusted Driver Templates for Java Collections & Data Structures.
// ==============================================================================

export const PRIVATE_COLLECTION_SOLUTIONS = {
  "java-second-largest-arraylist": {
    serverDriverTemplate: `import java.util.*;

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
}`,
    referenceSolution: `    public static int secondLargest(ArrayList<Integer> list) {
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
    }`,
    hiddenTestCases: [
      { stdin: "0", expectedOutput: "-1" },
      { stdin: "1\n42", expectedOutput: "-1" },
      { stdin: "4\n-5 -2 -9 -2", expectedOutput: "-5" },
      { stdin: "5\n100 100 99 98 99", expectedOutput: "99" },
      { stdin: "2\n-1000000 1000000", expectedOutput: "-1000000" }
    ]
  },

  "java-rotate-arraylist": {
    serverDriverTemplate: `import java.util.*;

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
}`,
    referenceSolution: `    public static ArrayList<Integer> rotateArrayList(ArrayList<Integer> list, int k) {
        if (list == null || list.isEmpty()) return list == null ? new ArrayList<>() : list;
        int n = list.size();
        int shift = ((k % n) + n) % n;
        Collections.rotate(list, shift);
        return list;
    }`,
    hiddenTestCases: [
      { stdin: "0 3", expectedOutput: "EMPTY" },
      { stdin: "1 5\n99", expectedOutput: "99" },
      { stdin: "4 0\n1 2 3 4", expectedOutput: "1 2 3 4" },
      { stdin: "4 4\n10 20 30 40", expectedOutput: "10 20 30 40" },
      { stdin: "6 1000000000\n1 2 3 4 5 6", expectedOutput: "3 4 5 6 1 2" }
    ]
  },

  "java-pair-sum-arraylist": {
    serverDriverTemplate: `import java.util.*;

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
}`,
    referenceSolution: `    public static boolean hasPairSum(ArrayList<Integer> list, int target) {
        Set<Integer> seen = new HashSet<>();
        for (int num : list) {
            if (seen.contains(target - num)) return true;
            seen.add(num);
        }
        return false;
    }`,
    hiddenTestCases: [
      { stdin: "0 5", expectedOutput: "false" },
      { stdin: "1 10\n10", expectedOutput: "false" },
      { stdin: "2 8\n4 4", expectedOutput: "true" },
      { stdin: "4 -10\n-3 -7 2 5", expectedOutput: "true" },
      { stdin: "4 0\n-5 1 2 5", expectedOutput: "true" }
    ]
  },

  "java-intersection-arraylists": {
    serverDriverTemplate: `import java.util.*;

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
}`,
    referenceSolution: `    public static ArrayList<Integer> intersectLists(ArrayList<Integer> a, ArrayList<Integer> b) {
        Set<Integer> setA = new HashSet<>(a);
        TreeSet<Integer> common = new TreeSet<>();
        for (int val : b) {
            if (setA.contains(val)) common.add(val);
        }
        return new ArrayList<>(common);
    }`,
    hiddenTestCases: [
      { stdin: "0\n3\n1 2 3", expectedOutput: "EMPTY" },
      { stdin: "3\n-3 -1 0\n3\n0 -3 5", expectedOutput: "-3 0" },
      { stdin: "4\n5 5 5 5\n2\n5 5", expectedOutput: "5" },
      { stdin: "5\n10 20 30 40 50\n5\n50 40 30 20 10", expectedOutput: "10 20 30 40 50" },
      { stdin: "1\n0\n1\n0", expectedOutput: "0" }
    ]
  },

  "java-linkedlist-middle": {
    serverDriverTemplate: `import java.util.*;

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
}`,
    referenceSolution: `    public static int middleElement(LinkedList<Integer> list) {
        if (list == null || list.isEmpty()) return -1;
        return list.get(list.size() / 2);
    }`,
    hiddenTestCases: [
      { stdin: "0", expectedOutput: "-1" },
      { stdin: "1\n77", expectedOutput: "77" },
      { stdin: "2\n5 9", expectedOutput: "9" },
      { stdin: "6\n-3 -2 -1 0 1 2", expectedOutput: "0" },
      { stdin: "3\n100 200 300", expectedOutput: "200" }
    ]
  },

  "java-remove-duplicates-list": {
    serverDriverTemplate: `import java.util.*;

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
}`,
    referenceSolution: `    public static List<Integer> removeDuplicates(List<Integer> list) {
        if (list == null) return new ArrayList<>();
        return new ArrayList<>(new LinkedHashSet<>(list));
    }`,
    hiddenTestCases: [
      { stdin: "0", expectedOutput: "EMPTY" },
      { stdin: "5\n7 7 7 7 7", expectedOutput: "7" },
      { stdin: "4\n10 20 30 40", expectedOutput: "10 20 30 40" },
      { stdin: "6\n0 -1 0 -2 -1 3", expectedOutput: "0 -1 -2 3" },
      { stdin: "1\n99", expectedOutput: "99" }
    ]
  },

  "java-happy-number": {
    serverDriverTemplate: `import java.util.*;

class Solution {
{{STUDENT_CODE}}
}

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();
        System.out.println(Solution.isHappy(n));
    }
}`,
    referenceSolution: `    public static boolean isHappy(int n) {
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
    }`,
    hiddenTestCases: [
      { stdin: "1", expectedOutput: "true" },
      { stdin: "7", expectedOutput: "true" },
      { stdin: "4", expectedOutput: "false" },
      { stdin: "100", expectedOutput: "true" },
      { stdin: "116", expectedOutput: "false" }
    ]
  },

  "java-find-duplicates-set": {
    serverDriverTemplate: `import java.util.*;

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
}`,
    referenceSolution: `    public static ArrayList<Integer> findDuplicates(int[] nums) {
        Set<Integer> seen = new HashSet<>();
        TreeSet<Integer> dups = new TreeSet<>();
        for (int x : nums) {
            if (!seen.add(x)) dups.add(x);
        }
        return new ArrayList<>(dups);
    }`,
    hiddenTestCases: [
      { stdin: "0", expectedOutput: "NONE" },
      { stdin: "1\n1", expectedOutput: "NONE" },
      { stdin: "5\n-1 -2 -1 0 -2", expectedOutput: "-2 -1" },
      { stdin: "6\n5 5 5 1 1 2", expectedOutput: "1 5" },
      { stdin: "4\n10 20 10 20", expectedOutput: "10 20" }
    ]
  },

  "java-union-intersection-sets": {
    serverDriverTemplate: `import java.util.*;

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
}`,
    referenceSolution: `    private static String formatSet(TreeSet<Integer> set) {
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
        return "UNION: " + formatSet(union) + "\\nINTERSECTION: " + formatSet(inter);
    }`,
    hiddenTestCases: [
      { stdin: "0\n0", expectedOutput: "UNION: EMPTY\nINTERSECTION: EMPTY" },
      { stdin: "0\n2\n4 2", expectedOutput: "UNION: 2 4\nINTERSECTION: EMPTY" },
      { stdin: "3\n-5 0 5\n2\n0 -5", expectedOutput: "UNION: -5 0 5\nINTERSECTION: -5 0" },
      { stdin: "2\n10 10\n2\n10 20", expectedOutput: "UNION: 10 20\nINTERSECTION: 10" },
      { stdin: "3\n9 3 6\n3\n6 3 9", expectedOutput: "UNION: 3 6 9\nINTERSECTION: 3 6 9" }
    ]
  },

  "java-character-frequency": {
    serverDriverTemplate: `import java.util.*;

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
}`,
    referenceSolution: `    public static Map<Character, Integer> charFrequency(String s) {
        Map<Character, Integer> freq = new HashMap<>();
        if (s == null) return freq;
        for (char c : s.toCharArray()) {
            if (c != ' ') {
                freq.put(c, freq.getOrDefault(c, 0) + 1);
            }
        }
        return freq;
    }`,
    hiddenTestCases: [
      { stdin: "", expectedOutput: "EMPTY" },
      { stdin: "   ", expectedOutput: "EMPTY" },
      { stdin: "aaa", expectedOutput: "a:3" },
      { stdin: "Java", expectedOutput: "J:1 a:2 v:1" },
      { stdin: "ab ba", expectedOutput: "a:2 b:2" }
    ]
  },

  "java-frequency-count-hashmap": {
    serverDriverTemplate: `import java.util.*;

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
}`,
    referenceSolution: `    public static Map<Integer, Integer> countFrequencies(int[] nums) {
        Map<Integer, Integer> freq = new HashMap<>();
        for (int num : nums) {
            freq.put(num, freq.getOrDefault(num, 0) + 1);
        }
        return freq;
    }`,
    hiddenTestCases: [
      { stdin: "0", expectedOutput: "EMPTY" },
      { stdin: "1\n99", expectedOutput: "99:1" },
      { stdin: "4\n0 0 0 0", expectedOutput: "0:4" },
      { stdin: "5\n10 -10 10 0 -10", expectedOutput: "-10:2 0:1 10:2" },
      { stdin: "3\n3 2 1", expectedOutput: "1:1 2:1 3:1" }
    ]
  },

  "java-treemap-word-order": {
    serverDriverTemplate: `import java.util.*;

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
}`,
    referenceSolution: `    public static TreeMap<String, Integer> buildWordDirectory(String[] words) {
        TreeMap<String, Integer> tm = new TreeMap<>();
        if (words == null) return tm;
        for (String w : words) {
            String key = w.toLowerCase();
            tm.put(key, tm.getOrDefault(key, 0) + 1);
        }
        return tm;
    }`,
    hiddenTestCases: [
      { stdin: "1\nHello", expectedOutput: "hello=1" },
      { stdin: "3\nZOO zoo Zoo", expectedOutput: "zoo=3" },
      { stdin: "4\ndog cat bird ant", expectedOutput: "ant=1 bird=1 cat=1 dog=1" },
      { stdin: "4\nCode code Forge forge", expectedOutput: "code=2 forge=2" },
      { stdin: "2\nb a", expectedOutput: "a=1 b=1" }
    ]
  },

  "java-valid-parentheses": {
    serverDriverTemplate: `import java.util.*;

class Solution {
{{STUDENT_CODE}}
}

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        String s = sc.hasNextLine() ? sc.nextLine().trim() : "";
        System.out.println(Solution.isValidParentheses(s));
    }
}`,
    referenceSolution: `    public static boolean isValidParentheses(String s) {
        Deque<Character> stack = new ArrayDeque<>();
        for (char c : s.toCharArray()) {
            if (c == '(') stack.push(')');
            else if (c == '{') stack.push('}');
            else if (c == '[') stack.push(']');
            else {
                if (stack.isEmpty() || stack.pop() != c) return false;
            }
        }
        return stack.isEmpty();
    }`,
    hiddenTestCases: [
      { stdin: "", expectedOutput: "true" },
      { stdin: "((()))", expectedOutput: "true" },
      { stdin: "(((", expectedOutput: "false" },
      { stdin: "]", expectedOutput: "false" },
      { stdin: "{[]}()", expectedOutput: "true" }
    ]
  },

  "java-implement-stack-ops": {
    serverDriverTemplate: `import java.util.*;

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
}`,
    referenceSolution: `    public static String processStackOps(String[] ops) {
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
    }`,
    hiddenTestCases: [
      { stdin: "2\nPUSH 1\nPUSH 2", expectedOutput: "NONE" },
      { stdin: "4\nPUSH -5\nPOP\nPOP\nSIZE", expectedOutput: "-5 EMPTY 0" },
      { stdin: "5\nPUSH 7\nPUSH 8\nSIZE\nPEEK\nPOP", expectedOutput: "2 8 8" },
      { stdin: "4\nPEEK\nPUSH 100\nPEEK\nPOP", expectedOutput: "EMPTY 100 100" },
      { stdin: "6\nPUSH 1\nPUSH 2\nPOP\nPUSH 3\nPOP\nPOP", expectedOutput: "2 3 1" }
    ]
  },

  "java-reverse-queue": {
    serverDriverTemplate: `import java.util.*;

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
}`,
    referenceSolution: `    public static Queue<Integer> reverseQueue(Queue<Integer> q) {
        if (q == null) return new LinkedList<>();
        Deque<Integer> st = new ArrayDeque<>();
        while (!q.isEmpty()) st.push(q.poll());
        while (!st.isEmpty()) q.offer(st.pop());
        return q;
    }`,
    hiddenTestCases: [
      { stdin: "1\n99", expectedOutput: "99" },
      { stdin: "2\n10 20", expectedOutput: "20 10" },
      { stdin: "4\n-5 0 5 -10", expectedOutput: "-10 5 0 -5" },
      { stdin: "3\n7 7 7", expectedOutput: "7 7 7" },
      { stdin: "6\n10 20 30 40 50 60", expectedOutput: "60 50 40 30 20 10" }
    ]
  },

  "java-implement-queue-ops": {
    serverDriverTemplate: `import java.util.*;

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
}`,
    referenceSolution: `    public static String processQueueOps(String[] ops) {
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
    }`,
    hiddenTestCases: [
      { stdin: "2\nENQUEUE 4\nENQUEUE 8", expectedOutput: "NONE" },
      { stdin: "4\nENQUEUE -3\nDEQUEUE\nDEQUEUE\nSIZE", expectedOutput: "-3 EMPTY 0" },
      { stdin: "5\nENQUEUE 1\nENQUEUE 2\nSIZE\nFRONT\nDEQUEUE", expectedOutput: "2 1 1" },
      { stdin: "5\nENQUEUE 10\nDEQUEUE\nENQUEUE 20\nFRONT\nSIZE", expectedOutput: "10 20 1" },
      { stdin: "3\nSIZE\nFRONT\nDEQUEUE", expectedOutput: "0 EMPTY EMPTY" }
    ]
  },

  "java-kth-largest-pq": {
    serverDriverTemplate: `import java.util.*;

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
}`,
    referenceSolution: `    public static int kthLargest(int[] nums, int k) {
        PriorityQueue<Integer> pq = new PriorityQueue<>();
        for (int num : nums) {
            pq.offer(num);
            if (pq.size() > k) pq.poll();
        }
        return pq.peek();
    }`,
    hiddenTestCases: [
      { stdin: "1 1\n42", expectedOutput: "42" },
      { stdin: "5 5\n1 2 3 4 5", expectedOutput: "1" },
      { stdin: "5 1\n-10 -3 -20 -1 -5", expectedOutput: "-1" },
      { stdin: "6 4\n5 5 5 5 5 5", expectedOutput: "5" },
      { stdin: "7 3\n10 2 8 6 4 12 0", expectedOutput: "8" }
    ]
  },

  "java-sliding-window-max-deque": {
    serverDriverTemplate: `import java.util.*;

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
}`,
    referenceSolution: `    public static int[] maxSlidingWindow(int[] nums, int k) {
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
    }`,
    hiddenTestCases: [
      { stdin: "0 0", expectedOutput: "EMPTY" },
      { stdin: "1 1\n9", expectedOutput: "9" },
      { stdin: "4 4\n2 7 1 4", expectedOutput: "7" },
      { stdin: "5 2\n9 7 5 3 1", expectedOutput: "9 7 5 3" },
      { stdin: "5 3\n-7 -8 -1 -5 -2", expectedOutput: "-1 -1 -1" }
    ]
  },

  "java-sort-words-frequency": {
    serverDriverTemplate: `import java.util.*;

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
}`,
    referenceSolution: `    public static List<String> sortWordsByFrequency(List<String> words) {
        if (words == null || words.isEmpty()) return new ArrayList<>();
        Map<String, Integer> freq = new HashMap<>();
        for (String w : words) freq.put(w, freq.getOrDefault(w, 0) + 1);
        List<String> unique = new ArrayList<>(freq.keySet());
        unique.sort((a, b) -> {
            int cmp = Integer.compare(freq.get(b), freq.get(a));
            return cmp != 0 ? cmp : a.compareTo(b);
        });
        return unique;
    }`,
    hiddenTestCases: [
      { stdin: "0", expectedOutput: "EMPTY" },
      { stdin: "3\na a a", expectedOutput: "a" },
      { stdin: "4\ndog cat bat ant", expectedOutput: "ant bat cat dog" },
      { stdin: "5\nbeta alpha beta gamma alpha", expectedOutput: "alpha beta gamma" },
      { stdin: "6\nx y z z y z", expectedOutput: "z y x" }
    ]
  }
};
