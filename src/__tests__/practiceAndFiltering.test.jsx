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

  test("1. Language selection displays Java (32 topics) and navigates to Java topics", async () => {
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

    expect(screen.getByText(/32 topics/i)).toBeInTheDocument();
    await user.click(screen.getByText(/explore java topics/i));

    expect(screen.getByText(/java topics & challenges/i)).toBeInTheDocument();
    expect(screen.getByText(/19\. ArrayList/i)).toBeInTheDocument();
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

    // Click ArrayList topic
    await user.click(screen.getByRole("button", { name: /19\. ArrayList/i }));
    expect(screen.getByText(/Find Second Largest in ArrayList/i)).toBeInTheDocument();
    expect(screen.getByText(/Rotate ArrayList by K Positions/i)).toBeInTheDocument();

    // Search for "Rotate" (debounced)
    const searchInput = screen.getByLabelText(/search topic questions/i);
    await user.type(searchInput, "Rotate");
    await waitFor(() => {
      expect(screen.getByText(/Rotate ArrayList by K Positions/i)).toBeInTheDocument();
      expect(screen.queryByText(/Find Second Largest in ArrayList/i)).not.toBeInTheDocument();
    });

    // Clear search and test difficulty sort Hard -> Easy across all topics
    await user.clear(searchInput);
    await user.click(screen.getByRole("button", { name: /all java topics/i }));
    const sortSelect = screen.getByLabelText(/sort questions/i);
    await user.selectOptions(sortSelect, "diff-desc");

    await waitFor(() => {
      const headings = screen.getAllByRole("heading", { level: 3 });
      expect(headings[0]).toHaveTextContent(/Maximum in Every Window of Size K/i);
    });
  });
});
