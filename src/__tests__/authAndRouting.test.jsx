import React from "react";
import { render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { MemoryRouter, Routes, Route } from "react-router-dom";
import { AuthProvider } from "../context/AuthContext";
import { ProtectedRoute } from "../components/ProtectedRoute";
import { SignIn } from "../components/SignIn";

describe("Authentication Form Validation & Protected Routes", () => {
  beforeEach(() => {
    localStorage.clear();
  });

  test("1. SignIn form validates invalid email and short password before calling login", async () => {
    const user = userEvent.setup();
    render(
      <MemoryRouter initialEntries={["/login"]}>
        <AuthProvider>
          <Routes>
            <Route path="/login" element={<SignIn />} />
            <Route path="/dashboard" element={<div>Dashboard Page</div>} />
          </Routes>
        </AuthProvider>
      </MemoryRouter>
    );

    const emailInput = screen.getByLabelText(/email address/i);
    const passwordInput = screen.getByLabelText(/password/i);
    const submitBtn = screen.getByRole("button", { name: /sign in/i });

    await user.type(emailInput, "not-an-email");
    await user.type(passwordInput, "123");
    await user.click(submitBtn);

    expect(screen.getByText(/enter a valid email address/i)).toBeInTheDocument();
    expect(screen.getByText(/password must be at least 6 characters/i)).toBeInTheDocument();
  });

  test("2. Student registration and sign in navigate cleanly to protected dashboard", async () => {
    const user = userEvent.setup();
    localStorage.setItem(
      "codeforge_accounts",
      JSON.stringify([
        {
          id: "u-test-1",
          name: "Test Student",
          email: "student@chitkara.edu.in",
          passwordHash: btoa("cf_preview_salt_Secret123"),
          role: "student",
          createdAt: "2026-12-13"
        }
      ])
    );

    render(
      <MemoryRouter initialEntries={["/login"]}>
        <AuthProvider>
          <Routes>
            <Route path="/login" element={<SignIn />} />
            <Route
              path="/dashboard"
              element={
                <ProtectedRoute>
                  <div>Protected Student Dashboard</div>
                </ProtectedRoute>
              }
            />
          </Routes>
        </AuthProvider>
      </MemoryRouter>
    );

    await user.type(screen.getByLabelText(/email address/i), "student@chitkara.edu.in");
    await user.type(screen.getByLabelText(/password/i), "Secret123");
    await user.click(screen.getByRole("button", { name: /^sign in$/i }));

    await waitFor(() => {
      expect(screen.getByText(/protected student dashboard/i)).toBeInTheDocument();
    });
  });

  test("3. ProtectedRoute redirects unauthenticated users to /login", () => {
    render(
      <MemoryRouter initialEntries={["/practice/java"]}>
        <AuthProvider>
          <Routes>
            <Route path="/login" element={<div>Login Gate Screen</div>} />
            <Route
              path="/practice/java"
              element={
                <ProtectedRoute>
                  <div>Secret Practice Content</div>
                </ProtectedRoute>
              }
            />
          </Routes>
        </AuthProvider>
      </MemoryRouter>
    );

    expect(screen.getByText(/login gate screen/i)).toBeInTheDocument();
    expect(screen.queryByText(/secret practice content/i)).not.toBeInTheDocument();
  });
});
