import React, { useState, useEffect, useCallback } from "react";
import { supabase, isSupabaseConfigured } from "../lib/supabaseClient";
import { useAppStore } from "../store/useAppStore";
import { AuthContext } from "./authContextInstance";

function hashLocalPreviewPassword(pwd) {
  try {
    return btoa("cf_preview_salt_" + pwd);
  } catch {
    return "cf_preview_" + pwd;
  }
}

function mapSupabaseUser(authUser, profile = null) {
  if (!authUser) return null;
  const meta = authUser.user_metadata || {};
  return {
    id: authUser.id,
    email: authUser.email,
    name: profile?.full_name || meta.full_name || authUser.email?.split("@")[0] || "Student",
    rollNumber: profile?.roll_number || meta.roll_number || "",
    semester: profile?.semester || meta.semester || "3rd Semester",
    university: profile?.university || "Chitkara University",
    role: profile?.role || "student",
    preferredLanguage: profile?.preferred_language || "Java",
    createdAt: (profile?.created_at || authUser.created_at || new Date().toISOString()).split("T")[0]
  };
}

export const AuthProvider = ({ children }) => {
  const loadWorkspaceData = useAppStore((s) => s.loadWorkspaceData);
  const clearWorkspaceData = useAppStore((s) => s.clearWorkspaceData);
  const submissions = useAppStore((s) => s.submissions);
  const recordSubmission = useAppStore((s) => s.recordSubmission);

  const [authLoading, setAuthLoading] = useState(isSupabaseConfigured);
  const [user, setUser] = useState(() => {
    if (isSupabaseConfigured) return null;
    try {
      const savedUser = localStorage.getItem("codeforge_current_user");
      return savedUser ? JSON.parse(savedUser) : null;
    } catch {
      return null;
    }
  });

  // Hydrate Supabase Auth session & subscribe to auth state changes
  useEffect(() => {
    if (!isSupabaseConfigured || !supabase) {
      return undefined;
    }

    let mounted = true;

    async function hydrateSession() {
      try {
        const { data } = await supabase.auth.getSession();
        const sessionUser = data?.session?.user;
        if (sessionUser && mounted) {
          const { data: profile } = await supabase
            .from("profiles")
            .select("*")
            .eq("id", sessionUser.id)
            .maybeSingle();
          const mapped = mapSupabaseUser(sessionUser, profile);
          setUser(mapped);
          await loadWorkspaceData(mapped.id);
        }
      } finally {
        if (mounted) setAuthLoading(false);
      }
    }

    hydrateSession();

    const { data: subscription } = supabase.auth.onAuthStateChange(async (_event, session) => {
      if (!mounted) return;
      if (session?.user) {
        const { data: profile } = await supabase
          .from("profiles")
          .select("*")
          .eq("id", session.user.id)
          .maybeSingle();
        const mapped = mapSupabaseUser(session.user, profile);
        setUser(mapped);
        await loadWorkspaceData(mapped.id);
      } else {
        setUser(null);
        clearWorkspaceData();
      }
      setAuthLoading(false);
    });

    return () => {
      mounted = false;
      subscription?.subscription?.unsubscribe();
    };
  }, [loadWorkspaceData, clearWorkspaceData]);

  // Load workspace data when local preview user changes
  useEffect(() => {
    if (!isSupabaseConfigured) {
      if (user?.id) {
        loadWorkspaceData(user.id);
      } else {
        clearWorkspaceData();
      }
    }
  }, [user?.id, loadWorkspaceData, clearWorkspaceData]);

  const login = useCallback(async (email, password) => {
    const cleanEmail = (email || "").trim().toLowerCase();
    const cleanPass = (password || "").trim();

    if (!cleanEmail || !cleanPass) {
      return { success: false, message: "Please provide both email and password." };
    }

    if (isSupabaseConfigured && supabase) {
      const { data, error } = await supabase.auth.signInWithPassword({
        email: cleanEmail,
        password: cleanPass
      });
      if (error) {
        return { success: false, message: error.message || "Invalid email or password." };
      }
      const { data: profile } = await supabase
        .from("profiles")
        .select("*")
        .eq("id", data.user.id)
        .maybeSingle();
      const mapped = mapSupabaseUser(data.user, profile);
      setUser(mapped);
      await loadWorkspaceData(mapped.id);
      return { success: true };
    }

    // Local Evaluation Preview mode (browser-scoped accounts created via /register)
    try {
      const savedAccounts = localStorage.getItem("codeforge_accounts");
      const accounts = savedAccounts ? JSON.parse(savedAccounts) : [];
      const enteredHash = hashLocalPreviewPassword(cleanPass);

      const found = accounts.find(
        (acc) => acc.email?.toLowerCase() === cleanEmail && acc.passwordHash === enteredHash
      );
      if (found) {
        const loggedUser = {
          id: found.id,
          name: found.name,
          email: found.email,
          rollNumber: found.rollNumber || "",
          semester: found.semester || "3rd Semester",
          university: found.university || "Chitkara University",
          role: found.role || "student",
          createdAt: found.createdAt || new Date().toISOString().split("T")[0]
        };
        setUser(loggedUser);
        localStorage.setItem("codeforge_current_user", JSON.stringify(loggedUser));
        return { success: true };
      }

      return {
        success: false,
        message: "Invalid email or password. Please verify your credentials or create an account."
      };
    } catch (err) {
      return { success: false, message: `Authentication error: ${err.message}` };
    }
  }, [loadWorkspaceData]);

  const signup = useCallback(async ({ name, email, password, rollNumber = "", semester = "3rd Semester" }) => {
    const cleanName = (name || "").trim();
    const cleanEmail = (email || "").trim().toLowerCase();
    const cleanPass = (password || "").trim();

    if (isSupabaseConfigured && supabase) {
      const { data, error } = await supabase.auth.signUp({
        email: cleanEmail,
        password: cleanPass,
        options: {
          data: {
            full_name: cleanName,
            roll_number: rollNumber.trim(),
            semester
          },
          emailRedirectTo: `${window.location.origin}/dashboard`
        }
      });
      if (error) {
        return { success: false, message: error.message || "Registration failed." };
      }
      if (!data.session) {
        return {
          success: true,
          requiresEmailConfirmation: true,
          message: "Account created! Please check your email and confirm your address before signing in."
        };
      }
      const mapped = mapSupabaseUser(data.user);
      setUser(mapped);
      await loadWorkspaceData(mapped.id);
      return { success: true };
    }

    try {
      const savedAccounts = localStorage.getItem("codeforge_accounts");
      const accounts = savedAccounts ? JSON.parse(savedAccounts) : [];
      if (accounts.some((acc) => acc.email?.toLowerCase() === cleanEmail)) {
        return { success: false, message: "An account with this email already exists." };
      }

      const newAccount = {
        id: "user-" + Date.now(),
        name: cleanName,
        email: cleanEmail,
        passwordHash: hashLocalPreviewPassword(cleanPass),
        rollNumber: rollNumber.trim(),
        semester,
        university: "Chitkara University",
        role: "student",
        createdAt: new Date().toISOString().split("T")[0]
      };
      accounts.push(newAccount);
      localStorage.setItem("codeforge_accounts", JSON.stringify(accounts));

      const loggedUser = {
        id: newAccount.id,
        name: newAccount.name,
        email: newAccount.email,
        rollNumber: newAccount.rollNumber,
        semester: newAccount.semester,
        university: newAccount.university,
        role: newAccount.role,
        createdAt: newAccount.createdAt
      };
      setUser(loggedUser);
      localStorage.setItem("codeforge_current_user", JSON.stringify(loggedUser));
      return { success: true };
    } catch (err) {
      return { success: false, message: `Signup error: ${err.message}` };
    }
  }, [loadWorkspaceData]);

  const logout = useCallback(async () => {
    if (isSupabaseConfigured && supabase) {
      await supabase.auth.signOut({ scope: "local" });
    } else {
      localStorage.removeItem("codeforge_current_user");
    }
    setUser(null);
    clearWorkspaceData();
  }, [clearWorkspaceData]);

  const updateProfile = useCallback(async (updates) => {
    if (!user) return { success: false };
    const nextName = (typeof updates === "string" ? updates : updates?.name || user.name).trim();
    const nextRoll = typeof updates === "object" && updates?.rollNumber !== undefined
      ? updates.rollNumber.trim()
      : user.rollNumber || "";
    const nextSem = typeof updates === "object" && updates?.semester
      ? updates.semester
      : user.semester || "3rd Semester";

    if (!nextName) return { success: false, message: "Name cannot be empty." };

    if (isSupabaseConfigured && supabase) {
      const { error } = await supabase
        .from("profiles")
        .update({
          full_name: nextName,
          roll_number: nextRoll,
          semester: nextSem
        })
        .eq("id", user.id);
      if (error) return { success: false, message: error.message };
    } else {
      try {
        const savedAccounts = localStorage.getItem("codeforge_accounts");
        if (savedAccounts) {
          const accounts = JSON.parse(savedAccounts);
          const updatedAcc = accounts.map((acc) =>
            acc.email?.toLowerCase() === user.email?.toLowerCase()
              ? { ...acc, name: nextName, rollNumber: nextRoll, semester: nextSem }
              : acc
          );
          localStorage.setItem("codeforge_accounts", JSON.stringify(updatedAcc));
        }
      } catch {
        // Ignore storage error
      }
    }

    const updatedUser = { ...user, name: nextName, rollNumber: nextRoll, semester: nextSem };
    setUser(updatedUser);
    if (!isSupabaseConfigured) {
      localStorage.setItem("codeforge_current_user", JSON.stringify(updatedUser));
    }
    return { success: true };
  }, [user]);

  const userProgress = {
    attemptedQuestions: [...new Set(submissions.map((s) => s.questionId))],
    solvedQuestions: [...new Set(submissions.filter((s) => s.passed).map((s) => s.questionId))],
    preferredLanguage: user?.preferredLanguage || "Java",
    activity: submissions.slice(0, 15).map((s) => ({
      id: s.id,
      questionId: s.questionId,
      questionTitle: s.questionTitle || s.questionId,
      language: s.language,
      passed: s.passed,
      statusText: s.status,
      timestamp: new Date(s.createdAt).toLocaleString([], {
        month: "short",
        day: "numeric",
        hour: "2-digit",
        minute: "2-digit"
      })
    }))
  };

  const recordQuestionAttempt = useCallback(
    async ({ questionId, questionTitle, language, passed, statusText, code = "", passedCount = 0, totalCount = 0, executionTimeMs = 0, results = [], persistedInSupabase = false }) => {
      if (!user) return;
      await recordSubmission(user.id, {
        questionId,
        questionTitle,
        language,
        submittedCode: code,
        passed,
        status: statusText || (passed ? "Accepted" : "Wrong Answer"),
        passedCount,
        totalCount,
        executionTimeMs,
        results,
        persistedInSupabase
      });
    },
    [user, recordSubmission]
  );

  return (
    <AuthContext.Provider
      value={{
        user,
        authLoading,
        isSupabaseConfigured,
        backendMode: isSupabaseConfigured ? "supabase" : "local_preview",
        userProgress,
        login,
        signup,
        logout,
        updateProfile,
        recordQuestionAttempt
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};
