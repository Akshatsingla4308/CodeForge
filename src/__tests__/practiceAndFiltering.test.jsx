import React from "react";
import { render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { MemoryRouter, Routes, Route } from "react-router-dom";
import { AuthProvider } from "../context/AuthContext";
import { PracticeLanguagesPage } from "../components/PracticeLanguagesPage";
import { PracticeTopicsPage } from "../components/PracticeTopicsPage";
import { PUBLIC_QUESTIONS } from "../data/publicQuestions";
import { LANGUAGES, TOPICS } from "../data/curriculum";

describe("Language Selection, Topic Filtering, Search & Difficulty Sorting", () => {
  jest.setTimeout(15000);

  beforeEach(() => {
    localStorage.clear();
  });

  test("1. Language selection displays Java (12 topics) and navigates to Java topics", async () => {
    const user = userEvent.setup();
    render(
      <MemoryRouter initialEntries={["/practice"]}>
        <AuthProvider>
          <Routes>
            <Route
              path="/practice"
              element={
                <PracticeLanguagesPage
                  questions={PUBLIC_QUESTIONS}
                  languages={LANGUAGES}
                  topics={TOPICS}
                />
              }
            />
            <Route
              path="/practice/:language"
              element={
                <PracticeTopicsPage
                  questions={PUBLIC_QUESTIONS}
                  languages={LANGUAGES}
                  topics={TOPICS}
                />
              }
            />
          </Routes>
        </AuthProvider>
      </MemoryRouter>
    );

    expect(screen.getByText(/12 topics/i)).toBeInTheDocument();
    await user.click(screen.getByText(/explore java topics/i));

    expect(screen.getByRole("heading", { name: /java topics/i })).toBeInTheDocument();
    expect(screen.getByRole("button", { name: /Lists/i })).toBeInTheDocument();
  });

  test("2. Topic selection, debounced search, and difficulty sorting filter questions accurately", async () => {
    const user = userEvent.setup();
    render(
      <MemoryRouter initialEntries={["/practice/java"]}>
        <AuthProvider>
          <Routes>
            <Route
              path="/practice/:language"
              element={
                <PracticeTopicsPage
                  questions={PUBLIC_QUESTIONS}
                  languages={LANGUAGES}
                  topics={TOPICS}
                />
              }
            />
            <Route
              path="/practice/:language/:topic"
              element={
                <PracticeTopicsPage
                  questions={PUBLIC_QUESTIONS}
                  languages={LANGUAGES}
                  topics={TOPICS}
                />
              }
            />
          </Routes>
        </AuthProvider>
      </MemoryRouter>
    );

    // Click Lists topic
    await user.click(screen.getByRole("button", { name: /^Lists/i }));
    expect(screen.getByText(/Find Second Largest in ArrayList/i)).toBeInTheDocument();
    expect(screen.getByText(/Rotate ArrayList by K Positions/i)).toBeInTheDocument();

    // Search for "Rotate" (debounced)
    const searchInput = screen.getByLabelText(/search topic problems/i);
    await user.type(searchInput, "Rotate");
    await waitFor(() => {
      expect(screen.getByText(/Rotate ArrayList by K Positions/i)).toBeInTheDocument();
      expect(screen.queryByText(/Find Second Largest in ArrayList/i)).not.toBeInTheDocument();
    });

    // Clear search and test difficulty sort Hard -> Easy within topic
    await user.clear(searchInput);
    const sortSelect = screen.getByLabelText(/sort problems/i);
    await user.selectOptions(sortSelect, "diff-desc");

    await waitFor(() => {
      const cells = screen.getAllByRole("cell");
      expect(cells.some((c) => /Longest Strictly Increasing Subsequence/i.test(c.textContent || ""))).toBe(true);
    });
  });
});
