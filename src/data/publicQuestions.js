// ==============================================================================
// Combined Public Question Catalog (Client-Safe Only)
// Contains NO hidden test cases, NO reference solutions, and NO MCQ answers.
// ==============================================================================

import { LEGACY_QUESTIONS } from "./legacyQuestions.js";
import { JAVA_CORE_QUESTIONS } from "./javaQuestionsCore.js";
import { JAVA_COLLECTIONS_QUESTIONS } from "./javaQuestionsCollections.js";
import { MULTI_LANG_QUESTIONS } from "./multiLangQuestions.js";

export const initialQuestions = [
  ...JAVA_COLLECTIONS_QUESTIONS,
  ...JAVA_CORE_QUESTIONS,
  ...LEGACY_QUESTIONS,
  ...MULTI_LANG_QUESTIONS
];

export const PUBLIC_QUESTIONS = initialQuestions;

export const getPublicQuestionById = (id) =>
  initialQuestions.find((q) => q.id === id) || null;
