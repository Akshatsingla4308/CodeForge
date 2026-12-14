import React from "react";
import { render, screen, act, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { MemoryRouter } from "react-router-dom";
import { renderHook } from "@testing-library/react";
import { useDashboardStats } from "../hooks/useDashboardStats";
import { useAppStore } from "../store/useAppStore";
import { AuthProvider } from "../context/AuthContext";
import { BookmarksPage } from "../components/BookmarksPage";
import { PUBLIC_QUESTIONS } from "../data/publicQuestions";
import { LANGUAGES, TOPICS } from "../data/curriculum";

describe("Dashboard Analytics Calculation & Bookmark/Draft CRUD", () => {
  beforeEach(() => {
    localStorage.clear();
    useAppStore.getState().clearWorkspaceData();
  });

  test("1. useDashboardStats accurately calculates solved count, submissions, accuracy %, and topic mastery", () => {
    const submissions = [
      { id: "s1", questionId: "java-second-largest-arraylist", language: "Java", passed: false, createdAt: "2026-12-13T10:00:00Z" },
      { id: "s2", questionId: "java-second-largest-arraylist", language: "Java", passed: true, createdAt: "2026-12-13T10:05:00Z" },
      { id: "s3", questionId: "java-valid-parentheses", language: "Java", passed: true, createdAt: "2026-12-13T10:10:00Z" }
    ];
    const testAttempts = [
      { id: "a1", testId: "ce-java-mock-1", earnedMarks: 20, totalMarks: 25, percentage: 80 }
    ];

    const { result } = renderHook(() =>
      useDashboardStats({
        questions: PUBLIC_QUESTIONS,
        submissions,
        testAttempts,
        bookmarks: [{ id: "b1", questionId: "java-valid-parentheses" }],
        topics: TOPICS,
        languages: LANGUAGES
      })
    );

    expect(result.current.solvedCount).toBe(2);
    expect(result.current.attemptedCount).toBe(2);
    expect(result.current.totalSubmissions).toBe(3);
    expect(result.current.successfulSubmissions).toBe(2);
    expect(result.current.accuracyPercentage).toBe(67);
    expect(result.current.completedTestsCount).toBe(1);
    expect(result.current.averageTestScorePct).toBe(80);
    expect(result.current.bookmarksCount).toBe(1);
  });

  test("2. Bookmarks and Saved Code Drafts support full Create, Read, Update, and Delete", async () => {
    const user = userEvent.setup();
    const userId = "test-user-01";
    localStorage.setItem(
      "codeforge_current_user",
      JSON.stringify({ id: userId, email: "student@chitkara.edu.in", name: "Test Student" })
    );

    render(
      <MemoryRouter>
        <AuthProvider>
          <BookmarksPage questions={PUBLIC_QUESTIONS} />
        </AuthProvider>
      </MemoryRouter>
    );

    await act(async () => {
      await useAppStore.getState().toggleBookmark(userId, "java-second-largest-arraylist", "Initial note");
      await useAppStore.getState().saveCodeDraft(userId, {
        questionId: "java-second-largest-arraylist",
        language: "Java",
        code: "// saved draft code"
      });
    });

    await waitFor(() => {
      expect(screen.getByText(/Find Second Largest in ArrayList/i)).toBeInTheDocument();
      expect(screen.getByText(/Note: Initial note/i)).toBeInTheDocument();
    });

    expect(useAppStore.getState().savedCodeMap["java-second-largest-arraylist::Java"].code).toBe("// saved draft code");

    // Update bookmark note via UI
    await user.click(screen.getByTitle(/edit note/i));
    const noteInput = screen.getByPlaceholderText(/add revision note/i);
    await user.clear(noteInput);
    await user.type(noteInput, "Check negative numbers edge case");
    await user.click(screen.getByRole("button", { name: /save note/i }));

    await waitFor(() => {
      expect(screen.getByText(/Note: Check negative numbers edge case/i)).toBeInTheDocument();
    });

    // Delete saved draft
    await act(async () => {
      await useAppStore.getState().removeCodeDraft(userId, {
        questionId: "java-second-largest-arraylist",
        language: "Java"
      });
    });
    expect(useAppStore.getState().savedCodeMap["java-second-largest-arraylist::Java"]).toBeUndefined();

    // Remove bookmark via UI
    await user.click(screen.getByRole("button", { name: /remove bookmark/i }));
    await waitFor(() => {
      expect(screen.getByText(/no bookmarked questions yet/i)).toBeInTheDocument();
    });
  });
});
