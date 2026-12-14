import React from "react";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { MemoryRouter, Routes, Route } from "react-router-dom";
import { AuthProvider } from "../context/AuthContext";
import { LandingPage } from "../components/LandingPage";
import { SignIn } from "../components/SignIn";
import { CommandMenu } from "../components/ui/CommandMenu";
import { Tooltip } from "../components/ui/Tooltip";
import { PUBLIC_QUESTIONS } from "../data/publicQuestions";
import { LANGUAGES, TOPICS } from "../data/curriculum";

describe("Redesigned Design System & Student UX", () => {
  beforeEach(() => {
    localStorage.clear();
  });

  test("1. LandingPage presents student-centric copy and interactive language preview tabs", async () => {
    const user = userEvent.setup();
    render(
      <MemoryRouter>
        <AuthProvider>
          <LandingPage questions={PUBLIC_QUESTIONS} />
        </AuthProvider>
      </MemoryRouter>
    );

    expect(screen.getByText(/Practice smarter\./i)).toBeInTheDocument();
    expect(screen.getByText(/Code with confidence\./i)).toBeInTheDocument();
    expect(screen.getByLabelText(/interactive preview/i)).toBeInTheDocument();

    // Ensure technical implementation jargon is not shown on the landing page
    expect(screen.queryByText(/Supabase Live/i)).not.toBeInTheDocument();
    expect(screen.queryByText(/Judge0 Ready/i)).not.toBeInTheDocument();
    expect(screen.queryByText(/server-reconstructed/i)).not.toBeInTheDocument();

    // Switch preview tabs
    await user.click(screen.getByRole("tab", { name: /solution\.py/i }));
    expect(screen.getByText(/def rotate_list/i)).toBeInTheDocument();
  });

  test("2. SignIn password visibility toggle switches input type cleanly", async () => {
    const user = userEvent.setup();
    render(
      <MemoryRouter initialEntries={["/login"]}>
        <AuthProvider>
          <SignIn />
        </AuthProvider>
      </MemoryRouter>
    );

    const pwdInput = screen.getByLabelText(/password/i);
    expect(pwdInput).toHaveAttribute("type", "password");

    await user.click(screen.getByRole("button", { name: /show characters/i }));
    expect(pwdInput).toHaveAttribute("type", "text");

    await user.click(screen.getByRole("button", { name: /hide characters/i }));
    expect(pwdInput).toHaveAttribute("type", "password");
  });

  test("3. CommandMenu filters problems/topics and navigates on selection", async () => {
    const user = userEvent.setup();
    const handleClose = jest.fn();

    render(
      <MemoryRouter initialEntries={["/dashboard"]}>
        <Routes>
          <Route
            path="/dashboard"
            element={
              <CommandMenu
                isOpen={true}
                onClose={handleClose}
                questions={PUBLIC_QUESTIONS}
                languages={LANGUAGES}
                topics={TOPICS}
              />
            }
          />
          <Route path="/problem/:questionId" element={<div>Problem Editor Route</div>} />
        </Routes>
      </MemoryRouter>
    );

    const searchInput = screen.getByPlaceholderText(/jump to problem, topic, language, or page/i);
    await user.type(searchInput, "Valid Parentheses");

    const option = await screen.findByRole("option", { name: /valid parentheses/i });
    await user.click(option);

    expect(handleClose).toHaveBeenCalled();
    expect(screen.getByText(/problem editor route/i)).toBeInTheDocument();
  });

  test("4. Tooltip reveals explanatory message on hover/focus", async () => {
    const user = userEvent.setup();
    render(
      <Tooltip content="Main method handles input automatically.">
        <button type="button">Help</button>
      </Tooltip>
    );

    const trigger = screen.getByRole("button", { name: /help/i });
    await user.hover(trigger);
    expect(screen.getByRole("tooltip")).toHaveTextContent(/main method handles input automatically/i);
  });
});
