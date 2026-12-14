import React from "react";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { MemoryRouter, Routes, Route } from "react-router-dom";
import { AuthProvider } from "../context/AuthContext";
import { PracticeTestRunner } from "../components/PracticeTestRunner";
import { PUBLIC_QUESTIONS } from "../data/publicQuestions";
import { calculateProportionalMarks, evaluatePracticeTestSubmission } from "../../server/executionEngine";
import * as executionEngine from "../../server/executionEngine";

jest.mock("@monaco-editor/react", () => ({
  __esModule: true,
  default: ({ value, onChange }) => (
    <textarea
      aria-label="Monaco Code Editor"
      value={value}
      onChange={(e) => onChange(e.target.value)}
    />
  )
}));

describe("Chitkara-Style Examination Scoring & Test Runner UI", () => {
  beforeEach(() => {
    jest.restoreAllMocks();
    localStorage.clear();
  });

  test("1. Proportional partial marks calculation awards exact marks based on hidden test cases passed", () => {
    expect(calculateProportionalMarks(4, 5, 5)).toBe(4);
    expect(calculateProportionalMarks(3, 5, 10)).toBe(6);
    expect(calculateProportionalMarks(0, 5, 10)).toBe(0);
    expect(calculateProportionalMarks(5, 5, 10)).toBe(10);
  });

  test("2. Server-side CE-Style 25-mark evaluation scores 5 MCQs and 3 coding questions accurately", async () => {
    jest.spyOn(executionEngine, "runOnJudge0").mockImplementation(async ({ stdin }) => {
      // Simulate passing every hidden test except when stdin is empty string ""
      if (stdin === "") {
        return { stdout: "WRONG", stderr: "", compile_output: "", status: { id: 3, description: "Accepted" } };
      }
      return { stdout: "", stderr: "", compile_output: "", status: { id: 4, description: "Wrong Answer" } };
    });

    const validParenStarter = PUBLIC_QUESTIONS.find((q) => q.id === "java-valid-parentheses").starterCode;

    // Run evaluation with 4 correct MCQs + 1 incorrect MCQ (4 marks), empty coding, and untouched starter code (0 marks)
    const result = await evaluatePracticeTestSubmission({
      testId: "ce-java-mock-1",
      answers: {
        "ce1-mcq-1": { selectedOptionIndex: 2 }, // correct
        "ce1-mcq-2": { selectedOptionIndex: 1 }, // correct
        "ce1-mcq-3": { selectedOptionIndex: 1 }, // correct
        "ce1-mcq-4": { selectedOptionIndex: 1 }, // correct
        "ce1-mcq-5": { selectedOptionIndex: 0 }, // wrong (correct is 2)
        "ce1-code-1": { code: "" },
        "ce1-code-2": { code: validParenStarter }, // untouched starter must score 0
        "ce1-code-3": { code: "" }
      },
      timeSpentSeconds: 320,
      autoSubmitted: false
    });

    expect(result.statusCode).toBe(200);
    expect(result.payload.totalMarks).toBe(25);
    expect(result.payload.earnedMarks).toBe(4);
    expect(result.payload.breakdown.mcqMarksEarned).toBe(4);
    expect(result.payload.breakdown.mcqMaxMarks).toBe(5);
    expect(result.payload.breakdown.codingMarksEarned).toBe(0);
    expect(result.payload.breakdown.codingMaxMarks).toBe(20);
    const code2Result = result.payload.breakdown.questionResults.find((q) => q.testQuestionId === "ce1-code-2");
    expect(code2Result.status).toBe("Not Attempted");
  });

  test("3. PracticeTestRunner displays CE instructions, starts countdown, and selects MCQ option", async () => {
    const user = userEvent.setup();
    render(
      <MemoryRouter initialEntries={["/tests/ce-java-mock-1"]}>
        <AuthProvider>
          <Routes>
            <Route
              path="/tests/:testId"
              element={<PracticeTestRunner questions={PUBLIC_QUESTIONS} />}
            />
          </Routes>
        </AuthProvider>
      </MemoryRouter>
    );

    expect(screen.getByText(/CE-Style Java Practice Test 01/i)).toBeInTheDocument();
    expect(screen.getByText(/25 Total Marks/i)).toBeInTheDocument();

    await user.click(screen.getByRole("button", { name: /start practice test/i }));

    expect(screen.getByLabelText(/remaining time/i)).toBeInTheDocument();
    expect(screen.getByText(/Answered: 0\/8/i)).toBeInTheDocument();

    await user.click(screen.getByRole("radio", { name: /LinkedHashSet/i }));
    expect(screen.getByText(/Answered: 1\/8/i)).toBeInTheDocument();
  });
});
