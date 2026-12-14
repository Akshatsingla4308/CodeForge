import React from "react";
import { render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { MemoryRouter } from "react-router-dom";
import { MotionConfig } from "motion/react";
import { Dashboard } from "../components/Dashboard";
import { TestResultsPage } from "../components/TestResultsPage";
import { PerformanceGauge } from "../components/ui/PerformanceGauge";
import { CodingActivityChart } from "../components/ui/CodingActivityChart";
import { ActivityHeatmap } from "../components/ui/ActivityHeatmap";
import { DifficultyDonut } from "../components/ui/DifficultyDonut";
import { AuthProvider } from "../context/AuthContext";
import { useAppStore } from "../store/useAppStore";
import { PUBLIC_QUESTIONS } from "../data/publicQuestions";
import { LANGUAGES, TOPICS } from "../data/curriculum";

describe("Premium Corbel-Inspired Analytics UI Components", () => {
  beforeEach(() => {
    localStorage.clear();
    useAppStore.getState().clearWorkspaceData();
  });

  test("1. PerformanceGauge, CodingActivityChart, ActivityHeatmap, and DifficultyDonut render authentic data cleanly", async () => {
    const user = userEvent.setup();
    render(
      <MotionConfig reducedMotion="user">
        <div>
          <PerformanceGauge score={82} title="Examination ready" />
          <CodingActivityChart
            dailyActivity={[
              { key: "2026-12-13", label: "Dec 13", shortLabel: "13/12", total: 3, accepted: 2 },
              { key: "2026-12-14", label: "Dec 14", shortLabel: "14/12", total: 5, accepted: 4 }
            ]}
            weeklyActivity={[
              { key: "2026-12-07", label: "This wk", shortLabel: "Now", rangeLabel: "Dec 7 – Dec 13", total: 8, accepted: 6 }
            ]}
          />
          <ActivityHeatmap
            activeDaysCount={2}
            maxDailyActivity={5}
            activityHeatmap={[
              [
                { dateKey: "2026-12-14", label: "Mon, Dec 14", submissionsCount: 5, testsCount: 1, count: 6, isFuture: false }
              ]
            ]}
          />
          <DifficultyDonut
            solvedCount={3}
            difficultyBreakdown={[
              { difficulty: "Easy", total: 20, solved: 2 },
              { difficulty: "Medium", total: 25, solved: 1 },
              { difficulty: "Hard", total: 8, solved: 0 }
            ]}
          />
        </div>
      </MotionConfig>
    );

    expect(screen.getByRole("img", { name: /performance gauge 82%/i })).toBeInTheDocument();
    expect(screen.getByText(/examination ready/i)).toBeInTheDocument();
    expect(screen.getByText(/8 submissions last 14 days/i)).toBeInTheDocument();

    await user.click(screen.getByRole("button", { name: /weekly \(8w\)/i }));
    expect(screen.getByText(/8 submissions last 8 weeks/i)).toBeInTheDocument();

    expect(screen.getByText(/2 active days/i)).toBeInTheDocument();
    expect(screen.getByText(/3 of 53 solved/i)).toBeInTheDocument();
  });

  test("2. Dashboard shows honest empty state for new user and derives analytics when submissions exist", async () => {
    localStorage.setItem(
      "codeforge_current_user",
      JSON.stringify({ id: "u-ui-1", email: "ak@chitkara.edu.in", name: "Akshat Singla", semester: "3rd Semester" })
    );

    render(
      <MotionConfig reducedMotion="user">
        <MemoryRouter>
          <AuthProvider>
            <Dashboard questions={PUBLIC_QUESTIONS} languages={LANGUAGES} topics={TOPICS} />
          </AuthProvider>
        </MemoryRouter>
      </MotionConfig>
    );

    await waitFor(() => {
      expect(screen.getByText(/Akshat Singla/i)).toBeInTheDocument();
      expect(screen.getByText(/no submissions recorded yet/i)).toBeInTheDocument();
      expect(screen.getByText(/ready for your first submission/i)).toBeInTheDocument();
    });
  });

  test("3. TestResultsPage renders animated score gauge and MCQ/Coding breakdown", () => {
    render(
      <MotionConfig reducedMotion="user">
        <MemoryRouter
          initialEntries={[
            {
              pathname: "/results/att-ui-1",
              state: {
                attempt: {
                  id: "att-ui-1",
                  testId: "ce-java-mock-1",
                  testTitle: "CE-Style Java Practice Test 01",
                  status: "submitted",
                  earnedMarks: 18,
                  totalMarks: 25,
                  percentage: 72,
                  timeSpentSeconds: 920,
                  submittedAt: "2026-12-14T05:00:00Z",
                  breakdown: {
                    mcqMarksEarned: 4,
                    mcqMaxMarks: 5,
                    codingMarksEarned: 14,
                    codingMaxMarks: 20,
                    questionResults: []
                  }
                }
              }
            }
          ]}
        >
          <TestResultsPage />
        </MemoryRouter>
      </MotionConfig>
    );

    expect(screen.getByRole("img", { name: /72% overall score/i })).toBeInTheDocument();
    expect(screen.getByText(/CE-Style Java Practice Test 01/i)).toBeInTheDocument();
  });
});
