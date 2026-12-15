// ==============================================================================
// Combined Public Question Catalog (Client-Safe Only)
// Contains NO hidden test cases, NO reference solutions, and NO MCQ answers.
// Maps all legacy 32-topic IDs transparently into the consolidated major topics.
// ==============================================================================

import { TOPICS, resolveSubtopicHint, resolveTopicId } from "./curriculum.js";
import { LEGACY_QUESTIONS } from "./legacyQuestions.js";
import { JAVA_CORE_QUESTIONS } from "./javaQuestionsCore.js";
import { JAVA_COLLECTIONS_QUESTIONS } from "./javaQuestionsCollections.js";
import { MULTI_LANG_QUESTIONS } from "./multiLangQuestions.js";
import { JAVA_PACK_1 } from "./packs/javaPack1.js";
import { JAVA_PACK_2 } from "./packs/javaPack2.js";
import { JAVA_PACK_3 } from "./packs/javaPack3.js";
import { JAVA_PACK_4 } from "./packs/javaPack4.js";
import { JAVA_PACK_5 } from "./packs/javaPack5.js";
import { PYTHON_PACK } from "./packs/pythonPack.js";
import { JS_PACK } from "./packs/jsPack.js";
import { CPP_PACK } from "./packs/cppPack.js";
import { C_PACK } from "./packs/cPack.js";

const TOPIC_MAP = Object.fromEntries(TOPICS.map((t) => [t.id, t]));

function normalizeQuestion(q) {
  const normalizedTopicId = resolveTopicId(q.topicId);
  const topicObj = TOPIC_MAP[normalizedTopicId];
  return {
    ...q,
    topicId: normalizedTopicId,
    topicName: topicObj?.name || q.topicName || "General",
    subtopic: q.subtopic || resolveSubtopicHint(q.topicId) || q.topicName || "Core"
  };
}

export const initialQuestions = [
  ...JAVA_COLLECTIONS_QUESTIONS,
  ...JAVA_CORE_QUESTIONS,
  ...LEGACY_QUESTIONS,
  ...MULTI_LANG_QUESTIONS,
  ...JAVA_PACK_1,
  ...JAVA_PACK_2,
  ...JAVA_PACK_3,
  ...JAVA_PACK_4,
  ...JAVA_PACK_5,
  ...PYTHON_PACK,
  ...JS_PACK,
  ...CPP_PACK,
  ...C_PACK
].map(normalizeQuestion);

export const PUBLIC_QUESTIONS = initialQuestions;

export const getPublicQuestionById = (id) =>
  initialQuestions.find((q) => q.id === id) || null;
