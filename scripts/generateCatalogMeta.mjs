// ==============================================================================
// Generates src/data/catalogMeta.js from publicQuestions.js (lightweight index).
// Run: node scripts/generateCatalogMeta.mjs
// ==============================================================================

import fs from "node:fs";
import path from "node:path";
import { PUBLIC_QUESTIONS } from "../src/data/publicQuestions.js";

const compact = PUBLIC_QUESTIONS.map((q) => ({
  id: q.id,
  title: q.title,
  language: q.language,
  languageId: q.languageId,
  topicId: q.topicId,
  topicName: q.topicName,
  subtopic: q.subtopic || q.topicName || "",
  difficulty: q.difficulty,
  marks: q.marks || 5
}));

const outPath = path.resolve(process.cwd(), "src/data/catalogMeta.js");
const banner = `// Auto-generated lightweight question catalog (${compact.length} items)
// Excludes heavy descriptions, starter code, locked wrappers, and test cases.
// Re-generate via: node scripts/generateCatalogMeta.mjs
`;
const body = `${banner}\nexport const CATALOG_META = ${JSON.stringify(compact)};\n`;
fs.writeFileSync(outPath, body, "utf8");
console.log(`Generated ${outPath} (${compact.length} questions, ${Buffer.byteLength(body, "utf8")} bytes).`);
