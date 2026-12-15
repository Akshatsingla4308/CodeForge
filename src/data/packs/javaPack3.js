// ==============================================================================
// Java Pack 3: Object-Oriented Programming (+12) & Exception Handling & Advanced (+13) = 25 Qs
// ==============================================================================

import { buildJavaFnQuestion, buildJavaOopQuestion } from "./driverBuilders.js";

export const JAVA_PACK_3 = [
  // ---------------- 5. Object-Oriented Programming (+12) ----------------
  buildJavaOopQuestion({
    id: "java-oop-library-book",
    title: "Class Design: Library Book Checkout",
    topicId: "java-oop",
    topicName: "Object-Oriented Programming",
    subtopic: "Classes and Objects",
    difficulty: "Easy",
    marks: 5,
    description:
      "Implement class `LibraryBook` tracking `title`, `availableCopies`. Provide constructor `(String title, int copies)`, `boolean borrowBook()` (decrements if available > 0 and returns true, else false), `void returnBook()`, and `int getAvailable()`.",
    inputFormat: "Line 1: title initCopies\nLine 2: k operations (BORROW or RETURN)",
    outputFormat: "Prints final `title:available:borrowSuccesses`.",
    constraints: "1 <= k <= 50",
    functionSignature: "class LibraryBook",
    lockedHeader: "import java.util.*;\n",
    lockedFooter: `\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        String title = sc.next();\n        int copies = sc.nextInt();\n        LibraryBook book = new LibraryBook(title, copies);\n        int ops = sc.nextInt();\n        int borrowed = 0;\n        for (int i = 0; i < ops; i++) {\n            String op = sc.next();\n            if (op.equals("BORROW")) { if (book.borrowBook()) borrowed++; }\n            else if (op.equals("RETURN")) book.returnBook();\n        }\n        System.out.println(book.getTitle() + ":" + book.getAvailable() + ":" + borrowed);\n    }\n}`,
    starterCode: `class LibraryBook {
    private String title;
    private int availableCopies;

    public LibraryBook(String title, int copies) {
        // Write your code here
    }

    public boolean borrowBook() {
        return false;
    }

    public void returnBook() {
    }

    public String getTitle() { return title; }
    public int getAvailable() { return availableCopies; }
}`,
    hints: ["Clamp initial availableCopies to Math.max(0, copies)."],
    publicTestCases: [
      { stdin: "JavaGuide 2 4 BORROW BORROW BORROW RETURN", displayInput: "copies=2, BORROW x3, RETURN", expectedOutput: "JavaGuide:1:2", explanation: "2 borrows succeed, 3rd fails, 1 return leaves 1." },
      { stdin: "DSA 0 2 BORROW RETURN", displayInput: "copies=0, BORROW, RETURN", expectedOutput: "DSA:1:0", explanation: "Borrow fails when 0 copies remain." }
    ]
  }),
  buildJavaOopQuestion({
    id: "java-oop-rectangle-overlap",
    title: "Encapsulation & Geometry: Axis-Aligned Rectangles",
    topicId: "java-oop",
    topicName: "Object-Oriented Programming",
    subtopic: "Encapsulation",
    difficulty: "Medium",
    marks: 5,
    description:
      "Implement class `Rect` with coordinates `(x1, y1, x2, y2)` representing bottom-left `(x1,y1)` and top-right `(x2,y2)`. Implement `long area()` and `boolean overlaps(Rect other)` (positive intersection area).",
    inputFormat: "8 integers: ax1 ay1 ax2 ay2 bx1 by1 bx2 by2",
    outputFormat: "`areaA:areaB:overlaps`",
    constraints: "-10^4 <= coords <= 10^4, x1 <= x2, y1 <= y2",
    functionSignature: "class Rect { public long area(); public boolean overlaps(Rect other); }",
    lockedHeader: "import java.util.*;\n",
    lockedFooter: `\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        Rect a = new Rect(sc.nextInt(), sc.nextInt(), sc.nextInt(), sc.nextInt());\n        Rect b = new Rect(sc.nextInt(), sc.nextInt(), sc.nextInt(), sc.nextInt());\n        System.out.println(a.area() + ":" + b.area() + ":" + a.overlaps(b));\n    }\n}`,
    starterCode: `class Rect {
    private int x1, y1, x2, y2;

    public Rect(int x1, int y1, int x2, int y2) {
        // Write your code here
    }

    public long area() {
        return 0;
    }

    public boolean overlaps(Rect other) {
        return false;
    }
}`,
    hints: ["Two rectangles overlap with positive area iff min(ax2,bx2) > max(ax1,bx1) and min(ay2,by2) > max(ay1,by1)."],
    publicTestCases: [
      { stdin: "0 0 4 4 2 2 6 6", displayInput: "[0,0,4,4] & [2,2,6,6]", expectedOutput: "16:16:true", explanation: "Overlap is [2,2,4,4]." },
      { stdin: "0 0 2 2 2 0 4 2", displayInput: "Touching edge at x=2", expectedOutput: "4:4:false", explanation: "Touching border has 0 intersection area." }
    ]
  }),
  buildJavaOopQuestion({
    id: "java-oop-vehicle-inheritance",
    title: "Inheritance & Super: Vehicle Hierarchy",
    topicId: "java-oop",
    topicName: "Object-Oriented Programming",
    subtopic: "Inheritance",
    difficulty: "Easy",
    marks: 5,
    description:
      "Base class `Vehicle(String brand, int baseSpeed)` is locked. Implement subclass `ElectricCar extends Vehicle` with extra `int batteryPercent`, using `super(brand, baseSpeed)` and overriding `int effectiveRange()`: return `baseSpeed * batteryPercent / 10`.",
    inputFormat: "brand baseSpeed batteryPercent",
    outputFormat: "`brand:effectiveRange`",
    constraints: "0 <= baseSpeed <= 300, 0 <= batteryPercent <= 100",
    functionSignature: "class ElectricCar extends Vehicle",
    lockedHeader: "import java.util.*;\n\nclass Vehicle {\n    protected String brand;\n    protected int baseSpeed;\n    public Vehicle(String brand, int baseSpeed) { this.brand = brand; this.baseSpeed = baseSpeed; }\n    public String getBrand() { return brand; }\n    public int effectiveRange() { return baseSpeed; }\n}\n",
    lockedFooter: `\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        Vehicle v = new ElectricCar(sc.next(), sc.nextInt(), sc.nextInt());\n        System.out.println(v.getBrand() + ":" + v.effectiveRange());\n    }\n}`,
    starterCode: `class ElectricCar extends Vehicle {
    private int batteryPercent;

    public ElectricCar(String brand, int baseSpeed, int batteryPercent) {
        super(brand, baseSpeed);
        // Write your code here
    }

    @Override
    public int effectiveRange() {
        return 0;
    }
}`,
    hints: ["Store batteryPercent and compute baseSpeed * batteryPercent / 10."],
    publicTestCases: [
      { stdin: "Volt 80 50", displayInput: "Volt speed=80, battery=50", expectedOutput: "Volt:400", explanation: "80 * 50 / 10 = 400." },
      { stdin: "Eco 120 0", displayInput: "Eco speed=120, battery=0", expectedOutput: "Eco:0", explanation: "Empty battery gives 0 range." }
    ]
  }),
  buildJavaOopQuestion({
    id: "java-oop-polymorphic-notifications",
    title: "Runtime Polymorphism: Alert Channels",
    topicId: "java-oop",
    topicName: "Object-Oriented Programming",
    subtopic: "Polymorphism",
    difficulty: "Easy",
    marks: 5,
    description:
      "Given base class `Notifier` with `String send(String msg)` returning `\"LOG:\" + msg`, implement `EmailNotifier` returning `\"EMAIL:\" + msg` and `SmsNotifier` returning `\"SMS:\" + msg`.",
    inputFormat: "channel(EMAIL|SMS|LOG) messageWord",
    outputFormat: "Formatted notification string.",
    constraints: "Non-empty single token inputs",
    functionSignature: "class EmailNotifier extends Notifier / class SmsNotifier extends Notifier",
    lockedHeader: "import java.util.*;\n\nclass Notifier {\n    public String send(String msg) { return \"LOG:\" + msg; }\n}\n",
    lockedFooter: `\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        String ch = sc.next();\n        String msg = sc.next();\n        Notifier n = ch.equals("EMAIL") ? new EmailNotifier() : ch.equals("SMS") ? new SmsNotifier() : new Notifier();\n        System.out.println(n.send(msg));\n    }\n}`,
    starterCode: `class EmailNotifier extends Notifier {
    // Override send
}

class SmsNotifier extends Notifier {
    // Override send
}`,
    hints: ["Use @Override public String send(String msg)."],
    publicTestCases: [
      { stdin: "EMAIL Welcome", displayInput: "EMAIL Welcome", expectedOutput: "EMAIL:Welcome", explanation: "Polymorphic dispatch calls EmailNotifier." },
      { stdin: "SMS OTP123", displayInput: "SMS OTP123", expectedOutput: "SMS:OTP123", explanation: "Polymorphic dispatch calls SmsNotifier." }
    ]
  }),
  buildJavaOopQuestion({
    id: "java-oop-abstract-tax",
    title: "Abstract Class: Tax Calculator",
    topicId: "java-oop",
    topicName: "Object-Oriented Programming",
    subtopic: "Abstract Classes",
    difficulty: "Medium",
    marks: 5,
    description:
      "Given abstract class `TaxCalculator` with `abstract int computeTax(int income)`, implement `SalariedTax` (10% of income) and `FreelanceTax` (15% of max(0, income - 1000)) using integer division.",
    inputFormat: "type(SALARIED|FREELANCE) income",
    outputFormat: "Calculated tax integer.",
    constraints: "0 <= income <= 10^6",
    functionSignature: "class SalariedTax extends TaxCalculator / class FreelanceTax extends TaxCalculator",
    lockedHeader: "import java.util.*;\n\nabstract class TaxCalculator {\n    public abstract int computeTax(int income);\n}\n",
    lockedFooter: `\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        String type = sc.next();\n        int inc = sc.nextInt();\n        TaxCalculator tc = type.equals("SALARIED") ? new SalariedTax() : new FreelanceTax();\n        System.out.println(tc.computeTax(inc));\n    }\n}`,
    starterCode: `class SalariedTax extends TaxCalculator {
    @Override
    public int computeTax(int income) {
        // Write your code here
        return 0;
    }
}

class FreelanceTax extends TaxCalculator {
    @Override
    public int computeTax(int income) {
        // Write your code here
        return 0;
    }
}`,
    hints: ["Salaried: income * 10 / 100; Freelance: Math.max(0, income - 1000) * 15 / 100."],
    publicTestCases: [
      { stdin: "SALARIED 50000", displayInput: "SALARIED 50000", expectedOutput: "5000", explanation: "10% of 50000 = 5000." },
      { stdin: "FREELANCE 3000", displayInput: "FREELANCE 3000", expectedOutput: "300", explanation: "15% of (3000 - 1000) = 300." }
    ]
  }),
  buildJavaOopQuestion({
    id: "java-oop-multiple-interfaces",
    title: "Multiple Interfaces: Audit Report",
    topicId: "java-oop",
    topicName: "Object-Oriented Programming",
    subtopic: "Interfaces",
    difficulty: "Medium",
    marks: 5,
    description:
      "Implement class `StudentReport(String name, int score)` implementing both locked interfaces `Summarizable` (`String summary()`) and `Scorable` (`boolean passed()`, true when score >= 40). `summary()` must return `name + \":\" + score`.",
    inputFormat: "name score",
    outputFormat: "`summary:passed`",
    constraints: "0 <= score <= 100",
    functionSignature: "class StudentReport implements Summarizable, Scorable",
    lockedHeader: "import java.util.*;\n\ninterface Summarizable { String summary(); }\ninterface Scorable { boolean passed(); }\n",
    lockedFooter: `\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        StudentReport sr = new StudentReport(sc.next(), sc.nextInt());\n        Summarizable sm = sr;\n        Scorable sp = sr;\n        System.out.println(sm.summary() + ":" + sp.passed());\n    }\n}`,
    starterCode: `class StudentReport implements Summarizable, Scorable {
    private String name;
    private int score;

    public StudentReport(String name, int score) {
        // Write your code here
    }

    @Override
    public String summary() { return ""; }

    @Override
    public boolean passed() { return false; }
}`,
    hints: ["Implement both interface contracts cleanly using public methods."],
    publicTestCases: [
      { stdin: "Ananya 78", displayInput: "Ananya, 78", expectedOutput: "Ananya:78:true", explanation: "Score >= 40 passes." },
      { stdin: "Kabir 35", displayInput: "Kabir, 35", expectedOutput: "Kabir:35:false", explanation: "Below 40 fails." }
    ]
  }),
  buildJavaOopQuestion({
    id: "java-oop-constructor-overloading",
    title: "Constructor Overloading: Order Line Item",
    topicId: "java-oop",
    topicName: "Object-Oriented Programming",
    subtopic: "Constructors",
    difficulty: "Easy",
    marks: 5,
    description:
      "Implement `OrderItem` with two constructors: `OrderItem(String sku, int price)` defaulting quantity to 1 via `this(sku, price, 1)` and `OrderItem(String sku, int price, int qty)`. Provide `int total()` returning `price * qty`.",
    inputFormat: "mode(1|2) sku price [qty]",
    outputFormat: "`sku:total`",
    constraints: "0 <= price, qty <= 10^4",
    functionSignature: "class OrderItem",
    lockedHeader: "import java.util.*;\n",
    lockedFooter: `\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        int mode = sc.nextInt();\n        String sku = sc.next();\n        int price = sc.nextInt();\n        OrderItem item = mode == 1 ? new OrderItem(sku, price) : new OrderItem(sku, price, sc.nextInt());\n        System.out.println(item.getSku() + ":" + item.total());\n    }\n}`,
    starterCode: `class OrderItem {
    private String sku;
    private int price;
    private int qty;

    public OrderItem(String sku, int price) {
        this(sku, price, 1);
    }

    public OrderItem(String sku, int price, int qty) {
        // Write your code here
    }

    public String getSku() { return sku; }
    public int total() { return 0; }
}`,
    hints: ["Clamp qty to Math.max(0, qty) cleanly."],
    publicTestCases: [
      { stdin: "1 BOOK 450", displayInput: "mode 1 BOOK price=450", expectedOutput: "BOOK:450", explanation: "Default qty is 1." },
      { stdin: "2 PEN 25 4", displayInput: "mode 2 PEN price=25 qty=4", expectedOutput: "PEN:100", explanation: "25 * 4 = 100." }
    ]
  }),
  buildJavaOopQuestion({
    id: "java-oop-method-overloading-area",
    title: "Compile-Time Polymorphism: Method Overloading",
    topicId: "java-oop",
    topicName: "Object-Oriented Programming",
    subtopic: "Polymorphism",
    difficulty: "Easy",
    marks: 5,
    description:
      "In class `Solution`, overload `static int area` cleanly: `area(int side)` for squares (`side * side`), `area(int w, int h)` for rectangles (`w * h`), and `area(int b1, int b2, int h)` for trapezoids (`((b1 + b2) * h) / 2`).",
    inputFormat: "argc followed by argc integers (1, 2, or 3 args).",
    outputFormat: "Computed integer area.",
    constraints: "0 <= inputs <= 1000",
    functionSignature: "area(side) / area(w, h) / area(b1, b2, h)",
    lockedHeader: "import java.util.*;\n\nclass Solution {",
    lockedFooter: `\n}\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        int c = sc.nextInt();\n        if (c == 1) System.out.println(Solution.area(sc.nextInt()));\n        else if (c == 2) System.out.println(Solution.area(sc.nextInt(), sc.nextInt()));\n        else System.out.println(Solution.area(sc.nextInt(), sc.nextInt(), sc.nextInt()));\n    }\n}`,
    starterCode: `    public static int area(int side) {
        return 0;
    }
    public static int area(int w, int h) {
        return 0;
    }
    public static int area(int b1, int b2, int h) {
        return 0;
    }`,
    hints: ["Each overload has a distinct parameter count."],
    publicTestCases: [
      { stdin: "1 9", displayInput: "area(9)", expectedOutput: "81", explanation: "Square 9*9." },
      { stdin: "3 4 6 5", displayInput: "area(4, 6, 5)", expectedOutput: "25", explanation: "(4+6)*5/2 = 25." }
    ]
  }),
  buildJavaOopQuestion({
    id: "java-oop-immutable-money",
    title: "Immutable Value Class: Money Arithmetic",
    topicId: "java-oop",
    topicName: "Object-Oriented Programming",
    subtopic: "Encapsulation",
    difficulty: "Medium",
    marks: 5,
    description:
      "Implement immutable class `Money` with `final int dollars`, `final int cents` normalized cleanly (`0 <= cents < 100`, non-negative total cents). Provide `Money add(Money other)` and `String format()` returning `\"$D.CC\"`.",
    inputFormat: "d1 c1 d2 c2",
    outputFormat: "Formatted added sum `$D.CC`.",
    constraints: "0 <= d, c <= 10^4",
    functionSignature: "final class Money { public Money add(Money other); public String format(); }",
    lockedHeader: "import java.util.*;\n",
    lockedFooter: `\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        Money m1 = new Money(sc.nextInt(), sc.nextInt());\n        Money m2 = new Money(sc.nextInt(), sc.nextInt());\n        Money sum = m1.add(m2);\n        System.out.println(sum.format());\n    }\n}`,
    starterCode: `final class Money {
    private final int dollars;
    private final int cents;

    public Money(int dollars, int cents) {
        int totalCents = Math.max(0, dollars * 100 + cents);
        this.dollars = totalCents / 100;
        this.cents = totalCents % 100;
    }

    public Money add(Money other) {
        // Write your code here
        return this;
    }

    public String format() {
        return String.format("$%d.%02d", dollars, cents);
    }
}`,
    hints: ["add() returns a new Money instance rather than mutating this."],
    publicTestCases: [
      { stdin: "4 75 2 50", displayInput: "$4.75 + $2.50", expectedOutput: "$7.25", explanation: "Carry 125 cents -> 1 dollar 25 cents." },
      { stdin: "0 5 1 0", displayInput: "$0.05 + $1.00", expectedOutput: "$1.05", explanation: "Two-digit zero padding on cents." }
    ]
  }),
  buildJavaOopQuestion({
    id: "java-oop-equals-hashcode",
    title: "Object Equality: Point2D in HashSet",
    topicId: "java-oop",
    topicName: "Object-Oriented Programming",
    subtopic: "Classes and Objects",
    difficulty: "Medium",
    marks: 5,
    description:
      "Implement class `Point2D(int x, int y)` overriding `equals(Object o)` and `hashCode()` so duplicate coordinates collapse accurately inside a `HashSet<Point2D>`.",
    inputFormat: "Line 1: n\nNext n lines: x y",
    outputFormat: "Distinct point count in HashSet.",
    constraints: "0 <= n <= 10^4",
    functionSignature: "class Point2D { equals / hashCode }",
    lockedHeader: "import java.util.*;\n",
    lockedFooter: `\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        int n = sc.hasNextInt() ? sc.nextInt() : 0;\n        Set<Point2D> set = new HashSet<>();\n        for (int i = 0; i < n; i++) set.add(new Point2D(sc.nextInt(), sc.nextInt()));\n        System.out.println(set.size());\n    }\n}`,
    starterCode: `class Point2D {
    private final int x;
    private final int y;

    public Point2D(int x, int y) {
        this.x = x;
        this.y = y;
    }

    // Override equals and hashCode cleanly
}`,
    hints: ["Both equals(Object o) and Objects.hash(x, y) must be overridden together."],
    publicTestCases: [
      { stdin: "4\n1 2\n3 4\n1 2\n3 4", displayInput: "4 points, 2 unique", expectedOutput: "2", explanation: "Duplicates collapse in HashSet." },
      { stdin: "2\n0 1\n1 0", displayInput: "(0,1) and (1,0)", expectedOutput: "2", explanation: "Order matters." }
    ]
  }),
  buildJavaOopQuestion({
    id: "java-oop-counter-static-tracker",
    title: "Static vs Instance Members: Session Counter",
    topicId: "java-oop",
    topicName: "Object-Oriented Programming",
    subtopic: "Classes and Objects",
    difficulty: "Easy",
    marks: 5,
    description:
      "Implement class `UserSession` with static `activeCount` tracking created instances (increments in constructor, decrements on `close()` only once per session even if `close()` is called twice) and static `int getActiveCount()`.",
    inputFormat: "createCount closeIndicesCount closeIndices...",
    outputFormat: "Final activeCount after closes.",
    constraints: "0 <= createCount <= 50",
    functionSignature: "class UserSession",
    lockedHeader: "import java.util.*;\n",
    lockedFooter: `\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        int n = sc.nextInt();\n        UserSession[] arr = new UserSession[n];\n        for (int i = 0; i < n; i++) arr[i] = new UserSession();\n        int c = sc.nextInt();\n        for (int i = 0; i < c; i++) {\n            int idx = sc.nextInt();\n            if (idx >= 0 && idx < n) arr[idx].close();\n        }\n        System.out.println(UserSession.getActiveCount());\n    }\n}`,
    starterCode: `class UserSession {
    private static int activeCount = 0;
    private boolean closed = false;

    public UserSession() {
        // Write your code here
    }

    public void close() {
        // Guard double close
    }

    public static int getActiveCount() {
        return activeCount;
    }
}`,
    hints: ["Check if (!closed) { closed = true; activeCount--; }."],
    publicTestCases: [
      { stdin: "3 3 0 0 2", displayInput: "3 sessions, close(0), close(0), close(2)", expectedOutput: "1", explanation: "Double close on session 0 decrements only once." },
      { stdin: "4 0", displayInput: "4 sessions, 0 closes", expectedOutput: "4", explanation: "All 4 remain active." }
    ]
  }),
  buildJavaOopQuestion({
    id: "java-oop-template-pipeline",
    title: "Template Method Pattern: Report Formatter",
    topicId: "java-oop",
    topicName: "Object-Oriented Programming",
    subtopic: "Abstract Classes",
    difficulty: "Medium",
    marks: 5,
    description:
      "Locked abstract class `BaseExporter` defines `final String export(String text)` calling `header() + \"|\" + transform(text)`. Implement `CsvExporter` (`header() -> \"CSV\"`, `transform(t) -> t.replace(' ', ',')`) and `UpperExporter` (`header() -> \"UP\"`, `transform(t) -> t.toUpperCase()`).",
    inputFormat: "Line 1: type(CSV|UP)\nLine 2: text",
    outputFormat: "Exported formatted string.",
    constraints: "0 <= text.length() <= 200",
    functionSignature: "class CsvExporter extends BaseExporter / class UpperExporter extends BaseExporter",
    lockedHeader: "import java.util.*;\n\nabstract class BaseExporter {\n    protected abstract String header();\n    protected abstract String transform(String text);\n    public final String export(String text) { return header() + \"|\" + transform(text); }\n}\n",
    lockedFooter: `\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        String type = sc.nextLine().trim();\n        String text = sc.hasNextLine() ? sc.nextLine() : "";\n        BaseExporter ex = type.equals("CSV") ? new CsvExporter() : new UpperExporter();\n        System.out.println(ex.export(text));\n    }\n}`,
    starterCode: `class CsvExporter extends BaseExporter {
    @Override protected String header() { return ""; }
    @Override protected String transform(String text) { return text; }
}

class UpperExporter extends BaseExporter {
    @Override protected String header() { return ""; }
    @Override protected String transform(String text) { return text; }
}`,
    hints: ["Do not override final export(); implement header() and transform()."],
    publicTestCases: [
      { stdin: "CSV\na b c", displayInput: "CSV | \"a b c\"", expectedOutput: "CSV|a,b,c", explanation: "Spaces become commas." },
      { stdin: "UP\nhello world", displayInput: "UP | \"hello world\"", expectedOutput: "UP|HELLO WORLD", explanation: "Uppercased body." }
    ]
  }),

  // ---------------- 12. Exception Handling & Advanced Collections (+13) ----------------
  buildJavaFnQuestion({
    id: "java-adv-safe-parse-sum",
    title: "Exception Handling: Safe Integer Token Sum",
    topicId: "java-advanced",
    topicName: "Exception Handling and Advanced Collections",
    subtopic: "Exception Handling",
    difficulty: "Easy",
    marks: 5,
    description:
      "Given an array of string tokens, parse valid 32-bit integers using `Integer.parseInt` inside `try-catch(NumberFormatException)` and return `" + "`sum:invalidCount`" + "` (using long sum).",
    inputFormat: "Line 1: n\nLine 2: n tokens",
    outputFormat: "`validSum:invalidTokenCount`",
    constraints: "0 <= n <= 10^4",
    functionSignature: "public static String sumValidIntegers(String[] tokens)",
    starterCode: `    public static String sumValidIntegers(String[] tokens) {
        // Write your code here
        return "0:0";
    }`,
    params: [{ kind: "str[]", var: "tokens" }],
    callExpr: "sumValidIntegers(tokens)",
    returnKind: "str",
    hints: ["Catch NumberFormatException per token to increment invalid count without aborting the loop."],
    publicTestCases: [
      { stdin: "5\n10 abc -5 99999999999 20", displayInput: "[\"10\",\"abc\",\"-5\",\"99999999999\",\"20\"]", expectedOutput: "25:2", explanation: "10 + (-5) + 20 = 25; \"abc\" and overflow fail parseInt." },
      { stdin: "2\nfoo bar", displayInput: "[\"foo\",\"bar\"]", expectedOutput: "0:2", explanation: "All invalid tokens." }
    ]
  }),
  buildJavaOopQuestion({
    id: "java-adv-custom-exception-wallet",
    title: "Custom Checked Exception: Insufficient Funds",
    topicId: "java-advanced",
    topicName: "Exception Handling and Advanced Collections",
    subtopic: "Exception Handling",
    difficulty: "Medium",
    marks: 5,
    description:
      "Define `class Wallet` with `void debit(int amount) throws InsufficientFundsException, IllegalArgumentException`: throw `IllegalArgumentException` if amount <= 0, throw checked `InsufficientFundsException` if amount > balance, else subtract cleanly.",
    inputFormat: "initialBalance amount",
    outputFormat: "`OK:newBalance` or `ERR:INVALID` or `ERR:INSUFFICIENT`.",
    constraints: "0 <= initialBalance <= 10^6",
    functionSignature: "class Wallet { debit(int amount) throws ... }",
    lockedHeader: "import java.util.*;\n\nclass InsufficientFundsException extends Exception {\n    public InsufficientFundsException(String msg) { super(msg); }\n}\n",
    lockedFooter: `\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        Wallet w = new Wallet(sc.nextInt());\n        try {\n            w.debit(sc.nextInt());\n            System.out.println("OK:" + w.getBalance());\n        } catch (IllegalArgumentException e) {\n            System.out.println("ERR:INVALID");\n        } catch (InsufficientFundsException e) {\n            System.out.println("ERR:INSUFFICIENT");\n        }\n    }\n}`,
    starterCode: `class Wallet {
    private int balance;
    public Wallet(int balance) { this.balance = Math.max(0, balance); }
    public int getBalance() { return balance; }

    public void debit(int amount) throws InsufficientFundsException {
        // Validate amount <= 0 and amount > balance
    }
}`,
    hints: ["Check amount <= 0 first before checking amount > balance."],
    publicTestCases: [
      { stdin: "500 200", displayInput: "balance=500, debit=200", expectedOutput: "OK:300", explanation: "Valid debit succeeds." },
      { stdin: "100 250", displayInput: "balance=100, debit=250", expectedOutput: "ERR:INSUFFICIENT", explanation: "Throws InsufficientFundsException." }
    ]
  }),
  buildJavaOopQuestion({
    id: "java-adv-comparable-students",
    title: "Comparable Interface: Student Leaderboard",
    topicId: "java-advanced",
    topicName: "Exception Handling and Advanced Collections",
    subtopic: "Comparable",
    difficulty: "Medium",
    marks: 5,
    description:
      "Implement `StudentRank implements Comparable<StudentRank>`: sort descending by `score`, breaking ties ascending alphabetically by `name`.",
    inputFormat: "Line 1: n\nNext n lines: name score",
    outputFormat: "Space-separated sorted `name(score)` entries, or EMPTY.",
    constraints: "0 <= n <= 1000",
    functionSignature: "class StudentRank implements Comparable<StudentRank>",
    lockedHeader: "import java.util.*;\n",
    lockedFooter: `\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        int n = sc.hasNextInt() ? sc.nextInt() : 0;\n        List<StudentRank> list = new ArrayList<>();\n        for (int i = 0; i < n; i++) list.add(new StudentRank(sc.next(), sc.nextInt()));\n        Collections.sort(list);\n        if (list.isEmpty()) System.out.println("EMPTY");\n        else {\n            StringBuilder sb = new StringBuilder();\n            for (int i = 0; i < list.size(); i++) sb.append(i > 0 ? " " : "").append(list.get(i));\n            System.out.println(sb.toString());\n        }\n    }\n}`,
    starterCode: `class StudentRank implements Comparable<StudentRank> {
    String name;
    int score;
    public StudentRank(String name, int score) { this.name = name; this.score = score; }

    @Override
    public int compareTo(StudentRank other) {
        // Score descending, then name ascending
        return 0;
    }

    @Override
    public String toString() { return name + "(" + score + ")"; }
}`,
    hints: ["Compare Integer.compare(other.score, this.score), and on 0 return this.name.compareTo(other.name)."],
    publicTestCases: [
      { stdin: "3\nBob 90\nAlice 90\nCara 95", displayInput: "[Bob 90, Alice 90, Cara 95]", expectedOutput: "Cara(95) Alice(90) Bob(90)", explanation: "Cara top score; Alice before Bob on tie." },
      { stdin: "1\nZed 50", displayInput: "[Zed 50]", expectedOutput: "Zed(50)", explanation: "Single student." }
    ]
  }),
  buildJavaFnQuestion({
    id: "java-adv-comparator-digit-sum",
    title: "Custom Comparator: Sort by Digit Sum",
    topicId: "java-advanced",
    topicName: "Exception Handling and Advanced Collections",
    subtopic: "Comparator",
    difficulty: "Easy",
    marks: 5,
    description:
      "Sort non-negative integers ascending by their sum of decimal digits; break ties by smaller numerical value first.",
    inputFormat: "Line 1: n\nLine 2: n non-negative integers",
    outputFormat: "Space-separated sorted numbers, or EMPTY.",
    constraints: "0 <= n <= 10^4",
    functionSignature: "public static List<Integer> sortByDigitSum(int[] nums)",
    starterCode: `    public static List<Integer> sortByDigitSum(int[] nums) {
        // Write your code here
        return new ArrayList<>();
    }`,
    params: [{ kind: "int[]", var: "nums" }],
    callExpr: "sortByDigitSum(nums)",
    returnKind: "list<int>",
    hints: ["Box into Integer list and sort with Comparator.comparingInt(digitSum).thenComparingInt(Integer::intValue)."],
    publicTestCases: [
      { stdin: "4\n29 100 18 35", displayInput: "[29, 100, 18, 35]", expectedOutput: "100 35 18 29", explanation: "Sums: 1, 8, 9, 11." },
      { stdin: "3\n12 3 21", displayInput: "[12, 3, 21]", expectedOutput: "3 12 21", explanation: "All have digit sum 3; sorted ascending." }
    ]
  }),
  buildJavaFnQuestion({
    id: "java-adv-collections-binary-search",
    title: "Collections.binarySearch Insertion Tracker",
    topicId: "java-advanced",
    topicName: "Exception Handling and Advanced Collections",
    subtopic: "Collections Utilities",
    difficulty: "Easy",
    marks: 5,
    description:
      "Given a sorted unique ArrayList<Integer> and integer key, return `" + "`FOUND:idx`" + "` if present, or insert key keeping sorted order and return `" + "`INSERTED:idx`" + "`.",
    inputFormat: "Line 1: n\nLine 2: n sorted integers\nLine 3: key",
    outputFormat: "`FOUND:idx` or `INSERTED:idx`",
    constraints: "0 <= n <= 10^4",
    functionSignature: "public static String findOrInsert(ArrayList<Integer> list, int key)",
    starterCode: `    public static String findOrInsert(ArrayList<Integer> list, int key) {
        // Write your code here
        return "";
    }`,
    params: [{ kind: "list<int>", var: "list" }, { kind: "int", var: "key" }],
    callExpr: "findOrInsert(list, key)",
    returnKind: "str",
    hints: ["Collections.binarySearch returns `-(insertionPoint) - 1` when absent."],
    publicTestCases: [
      { stdin: "4\n10 20 30 40\n30", displayInput: "[10,20,30,40], key=30", expectedOutput: "FOUND:2", explanation: "30 sits at index 2." },
      { stdin: "4\n10 20 30 40\n25", displayInput: "[10,20,30,40], key=25", expectedOutput: "INSERTED:2", explanation: "25 inserts before 30 at index 2." }
    ]
  }),
  buildJavaFnQuestion({
    id: "java-adv-k-closest-elements",
    title: "K Closest Elements to Target X",
    topicId: "java-advanced",
    topicName: "Exception Handling and Advanced Collections",
    subtopic: "Comparator",
    difficulty: "Medium",
    marks: 5,
    description:
      "Given integer array nums, k, and target x, return the k elements closest to x (smaller value wins ties on distance), returned sorted ascending.",
    inputFormat: "Line 1: n\nLine 2: n integers\nLine 3: k x",
    outputFormat: "Space-separated k integers sorted ascending.",
    constraints: "1 <= k <= n <= 10^4",
    functionSignature: "public static List<Integer> findKClosest(int[] nums, int k, int x)",
    starterCode: `    public static List<Integer> findKClosest(int[] nums, int k, int x) {
        // Write your code here
        return new ArrayList<>();
    }`,
    params: [{ kind: "int[]", var: "nums" }, { kind: "int", var: "k" }, { kind: "int", var: "x" }],
    callExpr: "findKClosest(nums, k, x)",
    returnKind: "list<int>",
    hints: ["Sort copies by |val - x| asc then val asc, take first k, then sort result ascending."],
    publicTestCases: [
      { stdin: "5\n1 2 3 4 5\n4 3", displayInput: "[1,2,3,4,5], k=4, x=3", expectedOutput: "1 2 3 4", explanation: "1 and 5 tie at dist 2; 1 is smaller." },
      { stdin: "4\n10 2 8 6\n2 7", displayInput: "[10,2,8,6], k=2, x=7", expectedOutput: "6 8", explanation: "Both dist 1 from 7." }
    ]
  }),
  buildJavaFnQuestion({
    id: "java-adv-top-k-frequent-words",
    title: "Top K Frequent Words (Comparator + Map)",
    topicId: "java-advanced",
    topicName: "Exception Handling and Advanced Collections",
    subtopic: "Comparator",
    difficulty: "Medium",
    marks: 5,
    description:
      "Return the k most frequent words sorted by highest frequency first, breaking ties alphabetically.",
    inputFormat: "Line 1: n\nLine 2: n words\nLine 3: k",
    outputFormat: "Space-separated top k words.",
    constraints: "1 <= k <= unique words <= 10^4",
    functionSignature: "public static List<String> topKWords(String[] words, int k)",
    starterCode: `    public static List<String> topKWords(String[] words, int k) {
        // Write your code here
        return new ArrayList<>();
    }`,
    params: [{ kind: "str[]", var: "words" }, { kind: "int", var: "k" }],
    callExpr: "topKWords(words, k)",
    returnKind: "list<str>",
    hints: ["Count with HashMap, sort keys by freq desc then key.compareTo asc, slice subList(0, k)."],
    publicTestCases: [
      { stdin: "6\ni love code i love java\n2", displayInput: "k=2", expectedOutput: "i love", explanation: "i(2), love(2), alphabetically ordered." },
      { stdin: "4\nz a z a\n1", displayInput: "k=1", expectedOutput: "a", explanation: "Tie at count 2 broken alphabetically." }
    ]
  }),
  buildJavaFnQuestion({
    id: "java-adv-largest-number-comparator",
    title: "Form Largest Number Using String Comparator",
    topicId: "java-advanced",
    topicName: "Exception Handling and Advanced Collections",
    subtopic: "Comparator",
    difficulty: "Hard",
    marks: 10,
    description:
      "Given non-negative integers nums, arrange them into the largest possible concatenated integer returned as a string (handle all-zero inputs returning \"0\").",
    inputFormat: "Line 1: n\nLine 2: n non-negative integers",
    outputFormat: "Largest possible numeric string.",
    constraints: "1 <= n <= 1000, nums[i] >= 0",
    functionSignature: "public static String largestNumber(int[] nums)",
    starterCode: `    public static String largestNumber(int[] nums) {
        // Write your code here
        return "0";
    }`,
    params: [{ kind: "int[]", var: "nums" }],
    callExpr: "largestNumber(nums)",
    returnKind: "str",
    hints: ["Compare concatenated strings: (b + a).compareTo(a + b)."],
    publicTestCases: [
      { stdin: "5\n3 30 34 5 9", displayInput: "[3, 30, 34, 5, 9]", expectedOutput: "9534330", explanation: "\"9534330\" is maximum." },
      { stdin: "2\n0 0", displayInput: "[0, 0]", expectedOutput: "0", explanation: "Collapse multiple zeroes to \"0\"." }
    ]
  }),
  buildJavaFnQuestion({
    id: "java-adv-meeting-rooms-min",
    title: "Minimum Meeting Rooms Required",
    topicId: "java-advanced",
    topicName: "Exception Handling and Advanced Collections",
    subtopic: "Collections Utilities",
    difficulty: "Hard",
    marks: 10,
    description:
      "Given meeting intervals `[start, end]`, compute the minimum number of conference rooms needed simultaneously so no meetings overlap in the same room.",
    inputFormat: "Line 1: n 2\nNext n lines: start end",
    outputFormat: "Minimum rooms integer.",
    constraints: "0 <= n <= 10^4",
    functionSignature: "public static int minMeetingRooms(int[][] intervals)",
    starterCode: `    public static int minMeetingRooms(int[][] intervals) {
        // Write your code here
        return 0;
    }`,
    params: [{ kind: "int[][]", var: "intervals" }],
    callExpr: "minMeetingRooms(intervals)",
    returnKind: "int",
    hints: ["Sort by start time, then maintain active end times in a min-heap PriorityQueue."],
    publicTestCases: [
      { stdin: "3 2\n0 30\n5 10\n15 20", displayInput: "[[0,30],[5,10],[15,20]]", expectedOutput: "2", explanation: "[5,10] and [15,20] reuse one room alongside [0,30]." },
      { stdin: "2 2\n1 5\n5 10", displayInput: "[[1,5],[5,10]]", expectedOutput: "1", explanation: "End == start reuses the same room." }
    ]
  }),
  buildJavaFnQuestion({
    id: "java-adv-finally-return-trace",
    title: "Exception Flow: Multi-Catch Pipeline",
    topicId: "java-advanced",
    topicName: "Exception Handling and Advanced Collections",
    subtopic: "Exception Handling",
    difficulty: "Easy",
    marks: 5,
    description:
      "Execute `Integer.parseInt(s)` and compute `100 / val`. Return `\"OK:\" + res + \":DONE\"`, or `\"BAD_NUM:DONE\"` on NumberFormatException, or `\"ZERO_DIV:DONE\"` on ArithmeticException using try-catch-finally (`finally` always appends `\":DONE\"`).",
    inputFormat: "Single string token s.",
    outputFormat: "Pipeline status string ending with `:DONE`.",
    constraints: "1 <= s.length() <= 20",
    functionSignature: "public static String executeSafePipeline(String s)",
    starterCode: `    public static String executeSafePipeline(String s) {
        // Write your code here
        return "";
    }`,
    params: [{ kind: "str", var: "s" }],
    callExpr: "executeSafePipeline(s)",
    returnKind: "str",
    hints: ["Build status inside try/catch, then append \":DONE\" inside finally before returning."],
    publicTestCases: [
      { stdin: "25", displayInput: "s = \"25\"", expectedOutput: "OK:4:DONE", explanation: "100 / 25 = 4." },
      { stdin: "0", displayInput: "s = \"0\"", expectedOutput: "ZERO_DIV:DONE", explanation: "ArithmeticException caught cleanly." }
    ]
  }),
  buildJavaFnQuestion({
    id: "java-adv-unmodifiable-copy",
    title: "Defensive Unmodifiable List Guard",
    topicId: "java-advanced",
    topicName: "Exception Handling and Advanced Collections",
    subtopic: "Exception Handling",
    difficulty: "Easy",
    marks: 5,
    description:
      "Given items wrapped via `Collections.unmodifiableList(...)`, safely check whether calling `.add(extra)` throws `UnsupportedOperationException`. Catch the exception cleanly and return `" + "`IMMUTABLE:size`" + "`.",
    inputFormat: "Line 1: n\nLine 2: n integers\nLine 3: extra",
    outputFormat: "`IMMUTABLE:size` or `MUTABLE:newSize`.",
    constraints: "0 <= n <= 100",
    functionSignature: "public static String testImmutableGuard(ArrayList<Integer> list, int extra)",
    starterCode: `    public static String testImmutableGuard(ArrayList<Integer> list, int extra) {
        List<Integer> view = Collections.unmodifiableList(new ArrayList<>(list));
        // Attempt view.add(extra) inside try-catch(UnsupportedOperationException)
        return "";
    }`,
    params: [{ kind: "list<int>", var: "list" }, { kind: "int", var: "extra" }],
    callExpr: "testImmutableGuard(list, extra)",
    returnKind: "str",
    hints: ["Attempting modification on Collections.unmodifiableList throws UnsupportedOperationException."],
    publicTestCases: [
      { stdin: "3\n1 2 3\n99", displayInput: "[1,2,3], extra=99", expectedOutput: "IMMUTABLE:3", explanation: "Modification rejected safely." },
      { stdin: "0\n5", displayInput: "[], extra=5", expectedOutput: "IMMUTABLE:0", explanation: "Empty unmodifiable view stays size 0." }
    ]
  }),
  buildJavaFnQuestion({
    id: "java-adv-collections-rotate-freq",
    title: "Collections Utilities: Rotate & Frequency",
    topicId: "java-advanced",
    topicName: "Exception Handling and Advanced Collections",
    subtopic: "Collections Utilities",
    difficulty: "Easy",
    marks: 5,
    description:
      "Using `Collections.rotate`, `Collections.max`, and `Collections.frequency`: rotate list left by 1, find maximum element `M`, and return `\"FIRST:\" + rotated.get(0) + \":MAX_FREQ:\" + Collections.frequency(rotated, M)` (or `\"EMPTY\"` if empty).",
    inputFormat: "Line 1: n\nLine 2: n integers",
    outputFormat: "Formatted summary or EMPTY.",
    constraints: "0 <= n <= 10^4",
    functionSignature: "public static String inspectRotatedCollections(ArrayList<Integer> list)",
    starterCode: `    public static String inspectRotatedCollections(ArrayList<Integer> list) {
        // Write your code here
        return "EMPTY";
    }`,
    params: [{ kind: "list<int>", var: "list" }],
    callExpr: "inspectRotatedCollections(list)",
    returnKind: "str",
    hints: ["Collections.rotate(list, -1) rotates left by 1 element cleanly."],
    publicTestCases: [
      { stdin: "4\n10 30 20 30", displayInput: "[10, 30, 20, 30]", expectedOutput: "FIRST:30:MAX_FREQ:2", explanation: "Left shift moves index 1 (30) to index 0; 30 appears twice." },
      { stdin: "0", displayInput: "[]", expectedOutput: "EMPTY", explanation: "Empty list." }
    ]
  }),
  buildJavaFnQuestion({
    id: "java-adv-task-scheduler-cooldown",
    title: "Task Scheduler Minimum Intervals (Cooldown)",
    topicId: "java-advanced",
    topicName: "Exception Handling and Advanced Collections",
    subtopic: "Collections Utilities",
    difficulty: "Hard",
    marks: 10,
    description:
      "Given single-char task labels and cooldown n >= 0 between two identical tasks, return the minimum CPU intervals needed to execute all tasks.",
    inputFormat: "Line 1: k (task count) n (cooldown)\nLine 2: k uppercase letters",
    outputFormat: "Minimum total intervals.",
    constraints: "1 <= k <= 10^4, 0 <= n <= 100",
    functionSignature: "public static int leastIntervals(String[] tasks, int n)",
    starterCode: `    public static int leastIntervals(String[] tasks, int n) {
        // Write your code here
        return 0;
    }`,
    params: [{ kind: "str[]", var: "tasks" }, { kind: "int", var: "n" }],
    callExpr: "leastIntervals(tasks, n)",
    returnKind: "int",
    hints: ["Max formula: Math.max(tasks.length, (maxFreq - 1) * (n + 1) + countWithMaxFreq)."],
    publicTestCases: [
      { stdin: "6\nA A A B B B\n2", displayInput: "tasks=[A,A,A,B,B,B], n=2", expectedOutput: "8", explanation: "A B idle A B idle A B = 8." },
      { stdin: "6\nA A A B B B\n0", displayInput: "tasks=[A,A,A,B,B,B], n=0", expectedOutput: "6", explanation: "Zero cooldown means no idle slots." }
    ]
  })
];
