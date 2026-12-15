// ==============================================================================
// SERVER-ONLY Private Bank for Java Pack 3 (OOP & Advanced Collections - 25 Qs)
// ==============================================================================

import { JAVA_PACK_3 } from "../../src/data/packs/javaPack3.js";
import { buildServerDriver } from "../../src/data/packs/driverBuilders.js";

const SOLS = {
  "java-oop-library-book": {
    ref: `class LibraryBook {
    private String title;
    private int availableCopies;

    public LibraryBook(String title, int copies) {
        this.title = title;
        this.availableCopies = Math.max(0, copies);
    }

    public boolean borrowBook() {
        if (availableCopies > 0) {
            availableCopies--;
            return true;
        }
        return false;
    }

    public void returnBook() {
        availableCopies++;
    }

    public String getTitle() { return title; }
    public int getAvailable() { return availableCopies; }
}`,
    hidden: [
      { stdin: "CleanCode 1 3 BORROW BORROW RETURN", expectedOutput: "CleanCode:1:1" },
      { stdin: "Algo -5 2 BORROW RETURN", expectedOutput: "Algo:1:0" },
      { stdin: "OS 3 0", expectedOutput: "OS:3:0" },
      { stdin: "DBMS 2 4 RETURN BORROW BORROW BORROW", expectedOutput: "DBMS:0:3" },
      { stdin: "Net 1 2 RETURN RETURN", expectedOutput: "Net:3:0" }
    ]
  },
  "java-oop-rectangle-overlap": {
    ref: `class Rect {
    private int x1, y1, x2, y2;

    public Rect(int x1, int y1, int x2, int y2) {
        this.x1 = x1; this.y1 = y1; this.x2 = x2; this.y2 = y2;
    }

    public long area() {
        return Math.max(0L, (long) x2 - x1) * Math.max(0L, (long) y2 - y1);
    }

    public boolean overlaps(Rect other) {
        return Math.min(this.x2, other.x2) > Math.max(this.x1, other.x1)
            && Math.min(this.y2, other.y2) > Math.max(this.y1, other.y1);
    }
}`,
    hidden: [
      { stdin: "0 0 1 1 5 5 6 6", expectedOutput: "1:1:false" },
      { stdin: "-5 -5 5 5 -2 -2 2 2", expectedOutput: "100:16:true" },
      { stdin: "0 0 10 10 0 10 10 20", expectedOutput: "100:100:false" },
      { stdin: "-3 -3 -1 -1 -2 -2 0 0", expectedOutput: "4:4:true" },
      { stdin: "0 0 0 5 0 0 5 5", expectedOutput: "0:25:false" }
    ]
  },
  "java-oop-vehicle-inheritance": {
    ref: `class ElectricCar extends Vehicle {
    private int batteryPercent;

    public ElectricCar(String brand, int baseSpeed, int batteryPercent) {
        super(brand, baseSpeed);
        this.batteryPercent = batteryPercent;
    }

    @Override
    public int effectiveRange() {
        return baseSpeed * batteryPercent / 10;
    }
}`,
    hidden: [
      { stdin: "Apex 100 100", expectedOutput: "Apex:1000" },
      { stdin: "Mini 55 20", expectedOutput: "Mini:110" },
      { stdin: "Zero 0 90", expectedOutput: "Zero:0" },
      { stdin: "Spark 75 33", expectedOutput: "Spark:247" },
      { stdin: "Cruiser 200 10", expectedOutput: "Cruiser:200" }
    ]
  },
  "java-oop-polymorphic-notifications": {
    ref: `class EmailNotifier extends Notifier {
    @Override
    public String send(String msg) { return "EMAIL:" + msg; }
}

class SmsNotifier extends Notifier {
    @Override
    public String send(String msg) { return "SMS:" + msg; }
}`,
    hidden: [
      { stdin: "LOG Ping", expectedOutput: "LOG:Ping" },
      { stdin: "EMAIL Alert", expectedOutput: "EMAIL:Alert" },
      { stdin: "SMS 9999", expectedOutput: "SMS:9999" },
      { stdin: "EMAIL Verified", expectedOutput: "EMAIL:Verified" },
      { stdin: "SMS Done", expectedOutput: "SMS:Done" }
    ]
  },
  "java-oop-abstract-tax": {
    ref: `class SalariedTax extends TaxCalculator {
    @Override
    public int computeTax(int income) {
        return Math.max(0, income) * 10 / 100;
    }
}

class FreelanceTax extends TaxCalculator {
    @Override
    public int computeTax(int income) {
        return Math.max(0, income - 1000) * 15 / 100;
    }
}`,
    hidden: [
      { stdin: "SALARIED 0", expectedOutput: "0" },
      { stdin: "FREELANCE 800", expectedOutput: "0" },
      { stdin: "FREELANCE 1000", expectedOutput: "0" },
      { stdin: "SALARIED 12345", expectedOutput: "1234" },
      { stdin: "FREELANCE 11000", expectedOutput: "1500" }
    ]
  },
  "java-oop-multiple-interfaces": {
    ref: `class StudentReport implements Summarizable, Scorable {
    private String name;
    private int score;

    public StudentReport(String name, int score) {
        this.name = name;
        this.score = score;
    }

    @Override public String summary() { return name + ":" + score; }
    @Override public boolean passed() { return score >= 40; }
}`,
    hidden: [
      { stdin: "Rohan 40", expectedOutput: "Rohan:40:true" },
      { stdin: "Meera 39", expectedOutput: "Meera:39:false" },
      { stdin: "Dev 100", expectedOutput: "Dev:100:true" },
      { stdin: "Sam 0", expectedOutput: "Sam:0:false" },
      { stdin: "Tara 85", expectedOutput: "Tara:85:true" }
    ]
  },
  "java-oop-constructor-overloading": {
    ref: `class OrderItem {
    private String sku;
    private int price;
    private int qty;

    public OrderItem(String sku, int price) {
        this(sku, price, 1);
    }

    public OrderItem(String sku, int price, int qty) {
        this.sku = sku;
        this.price = Math.max(0, price);
        this.qty = Math.max(0, qty);
    }

    public String getSku() { return sku; }
    public int total() { return price * qty; }
}`,
    hidden: [
      { stdin: "1 NOTEBOOK 0", expectedOutput: "NOTEBOOK:0" },
      { stdin: "2 BAG 800 0", expectedOutput: "BAG:0" },
      { stdin: "2 DESK 1500 -2", expectedOutput: "DESK:0" },
      { stdin: "1 LAMP 999", expectedOutput: "LAMP:999" },
      { stdin: "2 MOUSE 500 5", expectedOutput: "MOUSE:2500" }
    ]
  },
  "java-oop-method-overloading-area": {
    ref: `    public static int area(int side) { return side * side; }
    public static int area(int w, int h) { return w * h; }
    public static int area(int b1, int b2, int h) { return ((b1 + b2) * h) / 2; }`,
    hidden: [
      { stdin: "1 0", expectedOutput: "0" },
      { stdin: "2 7 8", expectedOutput: "56" },
      { stdin: "2 1 100", expectedOutput: "100" },
      { stdin: "3 10 20 4", expectedOutput: "60" },
      { stdin: "1 12", expectedOutput: "144" }
    ]
  },
  "java-oop-immutable-money": {
    ref: `final class Money {
    private final int dollars;
    private final int cents;

    public Money(int dollars, int cents) {
        int totalCents = Math.max(0, dollars * 100 + cents);
        this.dollars = totalCents / 100;
        this.cents = totalCents % 100;
    }

    public Money add(Money other) {
        return new Money(this.dollars + other.dollars, this.cents + other.cents);
    }

    public String format() {
        return String.format("$%d.%02d", dollars, cents);
    }
}`,
    hidden: [
      { stdin: "0 0 0 0", expectedOutput: "$0.00" },
      { stdin: "0 99 0 1", expectedOutput: "$1.00" },
      { stdin: "10 50 5 55", expectedOutput: "$16.05" },
      { stdin: "1 99 2 99", expectedOutput: "$4.98" },
      { stdin: "100 0 0 9", expectedOutput: "$100.09" }
    ]
  },
  "java-oop-equals-hashcode": {
    ref: `class Point2D {
    private final int x;
    private final int y;

    public Point2D(int x, int y) { this.x = x; this.y = y; }

    @Override
    public boolean equals(Object o) {
        if (this == o) return true;
        if (!(o instanceof Point2D)) return false;
        Point2D p = (Point2D) o;
        return x == p.x && y == p.y;
    }

    @Override
    public int hashCode() {
        return Objects.hash(x, y);
    }
}`,
    hidden: [
      { stdin: "0", expectedOutput: "0" },
      { stdin: "1\n7 7", expectedOutput: "1" },
      { stdin: "5\n0 0\n0 0\n0 0\n0 0\n0 0", expectedOutput: "1" },
      { stdin: "4\n-1 -2\n-1 -2\n-2 -1\n1 2", expectedOutput: "3" },
      { stdin: "3\n10 20\n30 40\n50 60", expectedOutput: "3" }
    ]
  },
  "java-oop-counter-static-tracker": {
    ref: `class UserSession {
    private static int activeCount = 0;
    private boolean closed = false;

    public UserSession() { activeCount++; }

    public void close() {
        if (!closed) {
            closed = true;
            activeCount--;
        }
    }

    public static int getActiveCount() { return activeCount; }
}`,
    hidden: [
      { stdin: "0 0", expectedOutput: "0" },
      { stdin: "5 5 0 1 2 3 4", expectedOutput: "0" },
      { stdin: "2 4 0 0 0 1", expectedOutput: "0" },
      { stdin: "6 2 1 3", expectedOutput: "4" },
      { stdin: "1 1 5", expectedOutput: "1" }
    ]
  },
  "java-oop-template-pipeline": {
    ref: `class CsvExporter extends BaseExporter {
    @Override protected String header() { return "CSV"; }
    @Override protected String transform(String text) { return text.replace(' ', ','); }
}

class UpperExporter extends BaseExporter {
    @Override protected String header() { return "UP"; }
    @Override protected String transform(String text) { return text.toUpperCase(); }
}`,
    hidden: [
      { stdin: "CSV\n", expectedOutput: "CSV|" },
      { stdin: "UP\nJava 17", expectedOutput: "UP|JAVA 17" },
      { stdin: "CSV\none", expectedOutput: "CSV|one" },
      { stdin: "UP\nCodeForge", expectedOutput: "UP|CODEFORGE" },
      { stdin: "CSV\nx y", expectedOutput: "CSV|x,y" }
    ]
  },

  // --- Advanced & Exception Handling ---
  "java-adv-safe-parse-sum": {
    ref: `    public static String sumValidIntegers(String[] tokens) {
        long sum = 0;
        int invalid = 0;
        for (String t : tokens) {
            try {
                sum += Integer.parseInt(t);
            } catch (NumberFormatException e) {
                invalid++;
            }
        }
        return sum + ":" + invalid;
    }`,
    hidden: [
      { stdin: "0", expectedOutput: "0:0" },
      { stdin: "3\n-10 -20 30", expectedOutput: "0:0" },
      { stdin: "4\n1.5 2 NaN -3", expectedOutput: "-1:2" },
      { stdin: "2\n2147483647 1", expectedOutput: "2147483648:0" },
      { stdin: "3\n--1 ++2 5", expectedOutput: "5:2" }
    ]
  },
  "java-adv-custom-exception-wallet": {
    ref: `class Wallet {
    private int balance;
    public Wallet(int balance) { this.balance = Math.max(0, balance); }
    public int getBalance() { return balance; }

    public void debit(int amount) throws InsufficientFundsException {
        if (amount <= 0) throw new IllegalArgumentException("Invalid amount");
        if (amount > balance) throw new InsufficientFundsException("Low balance");
        balance -= amount;
    }
}`,
    hidden: [
      { stdin: "100 0", expectedOutput: "ERR:INVALID" },
      { stdin: "100 -50", expectedOutput: "ERR:INVALID" },
      { stdin: "100 100", expectedOutput: "OK:0" },
      { stdin: "0 1", expectedOutput: "ERR:INSUFFICIENT" },
      { stdin: "1000 1", expectedOutput: "OK:999" }
    ]
  },
  "java-adv-comparable-students": {
    ref: `class StudentRank implements Comparable<StudentRank> {
    String name;
    int score;
    public StudentRank(String name, int score) { this.name = name; this.score = score; }

    @Override
    public int compareTo(StudentRank other) {
        if (this.score != other.score) return Integer.compare(other.score, this.score);
        return this.name.compareTo(other.name);
    }

    @Override
    public String toString() { return name + "(" + score + ")"; }
}`,
    hidden: [
      { stdin: "0", expectedOutput: "EMPTY" },
      { stdin: "3\nCharlie 80\nAlpha 80\nBeta 80", expectedOutput: "Alpha(80) Beta(80) Charlie(80)" },
      { stdin: "3\nA 10\nB 30\nC 20", expectedOutput: "B(30) C(20) A(10)" },
      { stdin: "2\nNina 0\nLeo 0", expectedOutput: "Leo(0) Nina(0)" },
      { stdin: "4\nSam 99\nAmy 100\nZoe 99\nDan 50", expectedOutput: "Amy(100) Sam(99) Zoe(99) Dan(50)" }
    ]
  },
  "java-adv-comparator-digit-sum": {
    ref: `    private static int dSum(int n) {
        int s = 0;
        while (n > 0) { s += n % 10; n /= 10; }
        return s;
    }
    public static List<Integer> sortByDigitSum(int[] nums) {
        List<Integer> list = new ArrayList<>();
        for (int x : nums) list.add(x);
        list.sort((a, b) -> {
            int da = dSum(a), db = dSum(b);
            return da != db ? Integer.compare(da, db) : Integer.compare(a, b);
        });
        return list;
    }`,
    hidden: [
      { stdin: "0", expectedOutput: "EMPTY" },
      { stdin: "3\n0 10 1", expectedOutput: "0 1 10" },
      { stdin: "4\n99 9 18 27", expectedOutput: "9 18 27 99" },
      { stdin: "1\n77", expectedOutput: "77" },
      { stdin: "5\n111 3 12 21 30", expectedOutput: "3 12 21 30 111" }
    ]
  },
  "java-adv-collections-binary-search": {
    ref: `    public static String findOrInsert(ArrayList<Integer> list, int key) {
        int idx = Collections.binarySearch(list, key);
        if (idx >= 0) return "FOUND:" + idx;
        int ins = -idx - 1;
        list.add(ins, key);
        return "INSERTED:" + ins;
    }`,
    hidden: [
      { stdin: "0\n5", expectedOutput: "INSERTED:0" },
      { stdin: "3\n10 20 30\n5", expectedOutput: "INSERTED:0" },
      { stdin: "3\n10 20 30\n50", expectedOutput: "INSERTED:3" },
      { stdin: "3\n10 20 30\n10", expectedOutput: "FOUND:0" },
      { stdin: "1\n99\n99", expectedOutput: "FOUND:0" }
    ]
  },
  "java-adv-k-closest-elements": {
    ref: `    public static List<Integer> findKClosest(int[] nums, int k, int x) {
        List<Integer> list = new ArrayList<>();
        for (int v : nums) list.add(v);
        list.sort((a, b) -> {
            int da = Math.abs(a - x), db = Math.abs(b - x);
            return da != db ? Integer.compare(da, db) : Integer.compare(a, b);
        });
        List<Integer> sub = new ArrayList<>(list.subList(0, k));
        Collections.sort(sub);
        return sub;
    }`,
    hidden: [
      { stdin: "1\n5\n1 10", expectedOutput: "5" },
      { stdin: "5\n10 20 30 40 50\n3 35", expectedOutput: "20 30 40" },
      { stdin: "4\n-5 -2 0 3\n2 -1", expectedOutput: "-2 0" },
      { stdin: "3\n5 5 5\n2 5", expectedOutput: "5 5" },
      { stdin: "5\n1 1 1 10 10\n2 9", expectedOutput: "10 10" }
    ]
  },
  "java-adv-top-k-frequent-words": {
    ref: `    public static List<String> topKWords(String[] words, int k) {
        Map<String, Integer> freq = new HashMap<>();
        for (String w : words) freq.put(w, freq.getOrDefault(w, 0) + 1);
        List<String> keys = new ArrayList<>(freq.keySet());
        keys.sort((a, b) -> {
            int fa = freq.get(a), fb = freq.get(b);
            return fa != fb ? Integer.compare(fb, fa) : a.compareTo(b);
        });
        return keys.subList(0, Math.min(k, keys.size()));
    }`,
    hidden: [
      { stdin: "1\nhello\n1", expectedOutput: "hello" },
      { stdin: "5\nb a b a c\n2", expectedOutput: "a b" },
      { stdin: "6\nx y z x y x\n3", expectedOutput: "x y z" },
      { stdin: "4\ndog cat bird ant\n2", expectedOutput: "ant bird" },
      { stdin: "7\ntop k top top k a b\n2", expectedOutput: "top k" }
    ]
  },
  "java-adv-largest-number-comparator": {
    ref: `    public static String largestNumber(int[] nums) {
        String[] s = new String[nums.length];
        for (int i = 0; i < nums.length; i++) s[i] = String.valueOf(nums[i]);
        Arrays.sort(s, (a, b) -> (b + a).compareTo(a + b));
        if (s.length > 0 && s[0].equals("0")) return "0";
        StringBuilder sb = new StringBuilder();
        for (String str : s) sb.append(str);
        return sb.toString();
    }`,
    hidden: [
      { stdin: "1\n0", expectedOutput: "0" },
      { stdin: "2\n10 2", expectedOutput: "210" },
      { stdin: "3\n0 0 0", expectedOutput: "0" },
      { stdin: "3\n432 43243 4", expectedOutput: "443243432" },
      { stdin: "4\n121 12 9 98", expectedOutput: "99812121" }
    ]
  },
  "java-adv-meeting-rooms-min": {
    ref: `    public static int minMeetingRooms(int[][] intervals) {
        if (intervals.length == 0) return 0;
        Arrays.sort(intervals, (a, b) -> Integer.compare(a[0], b[0]));
        PriorityQueue<Integer> minHeap = new PriorityQueue<>();
        for (int[] iv : intervals) {
            if (!minHeap.isEmpty() && minHeap.peek() <= iv[0]) minHeap.poll();
            minHeap.offer(iv[1]);
        }
        return minHeap.size();
    }`,
    hidden: [
      { stdin: "0 2", expectedOutput: "0" },
      { stdin: "1 2\n0 10", expectedOutput: "1" },
      { stdin: "3 2\n1 10\n2 10\n3 10", expectedOutput: "3" },
      { stdin: "4 2\n1 3\n2 4\n3 5\n4 6", expectedOutput: "2" },
      { stdin: "3 2\n10 20\n0 5\n5 10", expectedOutput: "1" }
    ]
  },
  "java-adv-finally-return-trace": {
    ref: `    public static String executeSafePipeline(String s) {
        String out = "";
        try {
            int val = Integer.parseInt(s);
            out = "OK:" + (100 / val);
        } catch (NumberFormatException e) {
            out = "BAD_NUM";
        } catch (ArithmeticException e) {
            out = "ZERO_DIV";
        } finally {
            out = out + ":DONE";
        }
        return out;
    }`,
    hidden: [
      { stdin: "1", expectedOutput: "OK:100:DONE" },
      { stdin: "-5", expectedOutput: "OK:-20:DONE" },
      { stdin: "abc", expectedOutput: "BAD_NUM:DONE" },
      { stdin: "0", expectedOutput: "ZERO_DIV:DONE" },
      { stdin: "100", expectedOutput: "OK:1:DONE" }
    ]
  },
  "java-adv-unmodifiable-copy": {
    ref: `    public static String testImmutableGuard(ArrayList<Integer> list, int extra) {
        List<Integer> view = Collections.unmodifiableList(new ArrayList<>(list));
        try {
            view.add(extra);
            return "MUTABLE:" + view.size();
        } catch (UnsupportedOperationException e) {
            return "IMMUTABLE:" + view.size();
        }
    }`,
    hidden: [
      { stdin: "1\n10\n20", expectedOutput: "IMMUTABLE:1" },
      { stdin: "2\n5 6\n7", expectedOutput: "IMMUTABLE:2" },
      { stdin: "0\n0", expectedOutput: "IMMUTABLE:0" },
      { stdin: "4\n1 2 3 4\n-1", expectedOutput: "IMMUTABLE:4" },
      { stdin: "5\n9 9 9 9 9\n9", expectedOutput: "IMMUTABLE:5" }
    ]
  },
  "java-adv-collections-rotate-freq": {
    ref: `    public static String inspectRotatedCollections(ArrayList<Integer> list) {
        if (list == null || list.isEmpty()) return "EMPTY";
        ArrayList<Integer> copy = new ArrayList<>(list);
        Collections.rotate(copy, -1);
        int maxVal = Collections.max(copy);
        int freq = Collections.frequency(copy, maxVal);
        return "FIRST:" + copy.get(0) + ":MAX_FREQ:" + freq;
    }`,
    hidden: [
      { stdin: "1\n5", expectedOutput: "FIRST:5:MAX_FREQ:1" },
      { stdin: "3\n-1 -2 -1", expectedOutput: "FIRST:-2:MAX_FREQ:2" },
      { stdin: "4\n7 7 7 7", expectedOutput: "FIRST:7:MAX_FREQ:4" },
      { stdin: "2\n10 20", expectedOutput: "FIRST:20:MAX_FREQ:1" },
      { stdin: "5\n1 2 5 4 5", expectedOutput: "FIRST:2:MAX_FREQ:2" }
    ]
  },
  "java-adv-task-scheduler-cooldown": {
    ref: `    public static int leastIntervals(String[] tasks, int n) {
        int[] freq = new int[26];
        int maxF = 0;
        for (String t : tasks) {
            int f = ++freq[t.charAt(0) - 'A'];
            if (f > maxF) maxF = f;
        }
        int maxCnt = 0;
        for (int f : freq) if (f == maxF) maxCnt++;
        return Math.max(tasks.length, (maxF - 1) * (n + 1) + maxCnt);
    }`,
    hidden: [
      { stdin: "1\nA\n10", expectedOutput: "1" },
      { stdin: "6\nA A A B B B\n3", expectedOutput: "10" },
      { stdin: "12\nA A A A A A B C D E F G\n2", expectedOutput: "16" },
      { stdin: "4\nA B C D\n5", expectedOutput: "4" },
      { stdin: "4\nZ Z Z Z\n2", expectedOutput: "10" }
    ]
  }
};

export const JAVA_PRIV_3 = Object.fromEntries(
  JAVA_PACK_3.map((q) => {
    const s = SOLS[q.id];
    return [q.id, buildServerDriver(q, s.ref, s.hidden)];
  })
);
