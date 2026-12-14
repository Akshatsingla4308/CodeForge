// ==============================================================================
// SERVER-ONLY: Reference Solutions, Hidden Test Cases (5 per Chitkara Q),
// and Trusted Driver Templates for Core, OOP, Legacy, and Multi-Lang Questions.
// NEVER import this directory from client-side React components!
// ==============================================================================

export const PRIVATE_CORE_SOLUTIONS = {
  "java-loop-digit-sum": {
    serverDriverTemplate: `import java.util.*;

class Solution {
{{STUDENT_CODE}}
}

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.hasNextInt() ? sc.nextInt() : 0;
        System.out.println(Solution.digitalRoot(n));
    }
}`,
    referenceSolution: `    public static int digitalRoot(int n) {
        while (n >= 10) {
            int sum = 0;
            while (n > 0) {
                sum += n % 10;
                n /= 10;
            }
            n = sum;
        }
        return n;
    }`,
    hiddenTestCases: [
      { stdin: "9", expectedOutput: "9" },
      { stdin: "10", expectedOutput: "1" },
      { stdin: "999999999", expectedOutput: "9" },
      { stdin: "123456", expectedOutput: "3" },
      { stdin: "19", expectedOutput: "1" }
    ]
  },

  "java-gcd-lcm-methods": {
    serverDriverTemplate: `import java.util.*;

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
}`,
    referenceSolution: `    public static int[] gcdAndLcm(int a, int b) {
        int x = a, y = b;
        while (y != 0) {
            int t = x % y;
            x = y;
            y = t;
        }
        int gcd = x;
        int lcm = (a / gcd) * b;
        return new int[]{gcd, lcm};
    }`,
    hiddenTestCases: [
      { stdin: "1 1", expectedOutput: "1 1" },
      { stdin: "24 36", expectedOutput: "12 72" },
      { stdin: "100 25", expectedOutput: "25 100" },
      { stdin: "17 19", expectedOutput: "1 323" },
      { stdin: "48 180", expectedOutput: "12 720" }
    ]
  },

  "java-merge-sorted-arrays": {
    serverDriverTemplate: `import java.util.*;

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
}`,
    referenceSolution: `    public static int[] mergeSortedArrays(int[] a, int[] b) {
        int[] res = new int[a.length + b.length];
        int i = 0, j = 0, k = 0;
        while (i < a.length && j < b.length) {
            if (a[i] <= b[j]) res[k++] = a[i++];
            else res[k++] = b[j++];
        }
        while (i < a.length) res[k++] = a[i++];
        while (j < b.length) res[k++] = b[j++];
        return res;
    }`,
    hiddenTestCases: [
      { stdin: "0\n0", expectedOutput: "EMPTY" },
      { stdin: "0\n3\n-2 0 4", expectedOutput: "-2 0 4" },
      { stdin: "3\n1 1 1\n2\n1 1", expectedOutput: "1 1 1 1 1" },
      { stdin: "4\n-10 -5 0 10\n2\n-7 20", expectedOutput: "-10 -7 -5 0 10 20" },
      { stdin: "1\n100\n1\n5", expectedOutput: "5 100" }
    ]
  },

  "java-reverse-string-fn": {
    serverDriverTemplate: `import java.util.*;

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
}`,
    referenceSolution: `    public static String reverseString(String s) {
        if (s == null) return "";
        return new StringBuilder(s).reverse().toString();
    }`,
    hiddenTestCases: [
      { stdin: "", expectedOutput: "EMPTY" },
      { stdin: "a", expectedOutput: "a" },
      { stdin: "madam", expectedOutput: "madam" },
      { stdin: "12345!", expectedOutput: "!54321" },
      { stdin: "CodeForge Exam", expectedOutput: "maxE egroFedoC" }
    ]
  },

  "java-check-palindrome": {
    serverDriverTemplate: `import java.util.*;

class Solution {
{{STUDENT_CODE}}
}

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        String s = sc.hasNextLine() ? sc.nextLine() : "";
        System.out.println(Solution.isPalindrome(s));
    }
}`,
    referenceSolution: `    public static boolean isPalindrome(String s) {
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
    }`,
    hiddenTestCases: [
      { stdin: "", expectedOutput: "true" },
      { stdin: "RaceCar", expectedOutput: "true" },
      { stdin: "0P", expectedOutput: "false" },
      { stdin: "12321", expectedOutput: "true" },
      { stdin: "Was it a car or a cat I saw?", expectedOutput: "true" }
    ]
  },

  "java-first-non-repeating-char": {
    serverDriverTemplate: `import java.util.*;

class Solution {
{{STUDENT_CODE}}
}

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        String s = sc.hasNextLine() ? sc.nextLine() : "";
        System.out.println(Solution.firstNonRepeatingChar(s));
    }
}`,
    referenceSolution: `    public static char firstNonRepeatingChar(String s) {
        if (s == null || s.isEmpty()) return '_';
        Map<Character, Integer> freq = new HashMap<>();
        for (char c : s.toCharArray()) freq.put(c, freq.getOrDefault(c, 0) + 1);
        for (char c : s.toCharArray()) {
            if (freq.get(c) == 1) return c;
        }
        return '_';
    }`,
    hiddenTestCases: [
      { stdin: "", expectedOutput: "_" },
      { stdin: "z", expectedOutput: "z" },
      { stdin: "leetcode", expectedOutput: "l" },
      { stdin: "loveleetcode", expectedOutput: "v" },
      { stdin: "xxyyzz", expectedOutput: "_" }
    ]
  },

  "java-binary-search": {
    serverDriverTemplate: `import java.util.*;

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
}`,
    referenceSolution: `    public static int binarySearch(int[] arr, int target) {
        int low = 0, high = arr.length - 1;
        while (low <= high) {
            int mid = low + (high - low) / 2;
            if (arr[mid] == target) return mid;
            if (arr[mid] < target) low = mid + 1;
            else high = mid - 1;
        }
        return -1;
    }`,
    hiddenTestCases: [
      { stdin: "0 5", expectedOutput: "-1" },
      { stdin: "1 7\n7", expectedOutput: "0" },
      { stdin: "5 -3\n-10 -3 0 4 9", expectedOutput: "1" },
      { stdin: "5 9\n-10 -3 0 4 9", expectedOutput: "4" },
      { stdin: "5 -11\n-10 -3 0 4 9", expectedOutput: "-1" }
    ]
  },

  "java-bubble-sort-swaps": {
    serverDriverTemplate: `import java.util.*;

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
}`,
    referenceSolution: `    public static int countBubbleSwaps(int[] arr) {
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
    }`,
    hiddenTestCases: [
      { stdin: "0", expectedOutput: "0" },
      { stdin: "1\n42", expectedOutput: "0" },
      { stdin: "5\n5 4 3 2 1", expectedOutput: "10" },
      { stdin: "4\n2 2 1 1", expectedOutput: "4" },
      { stdin: "5\n-1 -5 3 0 -2", expectedOutput: "5" }
    ]
  },

  "java-recursive-fibonacci": {
    serverDriverTemplate: `import java.util.*;

class Solution {
{{STUDENT_CODE}}
}

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();
        System.out.println(Solution.fibonacci(n));
    }
}`,
    referenceSolution: `    private static long fibMemo(int n, long[] memo) {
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
    }`,
    hiddenTestCases: [
      { stdin: "1", expectedOutput: "1" },
      { stdin: "2", expectedOutput: "1" },
      { stdin: "10", expectedOutput: "55" },
      { stdin: "20", expectedOutput: "6765" },
      { stdin: "35", expectedOutput: "9227465" }
    ]
  },

  "java-move-zeroes": {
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
        int[] res = Solution.moveZeroes(nums);
        if (res.length == 0) System.out.println("EMPTY");
        else {
            StringBuilder sb = new StringBuilder();
            for (int i = 0; i < res.length; i++) sb.append(i > 0 ? " " : "").append(res[i]);
            System.out.println(sb.toString());
        }
    }
}`,
    referenceSolution: `    public static int[] moveZeroes(int[] nums) {
        int write = 0;
        for (int num : nums) {
            if (num != 0) nums[write++] = num;
        }
        while (write < nums.length) nums[write++] = 0;
        return nums;
    }`,
    hiddenTestCases: [
      { stdin: "0", expectedOutput: "EMPTY" },
      { stdin: "1\n0", expectedOutput: "0" },
      { stdin: "4\n0 0 0 0", expectedOutput: "0 0 0 0" },
      { stdin: "4\n1 2 3 4", expectedOutput: "1 2 3 4" },
      { stdin: "6\n0 0 -9 0 4 0", expectedOutput: "-9 4 0 0 0 0" }
    ]
  },

  "java-intersection-three-sorted": {
    serverDriverTemplate: `import java.util.*;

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
}`,
    referenceSolution: `    public static ArrayList<Integer> commonInThreeSorted(int[] a, int[] b, int[] c) {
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
    }`,
    hiddenTestCases: [
      { stdin: "0\n3\n1 2 3\n2\n1 2", expectedOutput: "EMPTY" },
      { stdin: "3\n-5 -1 0\n3\n-5 0 2\n3\n-5 -2 0", expectedOutput: "-5 0" },
      { stdin: "3\n1 2 3\n3\n4 5 6\n3\n7 8 9", expectedOutput: "EMPTY" },
      { stdin: "5\n1 1 1 2 3\n5\n1 1 2 2 3\n4\n1 2 3 3", expectedOutput: "1 2 3" },
      { stdin: "4\n10 20 30 40\n2\n20 40\n3\n5 20 40", expectedOutput: "20 40" }
    ]
  },

  "java-longest-substring-unique": {
    serverDriverTemplate: `import java.util.*;

class Solution {
{{STUDENT_CODE}}
}

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        String s = sc.hasNextLine() ? sc.nextLine() : "";
        System.out.println(Solution.lengthOfLongestSubstring(s));
    }
}`,
    referenceSolution: `    public static int lengthOfLongestSubstring(String s) {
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
    }`,
    hiddenTestCases: [
      { stdin: "", expectedOutput: "0" },
      { stdin: "bbbbb", expectedOutput: "1" },
      { stdin: "dvdf", expectedOutput: "3" },
      { stdin: "abcdefg", expectedOutput: "7" },
      { stdin: "abba", expectedOutput: "2" }
    ]
  },

  "java-student-class-objects": {
    serverDriverTemplate: `import java.util.*;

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
}`,
    referenceSolution: `class Student {
    private String name;
    private int rollNo;
    private int marks;

    public void setDetails(String name, int rollNo, int marks) {
        this.name = name;
        this.rollNo = rollNo;
        this.marks = marks;
    }

    public char getGrade() {
        if (marks >= 90) return 'A';
        if (marks >= 75) return 'B';
        if (marks >= 50) return 'C';
        return 'F';
    }

    public String getSummary() {
        return name + " (" + rollNo + "): " + marks + " - " + getGrade();
    }
}`,
    hiddenTestCases: [
      { stdin: "Priya 102 90", expectedOutput: "Priya (102): 90 - A" },
      { stdin: "Karan 103 75", expectedOutput: "Karan (103): 75 - B" },
      { stdin: "Neha 104 50", expectedOutput: "Neha (104): 50 - C" },
      { stdin: "Sahil 105 49", expectedOutput: "Sahil (105): 49 - F" },
      { stdin: "Zoya 106 0", expectedOutput: "Zoya (106): 0 - F" }
    ]
  },

  "java-constructor-bank-account": {
    serverDriverTemplate: `import java.util.*;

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
}`,
    referenceSolution: `class BankAccount {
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
}`,
    hiddenTestCases: [
      { stdin: "Aman -500\n200 100", expectedOutput: "Aman:100" },
      { stdin: "Riya 100\n-50 100", expectedOutput: "Riya:0" },
      { stdin: "Vikas 500\n0 -200", expectedOutput: "Vikas:500" },
      { stdin: "Tina 0\n0 1", expectedOutput: "Tina:0" },
      { stdin: "Dev 2500\n1500 4000", expectedOutput: "Dev:0" }
    ]
  },

  "java-encapsulation-temperature": {
    serverDriverTemplate: `import java.util.*;

{{STUDENT_CODE}}

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int k = sc.nextInt();
        Thermostat th = new Thermostat();
        for (int i = 0; i < k; i++) th.setTemperature(sc.nextInt());
        System.out.println(th.getTemperature());
    }
}`,
    referenceSolution: `class Thermostat {
    private int temperature = 22;

    public void setTemperature(int t) {
        if (t >= 16 && t <= 30) {
            this.temperature = t;
        }
    }

    public int getTemperature() {
        return temperature;
    }
}`,
    hiddenTestCases: [
      { stdin: "0", expectedOutput: "22" },
      { stdin: "2\n16 31", expectedOutput: "16" },
      { stdin: "2\n15 30", expectedOutput: "30" },
      { stdin: "4\n24 100 -5 20", expectedOutput: "20" },
      { stdin: "3\n-10 0 15", expectedOutput: "22" }
    ]
  },

  "java-inheritance-employee": {
    serverDriverTemplate: `import java.util.*;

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
}`,
    referenceSolution: `class Manager extends Employee {
    private int bonus;

    public Manager(String name, int baseSalary, int bonus) {
        super(name, baseSalary);
        this.bonus = bonus;
    }

    @Override
    public int getTotalSalary() {
        return baseSalary + bonus;
    }
}`,
    hiddenTestCases: [
      { stdin: "Raj 0 0", expectedOutput: "Raj:0" },
      { stdin: "Sonia 30000 5000", expectedOutput: "Sonia:35000" },
      { stdin: "Vikram 80000 20000", expectedOutput: "Vikram:100000" },
      { stdin: "Nisha 12500 2500", expectedOutput: "Nisha:15000" },
      { stdin: "Arjun 100000 1", expectedOutput: "Arjun:100001" }
    ]
  },

  "java-polymorphism-discount": {
    serverDriverTemplate: `import java.util.*;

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
}`,
    referenceSolution: `class StudentPlan extends PricingPlan {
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
}`,
    hiddenTestCases: [
      { stdin: "STUDENT 0", expectedOutput: "0" },
      { stdin: "STUDENT 550", expectedOutput: "440" },
      { stdin: "FESTIVAL 150", expectedOutput: "0" },
      { stdin: "FESTIVAL 1000", expectedOutput: "850" },
      { stdin: "STUDENT 255", expectedOutput: "204" }
    ]
  },

  "java-abstract-class-shape": {
    serverDriverTemplate: `import java.util.*;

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
}`,
    referenceSolution: `class RectangleShape extends Shape {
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
}`,
    hiddenTestCases: [
      { stdin: "RECT 0 10", expectedOutput: "0" },
      { stdin: "SQUARE 0", expectedOutput: "0" },
      { stdin: "RECT 15 4", expectedOutput: "60" },
      { stdin: "SQUARE 25", expectedOutput: "625" },
      { stdin: "RECT 100 100", expectedOutput: "10000" }
    ]
  },

  "java-interface-payable": {
    serverDriverTemplate: `import java.util.*;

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
}`,
    referenceSolution: `class Invoice implements Payable {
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
}`,
    hiddenTestCases: [
      { stdin: "0 0\n0", expectedOutput: "0" },
      { stdin: "10 99\n10", expectedOutput: "1000" },
      { stdin: "3 400\n0", expectedOutput: "1200" },
      { stdin: "1 1\n999", expectedOutput: "1000" },
      { stdin: "7 150\n25000", expectedOutput: "26050" }
    ]
  },

  "java-exception-safe-divide": {
    serverDriverTemplate: `import java.util.*;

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
}`,
    referenceSolution: `    public static String safeDivide(int[] arr, int index, int divisor) {
        try {
            return String.valueOf(arr[index] / divisor);
        } catch (ArrayIndexOutOfBoundsException e) {
            return "INVALID_INDEX";
        } catch (ArithmeticException e) {
            return "DIVIDE_BY_ZERO";
        }
    }`,
    hiddenTestCases: [
      { stdin: "3 1 0\n10 20 30", expectedOutput: "DIVIDE_BY_ZERO" },
      { stdin: "3 -1 2\n10 20 30", expectedOutput: "INVALID_INDEX" },
      { stdin: "0 0 0", expectedOutput: "INVALID_INDEX" },
      { stdin: "3 2 -5\n10 20 -35", expectedOutput: "7" },
      { stdin: "2 0 4\n0 10", expectedOutput: "0" }
    ]
  }
};
