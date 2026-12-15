// ==============================================================================
// Client-Safe Locked Driver Builders for Verified Question Packs
// Keeps all coding workspaces consistent across Java, Python, C++, C, and JS.
// ==============================================================================

export function buildJavaFnQuestion({
  id,
  title,
  topicId,
  topicName,
  subtopic,
  difficulty,
  marks,
  description,
  inputFormat,
  outputFormat,
  constraints,
  functionSignature,
  starterCode,
  params = [], // [{ kind: 'int'|'long'|'double'|'str'|'line'|'int[]'|'long[]'|'str[]'|'list<int>'|'list<str>'|'int[][]', var: 'x' }]
  callExpr,
  returnKind = "int", // 'int'|'long'|'double2'|'bool'|'str'|'int[]'|'long[]'|'list<int>'|'list<str>'|'list<list<str>>'|'int[][]'|'void_arr'|'void_list'
  voidTarget = "a",
  hints = [],
  publicTestCases = [],
  extraImports = ""
}) {
  const lockedHeader = `import java.util.*;${extraImports ? `\n${extraImports}` : ""}\n\nclass Solution {`;

  const parseLines = [];
  let needLineReadAfterToken = false;
  params.forEach((p, idx) => {
    const v = p.var || `p${idx}`;
    if (p.kind === "int") {
      parseLines.push(`        int ${v} = sc.hasNextInt() ? sc.nextInt() : 0;`);
      needLineReadAfterToken = true;
    } else if (p.kind === "long") {
      parseLines.push(`        long ${v} = sc.hasNextLong() ? sc.nextLong() : 0L;`);
      needLineReadAfterToken = true;
    } else if (p.kind === "double") {
      parseLines.push(`        double ${v} = sc.hasNextDouble() ? sc.nextDouble() : 0.0;`);
      needLineReadAfterToken = true;
    } else if (p.kind === "str") {
      parseLines.push(`        String ${v} = sc.hasNext() ? sc.next() : "";`);
      needLineReadAfterToken = true;
    } else if (p.kind === "line") {
      if (needLineReadAfterToken) {
        parseLines.push(`        if (sc.hasNextLine()) sc.nextLine();`);
      }
      parseLines.push(`        String ${v} = sc.hasNextLine() ? sc.nextLine() : "";`);
      needLineReadAfterToken = false;
    } else if (p.kind === "int[]") {
      const lenVar = p.lenVar || `_n_${v}`;
      parseLines.push(`        int ${lenVar} = sc.hasNextInt() ? sc.nextInt() : 0;`);
      parseLines.push(`        int[] ${v} = new int[${lenVar}];`);
      parseLines.push(`        for (int _i = 0; _i < ${lenVar}; _i++) ${v}[_i] = sc.hasNextInt() ? sc.nextInt() : 0;`);
      needLineReadAfterToken = true;
    } else if (p.kind === "long[]") {
      const lenVar = p.lenVar || `_n_${v}`;
      parseLines.push(`        int ${lenVar} = sc.hasNextInt() ? sc.nextInt() : 0;`);
      parseLines.push(`        long[] ${v} = new long[${lenVar}];`);
      parseLines.push(`        for (int _i = 0; _i < ${lenVar}; _i++) ${v}[_i] = sc.hasNextLong() ? sc.nextLong() : 0L;`);
      needLineReadAfterToken = true;
    } else if (p.kind === "str[]") {
      const lenVar = p.lenVar || `_n_${v}`;
      parseLines.push(`        int ${lenVar} = sc.hasNextInt() ? sc.nextInt() : 0;`);
      parseLines.push(`        String[] ${v} = new String[${lenVar}];`);
      parseLines.push(`        for (int _i = 0; _i < ${lenVar}; _i++) ${v}[_i] = sc.hasNext() ? sc.next() : "";`);
      needLineReadAfterToken = true;
    } else if (p.kind === "list<int>") {
      const lenVar = p.lenVar || `_n_${v}`;
      parseLines.push(`        int ${lenVar} = sc.hasNextInt() ? sc.nextInt() : 0;`);
      parseLines.push(`        ArrayList<Integer> ${v} = new ArrayList<>();`);
      parseLines.push(`        for (int _i = 0; _i < ${lenVar}; _i++) ${v}.add(sc.hasNextInt() ? sc.nextInt() : 0);`);
      needLineReadAfterToken = true;
    } else if (p.kind === "list<str>") {
      const lenVar = p.lenVar || `_n_${v}`;
      parseLines.push(`        int ${lenVar} = sc.hasNextInt() ? sc.nextInt() : 0;`);
      parseLines.push(`        ArrayList<String> ${v} = new ArrayList<>();`);
      parseLines.push(`        for (int _i = 0; _i < ${lenVar}; _i++) ${v}.add(sc.hasNext() ? sc.next() : "");`);
      needLineReadAfterToken = true;
    } else if (p.kind === "int[][]") {
      const rVar = p.rowsVar || `_r_${v}`;
      const cVar = p.colsVar || `_c_${v}`;
      parseLines.push(`        int ${rVar} = sc.hasNextInt() ? sc.nextInt() : 0;`);
      parseLines.push(`        int ${cVar} = sc.hasNextInt() ? sc.nextInt() : 0;`);
      parseLines.push(`        int[][] ${v} = new int[${rVar}][${cVar}];`);
      parseLines.push(`        for (int _i = 0; _i < ${rVar}; _i++) for (int _j = 0; _j < ${cVar}; _j++) ${v}[_i][_j] = sc.hasNextInt() ? sc.nextInt() : 0;`);
      needLineReadAfterToken = true;
    }
  });

  const argsStr = params.map((p, idx) => p.var || `p${idx}`).join(", ");
  const expr = callExpr || `${functionSignature.match(/([a-zA-Z0-9_]+)\s*\(/)?.[1] || "solve"}(${argsStr})`;

  const printLines = [];
  if (returnKind === "int" || returnKind === "long" || returnKind === "bool" || returnKind === "str") {
    printLines.push(`        System.out.println(Solution.${expr});`);
  } else if (returnKind === "double2") {
    printLines.push(`        System.out.printf(java.util.Locale.US, "%.2f%n", Solution.${expr});`);
  } else if (returnKind === "int[]" || returnKind === "long[]") {
    printLines.push(`        ${returnKind === "long[]" ? "long[]" : "int[]"} _res = Solution.${expr};`);
    printLines.push(`        if (_res == null || _res.length == 0) System.out.println("EMPTY");`);
    printLines.push(`        else { StringBuilder _sb = new StringBuilder(); for (int _i = 0; _i < _res.length; _i++) _sb.append(_i > 0 ? " " : "").append(_res[_i]); System.out.println(_sb.toString()); }`);
  } else if (returnKind === "void_arr") {
    printLines.push(`        Solution.${expr};`);
    printLines.push(`        if (${voidTarget}.length == 0) System.out.println("EMPTY");`);
    printLines.push(`        else { StringBuilder _sb = new StringBuilder(); for (int _i = 0; _i < ${voidTarget}.length; _i++) _sb.append(_i > 0 ? " " : "").append(${voidTarget}[_i]); System.out.println(_sb.toString()); }`);
  } else if (returnKind === "list<int>" || returnKind === "list<str>") {
    const jt = returnKind === "list<str>" ? "List<String>" : "List<Integer>";
    printLines.push(`        ${jt} _res = Solution.${expr};`);
    printLines.push(`        if (_res == null || _res.isEmpty()) System.out.println("EMPTY");`);
    printLines.push(`        else { StringBuilder _sb = new StringBuilder(); for (int _i = 0; _i < _res.size(); _i++) _sb.append(_i > 0 ? " " : "").append(_res.get(_i)); System.out.println(_sb.toString()); }`);
  } else if (returnKind === "void_list") {
    printLines.push(`        Solution.${expr};`);
    printLines.push(`        if (${voidTarget}.isEmpty()) System.out.println("EMPTY");`);
    printLines.push(`        else { StringBuilder _sb = new StringBuilder(); for (int _i = 0; _i < ${voidTarget}.size(); _i++) _sb.append(_i > 0 ? " " : "").append(${voidTarget}.get(_i)); System.out.println(_sb.toString()); }`);
  } else if (returnKind === "list<list<int>>" || returnKind === "list<list<str>>") {
    const inner = returnKind === "list<list<str>>" ? "List<String>" : "List<Integer>";
    printLines.push(`        List<${inner}> _res = Solution.${expr};`);
    printLines.push(`        if (_res == null || _res.isEmpty()) System.out.println("EMPTY");`);
    printLines.push(`        else { StringBuilder _sb = new StringBuilder(); for (int _i = 0; _i < _res.size(); _i++) { if (_i > 0) _sb.append(" | "); ${inner} _row = _res.get(_i); for (int _j = 0; _j < _row.size(); _j++) _sb.append(_j > 0 ? " " : "").append(_row.get(_j)); } System.out.println(_sb.toString()); }`);
  } else if (returnKind === "int[][]") {
    printLines.push(`        int[][] _res = Solution.${expr};`);
    printLines.push(`        if (_res == null || _res.length == 0) System.out.println("EMPTY");`);
    printLines.push(`        else { StringBuilder _sb = new StringBuilder(); for (int _i = 0; _i < _res.length; _i++) { if (_i > 0) _sb.append("\\n"); for (int _j = 0; _j < _res[_i].length; _j++) _sb.append(_j > 0 ? " " : "").append(_res[_i][_j]); } System.out.println(_sb.toString()); }`);
  }

  const lockedFooter = `}\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n${parseLines.join("\n")}\n${printLines.join("\n")}\n    }\n}`;

  const firstPub = publicTestCases[0] || {};
  return {
    id,
    title,
    language: "Java",
    languageId: "java",
    topicId,
    topicName,
    subtopic: subtopic || topicName,
    difficulty,
    marks: marks || (difficulty === "Hard" ? 10 : 5),
    driverMode: "function",
    description,
    inputFormat,
    outputFormat,
    constraints,
    sampleInput: firstPub.stdin || "",
    sampleOutput: firstPub.expectedOutput || "",
    expectedOutput: firstPub.expectedOutput || "",
    sampleExplanation: firstPub.explanation || "",
    functionSignature,
    lockedHeader,
    lockedFooter,
    hints,
    publicTestCases: publicTestCases.map((tc, i) => ({
      id: tc.id || `${id}-pub-${i + 1}`,
      stdin: tc.stdin ?? "",
      displayInput: tc.displayInput ?? tc.stdin ?? "",
      expectedOutput: tc.expectedOutput ?? "",
      explanation: tc.explanation ?? ""
    })),
    starterCode
  };
}

export function buildJavaOopQuestion({
  id,
  title,
  topicId,
  topicName,
  subtopic,
  difficulty,
  marks,
  description,
  inputFormat,
  outputFormat,
  constraints,
  functionSignature,
  lockedHeader,
  lockedFooter,
  starterCode,
  hints = [],
  publicTestCases = []
}) {
  const firstPub = publicTestCases[0] || {};
  return {
    id,
    title,
    language: "Java",
    languageId: "java",
    topicId,
    topicName,
    subtopic: subtopic || topicName,
    difficulty,
    marks: marks || (difficulty === "Hard" ? 10 : 5),
    driverMode: "oop",
    description,
    inputFormat,
    outputFormat,
    constraints,
    sampleInput: firstPub.stdin || "",
    sampleOutput: firstPub.expectedOutput || "",
    expectedOutput: firstPub.expectedOutput || "",
    sampleExplanation: firstPub.explanation || "",
    functionSignature,
    lockedHeader,
    lockedFooter,
    hints,
    publicTestCases: publicTestCases.map((tc, i) => ({
      id: tc.id || `${id}-pub-${i + 1}`,
      stdin: tc.stdin ?? "",
      displayInput: tc.displayInput ?? tc.stdin ?? "",
      expectedOutput: tc.expectedOutput ?? "",
      explanation: tc.explanation ?? ""
    })),
    starterCode
  };
}

export function buildMultiLangQuestion({
  id,
  title,
  language,
  languageId,
  topicId,
  topicName,
  subtopic,
  difficulty,
  marks,
  description,
  inputFormat,
  outputFormat,
  constraints,
  functionSignature,
  lockedHeader,
  lockedFooter,
  starterCode,
  hints = [],
  publicTestCases = []
}) {
  const firstPub = publicTestCases[0] || {};
  return {
    id,
    title,
    language,
    languageId,
    topicId,
    topicName,
    subtopic: subtopic || topicName,
    difficulty,
    marks: marks || (difficulty === "Hard" ? 10 : 5),
    driverMode: "function",
    description,
    inputFormat,
    outputFormat,
    constraints,
    sampleInput: firstPub.stdin || "",
    sampleOutput: firstPub.expectedOutput || "",
    expectedOutput: firstPub.expectedOutput || "",
    sampleExplanation: firstPub.explanation || "",
    functionSignature,
    lockedHeader: lockedHeader || "",
    lockedFooter: lockedFooter || "",
    hints,
    publicTestCases: publicTestCases.map((tc, i) => ({
      id: tc.id || `${id}-pub-${i + 1}`,
      stdin: tc.stdin ?? "",
      displayInput: tc.displayInput ?? tc.stdin ?? "",
      expectedOutput: tc.expectedOutput ?? "",
      explanation: tc.explanation ?? ""
    })),
    starterCode
  };
}

export function buildServerDriver(pubQuestion, referenceSolution, hiddenTestCases) {
  let serverDriverTemplate = "";
  if (pubQuestion.languageId === "java") {
    serverDriverTemplate = `${pubQuestion.lockedHeader}\n{{STUDENT_CODE}}\n${pubQuestion.lockedFooter}`;
  } else {
    serverDriverTemplate = `${pubQuestion.lockedHeader ? `${pubQuestion.lockedHeader}\n` : ""}{{STUDENT_CODE}}${pubQuestion.lockedFooter ? `\n${pubQuestion.lockedFooter}` : ""}`;
  }
  return {
    serverDriverTemplate,
    referenceSolution,
    hiddenTestCases
  };
}
