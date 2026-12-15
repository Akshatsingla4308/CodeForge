import { useMemo } from "react";
import { LANGUAGES, TOPICS } from "../data/curriculum";

function toLocalDateKey(dateInput) {
  const d = dateInput instanceof Date ? dateInput : new Date(dateInput);
  if (Number.isNaN(d.getTime())) return null;
  const yr = d.getFullYear();
  const mo = String(d.getMonth() + 1).padStart(2, "0");
  const dy = String(d.getDate()).padStart(2, "0");
  return `${yr}-${mo}-${dy}`;
}

function getMondayStart(date) {
  const d = new Date(date.getFullYear(), date.getMonth(), date.getDate());
  const day = d.getDay(); // 0=Sun..6=Sat
  const diff = day === 0 ? -6 : 1 - day;
  d.setDate(d.getDate() + diff);
  return d;
}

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

    const questionMap = Object.fromEntries(safeQuestions.map((q) => [q.id, q]));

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
    const solvedSet = new Set(solvedQuestionIds);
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

    // Difficulty breakdown (total published + solved count)
    const difficultyBreakdown = ["Easy", "Medium", "Hard"].map((difficulty) => {
      const qs = safeQuestions.filter((q) => q.difficulty === difficulty);
      const solved = qs.filter((q) => solvedSet.has(q.id)).length;
      return {
        difficulty,
        total: qs.length,
        solved,
        pct: qs.length > 0 ? Math.round((solved / qs.length) * 100) : 0
      };
    });

    // Topic-wise mastery for topics that have questions
    const topicStats = topics
      .map((topic) => {
        const topicQuestions = safeQuestions.filter((q) => q.topicId === topic.id);
        const solvedInTopic = topicQuestions.filter((q) => solvedSet.has(q.id)).length;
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
      const solvedInLang = langQuestions.filter((q) => solvedSet.has(q.id)).length;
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
        attemptedQuestionIds.includes(q.id) && !solvedSet.has(q.id)
    );

    const starterTopicPriority = {
      "java-fundamentals": 1,
      "java-functions-recursion": 2,
      "java-arrays": 3,
      "java-strings": 4,
      "java-oop": 5
    };
    const starterPool = [
      ...safeQuestions
        .filter((q) => !solvedSet.has(q.id) && q.languageId === "java" && q.difficulty === "Easy")
        .sort(
          (a, b) =>
            (starterTopicPriority[a.topicId] || 50) - (starterTopicPriority[b.topicId] || 50)
        ),
      ...safeQuestions.filter(
        (q) => !solvedSet.has(q.id) && (q.languageId !== "java" || q.difficulty !== "Easy")
      )
    ];
    const continuePracticingQuestions = (
      inProgressQuestions.length > 0 ? inProgressQuestions : starterPool
    ).slice(0, 5);

    const recentActivity = [...safeSubmissions]
      .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime())
      .slice(0, 8)
      .map((sub) => {
        const meta = questionMap[sub.questionId];
        return {
          ...sub,
          questionTitle: sub.questionTitle || meta?.title || sub.questionId,
          difficulty: sub.difficulty || meta?.difficulty || "Medium",
          topicName: meta?.topicName || ""
        };
      });

    // Aggregate daily & weekly activity strictly from real timestamps
    const subsByDay = safeSubmissions.reduce((acc, sub) => {
      const key = toLocalDateKey(sub.createdAt);
      if (!key) return acc;
      if (!acc[key]) acc[key] = { total: 0, accepted: 0 };
      acc[key].total += 1;
      if (sub.passed) acc[key].accepted += 1;
      return acc;
    }, {});

    const testsByDay = safeAttempts.reduce((acc, att) => {
      const key = toLocalDateKey(att.submittedAt || att.createdAt);
      if (!key) return acc;
      acc[key] = (acc[key] || 0) + 1;
      return acc;
    }, {});

    const now = new Date();
    const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());

    const dailyActivity = Array.from({ length: 14 }, (_, idx) => {
      const d = new Date(today);
      d.setDate(today.getDate() - (13 - idx));
      const key = toLocalDateKey(d);
      const counts = subsByDay[key] || { total: 0, accepted: 0 };
      return {
        key,
        label: d.toLocaleDateString("en-US", { month: "short", day: "numeric" }),
        shortLabel: `${d.getDate()}/${d.getMonth() + 1}`,
        total: counts.total,
        accepted: counts.accepted
      };
    });

    const currentMonday = getMondayStart(today);
    const weeklyActivity = Array.from({ length: 8 }, (_, idx) => {
      const start = new Date(currentMonday);
      start.setDate(currentMonday.getDate() - (7 - idx) * 7);
      let total = 0;
      let accepted = 0;
      for (let dOffset = 0; dOffset < 7; dOffset++) {
        const day = new Date(start);
        day.setDate(start.getDate() + dOffset);
        const counts = subsByDay[toLocalDateKey(day)];
        if (counts) {
          total += counts.total;
          accepted += counts.accepted;
        }
      }
      const end = new Date(start);
      end.setDate(start.getDate() + 6);
      const fmt = (dt) => dt.toLocaleDateString("en-US", { month: "short", day: "numeric" });
      return {
        key: toLocalDateKey(start),
        label: idx === 7 ? "This wk" : fmt(start),
        shortLabel: idx === 7 ? "Now" : `W${idx + 1}`,
        rangeLabel: `${fmt(start)} – ${fmt(end)}`,
        total,
        accepted
      };
    });

    // GitHub-inspired 12-week x 7-day activity heatmap (weeks as columns, Mon..Sun as rows)
    const heatmapWeeks = 12;
    const gridStartMonday = new Date(currentMonday);
    gridStartMonday.setDate(currentMonday.getDate() - (heatmapWeeks - 1) * 7);

    let maxDailyActivity = 0;
    let activeDaysCount = 0;
    const activityHeatmap = [];
    for (let w = 0; w < heatmapWeeks; w++) {
      const weekCells = [];
      for (let d = 0; d < 7; d++) {
        const cellDate = new Date(gridStartMonday);
        cellDate.setDate(gridStartMonday.getDate() + w * 7 + d);
        const key = toLocalDateKey(cellDate);
        const sCounts = subsByDay[key] || { total: 0, accepted: 0 };
        const tCount = testsByDay[key] || 0;
        const count = sCounts.total + tCount;
        const isFuture = cellDate > today;
        if (!isFuture && count > 0) {
          activeDaysCount += 1;
          if (count > maxDailyActivity) maxDailyActivity = count;
        }
        weekCells.push({
          dateKey: key,
          label: cellDate.toLocaleDateString("en-US", { weekday: "short", month: "short", day: "numeric" }),
          weekIndex: w,
          dayIndex: d,
          submissionsCount: sCounts.total,
          acceptedCount: sCounts.accepted,
          testsCount: tCount,
          count: isFuture ? 0 : count,
          isFuture
        });
      }
      activityHeatmap.push(weekCells);
    }

    // Calculate current consecutive-day streak ending today or yesterday
    let streak = 0;
    for (let offset = 0; offset < 90; offset++) {
      const checkDate = new Date(today);
      checkDate.setDate(today.getDate() - offset);
      const key = toLocalDateKey(checkDate);
      const dayTotal = (subsByDay[key]?.total || 0) + (testsByDay[key] || 0);
      if (dayTotal > 0) {
        streak += 1;
      } else if (offset === 0) {
        // Still allow an active streak if today hasn't had a submission yet
        continue;
      } else {
        break;
      }
    }

    const averageTestScorePct =
      safeAttempts.length > 0
        ? Math.round(
            safeAttempts.reduce((sum, t) => sum + Number(t.percentage || 0), 0) /
              safeAttempts.length
          )
        : 0;

    const performanceNote =
      totalSubmissions === 0
        ? {
            title: "Ready for your first submission",
            subtitle: "Solve a Java question and click Submit Code to track your real accuracy score."
          }
        : accuracyPercentage >= 80
        ? {
            title: "Examination ready accuracy",
            subtitle: `${successfulSubmissions} of ${totalSubmissions} submissions passed all public & hidden cases.`
          }
        : accuracyPercentage >= 50
        ? {
            title: "Steady progress across problems",
            subtitle: "Review failing hidden edge cases in diagnostics to push your accuracy above 80%."
          }
        : {
            title: "Keep refining edge cases",
            subtitle: "Use Run Code on sample cases before Submit to catch boundary and null-input errors."
          };

    return {
      totalQuestions: safeQuestions.length,
      solvedCount: solvedQuestionIds.length,
      attemptedCount: attemptedQuestionIds.length,
      totalSubmissions,
      successfulSubmissions,
      accuracyPercentage,
      solvedQuestionIds,
      attemptedQuestionIds,
      difficultyBreakdown,
      topicStats,
      languageStats,
      inProgressQuestions,
      continuePracticingQuestions,
      recentActivity,
      dailyActivity,
      weeklyActivity,
      activityHeatmap,
      maxDailyActivity,
      activeDaysCount,
      streak,
      performanceNote,
      completedTestsCount: safeAttempts.length,
      averageTestScorePct,
      bookmarksCount: safeBookmarks.length
    };
  }, [questions, submissions, testAttempts, bookmarks, topics, languages]);
}
