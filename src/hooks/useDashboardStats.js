import { useMemo } from "react";
import { LANGUAGES, TOPICS } from "../data/curriculum";

/**
 * Derives authentic student analytics strictly from persisted submissions,
 * test attempts, bookmarks, and the question catalog using ES6+ reduce/filter/map.
 */
export function useDashboardStats({
  questions = [],
  submissions = [],
  testAttempts = [],
  bookmarks = [],
  topics = TOPICS,
  languages = LANGUAGES
}) {
  return useMemo(() => {
    const safeQuestions = Array.isArray(questions) ? questions : [];
    const safeSubmissions = Array.isArray(submissions) ? submissions : [];
    const safeAttempts = Array.isArray(testAttempts) ? testAttempts : [];
    const safeBookmarks = Array.isArray(bookmarks) ? bookmarks : [];

    // Aggregate per-question solved / attempted sets using reduce()
    const questionStatusMap = safeSubmissions.reduce((acc, sub) => {
      if (!sub?.questionId) return acc;
      if (!acc[sub.questionId]) {
        acc[sub.questionId] = { attempted: true, solved: false };
      }
      if (sub.passed) {
        acc[sub.questionId].solved = true;
      }
      return acc;
    }, {});

    const solvedQuestionIds = Object.keys(questionStatusMap).filter(
      (id) => questionStatusMap[id].solved
    );
    const attemptedQuestionIds = Object.keys(questionStatusMap);

    const totalSubmissions = safeSubmissions.length;
    const successfulSubmissions = safeSubmissions.reduce(
      (count, s) => (s.passed ? count + 1 : count),
      0
    );
    const accuracyPercentage =
      totalSubmissions > 0
        ? Math.round((successfulSubmissions / totalSubmissions) * 100)
        : 0;

    // Topic-wise mastery for topics that have questions
    const topicStats = topics
      .map((topic) => {
        const topicQuestions = safeQuestions.filter((q) => q.topicId === topic.id);
        const solvedInTopic = topicQuestions.filter((q) =>
          solvedQuestionIds.includes(q.id)
        ).length;
        return {
          ...topic,
          totalQuestions: topicQuestions.length,
          solvedQuestions: solvedInTopic,
          progressPct:
            topicQuestions.length > 0
              ? Math.round((solvedInTopic / topicQuestions.length) * 100)
              : 0
        };
      })
      .filter((t) => t.totalQuestions > 0);

    // Language-wise progress
    const languageStats = languages.map((lang) => {
      const langQuestions = safeQuestions.filter(
        (q) =>
          q.languageId === lang.id ||
          (q.starterCodes && Object.prototype.hasOwnProperty.call(q.starterCodes, lang.name))
      );
      const solvedInLang = langQuestions.filter((q) =>
        solvedQuestionIds.includes(q.id)
      ).length;
      const submissionsInLang = safeSubmissions.filter(
        (s) => s.language?.toLowerCase() === lang.name.toLowerCase()
      ).length;
      return {
        ...lang,
        totalQuestions: langQuestions.length,
        solvedQuestions: solvedInLang,
        submissionsCount: submissionsInLang,
        progressPct:
          langQuestions.length > 0
            ? Math.round((solvedInLang / langQuestions.length) * 100)
            : 0
      };
    });

    const inProgressQuestions = safeQuestions.filter(
      (q) =>
        attemptedQuestionIds.includes(q.id) && !solvedQuestionIds.includes(q.id)
    );

    const continuePracticingQuestions = (
      inProgressQuestions.length > 0
        ? inProgressQuestions
        : safeQuestions.filter((q) => !solvedQuestionIds.includes(q.id))
    ).slice(0, 5);

    const recentActivity = [...safeSubmissions]
      .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime())
      .slice(0, 8);

    const averageTestScorePct =
      safeAttempts.length > 0
        ? Math.round(
            safeAttempts.reduce((sum, t) => sum + Number(t.percentage || 0), 0) /
              safeAttempts.length
          )
        : 0;

    return {
      totalQuestions: safeQuestions.length,
      solvedCount: solvedQuestionIds.length,
      attemptedCount: attemptedQuestionIds.length,
      totalSubmissions,
      successfulSubmissions,
      accuracyPercentage,
      solvedQuestionIds,
      attemptedQuestionIds,
      topicStats,
      languageStats,
      inProgressQuestions,
      continuePracticingQuestions,
      recentActivity,
      completedTestsCount: safeAttempts.length,
      averageTestScorePct,
      bookmarksCount: safeBookmarks.length
    };
  }, [questions, submissions, testAttempts, bookmarks, topics, languages]);
}
