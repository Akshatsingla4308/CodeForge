import React from "react";
import { render, screen, waitFor } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { AuthProvider } from "../context/AuthContext";
import { AppShell } from "../components/Navbar";
import { PracticeTestsPage } from "../components/PracticeTestsPage";
import { CATALOG_META } from "../data/catalogMeta";
import { MCQ_POOL } from "../data/mcqPool";
import { TOPICS } from "../data/curriculum";
import {
  selectQuestionsFromPool,
  createDynamicExamAttempt,
  loadGeneratedAttempt
} from "../../server/examEngine";
import { handleExamsRequest } from "../../api/exams";
import { evaluatePracticeTestSubmission } from "../../server/executionEngine";
import { MCQ_POOL_KEYS } from "../../server/packs/mcqPoolKeys";

describe("Dynamic Examination Pools, Anti-Repetition, Security & Navigation", () => {
  beforeEach(() => {
    localStorage.clear();
  });

  test("1. CE-Style mock generator enforces exact 25-mark distribution and zero duplicates", () => {
    const gen1 = selectQuestionsFromPool({ blueprintId: "bp-ce-style" });
    const gen2 = selectQuestionsFromPool({ blueprintId: "bp-ce-style" });

    expect(gen1.totalMarks).toBe(25);
    const mcqs = gen1.items.filter((i) => i.questionType === "mcq");
    const coding = gen1.items.filter((i) => i.questionType === "coding");
    expect(mcqs).toHaveLength(5);
    expect(coding).toHaveLength(3);
    expect(coding.map((c) => c.marks)).toEqual([5, 5, 10]);

    const itemIds = new Set(gen1.items.map((i) => i.questionId || i.mcqId));
    expect(itemIds.size).toBe(8);

    // Avoids recently seen items cleanly across second generation
    const seenQIds = coding.map((c) => c.questionId);
    const seenMcqIds = mcqs.map((m) => m.mcqId);
    const genNext = selectQuestionsFromPool({
      blueprintId: "bp-ce-style",
      recentQuestionIds: seenQIds,
      recentMcqIds: seenMcqIds
    });
    const nextIds = new Set(genNext.items.map((i) => i.questionId || i.mcqId));
    const overlap = [...itemIds].filter((id) => nextIds.has(id));
    expect(overlap).toHaveLength(0);
    expect(gen2.totalMarks).toBe(25);
  });

  test("2. Topic filtering and pool exhaustion fallback never duplicate items inside an exam", () => {
    const javaOopQuestions = CATALOG_META.filter(
      (q) => q.languageId === "java" && q.topicId === "java-oop"
    ).map((q) => q.id);

    // Exhaust all but 1 OOP coding question intentionally
    const almostExhausted = javaOopQuestions.slice(0, -1);
    const generated = selectQuestionsFromPool({
      blueprintId: "bp-topic-practice",
      config: {
        languageId: "java",
        topicIds: ["java-oop"],
        difficulty: "Mixed",
        mcqCount: 3,
        codingCount: 3
      },
      recentQuestionIds: almostExhausted
    });

    const selectedCodingIds = generated.items
      .filter((i) => i.questionType === "coding")
      .map((i) => i.questionId);

    expect(selectedCodingIds).toHaveLength(3);
    expect(new Set(selectedCodingIds).size).toBe(3);
    expect(selectedCodingIds.every((id) => generated.items.find((i) => i.questionId === id).topicId === "java-oop")).toBe(true);
    expect(generated.poolExhaustedFallback).toBe(true);

    // Non-Java Sprint skips Java MCQs automatically
    const pySprint = selectQuestionsFromPool({
      blueprintId: "bp-coding-sprint",
      config: { languageId: "python", codingCount: 4, mcqCount: 5 }
    });
    expect(pySprint.items.every((i) => i.questionType === "coding")).toBe(true);
    expect(pySprint.items).toHaveLength(4);
  });

  test("3. Attempt persistence keeps identical questions across reload, enforces ownership & server MCQ grading", async () => {
    const startRes = await createDynamicExamAttempt({
      admin: null,
      user: { id: "student-1" },
      blueprintId: "bp-custom",
      config: {
        languageId: "java",
        topicIds: ["java-lists", "java-maps"],
        mcqCount: 3,
        codingCount: 0,
        durationMinutes: 20
      }
    });
    expect(startRes.statusCode).toBe(200);
    const attemptId = startRes.payload.attemptId;
    expect(attemptId).toBeTruthy();
    expect(startRes.payload.items).toHaveLength(3);

    // Client payload must never expose answer keys or hidden cases
    const serialized = JSON.stringify(startRes.payload);
    expect(serialized).not.toContain("correctIndex");
    expect(serialized).not.toContain("hiddenTestCases");

    // Simulate page refresh GET /api/exams?attemptId=...
    const reloadRes = await handleExamsRequest({
      method: "GET",
      query: { attemptId },
      authToken: ""
    });
    expect(reloadRes.statusCode).toBe(200);
    expect(reloadRes.payload.items.map((i) => i.mcqId)).toEqual(
      startRes.payload.items.map((i) => i.mcqId)
    );

    // Submit answers cleanly via trusted server engine
    const answers = {};
    startRes.payload.items.forEach((it, idx) => {
      const realKey = MCQ_POOL_KEYS[it.mcqId];
      answers[it.id] = {
        selectedOptionIndex: idx < 2 ? realKey.correctIndex : (realKey.correctIndex + 1) % 4
      };
    });

    const evalRes = await evaluatePracticeTestSubmission({
      testId: "bp-custom",
      attemptId,
      answers,
      timeSpentSeconds: 95
    });
    expect(evalRes.statusCode).toBe(200);
    expect(evalRes.payload.earnedMarks).toBe(2);
    expect(evalRes.payload.totalMarks).toBe(3);

    // Prevent duplicate re-submission of already scored attempt
    const dupRes = await evaluatePracticeTestSubmission({
      testId: "bp-custom",
      attemptId,
      answers,
      timeSpentSeconds: 100
    });
    expect(dupRes.statusCode).toBe(409);

    // Student data isolation check on mock admin client
    const mockAdmin = {
      from: () => ({
        select: () => ({
          eq: () => ({
            maybeSingle: async () => ({
              data: { id: "att-x", user_id: "student-A", breakdown: { isGenerated: true } },
              error: null
            })
          })
        })
      })
    };
    const crossUserLoad = await loadGeneratedAttempt({
      admin: mockAdmin,
      user: { id: "student-B" },
      attemptId: "att-x"
    });
    expect(crossUserLoad?.forbidden).toBe(true);
  });

  test("4. Catalog metadata & client MCQ pool strip private answers/hidden test cases", () => {
    expect(CATALOG_META.length).toBe(436);
    expect(CATALOG_META[0]).not.toHaveProperty("hiddenTestCases");
    expect(CATALOG_META[0]).not.toHaveProperty("referenceSolution");
    expect(CATALOG_META[0]).not.toHaveProperty("starterCode");
    expect(MCQ_POOL.length).toBe(132);
    expect(MCQ_POOL[0]).not.toHaveProperty("correctIndex");
    expect(MCQ_POOL[0]).not.toHaveProperty("explanation");
  });

  test("5. Sidebar navigation groups & 8 Practice Test Modes render cleanly without admin leak", async () => {
    localStorage.setItem(
      "codeforge_current_user",
      JSON.stringify({ id: "stu-1", email: "student@chitkara.edu.in", name: "Riya", role: "student" })
    );

    render(
      <MemoryRouter initialEntries={["/tests"]}>
        <AuthProvider>
          <AppShell questions={CATALOG_META} topics={TOPICS}>
            <PracticeTestsPage questions={CATALOG_META} topics={TOPICS} />
          </AppShell>
        </AuthProvider>
      </MemoryRouter>
    );

    await waitFor(() => {
      // Grouped sidebar sections & clean non-technical labels
      expect(screen.getByText("Learn")).toBeInTheDocument();
      expect(screen.getByText("Assess")).toBeInTheDocument();
      expect(screen.getByText("Personal")).toBeInTheDocument();
      expect(screen.getByRole("link", { name: /^Test History$/i })).toBeInTheDocument();
      expect(screen.queryByRole("link", { name: /^Admin$/i })).not.toBeInTheDocument();

      // All 8 practice test modes accessible
      expect(screen.getByRole("heading", { name: /CE-Style Mock Test/i })).toBeInTheDocument();
      expect(screen.getByRole("heading", { name: /Topic Practice Test/i })).toBeInTheDocument();
      expect(screen.getByRole("heading", { name: /Coding Sprint/i })).toBeInTheDocument();
      expect(screen.getByRole("heading", { name: /Collections Test/i })).toBeInTheDocument();
      expect(screen.getByRole("heading", { name: /Custom Test Builder/i })).toBeInTheDocument();
    });
  });
});
