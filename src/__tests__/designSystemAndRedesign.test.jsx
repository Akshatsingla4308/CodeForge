import React from "react";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { MemoryRouter, Routes, Route } from "react-router-dom";
import { AuthProvider } from "../context/AuthContext";
import { LandingPage } from "../components/LandingPage";
import { SignIn } from "../components/SignIn";
import { SignUp } from "../components/SignUp";
import { CommandMenu } from "../components/ui/CommandMenu";
import { Tooltip } from "../components/ui/Tooltip";
import { ConfirmModal } from "../components/ui/ConfirmModal";
import { DropdownMenu } from "../components/ui/DropdownMenu";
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

  test("5. SignUp Semester select updates value and eye toggles work without prior focus", async () => {
    const user = userEvent.setup();
    render(
      <MemoryRouter initialEntries={["/register"]}>
        <AuthProvider>
          <SignUp />
        </AuthProvider>
      </MemoryRouter>
    );

    const semSelect = screen.getByLabelText(/semester/i);
    expect(semSelect).toHaveValue("3rd Semester");
    await user.selectOptions(semSelect, "5th Semester");
    expect(semSelect).toHaveValue("5th Semester");

    const toggleButtons = screen.getAllByRole("button", { name: /show characters/i });
    expect(toggleButtons).toHaveLength(2);
    const pwdInput = screen.getByLabelText(/^password$/i);
    const confirmInput = screen.getByLabelText(/confirm password/i);

    await user.click(toggleButtons[0]);
    expect(pwdInput).toHaveAttribute("type", "text");
    await user.click(toggleButtons[1]);
    expect(confirmInput).toHaveAttribute("type", "text");
  });

  test("6. Radix-backed ConfirmModal handles confirm, cancel, and Escape dismissal", async () => {
    const user = userEvent.setup();
    const onConfirm = jest.fn();
    const onCancel = jest.fn();

    render(
      <ConfirmModal
        isOpen={true}
        title="Reset starter code?"
        message="This discards your current edits."
        confirmLabel="Reset"
        cancelLabel="Keep editing"
        variant="danger"
        onConfirm={onConfirm}
        onCancel={onCancel}
      />
    );

    expect(screen.getByRole("dialog")).toBeInTheDocument();
    expect(screen.getByText(/Reset starter code\?/i)).toBeInTheDocument();
    await user.click(screen.getByRole("button", { name: /^Reset$/i }));
    expect(onConfirm).toHaveBeenCalledTimes(1);

    await user.keyboard("{Escape}");
    expect(onCancel).toHaveBeenCalled();
  });

  test("7. DropdownMenu supports ArrowDown keyboard focus and Escape dismissal", async () => {
    const user = userEvent.setup();
    render(
      <DropdownMenu
        trigger={({ open, toggle }) => (
          <button type="button" aria-expanded={open} onClick={toggle}>
            Account Menu
          </button>
        )}
      >
        {({ close }) => (
          <>
            <button type="button" role="menuitem" onClick={close}>
              Dashboard
            </button>
            <button type="button" role="menuitem" onClick={close}>
              Profile
            </button>
          </>
        )}
      </DropdownMenu>
    );

    await user.click(screen.getByRole("button", { name: /account menu/i }));
    const items = screen.getAllByRole("menuitem");
    expect(items).toHaveLength(2);

    await user.keyboard("{ArrowDown}");
    expect(items[0]).toHaveFocus();
    await user.keyboard("{ArrowDown}");
    expect(items[1]).toHaveFocus();
    await user.keyboard("{Escape}");
    expect(screen.queryByRole("menu")).not.toBeInTheDocument();
  });
});
