import React from "react";
import { render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { MemoryRouter, Routes, Route } from "react-router-dom";
import { AuthProvider } from "../context/AuthContext";
import { CodeEditorPanel } from "../components/CodeEditorPanel";
import { TestCaseResultsPanel } from "../components/TestCaseResultsPanel";
import { ProblemWorkspace } from "../components/ProblemWorkspace";
import { PUBLIC_QUESTIONS } from "../data/publicQuestions";
import * as executionApi from "../services/executionApi";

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

describe("Locked Coding Editor, Test Case Results & API Error Handling", () => {
  const sampleQuestion = PUBLIC_QUESTIONS.find((q) => q.id === "java-second-largest-arraylist");

  beforeEach(() => {
    jest.restoreAllMocks();
    localStorage.clear();
  });

  test("1. CodeEditorPanel renders read-only locked header and locked main method separately from editable function", async () => {
    const user = userEvent.setup();
    const handleChange = jest.fn();

    render(
      <CodeEditorPanel
        question={sampleQuestion}
        language="Java"
        code={sampleQuestion.starterCode}
        onChange={handleChange}
        onRun={jest.fn()}
        onSubmit={jest.fn()}
        onReset={jest.fn()}
      />
    );

    const lockedHeader = screen.getByLabelText(/locked header code/i);
    const lockedFooter = screen.getByLabelText(/locked main method driver/i);
    expect(lockedHeader).toHaveTextContent(/class Solution \{/i);
    expect(lockedFooter).toHaveTextContent(/public static void main/i);
    expect(lockedFooter.querySelector("textarea")).toBeNull();

    const editor = await screen.findByLabelText(/monaco code editor/i);
    await user.type(editor, "// edit");
    expect(handleChange).toHaveBeenCalled();
  });

  test("2. TestCaseResultsPanel shows public inputs/outputs while protecting hidden test details", () => {
    const mockResult = {
      mode: "submit",
      status: "Partially Passed",
      passed: false,
      passedCount: 4,
      totalCount: 6,
      executionTimeMs: 42,
      results: [
        {
          index: 1,
          isHidden: false,
          label: "Public Test Case 1",
          passed: true,
          status: "Passed",
          input: "[12, 35, 1, 10, 34]",
          expectedOutput: "34",
          actualOutput: "34"
        },
        {
          index: 2,
          isHidden: true,
          label: "Hidden Test Case 1",
          passed: false,
          status: "Failed"
        }
      ]
    };

    render(<TestCaseResultsPanel result={mockResult} />);

    expect(screen.getByText(/Test Cases Passed: 4\/6/i)).toBeInTheDocument();
    expect(screen.getByText(/Public Test Case 1: Passed/i)).toBeInTheDocument();
    expect(screen.getByText(/Hidden Test Case 1: Failed/i)).toBeInTheDocument();
    expect(
      screen.getByText(/Hidden test inputs and expected outputs are protected on the server/i)
    ).toBeInTheDocument();
  });

  test("3. ProblemWorkspace handles API failure state and retry workflow cleanly", async () => {
    const user = userEvent.setup();
    const runSpy = jest
      .spyOn(executionApi, "runPublicTestCases")
      .mockResolvedValueOnce({ ok: false, message: "Execution service unavailable (503)" })
      .mockResolvedValueOnce({
        ok: true,
        data: {
          mode: "run",
          status: "Accepted",
          passed: true,
          passedCount: 2,
          totalCount: 2,
          executionTimeMs: 38,
          results: [
            {
              index: 1,
              isHidden: false,
              label: "Public Test Case 1",
              passed: true,
              input: "[12, 35, 1, 10, 34]",
              expectedOutput: "34",
              actualOutput: "34"
            }
          ]
        }
      });

    render(
      <MemoryRouter initialEntries={[`/problem/${sampleQuestion.id}`]}>
        <AuthProvider>
          <Routes>
            <Route
              path="/problem/:questionId"
              element={<ProblemWorkspace questions={PUBLIC_QUESTIONS} />}
            />
          </Routes>
        </AuthProvider>
      </MemoryRouter>
    );

    await user.click(screen.getByRole("button", { name: /run code/i }));

    await waitFor(() => {
      expect(screen.getByText(/execution service unavailable \(503\)/i)).toBeInTheDocument();
    });

    await user.click(screen.getByRole("button", { name: /retry execution/i }));

    await waitFor(() => {
      expect(screen.getByText(/Test Cases Passed: 2\/2/i)).toBeInTheDocument();
    });
    expect(runSpy).toHaveBeenCalledTimes(2);
  });
});
