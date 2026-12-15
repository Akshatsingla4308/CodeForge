import { create } from "zustand";
import {
  deleteSavedCodeDraft,
  fetchUserWorkspaceData,
  recordLocalOrRemoteSubmission,
  saveTestAttemptResult,
  toggleQuestionBookmark,
  upsertSavedCodeDraft
} from "../services/databaseService";

const draftKey = (questionId, language) => `${questionId}::${language}`;

export const useAppStore = create((set, get) => ({
  // UI Notifications
  toasts: [],
  addToast: (message, type = "info", durationMs = 3600) => {
    const id = `toast-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`;
    set((state) => ({
      toasts: [...state.toasts, { id, message, type }]
    }));
    if (durationMs > 0) {
      setTimeout(() => {
        get().removeToast(id);
      }, durationMs);
    }
  },
  removeToast: (id) =>
    set((state) => ({
      toasts: state.toasts.filter((t) => t.id !== id)
    })),

  // Preferences
  preferredLanguage: "Java",
  setPreferredLanguage: (lang) => set({ preferredLanguage: lang }),
  sidebarOpen: false,
  setSidebarOpen: (open) => set({ sidebarOpen: open }),

  // User Workspace Data (persisted via Supabase or Local Preview)
  workspaceLoading: false,
  _loadedUserId: null,
  _inflightUserId: null,
  _inflightPromise: null,
  submissions: [],
  bookmarks: [],
  savedCodeMap: {},
  testAttempts: [],

  loadWorkspaceData: async (userId, { force = false } = {}) => {
    if (!userId) {
      set({
        submissions: [],
        bookmarks: [],
        savedCodeMap: {},
        testAttempts: [],
        workspaceLoading: false,
        _loadedUserId: null,
        _inflightUserId: null,
        _inflightPromise: null
      });
      return;
    }

    const state = get();
    if (!force && state._inflightUserId === userId && state._inflightPromise) {
      return state._inflightPromise;
    }

    const job = (async () => {
      set({ workspaceLoading: true, _inflightUserId: userId });
      try {
        const data = await fetchUserWorkspaceData(userId);
        const savedMap = (data.savedCode || []).reduce((acc, item) => {
          acc[draftKey(item.questionId, item.language)] = item;
          return acc;
        }, {});
        set({
          submissions: data.submissions || [],
          bookmarks: data.bookmarks || [],
          savedCodeMap: savedMap,
          testAttempts: data.testAttempts || [],
          workspaceLoading: false,
          _loadedUserId: userId,
          _inflightUserId: null,
          _inflightPromise: null
        });
      } catch {
        set({
          workspaceLoading: false,
          _inflightUserId: null,
          _inflightPromise: null
        });
      }
    })();

    set({ _inflightPromise: job });
    return job;
  },

  clearWorkspaceData: () =>
    set({
      submissions: [],
      bookmarks: [],
      savedCodeMap: {},
      testAttempts: []
    }),

  recordSubmission: async (userId, submission) => {
    const saved = await recordLocalOrRemoteSubmission(userId, submission);
    set((state) => ({
      submissions: [saved, ...state.submissions]
    }));
    return saved;
  },

  saveCodeDraft: async (userId, { questionId, language, code }) => {
    const saved = await upsertSavedCodeDraft(userId, { questionId, language, code });
    set((state) => ({
      savedCodeMap: {
        ...state.savedCodeMap,
        [draftKey(questionId, language)]: saved
      }
    }));
    return saved;
  },

  removeCodeDraft: async (userId, { questionId, language }) => {
    await deleteSavedCodeDraft(userId, { questionId, language });
    set((state) => {
      const next = { ...state.savedCodeMap };
      delete next[draftKey(questionId, language)];
      return { savedCodeMap: next };
    });
  },

  toggleBookmark: async (userId, questionId, note = "") => {
    const existing = get().bookmarks.some((b) => b.questionId === questionId);
    const res = await toggleQuestionBookmark(userId, {
      questionId,
      note,
      shouldRemove: existing
    });
    if (res.removed) {
      set((state) => ({
        bookmarks: state.bookmarks.filter((b) => b.questionId !== questionId)
      }));
      get().addToast("Removed question from bookmarks", "info");
      return false;
    }
    set((state) => ({
      bookmarks: [res.bookmark, ...state.bookmarks.filter((b) => b.questionId !== questionId)]
    }));
    get().addToast("Question bookmarked for revision", "success");
    return true;
  },

  updateBookmarkNote: async (userId, questionId, note) => {
    const res = await toggleQuestionBookmark(userId, {
      questionId,
      note,
      shouldRemove: false
    });
    if (res.bookmark) {
      set((state) => ({
        bookmarks: state.bookmarks.map((b) =>
          b.questionId === questionId ? res.bookmark : b
        )
      }));
      get().addToast("Bookmark note updated", "success");
    }
  },

  recordTestAttempt: async (userId, attempt) => {
    const saved = await saveTestAttemptResult(userId, attempt);
    set((state) => ({
      testAttempts: [saved, ...state.testAttempts]
    }));
    return saved;
  }
}));
