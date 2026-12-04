import type { Question } from "../../types";
import { CANADA_TC_PPL_AIR_LAW_QUESTIONS } from "../categories/canada-tc-ppl/air-law";
import { CANADA_TC_PPL_NAVIGATION_QUESTIONS } from "../categories/canada-tc-ppl/navigation";
import { CANADA_TC_PPL_METEOROLOGY_QUESTIONS } from "../categories/canada-tc-ppl/meteorology";

// One subject's questions, in display order. Kept in its own module so the
// main app can load each subject as a separate chunk on demand (see
// src/data/bank.ts) instead of shipping the whole bank on first paint.
// IDs are NOT assigned here -- see src/data/index.ts / bank.ts.
//
// Sections follow Transport Canada's PPL written-exam guide (TP 12880).
// Aeronautics - General Knowledge is intentionally not here yet.
export const SUBJECT = "Canada TC PPL";

const questions: Question[] = [
  ...CANADA_TC_PPL_AIR_LAW_QUESTIONS,
  ...CANADA_TC_PPL_NAVIGATION_QUESTIONS,
  ...CANADA_TC_PPL_METEOROLOGY_QUESTIONS,
].map((q) => ({ ...q, subject: q.subject ?? SUBJECT }));

export default questions;
